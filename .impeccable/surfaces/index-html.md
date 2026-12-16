---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["reader.html"]
---

---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["reader.html"]
---

# Scribes library and reader

## Scope

- `index.html`: the library.
- `reader.html`: the reader. It handles manga, prose (short stories and novels) and posts.

## Mode

- Library: Experience. The newest work leads.
- Reader: Read.

## Audience and job

Public readers, mostly on phones, opening a shared link to read one work, then browsing for the next. Writers and artists are secondary; they reach the Notes toggle by adding `&notes` to the address.

## Constraints

- Keep the manga page look: paper sheet, live-text bubbles, screentone and SFX.
- Keep the name "Scribes".
- Keep the dark reading room.
- It must not feel genre-coded, app or platform-like, precious, or cluttered.
- No build step, and it must work from `file://`.

## Direction contract

**THESIS.** Scribes is a paperback imprint, and format is the colour of the band. A reader knows what kind of work something is before reading a word. Every format reads as an equal citizen of one imprint. The site refuses the reading-platform default: white page, hero image, rounded card feed, metrics.

**OWN-WORLD.**
- Ground: dark espresso stock, `#1b1917`.
- Three-band paperback covers: format colour, a cream title band, format colour again.
- Band law:
  - Stories: orange.
  - Novels: green.
  - Manga: cerise.
  - Posts: blue.
- Cream (`#f2ece2`) is the only paper.
- A round "S" roundel is the imprint mark.
- Type: geometric spaced capitals for the imprint voice, and a calm reading serif for blurbs and prose.
- Hairline rules, no rounded cards and no shadows. Covers sit on one baseline at one scale.

**STORY.** A visitor sees the newest work as a large paperback, with its ticket (format · writer · length · status) and blurb. They press Read. Below it, the library lists every work as same-size band covers that can be filtered by format. When a work ends, the reader offers a way back to the library.

**FIRST VIEWPORT.**
- Desktop:
  - The imprint bar: roundel, "SCRIBES" in spaced capitals, and format links on the right.
  - A grid with the newest work's cover at about 40% width on the left.
  - On the right: the newest-label, the title at display scale, the ticket, the blurb, and a solid band-colour "Read" action.
  - The library shelf starts just below the fold.
- Phone: the Read action sits in the first screen. Adaptation, recorded after the finish review: a stacked cover pushed Read below a 390x844 screen, so on phones the cover (40% width) sits beside the title and ticket, with the blurb and Read full-width below it.
- Format links and filter chips appear only for formats that have works on the shelf. While only one format exists, both are hidden, because an empty filter bar reads as a platform scaffold. The cover's band label still carries the format.

**FORM.**
- Position 1 of 1: the user picked IMPECCABLE'S PICK (the colour-band paperback imprint) on the decision page.
- `seed:e671c0437fb963f6`.

**FINISH.** "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

## Open decisions

- Writer profile pages.
- Series and tags.
- RSS.
