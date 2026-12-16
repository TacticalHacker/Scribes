/*
 * A Little Closer (もう少し近くへ): a manga by babua, about Dev and Kiran.
 * The source script is script.md in this folder. Dialogue here is taken from it word for word.
 * Art goes in art/ and is referenced as art: 'art/<file>' on a panel.
 *
 * Scene 1 is storyboarded (no art yet). Scene 2 is written but not storyboarded.
 */
Scribes.work({
  slug: 'dev-and-kiran',
  format: 'manga',
  title: 'A Little Closer',
  subtitle: 'もう少し近くへ',
  subtitleLang: 'ja',
  writer: 'babua',
  published: '2026-12-16',
  blurb: 'Closing time at the café. Kiran is tired of being managed; Dev has a plan for everything except Kiran.',
  status: 'ongoing',
  direction: 'ltr',
  palette: ['#2f5a45', '#b4532a'], // bottle-green apron, rust overshirt

  pages: [
    {
      title: 'Scene 1 · Closing time',
      rows: 4,
      panels: [
        {
          grid: [1, 1, 6, 1],
          shot: 'Establishing. Rainy café after closing, warm light, chairs up on tables. Kiran alone at the counter, Dev behind it with a cloth.',
          bubbles: [{ kind: 'narration', text: 'Closing time.', at: 'top-left' }],
          sfx: [{ text: 'tap tap tap', at: [96, 40], size: 4, rotate: -4, quiet: true }],
        },
        {
          grid: [1, 2, 3, 1],
          shot: 'Close-up: the cup between them. Kiran\'s fingers turning the untouched tea in slow circles.',
        },
        {
          grid: [4, 2, 3, 1],
          shot: 'Kiran, chin low, tired eyes, not looking up.',
          bubbles: [
            { who: 'Kiran', text: 'I told my boss I can\'t keep working nights.', at: 'top-left', w: 74 },
            { who: 'Kiran', text: 'He asked if I\'d tried going to bed earlier.', at: [100, 40], tail: 'b', w: 66 },
          ],
        },
        {
          grid: [1, 3, 3, 1],
          shot: 'Dev puts down the cloth, already in fix-it mode. Hands busy.',
          bubbles: [{ who: 'Dev', text: 'I could make you a list of things to say to him.', at: 'top-left', w: 68 }],
        },
        {
          grid: [4, 3, 3, 1],
          shot: 'Kiran, one raised eyebrow.',
          bubbles: [{ who: 'Kiran', text: 'If you make me a list, I\'ll put it in your tip jar and leave.', at: 'top-right', tail: 'bl', w: 72 }],
        },
        {
          grid: [1, 4, 6, 1],
          shot: 'Dev pulls up a stool on the customer side and sits. Level with Kiran now.',
          bubbles: [
            { who: 'Dev', text: 'Okay.', at: [8, 0], tail: 'bl' },
            { who: 'Dev', text: 'What did you want him to say?', at: [100, 30], tail: 'bl', w: 30 },
          ],
        },
      ],
    },
    {
      rows: 4,
      panels: [
        {
          grid: [1, 1, 6, 1],
          shot: 'Kiran\'s hand stops. The teacup goes still. His shoulders drop.',
          bubbles: [{ who: 'Kiran', text: 'That he could tell I was tired.', at: 'top-right', w: 34 }],
        },
        {
          grid: [1, 2, 4, 1],
          shot: 'Dev, small smile, watching him.',
          bubbles: [
            { who: 'Dev', text: 'I can tell.', at: 'top-left' },
            { who: 'Dev', text: 'You haven\'t made fun of my playlist once tonight.', at: [100, 45], tail: 'bl', w: 50 },
          ],
        },
        {
          grid: [5, 2, 2, 1],
          shot: 'Kiran laughs, eyes closed.',
          sfx: [{ text: 'ha', at: [80, 20], size: 6, rotate: -12 }],
        },
        {
          grid: [1, 3, 3, 1],
          frame: 'none',
          shot: 'Quiet beat. Both sitting, the fridge humming behind them.',
          bubbles: [{ kind: 'narration', text: 'For a minute they just sat there.', at: 'top-left', w: 70 }],
          sfx: [{ text: 'hmmmmm', at: [92, 42], size: 3.4, rotate: 0, quiet: true }],
        },
        {
          grid: [4, 3, 3, 1],
          shot: 'Dev\'s open hand, palm up on the counter beside the cup.',
          bubbles: [{ who: 'Dev', text: 'This isn\'t advice.', at: 'top-right', w: 56 }],
        },
        {
          grid: [1, 4, 6, 1],
          shot: 'Kiran reaching for Dev\'s hand, taking it.',
          bubbles: [
            { who: 'Kiran', text: 'Good.', at: [8, 0], tail: 'bl' },
            { who: 'Kiran', text: 'Your advice would\'ve taken another three months.', at: [100, 30], tail: 'bl', w: 30 },
          ],
        },
      ],
    },
  ],

  next: {
    title: 'Scene 2 · A little closer',
    text: 'The next scene is on its way.',
  },

  characters: [
    {
      name: 'Dev',
      role: 'Uke',
      // look, acting, swatches and role are the artist's brief (Notes on).
      summary: 'The café guy who has a plan for everything except Kiran.',
      look: 'Late twenties. Tall and broad-shouldered, neat black side part, long sharp face. Cream shirt with rolled sleeves, bottle-green apron with long ties.',
      acting: 'Keep his hands busy when he\'s nervous. When he asks to kiss Kiran, let him hold eye contact.',
      swatches: [
        { name: 'Shirt', hex: '#efe6d2' },
        { name: 'Apron', hex: '#2f5a45' },
        { name: 'Hair', hex: '#1d1b1a' },
      ],
    },
    {
      name: 'Kiran',
      role: 'Seme',
      summary: 'Tired from working nights, still sharp enough to roast the playlist.',
      look: 'Late twenties. Shorter and stockier than Dev, dark curls, wider jaw, heavier brows. Rust overshirt over a plum tee, dark jeans.',
      acting: 'One raised eyebrow when he teases. When he feels heard, his shoulders drop and the teacup goes still.',
      swatches: [
        { name: 'Overshirt', hex: '#b4532a' },
        { name: 'Tee', hex: '#5b3150' },
        { name: 'Jeans', hex: '#2b3140' },
      ],
    },
  ],

  // Shown only with Notes on (the artist's brief). May contain spoilers.
  artistNotes: [
    {
      title: 'Their dynamic',
      text: [
        'Dev asks for the kiss. Kiran pulls him back by the apron strings and makes him forget the speech he had planned. Let the taller one blush.',
        'The contrast is in how they flirt: Dev thinks through every word; Kiran pulls him closer.',
      ],
    },
    {
      title: 'Colour manga notes',
      text: [
        'Silhouettes: both strong, Dev taller, Kiran more compact and muscular. Keep shoulders and upper arms a little leaner so neither looks bulky. Faces should tell them apart even in black and white.',
        'Setting: the warm, rainy café after closing, with the green-and-rust wardrobe contrast.',
        'Opening panels: start with the cup between them. End the first scene on Dev\'s open hand and Kiran reaching for it.',
        'Continuation panels: let the stool scrape, the spoon clatter and the song do some of the talking. Close on Kiran pulling Dev back by the apron strings and saving the playlist joke for tomorrow.',
      ],
    },
  ],
});
