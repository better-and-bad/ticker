"""Build wix/map/better-map.js from src/better-map.js + a snapshot of ticker.json.

The snapshot is only a fallback: the page fetches ticker.json live on every load.
Run from the repo root:  python3 wix/map/build.py
"""
import json
import pathlib

root = pathlib.Path(__file__).resolve().parents[2]
src = (root / "wix/map/src/better-map.js").read_text()
ticker = json.loads((root / "ticker.json").read_text())

keep = ["id", "label", "group", "value", "display", "secondary", "change", "change_display",
        "change_label", "tag", "as_of_label", "status", "source", "source_url", "note"]
snap = {
    "generated_at": ticker["generated_at"],
    "indicators": [{k: d.get(k) for k in keep} for d in ticker["indicators"]],
}
marker = "/*TICKER_SNAPSHOT*/ null"
assert marker in src, "snapshot marker missing"
out = src.replace(marker, json.dumps(snap, ensure_ascii=False, separators=(",", ":")))
out = "".join(c if ord(c) < 128 else ("\\u%04x" % ord(c) if ord(c) < 0x10000 else c) for c in out)
(root / "wix/map/better-map.js").write_text(out, encoding="ascii")
print(f"wrote wix/map/better-map.js ({len(out):,} bytes, snapshot {ticker['generated_at']})")
