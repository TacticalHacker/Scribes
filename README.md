# Scribes

Short BL manga, panel by panel. A static site with no build step: a shelf of stories (`index.html`) and a page-by-page reader (`reader.html`).

## Viewing

Double-click `index.html`. It works straight from disk.

Or serve it with `python3 -m http.server 8000` from this folder, then open <http://localhost:8000>.

Fonts come from Google Fonts. Offline, the page falls back to system fonts.

## Layout

```
index.html                 the shelf
reader.html                the reader (reader.html?story=<slug>)
assets/css/scribes.css     all styles: shelf, reader, panels, bubbles, SFX
assets/js/scribes.js       the renderer (data → pages)
stories/catalog.js         which stories appear on the shelf, in order
stories/<slug>/story.js    one story's pages, panels and dialogue
stories/<slug>/script.md   the written script it's adapted from
stories/<slug>/art/        panel art
stories/_template/         the panel kit: copy this to start a story
```

## Adding a story

1. Copy `stories/_template/` to `stories/<slug>/`, using lowercase letters and dashes.
2. In the new `story.js`, set `slug` to the folder name.
3. Add `'<slug>'` to `stories/catalog.js`.

## Adding art

Drop images into `stories/<slug>/art/`, then add `art: 'art/<file>'` to the panel.

Don't letter the art. Dialogue, captions and SFX stay as live text on top of the image, so you can edit the words without redrawing anything. Use `focus: '50% 30%'` to pick which part of the image survives cropping.

## Story fields

| Field | Meaning |
| --- | --- |
| `slug` | Folder name. Required. |
| `title`, `kicker`, `blurb` | Shown on the shelf card and the reader header. |
| `status` | `draft`, `in-progress` or `complete`. |
| `direction` | `ltr` (default) or `rtl`. `rtl` flips panel order and arrow keys. |
| `palette` | `[c1, c2]`: cover colours. `c2` is also the reader accent. |
| `cover` | An optional cover image, relative to the story folder. Otherwise a cover is generated. |
| `pages` | See below. |
| `next` | An optional end card: `{ title, text }`. |
| `characters` | Cast cards: `{ name, role, summary, look, acting, swatches: [{ name, hex }] }`. |
| `notes` | Free notes: `{ title, text: [paragraphs] }`. |

### Page

`{ title?, cols = 6, rows = 4, panels: [...] }`

A page is a grid on a 1 : 1.414 sheet, the B5/A-series manga proportion. `title` prints above the page, which suits scene breaks.

### Panel

| Field | Meaning |
| --- | --- |
| `grid: [col, row, w, h]` | Exact placement in grid cells, 1-based. |
| `w`, `h` | Alternative to `grid`: column and row spans in auto-flow order. |
| `shot` | Note to the artist. It shows on empty panels, and on drawn panels under the **Notes** toggle. |
| `art`, `alt`, `focus` | Image path, alt text, and crop focus. |
| `frame` | `default`, `heavy` (thick border), `dark` (ink-black panel) or `none` (borderless). |
| `bubbles` | See below. |
| `sfx` | See below. |

### Bubble

`{ kind, text, who?, at, tail?, w?, rotate? }`

- `kind`: `speech` (the default), `thought`, `shout`, `whisper` or `narration`.
- `who`: the speaker's name. It's shown only under **Notes**, which helps when you're checking a draft.
- `at`: a named spot or `[x, y]`.
  - Named spots: `top-left`, `top`, `top-right`, `left`, `center`, `right`, `bottom-left`, `bottom`, `bottom-right`.
  - With `[x, y]`, each number runs from 0 to 100. 0 pins the bubble's left (or top) edge, 100 its right (or bottom) edge, and 50 centres it. Values beyond that range break the frame.
- `tail`: `b`, `bl`, `br` (points down), `t`, `tl`, `tr` (points up) or `none`. By default the tail points down for bubbles in the top half and up for the bottom half.
- `w`: width as a % of the panel. Use it in narrow panels.
- `text`: use `\n` for a manual line break.

### SFX

`{ text, at, size = 6, rotate = -8, color? }`

`size` is a percentage of the page width.

## Reader keys

- `J`/`K` or `←`/`→`: turn pages. Reversed for `rtl` stories.
- `N`: toggle notes.
