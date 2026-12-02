# econdb — better&bad's economic database

A daily-updated SQL database (DuckDB) of ~105 US economic and financial indicators, full history, plus an automatic **story detector**.

- **Code:** `econdb/` on `main`. Edit `series.csv` to add or remove indicators. The next run picks them up.
- **Data:** the `econdb-data` branch, overwritten each run with one commit, so it doesn't bloat history:
  - `econdb.duckdb`: the database
  - `SIGNALS.md`: today's flagged stories, human-readable
  - `signals.json`, `latest.csv`: same data in plain formats
- **Schedule:** `.github/workflows/update-econdb.yml`, daily at 15:30 UTC (8:30am MT in winter). Also runs on every push to `econdb/` and from the "Run workflow" button.
- **Source:** FRED API (uses the repo's existing `FRED_API_KEY` secret).

## Get the data

```bash
git clone --depth 1 --branch econdb-data https://github.com/better-and-bad/ticker econdb-data
```

## Query it

Python: `python econdb/q.py --db econdb-data/econdb.duckdb "select * from latest"`

R:
```r
library(duckdb)
con <- dbConnect(duckdb(), "econdb-data/econdb.duckdb", read_only = TRUE)
dbGetQuery(con, "select * from fresh_signals")
```

## Tables and views

| Name | What it is |
|---|---|
| `series` | One row per indicator: name, category, FRED metadata, latest value, the headline number (level, y/y %, or period change), and which direction counts as better |
| `observations` | `series_id, date, value, first_seen`. Every data point. `first_seen` = the day this db first saw it, so you can tell what was just released |
| `headline` | The transformed series each signal is judged on (e.g. CPI as y/y %, payrolls as monthly change). Daily series are resampled to weekly |
| `signals` | Today's flagged stories: `kind` (record, extreme, big_move, streak, sign_flip), `score` (0–10ish), `tag` (better/bad), plain-English `headline` |
| `signal_log` | Every signal ever raised, with the day it first appeared |
| `latest` (view) | Dashboard row per indicator, with the year-ago headline |
| `new_data` (view) | Observations first seen in the last 7 days, meaning what just came out |
| `fresh_signals` (view) | Signals whose data is new this week, best first |
| `monthly` (view) | Monthly average of every series, for joins and charts |
| `build_info` | When it was built, and any fetch failures |

## Signal rules

- **record / extreme:** the latest headline value is the highest or lowest ever, or the highest or lowest in at least 2 years
- **big_move:** the latest period's change is ≥2.5 standard deviations from the last 10 years of changes
- **streak:** rises or falls in a row (5+ months, 3+ quarters, 6+ weeks)
- **sign_flip:** a y/y rate, monthly change, or yield curve crosses zero for the first time in at least a year
