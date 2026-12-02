#!/usr/bin/env python3
"""
better&bad econdb builder.

Pulls every series in econdb/series.csv from FRED (full history), loads it
into a DuckDB database, and computes a `signals` table that flags newsworthy
moves: multi-year highs/lows, unusually big jumps, long streaks, and
year-over-year sign flips.

Usage:  FRED_API_KEY=... python econdb/build_db.py [--prev prev.duckdb] [--out econdb.duckdb]

If --prev points at yesterday's database, it is used to (a) remember when each
observation first appeared ("first_seen"), so we know what is new today, and
(b) keep a series' old data if today's fetch fails.
"""
import argparse, datetime as dt, json, os, sys, time
from pathlib import Path

import duckdb
import numpy as np
import pandas as pd
import requests

HERE = Path(__file__).parent
TODAY = dt.date.today()
FRED = "https://api.stlouisfed.org/fred"
PPY = {"D": 52, "W": 52, "BW": 26, "M": 12, "Q": 4, "SA": 2, "A": 1}  # periods/yr at signal freq


# ----------------------------------------------------------------------------- fetch
def fred_get(path, **params):
    params.update(api_key=os.environ["FRED_API_KEY"], file_type="json")
    for attempt in range(4):
        r = requests.get(f"{FRED}/{path}", params=params, timeout=60)
        if r.status_code == 200:
            return r.json()
        if r.status_code in (429, 500, 502, 503, 504):
            time.sleep(2 * (attempt + 1)); continue
        raise RuntimeError(f"{path} {params.get('series_id')}: HTTP {r.status_code} {r.text[:200]}")
    raise RuntimeError(f"{path} {params.get('series_id')}: retries exhausted")


def fetch_series(sid):
    meta = fred_get("series", series_id=sid)["seriess"][0]
    obs = fred_get("series/observations", series_id=sid)["observations"]
    df = pd.DataFrame(obs)[["date", "value"]]
    df = df[df.value != "."]
    df["date"] = pd.to_datetime(df.date).dt.date
    df["value"] = df.value.astype(float)
    return meta, df


# ----------------------------------------------------------------------------- transforms
def signal_frame(df, freq):
    """Observations at the frequency we judge signals on (daily -> weekly Friday close)."""
    s = pd.Series(df.value.values, index=pd.to_datetime(df.date)).sort_index()
    if freq == "D":
        s = s.resample("W-FRI").last().dropna()
    elif freq in ("M", "Q", "SA", "A"):
        # put on a regular calendar so a missing period (e.g. Oct 2025 CPI, never published
        # due to the shutdown) can't shift y/y comparisons; fill short interior gaps linearly
        rule = {"M": "MS", "Q": "QS", "SA": "6MS", "A": "YS"}[freq]
        full = pd.date_range(s.index[0], s.index[-1], freq=rule)
        if len(full) and full.isin(s.index).mean() > 0.9:
            s = s.reindex(full).interpolate(limit=2, limit_area="inside").dropna()
    return s


def headline(s, transform, freq):
    if transform == "yoy":
        p = PPY.get(freq, 12)
        h = (s / s.shift(p) - 1) * 100
    elif transform == "diff":
        h = s.diff()
    else:
        h = s.copy()
    return h.dropna()


# ----------------------------------------------------------------------------- formatting
def fmt_value(v, fmt, transform):
    if v is None or pd.isna(v):
        return ""
    if transform == "yoy":
        return f"{v:+.1f}% y/y"
    sign = "+" if transform == "diff" and v > 0 else ""
    a = abs(v); neg = "-" if v < 0 else ""
    if fmt == "pct":   return f"{v:.2f}%" if a < 1 else f"{v:.1f}%"
    if fmt == "usd":   return f"{neg}${a:,.2f}" if a < 100 else f"{neg}${a:,.0f}"
    if fmt == "k":     # thousands
        return f"{sign}{neg}{a/1000:.2f}M" if a >= 1000 else f"{sign}{neg}{a:,.0f}K"
    if fmt == "count":
        return f"{neg}{a/1e6:.2f}M" if a >= 1e6 else f"{neg}{a/1e3:,.0f}K" if a >= 1e4 else f"{v:,.0f}"
    if fmt == "usd_mn":
        return f"{neg}${a/1e6:.2f}T" if a >= 1e6 else f"{neg}${a/1e3:,.1f}B" if a >= 1e3 else f"{neg}${a:,.0f}M"
    if fmt == "usd_bn":
        return f"{neg}${a/1e3:.2f}T" if a >= 1e3 else f"{neg}${a:,.1f}B"
    return f"{v:,.2f}" if a < 100 else f"{v:,.0f}"


def when(d):
    return pd.Timestamp(d).strftime("%b %Y")


# ----------------------------------------------------------------------------- signals
def find_signals(sid, row, h, freq):
    """Return a list of signal dicts for the latest point of headline series h."""
    out = []
    if len(h) < max(8, PPY.get(freq, 12) * 3):
        return out
    d_last, v_last = h.index[-1], h.iloc[-1]
    prior = h.iloc[:-1]
    name, fmt, tr, good = row["name"], row["fmt"], row["transform"], row["good"]
    shown = fmt_value(v_last, fmt, tr)
    base = dict(series_id=sid, name=name, category=row["category"], obs_date=d_last.date(),
                value=float(v_last), display=shown, good=good)

    def add(kind, score, direction, text, since=None):
        tag = "" if not good else ("better" if direction == good else "bad")
        out.append({**base, "kind": kind, "score": round(float(score), 2), "direction": direction,
                    "tag": tag, "since": since.date() if since is not None else None, "headline": text})

    # 1) multi-year high / low
    for direction, cmp in (("up", prior >= v_last), ("down", prior <= v_last)):
        hits = prior[cmp]
        word = "highest" if direction == "up" else "lowest"
        if hits.empty:
            add("record", 10, direction, f"{name} at {shown}: {word} on record (data since {h.index[0].year})")
        else:
            d = hits.index[-1]
            yrs = (d_last - d).days / 365.25
            if yrs >= 2:
                add("extreme", min(yrs, 20) / 2, direction,
                    f"{name} at {shown}: {word} since {when(d)} ({yrs:.0f} yrs)", d)

    # 2) unusually large move (skip for 'diff' headlines, which are already moves)
    if tr != "diff":
        chg = h.diff().dropna()
        hist = chg[chg.index >= d_last - pd.DateOffset(years=10)].iloc[:-1]
        c = chg.iloc[-1]
        if len(hist) > 10 and hist.std() > 0:
            z = (c - hist.mean()) / hist.std()
            if abs(z) >= 2.5:
                direction = "up" if c > 0 else "down"
                bigger = chg.iloc[:-1][(chg.iloc[:-1] >= c) if c > 0 else (chg.iloc[:-1] <= c)]
                since = bigger.index[-1] if not bigger.empty else None
                unit = "pts" if tr == "yoy" or fmt == "pct" else ""
                cs = fmt_value(c, fmt, "diff") if not unit else f"{c:+.2f} {unit}"
                tail = f"; biggest since {when(since)}" if since is not None else "; biggest on record"
                add("big_move", min(abs(z), 6) * 1.5, direction,
                    f"{name} moved {cs} in one period ({abs(z):.1f} std devs){tail}", since)

    # 3) streaks of consecutive rises / falls
    sgn = np.sign(h.diff().dropna().values)
    if len(sgn) and sgn[-1] != 0:
        n = 0
        for x in sgn[::-1]:
            if x == sgn[-1]: n += 1
            else: break
        need = {"M": 5, "Q": 3, "W": 6, "D": 6, "BW": 5}.get(freq, 99)
        if n >= need:
            direction = "up" if sgn[-1] > 0 else "down"
            per = {"M": "months", "Q": "quarters", "W": "weeks", "D": "weeks", "BW": "periods"}[freq]
            add("streak", min(n / need * 3, 8), direction,
                f"{name} has {'risen' if direction == 'up' else 'fallen'} {n} {per} in a row (now {shown})")

    # 4) sign flip for growth-rate style headlines
    if tr in ("yoy", "diff") or fmt == "pct" and name.startswith("Yield curve"):
        if len(h) > 2 and np.sign(v_last) != np.sign(h.iloc[-2]) and v_last != 0:
            same = prior[np.sign(prior) == np.sign(v_last)]
            d = same.index[-1] if not same.empty else None
            yrs = (d_last - d).days / 365.25 if d is not None else 30
            if yrs >= 1:
                word = "positive" if v_last > 0 else "negative"
                direction = "up" if v_last > 0 else "down"
                since_txt = f"first time since {when(d)}" if d is not None else "first time on record"
                add("sign_flip", min(yrs, 20) / 2 + 1, direction, f"{name} turned {word} ({shown}): {since_txt}", d)
    return out


# ----------------------------------------------------------------------------- main
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--prev", default="prev.duckdb")
    ap.add_argument("--out", default="econdb.duckdb")
    args = ap.parse_args()

    catalog = pd.read_csv(HERE / "series.csv", dtype=str).fillna("")
    prev_obs = prev_series = prev_log = None
    if Path(args.prev).exists():
        p = duckdb.connect(args.prev, read_only=True)
        prev_obs = p.sql("select series_id, date, first_seen from observations").df()
        prev_obs["date"] = pd.to_datetime(prev_obs.date).dt.date
        prev_series = p.sql("select * from series").df()
        try: prev_log = p.sql("select * from signal_log").df()
        except Exception: prev_log = None
        p.close()
    first_run = prev_obs is None

    series_rows, obs_frames, all_signals, headlines, failures = [], [], [], [], []
    for _, row in catalog.iterrows():
        sid = row["id"]
        try:
            meta, df = fetch_series(sid)
            status = "ok"
        except Exception as e:
            failures.append(f"{sid}: {e}")
            if prev_obs is None or prev_series is None or sid not in set(prev_series.series_id):
                continue
            # keep yesterday's data
            p = duckdb.connect(args.prev, read_only=True)
            df = p.sql(f"select date, value from observations where series_id='{sid}'").df()
            m = p.sql(f"select * from series where series_id='{sid}'").df().iloc[0]
            p.close()
            df["date"] = pd.to_datetime(df.date).dt.date
            meta = dict(title=m.fred_title, units=m.units, frequency_short=m.frequency,
                        seasonal_adjustment_short=m.seasonal_adj, last_updated=m.fred_last_updated)
            status = "held"
        time.sleep(0.35)  # stay well under FRED's 120 req/min

        freq = meta["frequency_short"]
        df["series_id"] = sid
        # first_seen: when this (series, date) first showed up in our db
        if first_run:
            df["first_seen"] = pd.Series([None] * len(df), dtype=object, index=df.index)
            lu = pd.to_datetime(str(meta["last_updated"])[:10]).date()
            df.loc[df.index[-1], "first_seen"] = lu   # treat latest obs as released on FRED's update date
        else:
            known = prev_obs[prev_obs.series_id == sid][["date", "first_seen"]]
            df = df.merge(known, on="date", how="left", indicator=True)
            df["first_seen"] = df.first_seen.astype(object)
            if sid in set(prev_obs.series_id):
                df.loc[df._merge == "left_only", "first_seen"] = TODAY   # genuinely new observations
            else:  # series newly added to catalog: backfill semantics
                lu = pd.to_datetime(str(meta["last_updated"])[:10]).date()
                df.loc[df.index[-1], "first_seen"] = lu
            df = df.drop(columns="_merge")
        df["first_seen"] = pd.to_datetime(df.first_seen).dt.date
        obs_frames.append(df[["series_id", "date", "value", "first_seen"]])

        s = signal_frame(df, freq)
        sig_freq = "W" if freq == "D" else freq
        h = headline(s, row["transform"], sig_freq)
        if len(h):
            headlines.append(pd.DataFrame({"series_id": sid, "date": h.index.date, "value": h.values}))
        sigs = find_signals(sid, row, h, sig_freq)
        latest_fs = df.first_seen.dropna().max() if df.first_seen.notna().any() else None
        for sg in sigs:
            sg["data_first_seen"] = latest_fs
        all_signals += sigs

        series_rows.append(dict(
            series_id=sid, name=row["name"], category=row["category"], transform=row["transform"],
            good_direction=row["good"] or None, fmt=row["fmt"], release=row["release"],
            fred_title=meta["title"], units=meta["units"], frequency=freq,
            seasonal_adj=meta.get("seasonal_adjustment_short"), fred_last_updated=str(meta["last_updated"]),
            first_date=df.date.min(), last_date=df.date.max(), n_obs=len(df),
            latest_value=float(df.value.iloc[-1]),
            latest_display=fmt_value(df.value.iloc[-1], row["fmt"], "level"),
            headline_value=float(h.iloc[-1]) if len(h) else None,
            headline_display=fmt_value(h.iloc[-1], row["fmt"], row["transform"]) if len(h) else None,
            fetch_status=status, source_url=f"https://fred.stlouisfed.org/series/{sid}",
        ))

    series = pd.DataFrame(series_rows)
    obs = pd.concat(obs_frames, ignore_index=True)
    hl = pd.concat(headlines, ignore_index=True)
    sig = pd.DataFrame(all_signals)
    if sig.empty:
        sig = pd.DataFrame(columns=["series_id", "name", "category", "obs_date", "value", "display", "good",
                                    "kind", "score", "direction", "tag", "since", "headline", "data_first_seen"])
    sig = sig.sort_values("score", ascending=False)

    # signal_log: every signal ever raised, first time we saw it
    sig_log = sig.assign(logged_on=TODAY)[["logged_on", "series_id", "kind", "direction", "obs_date",
                                          "score", "headline"]]
    if prev_log is not None and len(prev_log):
        prev_log["obs_date"] = pd.to_datetime(prev_log.obs_date).dt.date
        prev_log["logged_on"] = pd.to_datetime(prev_log.logged_on).dt.date
        key = ["series_id", "kind", "direction", "obs_date"]
        new = sig_log.merge(prev_log[key], on=key, how="left", indicator=True)
        new = new[new._merge == "left_only"].drop(columns="_merge")
        sig_log = pd.concat([prev_log, new], ignore_index=True)

    tmp = args.out + ".tmp"
    if Path(tmp).exists(): os.remove(tmp)
    con = duckdb.connect(tmp)
    for name, frame in (("series", series), ("observations", obs), ("headline", hl),
                        ("signals", sig), ("signal_log", sig_log)):
        con.register("f", frame)
        con.execute(f"create table {name} as select * from f")
        con.unregister("f")
    con.execute((HERE / "views.sql").read_text())
    con.execute("create table build_info as select ?::timestamp as built_at, ? as n_series, ? as n_obs, ? as failures",
                [dt.datetime.utcnow(), len(series), len(obs), json.dumps(failures)])
    con.close()
    os.replace(tmp, args.out)

    # Human-readable summary alongside the db
    fresh_cut = TODAY - dt.timedelta(days=7)
    lines = [f"# econdb signals — built {TODAY}", "",
             f"{len(series)} series, {len(obs):,} observations. Failures: {len(failures)}", ""]
    fresh = sig[pd.to_datetime(sig.data_first_seen).dt.date >= fresh_cut] if len(sig) else sig
    lines += ["## Fresh this week (new data in last 7 days)", ""]
    lines += [f"- [{r.score:.1f}] {r.headline} ({r.tag or 'neutral'})" for r in fresh.itertuples()] or ["- none"]
    lines += ["", "## All current signals", ""]
    lines += [f"- [{r.score:.1f}] {r.headline}" for r in sig.itertuples()]
    if failures:
        lines += ["", "## Fetch failures", ""] + [f"- {f}" for f in failures]
    Path("SIGNALS.md").write_text("\n".join(lines) + "\n")
    print("\n".join(lines[:40]))
    if len(failures) > len(catalog) * 0.3:
        sys.exit("Too many fetch failures")


if __name__ == "__main__":
    main()
