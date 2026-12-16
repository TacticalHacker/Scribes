/*
 * Manga kit: a copy-and-edit starting point for a new manga.
 *
 *   1. Copy this folder to works/<your-slug>/  (lowercase, dashes)
 *   2. Change `slug` below to match the folder name
 *   3. Add '<your-slug>' to works/catalog.js
 *
 * View it at reader.html?work=_kit-manga&notes   (&notes shows the artist's brief)
 */
Scribes.work({
  slug: '_kit-manga',               // must match the folder name
  format: 'manga',
  title: 'Manga kit',
  writer: 'Scribes',                // byline shown on the cover and ticket
  published: '2026-12-16',          // YYYY-MM-DD; the newest work leads the library
  blurb: 'Every panel, bubble and sound-effect option a Scribes manga can use, on two pages.',
  status: 'ongoing',                // 'ongoing' | 'complete'
  direction: 'ltr',                 // 'ltr' (western) or 'rtl' (traditional manga)
  palette: ['#2f5a45', '#b4532a'],  // the work's own two colours (shown in the cover roundel)
  // cover: 'art/cover.jpg',        // optional; path is relative to this folder
  // sharePage: true,               // the Copy link button shares index.html in this folder (copy it from the kit)

  pages: [
    {
      title: 'Page layouts & frames',
      cols: 6,                      // grid columns (default 6)
      rows: 4,                      // grid rows (default 4)
      panels: [
        {
          // grid: [column, row, width, height] in grid cells, 1-based.
          grid: [1, 1, 6, 1],
          shot: 'Wide establishing shot. "shot" is the note to the artist; it shows on empty panels and in the artist view.',
          bubbles: [
            { kind: 'narration', text: 'Narration: a square caption box. No tail.', at: 'top-left' },
          ],
        },
        {
          grid: [1, 2, 3, 2],
          shot: 'Tall panel spanning two rows.',
          bubbles: [
            { kind: 'speech', who: 'A', text: 'Speech. The tail points toward the speaker.', at: 'top-left', tail: 'bl', w: 80 },
            { kind: 'speech', who: 'B', text: 'Bottom bubbles point up.', at: 'bottom-right', tail: 'tr', w: 70 },
          ],
        },
        {
          grid: [4, 2, 3, 1],
          frame: 'heavy',
          shot: 'frame: "heavy" for a hard beat.',
          bubbles: [{ kind: 'shout', who: 'A', text: 'Shout!', at: 'top-right' }],
          sfx: [{ text: 'BAM', at: [6, 45], size: 9, rotate: -10 }],
        },
        {
          grid: [4, 3, 3, 1],
          frame: 'dark',
          shot: 'frame: "dark" for night, memory or mood.',
          bubbles: [{ kind: 'narration', text: 'Captions flip to light on dark panels.', at: 'top-right', w: 70 }],
        },
        {
          grid: [1, 4, 2, 1],
          frame: 'none',
          shot: 'frame: "none". A borderless, floating beat.',
          bubbles: [{ kind: 'whisper', who: 'B', text: 'whisper…', at: 'top', tail: 'b', w: 80 }],
        },
        {
          grid: [3, 4, 4, 1],
          shot: 'Thought bubbles trail dots instead of a wedge. Loud SFX shout; quiet: true letters ambient sound softly.',
          bubbles: [{ kind: 'thought', who: 'A', text: 'A thought bubble.', at: [30, 0], tail: 'bl' }],
          sfx: [
            { text: 'thump\nthump', at: [92, 30], size: 4.5, rotate: 6, color: '#b4532a' },
            { text: 'tick… tick…', at: [8, 62], size: 4, quiet: true }, // quiet: soft ambient lettering
          ],
        },
      ],
    },
    {
      title: 'Auto-flow layout & art',
      rows: 3,
      panels: [
        // Without `grid`, panels flow in order. w = columns spanned (of 6), h = rows spanned.
        { w: 4, h: 1, shot: 'w: 4 — no grid coordinates needed.' },
        { w: 2, h: 2, shot: 'w: 2, h: 2' },
        { w: 2, h: 1, shot: 'w: 2' },
        { w: 2, h: 1, shot: 'w: 2' },
        {
          w: 6, h: 1,
          // art: 'art/p2-5.jpg',   // relative to this folder; jpg / png / webp
          // alt: 'Describe the art for screen readers',
          // focus: '50% 30%',      // which part of the image to keep when cropping
          // Phones show one panel per row. If lettering covers a face there, move it for phones only:
          // phone: { ar: 1.2, head: 12 },   // taller panel; `head` = % of room left above the art
          // and on a bubble: phone: { at: [0, 100], w: 70, tail: 'tr' }
          shot: 'Once art exists, add art: "art/file.jpg". Bubbles stay as live text on top, so the art never has lettering baked in.',
          bubbles: [
            { kind: 'speech', text: 'at: [x, y] takes numbers 0–100.\nUse \\n for a line break.', at: [50, 0], tail: 'b' },
          ],
        },
      ],
    },
  ],

  next: { title: 'What comes next', text: 'Optional: the title and a line about the next part, shown on the "To be continued" card.' },

  characters: [
    {
      name: 'A',
      role: 'Lead',
      summary: 'One spoiler-free line readers see.',
      // Everything below is the artist's brief, shown only with Notes on.
      look: 'Height, hair, face, wardrobe.',
      acting: 'How they move and react.',
      swatches: [{ name: 'Jacket', hex: '#2f5a45' }, { name: 'Shirt', hex: '#efe6d2' }],
    },
  ],
  // Shown only with Notes on. Spoilers are fine here.
  artistNotes: [{ title: 'Setting', text: ['Any free-form notes for the artist: setting, palette, references.'] }],
});
