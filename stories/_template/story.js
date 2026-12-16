/*
 * Panel kit: a copy-and-edit starting point for a new story.
 *
 *   1. Copy this folder to stories/<your-slug>/  (lowercase, dashes)
 *   2. Change `slug` below to match the folder name
 *   3. Add '<your-slug>' to stories/catalog.js
 *
 * View it at reader.html?story=_template
 */
Scribes.story({
  slug: '_template',                // must match the folder name
  title: 'Panel kit',
  kicker: 'Workshop',               // small line above the title
  blurb: 'Every panel, bubble and SFX option the skeleton supports, on two pages.',
  status: 'draft',                  // 'draft' | 'in-progress' | 'complete'
  direction: 'ltr',                 // 'ltr' (western) or 'rtl' (traditional manga)
  palette: ['#2f5a45', '#b4532a'],  // cover colours; the second is also the reader accent
  // cover: 'art/cover.jpg',        // optional; path is relative to this folder

  pages: [
    {
      title: 'Page layouts & frames',
      cols: 6,                      // grid columns (default 6)
      rows: 4,                      // grid rows (default 4)
      panels: [
        {
          // grid: [column, row, width, height] in grid cells, 1-based.
          grid: [1, 1, 6, 1],
          shot: 'Wide establishing shot. "shot" is the note to the artist; it shows on empty panels and under the Notes toggle.',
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
          shot: 'Thought bubbles trail dots instead of a wedge.',
          bubbles: [{ kind: 'thought', who: 'A', text: 'A thought bubble.', at: [30, 0], tail: 'bl' }],
          sfx: [{ text: 'thump\nthump', at: [92, 30], size: 4.5, rotate: 6, color: '#b4532a' }],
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
          shot: 'Once art exists, add art: "art/file.jpg". Bubbles stay as live text on top, so the art never has lettering baked in.',
          bubbles: [
            { kind: 'speech', text: 'at: [x, y] takes numbers 0–100.\nUse \\n for a line break.', at: [50, 0], tail: 'b' },
          ],
        },
      ],
    },
  ],

  next: { title: 'What comes next', text: 'Optional end card: a teaser or "to be continued".' },

  characters: [
    {
      name: 'A',
      role: 'Lead',
      summary: 'One line on who they are.',
      look: 'Height, hair, face, wardrobe.',
      acting: 'How they move and react.',
      swatches: [{ name: 'Jacket', hex: '#2f5a45' }, { name: 'Shirt', hex: '#efe6d2' }],
    },
  ],
  notes: [{ title: 'Notes', text: ['Any free-form notes: setting, palette, references.'] }],
});
