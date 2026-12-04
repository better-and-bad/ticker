# The Better Map (`/map` on betterandbad.com)

A Wix **custom element** (`<better-map>`) that maps a better political economy:

1. **Where we are**: the 17 live numbers in [`ticker.json`](../../ticker.json), grouped and filterable, each with "what this doesn't show."
2. **How far we've come**: a World Bank chart (extreme poverty, child deaths, life expectancy) fetched live on every page load.
3. **The roads to better**: ten policy ideas on a transit-style map. Each has the problem (live or sourced number), evidence with links, the honest trade-off, one action, and a link to Jack's post.
4. **Your move**: share, contact reps, subscribe.

## How the data stays fresh
- `ticker.json` is rebuilt every weekday by `.github/workflows/update-ticker.yml`. The page reads it from `raw.githubusercontent.com/.../main/ticker.json` on every load.
- World Bank series come straight from `api.worldbank.org` on every load.
- If either source fails, the page shows the snapshot baked into `better-map.js` and says so. It never goes blank.

## Editing
- Edit `src/better-map.js` (roads, copy, styles are all in that one file; roads are the `ROADS` array).
- Run `python3 wix/map/build.py` from the repo root. It inlines a fallback snapshot and writes `better-map.js` (ASCII-escaped).
- Commit and push. Wix loads the file from jsDelivr:
  `https://cdn.jsdelivr.net/gh/better-and-bad/ticker@better-map/wix/map/better-map.js`
- jsDelivr caches branch files for up to 12 hours. To push a change live right away, open
  `https://purge.jsdelivr.net/gh/better-and-bad/ticker@better-map/wix/map/better-map.js` once.

## Wix wiring
- Page: **The Map** (`/map`). Element: Custom Element, Server URL above, tag name `better-map`, ID `betterMap`.
- Page code (Velo) opens the Newsletter lightbox when someone taps Subscribe:
```js
import wixWindowFrontend from 'wix-window-frontend';
$w.onReady(() => {
  $w('#betterMap').setAttribute('data-subscribe-wired', '1');
  $w('#betterMap').on('bb-subscribe', () => wixWindowFrontend.openLightbox('Newsletter'));
});
```
