# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: public readers of short BL (boys' love) manga who open a shared link, usually on a phone, and read a story page by page. They came for the story and the two characters. The interface should get out of the way.

Secondary: the author, who writes scripts and drafts panel breakdowns. A commissioned artist draws from those breakdowns, shot notes and character sheets.

## Product Purpose

Scribes is a home for a growing shelf of short BL manga stories. It exists so finished stories can be read in the browser and shared by link. Each story's lettering (dialogue, captions, SFX) stays editable text over the art. Success means a reader can finish a story without friction and is left wanting the next one.

## Positioning

The site is a single author's shelf, not a platform or a feed. It carries a few short, character-driven stories, each with its own palette and cast notes. Dialogue is live text over the artwork, so a script edit never needs a redraw. The same data drives both a draft view, with placeholder panels and shot notes, and the finished reading view.

## Operating Context

- The author writes a script in Markdown (`stories/<slug>/script.md`).
- The author breaks it into pages and panels in `stories/<slug>/story.js`. Each panel has a shot note for the artist.
- A commissioned artist delivers panel images, which go into `stories/<slug>/art/`.
- Readers browse the shelf (`index.html`) and read in the vertical page reader (`reader.html?story=<slug>`).
- Some stories are published while still in draft, so readers may see placeholder panels.

## Capabilities and Constraints

- Static HTML/CSS/JS with no build step. It must keep working when opened from disk (`file://`), so it uses no `fetch()` and no ES modules for story data.
- Hosting will be GitHub Pages.
- Stories are data: story → pages → panels → bubbles and SFX.
  - Bubble kinds: speech, thought, shout, whisper, narration.
  - Panel frames: default, heavy, dark, none.
  - Reading direction: LTR or RTL.
- Pages use a 1 : 1.414 sheet.
- The reader offers keyboard paging (J/K, arrow keys), a Notes toggle (shot notes and speaker names) and a cast and notes section.
- `stories/_template/` is the reference panel kit for starting new stories.
- Undecided: whether draft stories with placeholder panels stay publicly listed.

## Brand Commitments

- The name is "Scribes".
- Each story brings its own palette from its character sheet. Dev & Kiran uses bottle green (Dev's apron) against rust (Kiran's overshirt), in a warm, rainy café after closing.
- Content is BL romance: tender, flirtatious, never explicit on this shelf so far.

## Evidence on Hand

- Story 1: Dev & Kiran. The script is in `stories/dev-and-kiran/script.md`. Scene 1 has a 12-panel draft breakdown; Scene 2 is written but not paneled.
- There is no panel art yet. Every panel is a placeholder.
- There are no reviews, reader counts or press. Don't invent any.

## Product Principles

1. The story leads. Chrome, tools and notes recede while someone is reading.
2. Words stay editable. Lettering is never baked into art.
3. Every story keeps its own colour world inside one consistent shelf.
4. Shipping drafts is fine, as long as a draft reads honestly as a draft.
5. No build step. Anyone can open it from disk or GitHub Pages.

## Accessibility & Inclusion

Dialogue is real text, so it can be read by screen readers and translated. Every panel carries a description (`shot`, or `alt` once art exists). Reduced-motion preferences are respected.
