# Scribes

A small writers' collective's library. Scribes publishes manga, short stories, novels and blog posts, each with a reader built for its format.

It's a static site with no build step. Fonts are self-hosted, so it also works offline.

## Viewing

Double-click `index.html`. It works straight from disk.

Or serve it with `python3 -m http.server 8000` from this folder, then open <http://localhost:8000>.

Hosting is GitHub Pages: push the repo and enable Pages on the main branch. Nothing needs building.

## How it's organised

```
index.html                the library (newest work leads; filter by format)
reader.html               the reader: reader.html?work=<slug>  (novels: &ch=<n>)
assets/css/scribes.css    all styles
assets/css/fonts.css      self-hosted font faces (assets/fonts/)
assets/js/scribes.js      shared code: loading, covers, tickets, manga + prose renderers
works/catalog.js          which works appear in the library
works/<slug>/work.js      one work: its facts and its content
works/<slug>/art/         manga panel art
works/_kit-manga|_kit-prose|_kit-post/   copy-and-edit starting points
```

## Formats and the band law

Every work is a paperback in the library, and its band colour tells readers the format:

| Format | `format` | Band |
| --- | --- | --- |
| Manga | `manga` | cerise |
| Short story | `story` | orange |
| Novel | `novel` | green |
| Blog post | `post` | blue |

## Adding a work

1. Copy the matching kit (`works/_kit-manga`, `_kit-prose` or `_kit-post`) to `works/<slug>/`, using lowercase letters and dashes.
2. In `work.js`, set `slug` to the folder name and fill in:
   - `title`
   - `writer`
   - `published` (`YYYY-MM-DD`)
   - `blurb`
   - `status` (`ongoing` or `complete`)
   - optionally `palette`: the work's two colours, which show in the cover roundel
   - optionally `subtitle` and `subtitleLang`: a second title line, such as the title in its original language (`subtitle: 'もう少し近くへ', subtitleLang: 'ja'`). It shows under the title on the cover and in the headings.
3. Add `'<slug>'` to `works/catalog.js`.
4. So a shared link shows a title and picture, copy `works/_kit-manga/index.html` into the folder, edit its tags, add a 1200×630 `share.jpg` without spoilers, and set `sharePage: true` in `work.js`. The reader's **Copy link** button then shares that page.

The newest work by `published` date leads the library page.

Japanese subtitles are set in Shippori Mincho, self-hosted as a tiny file that holds only the characters in use. A new Japanese subtitle still shows (in the reader's system mincho) but won't match exactly until the font is re-subset: download it from Google Fonts with `&text=` set to every character in use, save it as `assets/fonts/shippori-mincho-500-subset.woff2`, and update the `unicode-range` in `assets/css/fonts.css`.

### Prose: stories, novels, posts

Write the text as Markdown inside `String.raw` backticks. A novel has several `chapters`, a story usually one, and a post has a single `body`.

| Markdown | Result |
| --- | --- |
| blank line | new paragraph |
| `*italic*` or `_italic_` | italics |
| `**bold**` | bold |
| `[text](url)` | link |
| `# Heading` / `## Subheading` | headings |
| `> quote` | quotation |
| `- item` | list item |
| `***` on its own line | scene break |

Don't use the backtick character inside the text.

### Manga

Each manga has `pages`, and each page has `panels`:

| Panel field | Meaning |
| --- | --- |
| `grid: [col, row, w, h]` | Placement on a 6×4 grid by default. Set `cols` and `rows` on the page to change it. |
| `shot` | What the panel shows, written for the artist. Readers see it only on storyboard panels. |
| `art`, `alt`, `focus` | The image, its description for screen readers (write what is visible; `shot` is not used for this), and the crop focus. |
| `phone` | Optional, phones only: `{ ar, focus, head }`. `ar` reshapes the panel (lower is taller); `head` leaves that % above the art for lettering (close-ups with a `backdrop`). |
| `frame` | `default`, `heavy`, `dark` or `none`. |
| `backdrop`, `backdropFocus` | Optional. A setting image (e.g. `art/setting/cafe.webp`) shown as a soft, blurred wall behind art drawn on plain paper, so close-ups sit inside the scene. `backdropFocus` picks which part of it shows (`'6% 50%'`). Pick a light area; the art is multiplied over it and the art file isn't changed. |
| `bubbles` | `{ kind, who, text, at, tail, w, wMin, phone }`. Kinds: `speech`, `thought`, `shout`, `whisper`, `narration`. `wMin` sets the narrowest width on phones (default 52%). `phone: { at, w, tail }` places the bubble separately on phones, at exactly that width. |
| `sfx` | `{ text, at, size, rotate, color, quiet }`. Set `quiet: true` for soft ambient sounds. |

Lettering stays live text over the art. Never bake words into images.

On phones, panels stack one per row and keep their printed shape unless `phone` says otherwise. Lettering is a fixed 15px there, so check each panel at 320–430px wide: faces clear, bubbles not touching, tails on the speaker.

`characters[].summary` is what readers see. These fields are the artist's brief. Readers never see them. Artists and writers open the work with `&notes` on the address (`reader.html?work=dev-and-kiran&notes`), which shows them and adds a **Notes** toggle:
- `look`, `acting`, `swatches`, `role`
- `artistNotes`

Spoilers are fine there. This keeps them out of a reader's way; it doesn't keep them secret, since `work.js` is public.

## Reader keys

These work on manga pages:

- `J`/`K` or `←`/`→`: turn pages. Reversed for `direction: 'rtl'`.
- `N`: Notes (artist view only).

## Design

The library uses a colour-band paperback imprint look. See DESIGN.md for the design system and PRODUCT.md for who the site is for.
