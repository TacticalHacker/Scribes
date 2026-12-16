# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: public readers.** They open a shared link, usually on a phone, to read one work: a manga, a short story, a chapter of a novel or a blog post. They came for the writing and the characters, so the interface should get out of the way. Some come back for the next chapter.

**Secondary: Scribes' writers.** Several writers publish here, each adding manga scripts, short stories, novels and blog posts.

**Tertiary: commissioned artists.** They draw manga panels from the writers' panel breakdowns, shot notes and character sheets.

## Product Purpose

Scribes is a shared home for a small group of writers. It publishes their work in several formats:
- manga (story → pages → panels),
- prose (short stories, novels in chapters),
- posts (blog posts).

It exists so writing can be read comfortably in the browser and shared by link. Success means a reader finishes the piece without friction and wants the next one.

## Positioning

Scribes is a small writers' collective, not a platform or a feed. Each work can carry its own colour world inside one consistent library.

For manga, the lettering (dialogue, captions, SFX) stays editable text over the art, so a script edit never needs a redraw. The same data drives both the draft (storyboard) view and the finished view.

## Operating Context

- **Manga.** The writer drafts a script (Markdown) and a panel breakdown (`works/<slug>/work.js`). An artist delivers images into `works/<slug>/art/`.
- **Prose and posts.** The writer adds chapters or a post body as Markdown text inside `works/<slug>/work.js`.
- **Readers.** They browse the library (`index.html`) and read in the reader (`reader.html?work=<slug>`), which switches layout by format.
- **Drafts.** Works may be published while still in progress. A manga with no art yet shows storyboard panels.

## Capabilities and Constraints

- **Stack.** Static HTML/CSS/JS with no build step. It must keep working when opened from disk (`file://`), so content loads through `<script>` files, not `fetch()` or ES modules.
- **Hosting.** GitHub Pages.
- **Manga reader.**
  - A full printed sheet on desktop and in print.
  - On phones, one panel per row.
  - Keyboard paging. Artists and writers can add `&notes` to the address for a Notes toggle that reveals the artist's brief (shot notes, speakers, character design notes).
- **Prose reader.** Chapters with a comfortable reading measure.
- **Library.** Lists works of every format, with writer bylines.
- **Undecided.**
  - Writer profile pages.
  - Tags and series.
  - RSS.
  - Whether draft works stay publicly listed.

## Brand Commitments

- The name is "Scribes".
- The site must not read as a single-genre or BL-only site. BL manga is one work among many future formats and genres.
- Each work may bring its own palette. A Little Closer uses bottle green against rust.

## Evidence on Hand

- Work 1: **A Little Closer** (もう少し近くへ), a manga in draft about Dev and Kiran.
  - Script: `works/dev-and-kiran/script.md`.
  - Scene 1 has a 12-panel storyboard.
  - There is no art yet.
- No prose works, blog posts or other writers exist on the site yet. Don't fabricate any; templates in `works/_template*` are labelled workshop examples.
- There are no reviews, reader counts or press.

## Product Principles

1. The work leads. Chrome, tools and notes recede while someone reads.
2. Format-neutral library, format-specific reading. Each format gets a reader built for it.
3. Words stay editable. Lettering is never baked into art.
4. Shipping drafts is fine, as long as a draft reads honestly as a draft, in reader language and without spoilers.
5. No build step. Anyone can open it from disk or GitHub Pages.

## Accessibility & Inclusion

- Dialogue and prose are real text, readable by screen readers and translatable.
- Speakers are announced.
- Every panel carries a description.
- Body text is at least 16px on phones.
- Reduced-motion preferences are respected.
