---
name: better&bad
description: The world as it is, better and still bad, with a source under every number.
colors:
  paper: "#f5f0e8"
  card-paper: "#fbf8f2"
  tint: "#efe8db"
  rule: "#e8e0d0"
  rule-hover: "#d9cdb8"
  ink: "#1a1a1a"
  ink-body: "#333333"
  ink-soft: "#444444"
  sub: "#666666"
  neutral-mark: "#c9bfae"
  on-ink-muted: "#cfc6b6"
  on-ink-body: "#e7e0d3"
  see: "#10b981"
  see-ink: "#047857"
  fix: "#f97316"
  fix-ink: "#c2410c"
  book: "#6366f1"
  book-ink: "#4f46e5"
  status-traction: "#d1fae5"
  status-proposed: "#ffedd5"
  status-debated: "#e0e7ff"
  status-radical: "#fde2e2"
typography:
  display:
    fontFamily: "Lora, Georgia, 'Times New Roman', serif"
    fontSize: "clamp(38px, 6vw, 68px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "clamp(28px, 3.6vw, 42px)"
    fontWeight: 400
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Lora, Georgia, serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.55
  stat:
    fontFamily: "Nunito, 'Nunito Sans', system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "-0.02em"
  stat-card:
    fontFamily: "Nunito, 'Nunito Sans', system-ui, sans-serif"
    fontSize: "32px"
    fontWeight: 900
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  ui:
    fontFamily: "Nunito, 'Nunito Sans', system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 800
    lineHeight: 1
  label:
    fontFamily: "Nunito, 'Nunito Sans', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.14em"
  meta:
    fontFamily: "Nunito, 'Nunito Sans', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.3
rounded:
  sm: "6px"
  md: "12px"
  card: "14px"
  lg: "16px"
  xl: "18px"
  panel: "20px"
  pill: "999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "36px"
  section: "72px"
  section-mobile: "52px"
  container: "1120px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-on-ink:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  button-move:
    backgroundColor: "{colors.fix}"
    textColor: "{colors.ink}"
    typography: "{typography.ui}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 16px"
    height: "40px"
  tag:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "5px 9px 5px 7px"
  input-search:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "0 18px"
    height: "44px"
  card-stat:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "18px 18px 16px"
  card-post:
    backgroundColor: "{colors.card-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "18px 20px 20px"
  panel-subscribe:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.panel}"
    padding: "36px"
---

# Design System: better&bad

## Overview

**Creative North Star: "The Honest Ledger"**

Every screen is a ledger with two columns. One holds what got better and the other holds what is still bad, and nothing goes on the page without a source and a date beneath it. The system is **hopeful, honest and sturdy**. It is hopeful because the long curve is shown before the latest point. It is honest because the "still bad" entry sits right next to the good one and every number links to where it came from. It is sturdy because the controls and figures are heavy and plainly built, never fragile or decorative.

The page reads like print: warm paper, a serif for everything you read, hairline rules and dashed dividers in place of boxes and shadows. The controls are the chunky part. Buttons and chips are heavy Nunito pills, and the numbers are set in 900 weight so they land before the sentence around them. Density is moderate. Sections breathe at about 72px, and cards sit close in auto-fill grids. Three accent colors carry meaning, not decoration: green for what you **see**, orange for what we'd **fix**, and indigo for the **book** behind the idea.

The system rejects four looks by name: **cable-news alarm** (red banners, urgency, doom), **partisan red/blue**, **think-tank gray** (cold navy-and-gray report PDFs) and the **SaaS dashboard** (dark mode, neon, gradients).

**Key Characteristics:**
- Warm paper ground (`paper`, `card-paper`) with a near-black ink, and no pure white or pure black.
- Lora serif for reading, Nunito at 800–900 for numbers, labels and controls.
- Flat surfaces separated by 1px rules and dashed dividers. No drop shadows.
- Pill-shaped controls, soft 14–20px corners on containers.
- Better/bad is shown by a dot's form (filled versus hollow ring) as well as its color.
- Every figure carries a source line and an as-of date in `sub` gray.

## Colors

A warm, low-chroma paper-and-ink neutral base, with three saturated accents that each mean one thing.

### Primary
- **See-it Green** (`see`): progress, "better", live data and lenses. It is the filled verdict dot, the line in the progress chart (with a 12% area wash), the live pulse, the Lens category dot and the highlighter under hopeful words. As text on paper, use **Deep See Green** (`see-ink`) instead.

### Secondary
- **Fix-it Orange** (`fix`): what's still bad and what we'd do about it. It is the hollow "bad" ring, the rail and stops of the roads map, the left edge of the road detail panel, evidence bullets, the underline on read-on links, the "your move" action button, and the Policy category dot. As text, use **Burnt Fix Orange** (`fix-ink`), as in region kickers and series labels.

### Tertiary
- **Book Indigo** (`book`): book club spines, the Book category dot, and the **focus ring for every interactive element** (3px outline, 2px offset). As text, use **Ink Indigo** (`book-ink`), as in step numbers.

### Neutral
- **Paper** (`paper`): the page ground, and the fill inside chips, inputs and map stops so they knock out the rail behind them.
- **Card Paper** (`card-paper`): a lighter paper for cards, panels and the chart box. It sits one quiet step above the ground.
- **Tint** (`tint`): tag and icon-tile fill, and the placeholder behind unloaded post images.
- **Rule** (`rule`): every 1px border, section divider and dashed separator. **Rule Hover** (`rule-hover`) is the border color of a hovered post card.
- **Ink** (`ink`): headings, numbers, primary buttons, selected chips, and the dark subscribe and "your move" panels.
- **Ink Body / Ink Soft** (`ink-body`, `ink-soft`): ledes and long serif body text (`ink-body`), and card blurbs (`ink-soft`).
- **Sub** (`sub`): source lines, eyebrows, meta, axis labels and anything that is citation rather than claim.
- **Neutral Mark** (`neutral-mark`): the smaller dot for indicators with no good direction.
- **On-Ink Muted / On-Ink Body** (`on-ink-muted`, `on-ink-body`): kicker and body text inside the ink panels.
- **Status tints** (`status-traction`, `status-proposed`, `status-debated`, `status-radical`): pale fills for proposal status pills only. "Starting" uses an ink fill.

### Named Rules
**The Three Meanings Rule.** Green means see/better, orange means fix/still bad, and indigo means book or focus. An accent never appears as decoration, and no fourth accent is introduced.

**The Ink-Variant Rule.** The bright accents fail contrast as text on paper. Use them for fills, dots, rails and underlines. Whenever an accent has to be read as text, use its `-ink` variant.

**The No-Red-No-Blue Rule.** There are no alarm reds and no partisan red/blue pairing. "Bad" is a hollow orange ring, not a red flag. The only near-red is the pale `status-radical` pill tint.

## Typography

**Display Font:** Lora (with Georgia, Times New Roman, serif)
**Body Font:** Lora (with Georgia, serif)
**Label/Number Font:** Nunito (with Nunito Sans, system-ui, sans-serif)

**Character:** Lora at weight 400 carries the argument in the calm voice of a book. Nunito at 800–900 carries the evidence: numbers, labels and buttons, rounded and blunt. The serif is for what Jack says, and the sans is for what the data says.

Fonts load from Google Fonts: Lora (400, 500, italic 400) and Nunito (600–900).

### Hierarchy
- **Display**: page heroes (`<h1>`). The section pages use a slightly smaller clamp (38–64px), and the About page uses 34–56px.
- **Headline**: section headings (`<h2>`).
- **Title**: card and panel headings (`<h3>`). The road detail panel enlarges this to 26–34px.
- **Lede**: the paragraph under a hero, capped at 680–700px.
- **Body**: evidence, trade-offs, card blurbs and the "what this doesn't show" notes (13.5–15.5px). About-page prose runs larger (19px at 1.7 line-height, max 720px).
- **Stat**: the headline numbers in the hero pairs. Indicator cards use **stat-card** (32px), and the fact tiles use 34px. Units sit in a `<small>` at 0.5em, weight 800.
- **UI**: buttons, chips and read-on links.
- **Label**: eyebrows and kickers, uppercase with 0.06–0.14em tracking at 11–13px. Use it in `sub`, or in an accent's `-ink` variant.
- **Meta**: source lines and as-of dates, 12–13px, in `sub`.

### Named Rules
**The Two Voices Rule.** Sentences are set in Lora and numbers in Nunito 900. A number inside a serif sentence switches to the sans, as in `.finding strong`.

**The Footnote Rule.** Every displayed figure has a meta line under it with the source (linked) and the as-of period. A number with no footnote doesn't ship.

## Layout

The container is a single centered column, max 1120px with 24px side padding. Sections stack with 72px vertical padding on the map (64px on the section pages) and are separated by a 1px `rule` border. The first section has no top border. Grids are `auto-fill` with these minimum widths:
- indicator cards: 240px
- post cards: 300px
- book shelf: 230px

Gaps are 14–18px. Fixed multi-column bands (the hero pairs, "your move", steps and beliefs) use 2–4 equal columns.

At **900px and below**, everything collapses to one column, section padding drops to 48–52px, and the horizontal roads map turns into a vertical rail with its stops listed down the left. The progress chart redraws on resize and switches to a `narrow` variant with larger text when phone-sized.

Spacing rhythm, from the code: 8 / 12 / 16 / 24 / 28–36 / 44–48 / 72. Eyebrows sit 16px above headings, ledes 18–20px below them, and button rows 28–32px below.

## Elevation & Depth

The system is flat. Depth comes from tone (`card-paper` on `paper`, and `ink` panels on paper) and from 1px `rule` borders, never from drop shadows. The only `box-shadow` values in use are flat graphic effects, not elevation.

### Shadow Vocabulary
- **Highlighter** (`box-shadow: inset 0 -0.22em 0 rgba(16,185,129,.35)`, or orange `rgba(249,115,22,.35)`): a marker stroke under a key phrase in the hero.
- **Book spine** (`box-shadow: inset 10px 0 0 rgba(0,0,0,.18)`, or 8px on shelf covers): the binding edge on book covers.

### Named Rules
**The Paper-Has-No-Shadows Rule.** Surfaces stay flat at rest and on hover. Hover answers with a 1–3px lift (`translateY`) and a border shift, never a cast shadow.

## Shapes

Controls are full pills (`rounded.pill`): buttons, chips, tags, status pills, the search field, the map's start and end markers, and the toast. Containers get soft, generous corners that scale with their size:
- 12px: image thumbnails
- 14px: indicator cards and fact tiles
- 16px: post cards, steps and beliefs
- 18px: the chart box, road detail and filters
- 20px: the subscribe panel and About badge

Book covers are the one asymmetric shape: a tight 4–6px radius on the spine side and 12–16px on the open side. Dots are circles at 7–9px. Map stops are 26px rings with a 5px orange stroke. Dashed 1px `rule` lines separate the parts inside a card (the "still" line, the "doesn't show" note, the pager). Solid rules separate sections. A 2px solid ink rule sits under each policy series heading.

## Components

### Buttons
Sturdy pills, set heavy.
- **Shape:** a full pill (`rounded.pill`), 46px tall, with a 2px border the same color as the fill.
- **Primary:** an ink fill with paper text, Nunito 800 at 15px, 22px side padding. Icons can sit inline with an 8px gap.
- **Ghost:** a transparent fill with an ink border and ink text, for the secondary action beside a primary.
- **On ink:** inside dark panels, the fill flips to paper with ink text, and the ghost version becomes a paper outline.
- **Move:** the single action in a road's "your move" box uses a `fix` orange fill with ink text, 44px tall.
- **Hover / Focus:** hover lifts 1px (`transform .15s ease`). Focus is a 3px `book` outline at a 2px offset on every button, link and input.

### Chips
- **Style:** a 40px pill (38px in Explore) with a 1.5px `rule` border, a transparent or paper fill, and ink Nunito 700 at 14px. An optional count sits at 60% opacity.
- **State:** `aria-pressed="true"` gives an ink fill with paper text. Chips act as filters (dashboard themes, Explore's type, topic and region) and as tabs (chart series).

### Tags & Status Pills
- **Verdict tag:** a `tint` pill with a leading dot, Nunito 800 at 11px, uppercase, 0.06em tracking.
- **Verdict dots:** **better** is a filled `see` dot, **bad** is a hollow `fix` ring (2px stroke), and **neutral** is a smaller `neutral-mark` dot. The form carries the meaning as well as the hue, and screen readers get a hidden "(Better)" or "(Worse)".
- **Proposal status:** pills tinted with the `status-*` fills. "Starting" is an ink pill.

### Cards / Containers
- **Corner Style:** 14–20px, by size (see Shapes).
- **Background:** `card-paper` on `paper`. Fact tiles inside a card flip to `paper` on `card-paper`.
- **Shadow Strategy:** none (see Elevation & Depth).
- **Border:** 1px `rule`. Linked post cards shift to `rule-hover` and lift 2px on hover.
- **Internal Padding:** 18–26px. Post cards put a 16:10 image above an 18–20px body.

### Inputs / Fields
- **Search:** a 44px pill with a 1.5px `rule` border, a `paper` fill and Nunito 600 at 15px. It flexes, with a minimum width of 220px.
- **Focus:** the shared 3px `book` outline.

### Navigation
Site navigation belongs to the Wix shell, not to this system. Inside the elements, wayfinding uses chip filters, chart tabs, the road pager (previous and next text buttons at 44px or taller, above a dashed rule) and the **map CTA** row: an ink icon tile, a bold title, a serif line and a primary pill.

### Paired Stat (signature)
The hero's three ledger pairs. A `card-paper` tile shows a label kicker with its verdict dot, a 44px stat, and a Nunito 600 line saying what it measures. Below a dashed rule, a **"still"** line carries the bad half of the pair. This is the North Star made literal.

### Indicator Card (signature)
A kicker row with the label and verdict tag, a 32px number, and a change line with a ▲ or ▼ arrow. Then comes a dashed-rule **"What this doesn't show"** note in serif 13.5px, and a source line pinned to the bottom.

### Roads Map (signature)
A transit-style line per region: a 200px name column, then a track with a 6px orange rail ending in an arrowhead, a paper "start" pill, evenly spaced 26px ring stops, and an ink "end" pill. Hovering a stop scales it to 1.15. The open stop fills with ink at 1.2 scale and opens the **road detail**: a `card-paper` panel with a 6px `fix` left edge and two columns (the argument and evidence, then the fact tiles and an ink "your move" box). It rises in over 0.25s.

### Subscribe Panel
An ink panel with 20px corners and 36px padding. It splits into two columns: a headline and serif pitch, then paper pills. It closes every section page, and its button dispatches `bb-subscribe`.

### Ticker Strip
The site-wide scrolling strip (`wix/embed/ticker-embed.html`). It shows a Nunito label with a verdict dot, a 17px/800 value, the change, and a meta line, with a 1px `rule` divider between items. It scrolls at 7s per item (30s minimum), pauses on hover, and becomes a static horizontal scroller when reduced motion is on.

## Do's and Don'ts

### Do:
- **Do** put a linked source and an as-of date under every number, in `sub` gray meta type.
- **Do** pair "better" with "still bad" wherever a headline number is shown.
- **Do** show verdicts by form and color together: a filled green dot, a hollow orange ring, or a small neutral dot.
- **Do** use the `-ink` variant (`see-ink`, `fix-ink`, `book-ink`) whenever an accent is text.
- **Do** keep controls at 44px or taller and use the 3px `book` focus ring at a 2px offset.
- **Do** keep motion short (0.15s ease for lifts and scales, 0.25s for the detail rise) and turn all of it off under `prefers-reduced-motion`.
- **Do** label fallback, held and stale data in the UI, using the `.off` gray pulse in place of the live green one.

### Don't:
- **Don't** use cable-news alarm styling: red banners, "breaking" urgency, flashing or doom framing.
- **Don't** use partisan red/blue pairings or anything that reads as campaign graphics.
- **Don't** drift toward think-tank gray: cold navy and gray, corporate report layouts, stock photography.
- **Don't** make it a SaaS dashboard: dark mode, neon, glow, gradient fills.
- **Don't** add drop shadows to cards, panels or buttons. Depth is tone plus a 1px rule.
- **Don't** use pure white (`#fff`) or pure black (`#000`) for surfaces or text. Use `card-paper`, `paper` and `ink`. The only white is text on indigo book covers.
- **Don't** set long-form text in Nunito, or headline numbers in Lora.
