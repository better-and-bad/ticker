#!/usr/bin/env python3
"""Run SQL against econdb.duckdb and print a readable table.

    python econdb/q.py "select * from latest where category='labor'"
    python econdb/q.py --db path/to/econdb.duckdb "select * from fresh_signals"
"""
import argparse, duckdb, pandas as pd

ap = argparse.ArgumentParser()
ap.add_argument("sql")
ap.add_argument("--db", default="econdb.duckdb")
a = ap.parse_args()
pd.set_option("display.width", 250, "display.max_columns", 40, "display.max_rows", 500,
              "display.max_colwidth", 90)
print(duckdb.connect(a.db, read_only=True).sql(a.sql).df().to_string(index=False))
