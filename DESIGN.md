---
name: Scribes
description: One imprint, many formats. Format is the colour of the band.
colors:
  stock: "#1b1917"
  stock-raised: "#24211e"
  rule: "#3d3732"
  rule-strong: "#6a5d52"
  cream: "#f2ece2"
  ink: "#1b1917"
  text: "#ece4d6"
  muted: "#b3a796"
  quiet: "#9a8d7f"
  band-manga: "#e0517f"
  band-story: "#e2702b"
  band-novel: "#3a9a68"
  band-post: "#5b8ae0"
  sheet-paper: "#fbf8f1"
  panel-tone: "#f1ece2"
  narration-paper: "#f7f0e0"
typography:
  display:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(48px, 7.2vw, 104px)"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.015em"
  headline:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(40px, 6vw, 76px)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "clamp(26px, 3.4vw, 34px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.01em"
  imprint-caps:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.32em"
  section-caps:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "26px"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.24em"
  label:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.12em"
  ui:
    fontFamily: "Josefin Sans, Futura, Century Gothic, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  blurb:
    fontFamily: "Literata, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(19px, 1.7vw, 23px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Literata, Iowan Old Style, Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.72
  lettering:
    fontFamily: "Comic Neue, Comic Sans MS, Chalkboard SE, sans-serif"
    fontSize: "clamp(11px, 2.05cqw, 16px)"
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: "0.01em"
  subtitle-ja:
    fontFamily: "Shippori Mincho, Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif"
    fontSize: "max(16px, 0.3em)"
    fontWeight: 500
    lineHeight: 1.35
    letterSpacing: "0.3em"
  sfx:
    fontFamily: "Bangers, Arial Black, sans-serif"
    fontSize: "calc(var(--size, 6) * 1cqw)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "0.03em"
rounded:
  none: "0"
  full: "50%"
spacing:
  hair: "4px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "64px"
  4xl: "96px"
components:
  read-button:
    backgroundColor: "{colors.band-manga}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "6px 30px 0"
    height: "56px"
  read-button-story:
    backgroundColor: "{colors.band-story}"
  read-button-novel:
    backgroundColor: "{colors.band-novel}"
  read-button-post:
    backgroundColor: "{colors.band-post}"
  button:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px 0"
    height: "44px"
  button-pressed:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  filter:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "4px 16px 0"
    height: "44px"
  filter-pressed:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
  cover:
    backgroundColor: "{colors.band-manga}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
  cover-story:
    backgroundColor: "{colors.band-story}"
  cover-novel:
    backgroundColor: "{colors.band-novel}"
  cover-post:
    backgroundColor: "{colors.band-post}"
  cover-title-band:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    padding: "6cqi 9cqi"
  ticket:
    textColor: "{colors.muted}"
    typography: "{typography.label}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.none}"
    padding: "3px 9px 0"
  cast-card:
    backgroundColor: "{colors.stock-raised}"
    textColor: "{colors.text}"
    rounded: "{rounded.none}"
    padding: "20px 22px"
  end-card:
    backgroundColor: "{colors.stock-raised}"
    textColor: "{colors.cream}"
    rounded: "{rounded.none}"
    padding: "36px 32px 32px"
  manga-sheet:
    backgroundColor: "{colors.sheet-paper}"
    width: "min(780px, 100%)"
  speech-bubble:
    backgroundColor: "#ffffff"
    textColor: "{colors.ink}"
    typography: "{typography.lettering}"
    rounded: "{rounded.full}"
    padding: "0.95em 1.3em"
  narration-box:
    backgroundColor: "{colors.narration-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0.55em 0.8em"
---

# Design System: Scribes

## Overview

**Creative North Star: "The Paperback Imprint"**

Scribes is a small publisher's list laid out on a dark espresso table. Every work is a paperback in a three-band cover, and the band's colour tells a reader what kind of work it is before they read a word: cerise for manga, orange for short stories, green for novels, blue for posts. All formats are equal citizens of one imprint. Nothing about the library says platform: no white page, no hero photograph, no rounded card feed, no counts or metrics.

The imprint speaks in Josefin Sans spaced capitals (the name, the ticket, the buttons, the section heads), and the work speaks in Literata (blurbs, chapters, posts, shot notes). Structure comes from hairline rules and flat fields of colour, never from lifted surfaces. Square corners everywhere; the only circles are marks: the "S" roundel, the format dot, the cover's palette roundel and the speech bubble.

Inside the reader each format gets its own room. Manga is a printed sheet of paper set on the stock, lettered in live text with Comic Neue bubbles and Bangers sound effects, and it falls to one panel per row on phones. Prose is a single calm column of about 68 characters. Chrome recedes while someone reads; the artist's brief stays behind the Notes toggle.

**Key Characteristics:**
- Espresso stock (#1b1917) ground with cream (#f2ece2) as the only paper.
- Format is the band colour, everywhere the format appears.
- Three-band paperback covers at one scale on one baseline.
- Josefin Sans spaced capitals for the imprint voice; Literata for reading.
- Hairline rules, square corners, flat colour. One shadow in the system: the manga sheet.
- Manga lettering is live text: five bubble kinds, loud and quiet SFX.

## Colors

A dark, warm reading room lit by four saturated format bands and one sheet of cream.

### Primary: the four bands
- **Manga Cerise** (#e0517f): manga covers, the manga format dot, manga Read button, scene accents in manga.
- **Story Orange** (#e2702b): short stories.
- **Novel Green** (#3a9a68): novels.
- **Post Blue** (#5b8ae0): blog posts.

Each band is applied through one variable (`--band`) that `[data-format]` sets on a container; components read `var(--band)` and never name a format colour directly. Bands carry ink text (#1b1917), never cream or white. In the token layer the unsuffixed `cover` and `read-button` keys are the `:root` default (`--band: var(--band-manga)`); the `-story`, `-novel` and `-post` variants carry the other bands.

### Neutral
- **Espresso Stock** (#1b1917): the page ground, and the same value as **Ink**, the text colour on bands and cream.
- **Raised Stock** (#24211e): the only second surface, for the end card and cast cards.
- **Hairline** (#3d3732): section rules, topbar and imprint borders, cast-card borders.
- **Strong Hairline** (#6a5d52): outlines of buttons, filters, chips, notices and chapter links.
- **Cream** (#f2ece2): the title band of every cover, headings on stock, pressed states, the focus ring and the roundel.
- **Reading Text** (#ece4d6): body prose and default text on stock.
- **Muted** (#b3a796): ticket facts, dates, counts, labels.
- **Quiet** (#9a8d7f): the ticket's separator dots only.

### Manga paper
- **Sheet Paper** (#fbf8f1): the printed manga page.
- **Panel Tone** (#f1ece2): the screentone ground of storyboard panels.
- **Narration Paper** (#f7f0e0): caption boxes.

### Named Rules
**The Band Law Rule.** Format is the colour of the band: manga cerise, story orange, novel green, post blue. A band colour appears only to signal its format (cover, format dot, Read button, scene break, blockquote rule, prose link underline, end-card top edge, selection), and every surface that shows a format shows it in its band.

**The One Paper Rule.** Cream (#f2ece2) is the only paper in the site's chrome. The manga sheet is the work's own printed page, not chrome, and keeps its own paper (#fbf8f1).

## Typography

**Imprint Font:** Josefin Sans (with Futura, Century Gothic, sans-serif), self-hosted as a variable 100 to 700 face. Geometric, high-waisted capitals that sit high on the line, so caps-only lines take a 3 to 6px top padding to sit optically centred.
**Reading Font:** Literata (with Iowan Old Style, Georgia, serif), roman and italic, for every sentence a reader reads rather than scans.
**Lettering Fonts:** Comic Neue (400, 700) for bubbles and captions; Bangers for loud sound effects. Both live only inside manga panels.
**Subtitle Font:** Shippori Mincho 500 (with Hiragino Mincho ProN, Yu Mincho, Noto Serif JP, serif) for Japanese subtitles, chosen through `:lang(ja)`. Self-hosted as a subset of only the characters in use. Latin subtitles use Literata italic.

### Hierarchy
- **Display** (700, clamp(48px, 7.2vw, 104px), 0.98, -0.015em): the newest work's title on the library. Mixed case, never spaced.
- **Headline** (700, clamp(40px, 6vw, 76px), 1): the work title at the head of the reader.
- **Title** (700, clamp(26px, 3.4vw, 34px), 1.15): chapter titles.
- **Imprint caps** (700, 22px, 0.32em tracking, uppercase): the "SCRIBES" wordmark (17px in the reader topbar).
- **Section caps** (700, 22 to 26px, 0.24em, uppercase): "The library", "Cast".
- **Label** (600, 13 to 15px, 0.12 to 0.16em, uppercase): the ticket, buttons, filters, format links, chips, chapter-nav captions.
- **Blurb** (Literata 400, clamp(19px, 1.7vw, 23px), 1.5, max 34ch): the feature blurb; 19px/1.55 at 46ch in the reader head.
- **Body** (Literata 400, 1.1875rem, 1.72): prose chapters and posts, in a column of about 68ch.
- **Lettering** (Comic Neue 700, clamp(11px, 2.05cqw, 16px), 1.3): bubbles; 15px fixed on phones.
- **Subtitle** (inside the h1 as a block line, max(16px, 0.3em) of the title, 1.35, muted): Japanese in Shippori Mincho 500 at 0.3em tracking; Latin in Literata italic. The quiet second voice under a title, never a kicker above it.
- **SFX** (Bangers, size set per effect in cqw, 0.9, rotated -8deg, cream-white stroke under the fill).

### Named Rules
**The Two Voices Rule.** The imprint speaks in Josefin Sans spaced capitals; the work speaks in Literata. Labels, wayfinding and actions are Josefin; anything that is the writer's sentence is Literata.

## Layout

- Container: `min(1200px, 100% - 48px)`, `100% - 32px` under 600px.
- Library feature: a 5fr / 7fr grid, cover left (max 440px), text right, vertical padding clamp(40px, 7vw, 88px). Single column under 860px. Under 600px the cover takes 40% beside the title and ticket, with blurb and Read full-width below, so Read is in the first phone screen.
- Shelf: `repeat(auto-fill, minmax(176px, 1fr))`, gaps 48px by 32px, `align-items: end` so every cover sits on one baseline; two columns on phones.
- Reader: work head is a 168px cover beside the text. Phones drop the cover (and "reads left to right") so the story starts in the first screen; sections are 64px apart (44px on phones, 28px from the head to the first page).
- Manga sheet: `min(780px, 100%)`, A-series ratio (1 / 1.414), a panel grid of `--cols` by `--rows` with row-dense flow, gutters 2.4cqw by 1.9cqw. Right-to-left reading is supported per page.
- Prose column: `min(68ch, 100% - 40px)`.
- Breakpoints: 860px (stack the feature, scroll the format links), 600px (phone layout, one panel per row).
- Spacing rhythm runs 4, 8, 12, 16, 24, 32, 48, 64, 96px, with 18, 20, 28 and 36px used inside components.

### Named Rules
**The Formats Present Rule.** Format links and filter chips appear only for formats that have works on the shelf, and both are hidden entirely while only one format exists. The cover's band label still carries the format.

## Elevation & Depth

Flat. Depth comes from the stock, a raised stock tone (#24211e) for the end card and cast cards, and hairlines. There is one shadow in the system.

**Shadow Vocabulary**
- **Sheet drop** (`0 30px 60px -32px #000`): the manga page only, so it reads as a printed sheet lying on the table. Removed in print.

The cover's double hairlines are drawn with inset box-shadows (`inset 0 1.4cqi 0 cream, inset 0 2.4cqi 0 band`, top and bottom); they are rules, not elevation.

### Named Rules
**The One Sheet Rule.** Only the manga page casts a shadow. Covers, cards, buttons and the topbar sit flat on the stock.

## Shapes

- Square corners on every container, button, filter, chip, card, cover, panel and caption.
- Circles are reserved for marks: the "S" roundel (cream disc, ink ring), the format dot (9 to 12px, band colour) before a format name, the cover's palette roundel (a 135deg split of the work's two palette colours inside a cream ring), swatch dots, and speech bubbles.
- Rules are 1px hairlines; emphasis rules are band colour: 3px blockquote rule, 3px by 56px scene break, 6px end-card top edge.
- Panel borders are ink at max(1.5px, 0.36cqw); heavy panels double that; borderless panels drop the frame.

## Components

### Paperback Cover (signature)
The imprint's book. A 2:3 block in three rows (25% / 1fr / 25%) sized by container units so it scales as one object. Top band: the format label in Josefin 700 capitals, 0.28em tracking, ink on band. Middle: a cream title band with a double hairline in band colour at top and bottom, the title in Josefin 700 mixed case, an optional subtitle close beneath it (Shippori Mincho for Japanese, tracked 0.24em; hidden on covers under 130px), and the writer in spaced capitals below. Bottom band: the palette roundel carrying the work's own two colours. The title is real text. On hover in the shelf the cover lifts 6px (0.4s, ease-out), with reduced motion respected.

### Ticket
The same facts in the same order everywhere a work appears: format · writer · length · status. Josefin 600 capitals, 0.12em, muted, separated by quiet middots. The first fact (format) is cream and preceded by a band-colour dot. Length is pages for manga, chapters for novels, minutes for stories and posts; a post's status is its date, and a manga with no drawn panels reads "Storyboard". Two lines: format · writer, then length · status. Counts keep their unit with a non-breaking space ("2 pages"), and when a line wraps, the fact that starts the new line drops its middot (the line clips its left edge).

### Read Button
The single solid action. Band background, ink text, Josefin 700 20px capitals at 0.2em, 56px tall, square, with a drawn arrow that slides 6px on hover.

### Buttons and Filters
Outline buttons: transparent, 1px strong hairline, Josefin 600 14px capitals, 44px tall. Hover raises the border to muted. Pressed (`aria-pressed="true"`) fills cream with ink text. Filters add a band dot before the format name. Focus everywhere is a 3px cream outline at 3px offset.

### Imprint Bar and Topbar
The library bar is 84px: roundel, "SCRIBES" in imprint caps, format links on the right with band dots. The reader topbar is sticky, 64px, on 94% stock with a hairline, holding the roundel, a muted ellipsised title, a tabular page count and the Notes toggle.

### Notes Toggle
Artists and writers only: `&notes` on the address shows an outline button (key N) that toggles `.show-notes` on the body. Nothing is remembered, and readers never see the control. It reveals the artist's brief: panel numbers, speaker names over bubbles, shot notes on drawn panels, missing-art flags, cast roles and design notes. Off by default, so the work leads.

### Manga Page and Panels
A sheet-paper page with an ink-framed panel grid. Storyboard panels without art show a halftone screentone on panel tone with the shot note as the picture, in Literata italic at the panel foot. Dark panels invert to ink with cream text. On phones the page becomes a single column, one panel per row at the panel's own aspect ratio.

### Lettering
Five bubble kinds, all live Comic Neue text positioned by `--x`/`--y` percentages: **speech** (white oval, ink rule, pointed tail at bl/br/tl/tr or none), **thought** (dotted oval, trailing circles), **whisper** (dashed oval, 400 weight, softer ink), **shout** (uppercase in a jagged burst), and **narration** (square caption on narration paper, left aligned; inverts on dark panels). Sound effects are Bangers with a sheet-paper stroke, rotated -8deg, sized per effect. Ambient sounds (rain, a fridge) use the quiet variant: Comic Neue italic 700, small, slate (#4a575d), no stroke.
On phones a bubble or panel may carry its own placement (`phone` in `work.js`). Faces stay clear, bubbles never touch, and the tail is on the speaker's side; give the panel more height before shrinking the lettering.

### Prose Reader
A 68ch Literata column at 1.1875rem/1.72. Fiction indents every paragraph after the first by 1.4em with no gap; posts use 1.1em spacing and no indent. A scene break is a 56px by 3px band-colour rule, and the paragraph after it is not indented. Blockquotes take a 3px band rule and muted italic. Links are cream with a 2px band underline. Chapters sit under a collapsible contents list and close with outlined previous/next links.

### End Card and Cast
The end card is raised stock with a 6px band top edge, centred Josefin title, a muted spaced-caps next line, a Literata line and outline actions. Cast cards are raised stock with a hairline, name in Josefin 700 26px and a Literata summary; the design brief inside is notes-only.

## Do's and Don'ts

### Do:
- **Do** set `data-format` on any container that shows a work and read `var(--band)` inside it.
- **Do** show the ticket as format · writer · length · status, in that order, wherever a work appears.
- **Do** keep covers at one scale on one baseline (`align-items: end`) in any shelf.
- **Do** use Josefin Sans spaced capitals for labels and actions, and Literata for anything the writer wrote.
- **Do** keep manga dialogue, captions and SFX as live text over the art.
- **Do** hide format links and filters for formats with no works, and hide both while only one format exists.
- **Do** give caps-only Josefin lines a 3 to 6px top padding so they sit optically centred.

### Don't:
- **Don't** use a band colour for anything but its format.
- **Don't** round the corners of containers, buttons, cards or covers; circles are for marks and bubbles only.
- **Don't** add shadows outside the manga sheet.
- **Don't** introduce a second paper colour in the chrome; cream (#f2ece2) is the only paper.
- **Don't** place kicker or eyebrow labels above headings; the ticket below the title carries the facts.
- **Don't** add counts, metrics, rankings or a white page; Scribes is an imprint, not a platform.
- **Don't** bake lettering into panel art.
