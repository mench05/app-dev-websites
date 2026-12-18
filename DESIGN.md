---
name: Cozy Tidy site
description: The plain white support site of one mobile game, in Spanish and English.
colors:
  paper: "#ffffff"
  ink: "#111827"
  muted-slate: "#5b6472"
  hairline: "#e5e7eb"
  link-blue: "#1d4ed8"
typography:
  display:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(2.25rem, 7vw, 3rem)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.015em"
  title:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0em"
  lead:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.95rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  focus: "4px"
  button: "10px"
  icon: "20px"
spacing:
  gap: "0.6rem"
  row: "1.15rem"
  section: "2.5rem"
  gutter: "1.375rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.button}"
    padding: "0.6rem 1.1rem"
  button-plain:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0.6rem 1.1rem"
  link-row:
    textColor: "{colors.link-blue}"
    padding: "1.15rem 0"
  faq-summary:
    textColor: "{colors.ink}"
    padding: "0.95rem 0"
  nav-link:
    textColor: "{colors.muted-slate}"
    padding: "0.25rem 0"
  nav-link-current:
    textColor: "{colors.ink}"
  lang-button:
    textColor: "{colors.muted-slate}"
    size: "44px"
  lang-button-active:
    textColor: "{colors.ink}"
---

# Design System: Cozy Tidy site

## Overview

**Creative North Star: "The Usual"**

This is the plain support site every app has, done cleanly. The owner chose the category standard on purpose and asked for simple. A white page, near-black text, one blue for links, grey hairlines between things, and the device's own sans. Nothing is decorated: no hero art, no gradients, no cards, no shadows.

Every page is one narrow column that reads well on a phone. The home page is a name, one sentence, a line of facts and three link rows. The other pages are a title and a calm column of text. All colours live in `:root` in `assets/css/style.css`; all game data lives in `assets/js/config.js`.

**Key Characteristics:**
- White ground, one column, 38rem at most.
- Things are separated by 1px rules, never by boxes.
- One accent colour, used only for links and focus.
- Both languages in the markup; CSS shows the active one.
- Light theme only.

## Colors

Five colours, all neutral except one blue.

### Primary
- **Link Blue** (`link-blue`): links, the titles of the home link rows, the focus ring, the text caret, and text selection at 22% strength.

### Neutral
- **Paper** (`paper`): the page ground, and the text on the filled button.
- **Ink** (`ink`): body text, headings, the filled button, the current nav item.
- **Muted Slate** (`muted-slate`): secondary text. The facts line, dates, nav links at rest, FAQ answers, table headers, the footer, and icon strokes.
- **Hairline** (`hairline`): 1px rules and the outline of the plain button. Never a text colour.

### Named Rules
**The One Blue Rule.** Blue means "this is a link" or "this has focus". It is never a background, a heading colour or decoration.

## Typography

**Font:** the system sans stack (`system-ui`, then `-apple-system`, Segoe UI, Roboto, Helvetica Neue, Arial). One family for everything and no web fonts to load. It is the category-standard face this world was chosen for.

### Hierarchy
- **Display** (750, `clamp(2.25rem, 7vw, 3rem)`, line-height 1.15, tracking -0.025em): the one `h1` per page. Headings use `text-wrap: balance`.
- **Headline** (700, 1.4rem, tracking -0.015em): `h2` section titles. On legal pages they are numbered by a CSS counter ("1. ", "2. ").
- **Title** (700, 1.02rem, no tracking): `h3` inside legal sections.
- **Lead** (400, 1.15rem, line-height 1.5, at most 32ch): the tagline on the home page.
- **Body** (400, 17px, line-height 1.6): running text. Paragraphs have 1em below.
- **Label** (400, 0.9rem to 0.95rem, Muted Slate): facts, dates, nav, table text, footer.

Weights in use for emphasis: 600 (buttons, FAQ questions, current nav, table headers) and 650 (home link-row titles).

## Layout

One centred column: `.wrap` is `min(100% - 2.75rem, 38rem)`, so the side gutter is 1.375rem on a phone. The body is a flex column so the footer sits at the bottom on short pages.

- Home intro padding: `clamp(2.5rem, 9vw, 5rem)` above, 2rem below.
- Text page padding: `clamp(2rem, 7vw, 3.5rem)` above, 3rem below.
- Sections sit 2.5rem apart; a section title has 0.7rem below it.
- Buttons in a group wrap with a 0.6rem gap.
- One breakpoint, at 34rem: below it the header nav drops to its own full-width line.
- The contents list on legal pages flows into two columns when there is room (`columns: 2 15rem`).
- Wide tables scroll sideways inside `.table-wrap`; the page itself never scrolls sideways.
- Print hides the header, footer, skip link and contents list, and sets body text to 11pt.

## Elevation & Depth

Flat. There are no shadows anywhere and no tinted surfaces. Structure comes only from 1px Hairline rules: under the header, above the footer, between link rows, between FAQ items, under the contents list and under table rows.

**The Rule, Not Box Rule.** A group is marked by a line above and below it. Nothing gets a background, a border on all four sides or a shadow, with the single exception of buttons.

## Shapes

Mostly square, because most things are just text and lines. Radius appears in three places: the focus ring (4px), buttons (10px), and the optional app icon (20px on an 88px square). The skip link uses 8px.

Icons are inline SVG line drawings in Muted Slate with a 2px round-capped stroke: an 18px chevron on link rows and a 16px plus on FAQ items.

## Components

### Buttons
Small and quiet; there are few of them.
- **Primary** (`.btn`): Ink fill, Paper text, 1px Ink border, 10px radius, padding 0.6rem 1.1rem, 0.97rem at weight 600. Hover drops opacity to 0.88. Used for "Send an email" and for store links when they exist.
- **Plain** (`.btn--plain`): transparent, Ink text, Hairline border. Hover darkens the border to Muted Slate. Used for "Copy address", which swaps its label to "Copied" for 2 seconds.

### Link rows
The home page's main navigation. Each row is a full-width link with a Hairline rule above (and one below the last), 1.15rem vertical padding, a Link Blue title at 1.08rem / 650 on the left and a chevron on the right. On hover the title underlines and the chevron slides 4px right and turns blue.

### FAQ
Native `<details>`. The question is a weight-600 row with 0.95rem vertical padding and a plus icon that rotates 45 degrees when open. Answers are Muted Slate. Hairline rules between items.

### Header
The game name in bold Ink on the left, linking home. On inner pages, three Muted Slate nav links (0.95rem); the current page is Ink at weight 600. On the right, the ES / EN switch: two text buttons with a 44px tap target, the active one in bold Ink. A Hairline rule closes the header.

### Footer
A Hairline rule, then small Muted Slate text (0.9rem): the year, the developer and the email, and on inner pages the three page links.

### Legal pages
A date line in Muted Slate, a numbered contents list built by script, then numbered sections 2.5rem apart. Tables have no outer border: left-aligned cells, a Hairline rule under each row, Muted Slate headers.

### Links and focus
Links are Link Blue with a 1px underline, offset 3px, thickening to 2px on hover. Every focusable element gets the same ring: 2px solid Link Blue, offset 3px.

### Motion
Two small transitions only, both 0.2s with `cubic-bezier(.2, .8, .2, 1)`: the chevron slide and the plus rotation. Anchor jumps scroll smoothly. All three are turned off under `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** change colours only in `:root` in `assets/css/style.css`, and game data only in `assets/js/config.js`.
- **Do** keep every page in the single `.wrap` column (38rem at most).
- **Do** separate groups with a 1px Hairline rule.
- **Do** write every visible string in both languages, as sibling `lang="es"` and `lang="en"` elements.
- **Do** keep tap targets at 44px or more, and keep the 2px Link Blue focus ring on everything focusable.
- **Do** use Muted Slate for secondary text and Ink for anything the reader must not miss.

### Don't:
- **Don't** add hero art, gradients, cards, shadows or tinted panels.
- **Don't** use Link Blue for anything that is not a link or a focus ring.
- **Don't** use Hairline as a text colour; it is too pale to read.
- **Don't** add a second typeface or load web fonts.
- **Don't** add motion beyond the two 0.2s icon transitions, and always switch it off under `prefers-reduced-motion`.
- **Don't** show store buttons, an icon, ratings or numbers that do not exist yet; the home page hides them until `config.js` has real values.
