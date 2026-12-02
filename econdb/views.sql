-- Convenience views. Built into econdb.duckdb on every run.

-- One row per indicator: latest reading, the headline number, and a year-ago comparison
create view latest as
select s.category, s.series_id, s.name, s.last_date as as_of, s.latest_display,
       s.headline_display, s.headline_value, s.good_direction, s.frequency, s.fred_last_updated,
       (select h.value from headline h where h.series_id = s.series_id
          and h.date <= s.last_date - interval 1 year order by h.date desc limit 1) as headline_year_ago,
       s.source_url
from series s;

-- Data that arrived in the last 7 days (what was just released)
create view new_data as
select o.first_seen, s.release, s.series_id, s.name, o.date as period, o.value
from observations o join series s using (series_id)
where o.first_seen >= current_date - 7
order by o.first_seen desc, s.release, s.name;

-- Signals whose underlying data is fresh (new in the last 7 days), best first
create view fresh_signals as
select * from signals where data_first_seen >= current_date - 7 order by score desc;

-- Wide monthly panel for quick charting (monthly average of every series)
create view monthly as
select series_id, date_trunc('month', date) as month, avg(value) as value
from observations group by 1, 2;
