/*
 * Post kit: a copy-and-edit starting point for a blog post.
 *
 *   1. Copy this folder to works/<your-slug>/  (lowercase, dashes)
 *   2. Change `slug` to match the folder name
 *   3. Add '<your-slug>' to works/catalog.js
 *
 * Write the post in Markdown between the backticks of String.raw`...`.
 * Do not use the backtick character itself inside the text.
 *
 * View it at reader.html?work=_kit-post
 */
Scribes.work({
  slug: '_kit-post',
  format: 'post',
  title: 'Post kit',
  writer: 'Scribes',
  published: '2026-12-16',          // shown as the post date
  blurb: 'How a blog post looks on Scribes.',
  palette: ['#3a6cc4', '#f2ece2'],

  body: String.raw`
Posts are for news, notes on process, essays and anything that isn't fiction. They use the same Markdown as stories and novels, but paragraphs are spaced apart instead of indented, the way articles are set.

# Headings help long posts

Use one hash mark for a section heading and two for a smaller one.

> Quotations get a rule in the band colour.

- Lists work too.
- Links work: [back to the library](index.html).

The reading time on the ticket is estimated from the length of the post.
`,
});
