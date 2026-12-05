# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: general readers who are curious about whether the world is getting better and what would actually help. Many of them are tired of politics, and many arrive from Instagram or the newsletter. The writing is aimed at them first.

Secondary: economics- and policy-literate readers (students, wonks, journalists) who check the sources. Everything written for the general reader still has to hold up when one of them clicks through to FRED, the World Bank or the papers.

## Product Purpose

better&bad (betterandbad.com) is Jack's site. It shows the world as it actually is, better in some ways and still bad in others, and then argues for data-backed ideas that would make it better.

Success, in order of priority:
1. **Subscribes** to the weekly newsletter. This is the top goal.
2. **Reads the posts**: goes deeper into a lens, a policy post or a book take.
3. **Comes back for the numbers**: returns to the map and ticker to check where things stand.

Reading more and coming back both feed the subscription.

## Positioning

The site takes positions on the evidence, not on a team. Jack says what he believes when the data backs it, shows the strongest objection, and keeps every number sourced and dated so readers can argue with the number instead of with him. The numbers are live: they rebuild every weekday from public sources, and the git history of this repo is a public log of every update.

It is non-partisan. It doesn't cheerlead for the left or the right, and it doesn't sell doom. Many of the roads lean toward abundance and market reform (occupational licensing, school choice, legalizing homes), but the site is **not** branded that way. The evidence picks the position, not a movement label.

## Operating Context

- **Hosting:** a Wix site. Custom UI ships as vanilla-JS Wix custom elements (`<better-map>`, `<bb-policy>`, `<bb-book-club>`, `<bb-explore>`, `<bb-lenses>`, `<bb-about>`). The browser loads them from jsDelivr off the `better-map` branch. Velo page code wires them up: Subscribe dispatches `bb-subscribe`, which opens the Newsletter lightbox, and posts are passed in from the Blog collection.
- **Ticker:** `R/build_ticker.R` runs every weekday from a GitHub Action and writes `ticker.json`. That file feeds the ticker strip (`wix/embed/ticker-embed.html`), which reads it from the Wix CMS first and from GitHub as a fallback, and also feeds the map.
- **econdb:** a daily DuckDB of about 105 FRED series, with a story detector (`signals`) used to find what to write about.
- **Site sections:** the Map (the homepage, with live numbers, the "how far we've come" chart, ten roads to better and a "your move" section), See the World (a Shiny app with Lenses below it), Policy, Book Club, Explore (the full library) and About.
- **Build:** run `python3 wix/map/build.py`, which inlines data snapshots, then push and purge the jsDelivr cache.

## Capabilities and Constraints

- Every number carries a source, a link and an as-of date that you can click.
- Each indicator has a good direction and a `tag` of better, bad or neutral. Neutral is for rates and prices that have no clear good direction.
- **The page never goes blank.** When a fetch fails, the page falls back to a baked-in snapshot and says so. Fetch failures are marked `held`, implausible jumps are marked `needs_review`, and late sources are marked `stale`.
- Each indicator states what its number doesn't show.
- Each road shows the problem (a live or sourced number), the evidence with links, the honest trade-off, one action the reader can take, and a link to Jack's post.
- The UI is limited to what a Wix custom element can do: there is no build framework, and each element is one JS file per surface.

## Brand Commitments

- **Name:** "better&bad", lowercase, with the ampersand. The pairing is the idea: things are better, and still bad.
- **Author:** Jack, writing in the first person. He is based in Denver, has an M.S. in Economics from Boston College, and works with R, public data and open code. His motto is "Stay empirical."
- **Voice:** plain English, short sentences, a dry sense of humor, and confidence without sneering. Jack says when he was wrong.
- **Beliefs from the About page:** progress is real; "still bad" is a to-do list; rules beat good intentions; opinions are fine but unsourced ones aren't; changing your mind is the point.

## Evidence on Hand

- `ticker.json`: 17 live indicators with sources.
- `wix/map/src/posts-snapshot.json`: real blog posts.
- The `ROADS` array in `wix/map/src/better-map.js`: ten roads with sourced evidence.
- World Bank series fetched live, with snapshots as a fallback.
- The econdb signals.
- **Absent:** subscriber counts, testimonials, press and reader quotes. Don't invent any of these.

## Product Principles

1. **Show the number, then the opinion.** Every claim points to a sourced, dated figure the reader can check.
2. **Better *and* bad.** Hold progress and unfinished work together. No doom, no victory laps.
3. **The evidence picks the side.** Take positions, state the strongest objection, and never brand the site with a party or a movement.
4. **Everything leads to the subscription.** The map, the ticker and the posts exist to earn a reason to come back and a reason to sign up.
5. **Never blank, never wrong quietly.** Stale, held or fallback data is labeled. It is never hidden.
