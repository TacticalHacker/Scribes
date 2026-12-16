/*
 * Prose kit: a copy-and-edit starting point for a short story or a novel.
 *
 *   1. Copy this folder to works/<your-slug>/  (lowercase, dashes)
 *   2. Change `slug` to match the folder name; set `format` to 'story' or 'novel'
 *   3. Add '<your-slug>' to works/catalog.js
 *
 * Write each chapter's text in Markdown between the backticks of String.raw`...`.
 * Do not use the backtick character itself inside the text.
 *
 * View it at reader.html?work=_kit-prose
 */
Scribes.work({
  slug: '_kit-prose',
  format: 'novel',                  // 'story' (usually one chapter) or 'novel' (several)
  title: 'Prose kit',
  writer: 'Scribes',
  published: '2026-12-16',
  blurb: 'How a story or novel looks on Scribes, and the formatting a writer can use.',
  status: 'ongoing',                // 'ongoing' | 'complete'
  palette: ['#2f8a5b', '#f2ece2'],
  next: { title: 'Chapter three', text: 'Optional: shown on the "To be continued" card after the last chapter.' },

  chapters: [
    {
      title: 'Writing a chapter',
      text: String.raw`
This is a paragraph. Leave a blank line between paragraphs. In stories and novels, each new paragraph is indented, the way a printed book sets them, so the page reads like a page.

Use *single asterisks* or _underscores_ for italics, **double asterisks** for bold, and [a link](index.html) in square brackets followed by the address in round brackets.

"Dialogue is just text," she said. "Curly or straight quotes both work."

***

Three asterisks on a line of their own make a scene break: a short rule in the work's band colour. The paragraph after a break is not indented.

> A line starting with a greater-than sign becomes a quotation, set in italics with a band-coloured rule.

- A line starting with a dash
- becomes a list item
`,
    },
    {
      title: 'Headings and chapters',
      text: String.raw`
Each entry in the chapters list becomes its own page with its own address, so readers can share a link to a single chapter. A contents list appears above the text, and links to the previous and next chapter appear below it.

# A heading inside a chapter

One hash mark makes a heading; two make a smaller one. Most fiction will not need them, but essays and long posts often do.

## A smaller heading

The reader remembers which chapter someone was on, so a reader who comes back can pick up where they left off.
`,
    },
  ],
});
