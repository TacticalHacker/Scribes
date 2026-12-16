/*
 * A Little Closer (もう少し近くへ): a manga by babua, about Dev and Kiran.
 * The source script is script.md in this folder. Dialogue here is taken from it word for word.
 * Art goes in art/ and is referenced as art: 'art/<file>' on a panel.
 *
 * Both scenes are drawn: every panel has art. Art: art/cast/ (characters), art/setting/ (café, props), art/hands/, art/panels/ (two-shots).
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
          art: 'art/setting/cafe.webp',
          focus: '38% 50%',
          shot: 'Establishing. Rainy café after closing, warm light, chairs up on tables. Kiran alone at the counter, Dev behind it with a cloth.',
          bubbles: [{ kind: 'narration', text: 'Closing time.', at: 'top-left' }],
          sfx: [{ text: 'tap tap tap', at: [96, 40], size: 4, rotate: -4, quiet: true }],
        },
        {
          grid: [1, 2, 3, 1],
          art: 'art/hands/teacup.webp',
          focus: '50% 60%',
          shot: 'Close-up: the cup between them. Kiran\'s fingers turning the untouched tea in slow circles.',
        },
        {
          grid: [4, 2, 3, 1],
          art: 'art/cast/kiran-tired.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '46% 50%',
          focus: '50% 0%',
          shot: 'Kiran, chin low, tired eyes, not looking up.',
          bubbles: [
            { who: 'Kiran', text: 'I told my boss I can\'t keep working nights.', at: 'top-left', tail: 'bl', w: 47, wMin: 42 },
            { who: 'Kiran', text: 'He asked if I\'d tried going to bed earlier.', at: 'top-right', tail: 'br', w: 41, wMin: 42 },
          ],
        },
        {
          grid: [1, 3, 3, 1],
          art: 'art/panels/p1-4-cloth.webp',
          focus: '50% 30%',
          shot: 'Dev puts down the cloth, already in fix-it mode. Hands busy.',
          bubbles: [{ who: 'Dev', text: 'I could make you a list of things to say to him.', at: 'top-right', tail: 'bl', w: 50 }],
        },
        {
          grid: [4, 3, 3, 1],
          art: 'art/cast/kiran-smirk.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '46% 50%',
          focus: '50% 0%',
          shot: 'Kiran, one raised eyebrow.',
          bubbles: [{ who: 'Kiran', text: 'If you make me a list, I\'ll put it in your tip jar and leave.', at: 'top-right', tail: 'bl', w: 72 }],
        },
        {
          grid: [1, 4, 6, 1],
          art: 'art/panels/p1-6-stool.webp',
          focus: '50% 0%',
          shot: 'Dev pulls up a stool on the customer side and sits. Level with Kiran now.',
          bubbles: [
            { who: 'Dev', text: 'Okay.', at: [4, 0], tail: 'br' },
            { who: 'Dev', text: 'What did you want him to say?', at: [2, 58], tail: 'tr', w: 24 },
          ],
        },
      ],
    },
    {
      rows: 4,
      panels: [
        {
          grid: [1, 1, 6, 1],
          art: 'art/panels/p2-1-still-cup.webp',
          focus: '50% 45%',
          shot: 'Kiran\'s hand stops. The teacup goes still. His shoulders drop.',
          bubbles: [{ who: 'Kiran', text: 'That he could tell I was tired.', at: 'top-right', w: 34 }],
        },
        {
          grid: [1, 2, 4, 1],
          art: 'art/cast/dev-smiling.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '6% 50%',
          focus: '50% 38%',
          shot: 'Dev, small smile, watching him.',
          bubbles: [
            { who: 'Dev', text: 'I can tell.', at: 'top-left' },
            { who: 'Dev', text: 'You haven\'t made fun of my playlist once tonight.', at: [0, 100], tail: 'br', w: 31, wMin: 38 },
          ],
        },
        {
          grid: [5, 2, 2, 1],
          art: 'art/cast/kiran-laughing.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '46% 50%',
          focus: '50% 30%',
          shot: 'Kiran laughs, eyes closed.',
          sfx: [{ text: 'ha', at: [80, 20], size: 6, rotate: -12 }],
        },
        {
          grid: [1, 3, 3, 1],
          frame: 'none',
          art: 'art/panels/p2-4-quiet-beat.webp',
          focus: '50% 30%',
          shot: 'Quiet beat. Both sitting, the fridge humming behind them.',
          bubbles: [{ kind: 'narration', text: 'For a minute they just sat there.', at: 'top-left', w: 46 }],
          sfx: [{ text: 'hmmmmm', at: [92, 42], size: 3.4, rotate: 0, quiet: true }],
        },
        {
          grid: [4, 3, 3, 1],
          art: 'art/hands/open-palm.webp',
          focus: '50% 55%',
          shot: 'Dev\'s open hand, palm up on the counter beside the cup.',
          bubbles: [{ who: 'Dev', text: 'This isn\'t advice.', at: 'top-right', w: 56 }],
        },
        {
          grid: [1, 4, 6, 1],
          art: 'art/hands/taking-hand.webp',
          focus: '50% 55%',
          shot: 'Kiran reaching for Dev\'s hand, taking it.',
          bubbles: [
            { who: 'Kiran', text: 'Good.', at: [8, 0], tail: 'bl' },
            { who: 'Kiran', text: 'Your advice would\'ve taken another three months.', at: [100, 30], tail: 'bl', w: 30 },
          ],
        },
      ],
    },
    {
      title: 'Scene 2 · A little closer',
      rows: 4,
      panels: [
        {
          grid: [1, 1, 4, 1],
          art: 'art/hands/knuckles.webp',
          focus: '50% 55%',
          shot: 'Close-up on the counter: Kiran\'s thumb rubbing over Dev\'s knuckles, the cup pushed aside.',
          bubbles: [{ who: 'Kiran', text: 'You can come a little closer, you know.', at: 'top-left', w: 62 }],
        },
        {
          grid: [5, 1, 2, 1],
          art: 'art/cast/dev-startled.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '6% 50%',
          focus: '50% 35%',
          shot: 'Dev, caught off guard: eyes wide, ears going red. (Sheet: Startled.)',
        },
        {
          grid: [1, 2, 4, 2],
          frame: 'heavy',
          art: 'art/panels/p3-3-shoots-up.webp',
          focus: '35% 50%',
          shot: 'Dev shoots up off the stool so fast it scrapes back across the floor. Motion lines, the stool skidding.',
          sfx: [{ text: 'SKRRRT', at: [10, 88], size: 7, rotate: -8 }],
        },
        {
          grid: [5, 2, 2, 1],
          art: 'art/cast/kiran-smirk.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '46% 50%',
          focus: '50% 30%',
          shot: 'Kiran, deadpan, one raised eyebrow. (Sheet: Knowing Smirk.)',
          bubbles: [{ who: 'Kiran', text: 'Very smooth.', at: 'top-right', tail: 'bl' }],
        },
        {
          grid: [5, 3, 2, 1],
          art: 'art/cast/dev-flustered.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '6% 50%',
          focus: '50% 35%',
          shot: 'Dev standing, looking away, fussing with an apron tie.',
          bubbles: [{ who: 'Dev', text: 'I had a whole speech planned.', at: 'bottom-left', tail: 'tr', w: 74 }],
        },
        {
          grid: [1, 4, 6, 1],
          art: 'art/panels/p3-6-two-shot.webp',
          focus: '50% 35%',
          shot: 'Two-shot across the counter: Kiran seated, looking up; Dev standing over him, still red.',
          bubbles: [
            { who: 'Kiran', text: 'What happened to it?', at: [100, 0], tail: 'bl' },
            { who: 'Dev', text: 'You looked at me like that.', at: [2, 62], tail: 'tr', w: 22 },
          ],
        },
      ],
    },
    {
      rows: 4,
      panels: [
        {
          grid: [1, 1, 6, 1],
          art: 'art/cast/kiran-intent.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '46% 50%',
          focus: '50% 42%',
          shot: 'Kiran\'s smile softens. Shoulders loose, looking up at Dev. (Sheet: Unapologetic / Intent.)',
          bubbles: [{ who: 'Kiran', text: 'Then ask me the thing you actually want to ask.', at: 'bottom-left', tail: 'tr', w: 30 }],
        },
        {
          grid: [1, 2, 3, 1],
          art: 'art/cast/dev-asking.webp',
          backdrop: 'art/setting/cafe.webp', backdropFocus: '6% 50%',
          focus: '50% 35%',
          shot: 'Dev, head slightly lowered, holding steady eye contact. (Sheet: Earnest / Asking.)',
          bubbles: [{ who: 'Dev', text: 'Can I kiss you?', at: 'top-left' }],
        },
        {
          grid: [4, 2, 3, 1],
          art: 'art/panels/p4-3-leaning-in.webp',
          focus: '50% 30%',
          shot: 'Kiran, small smile, already leaning in.',
          bubbles: [
            { who: 'Kiran', text: 'Yes.', at: [50, 0], tail: 'br' },
            { who: 'Kiran', text: 'And if you\'re still thinking about the speech, make it two.', at: 'bottom-left', tail: 'tr', w: 52 },
          ],
        },
        {
          grid: [1, 3, 3, 1],
          art: 'art/panels/p4-4-first-kiss.webp',
          focus: '50% 30%',
          shot: 'The first kiss, in profile over the counter. Soft and careful, eyes closed.',
          bubbles: [{ kind: 'narration', text: 'The first kiss was soft enough to be a question.', at: 'top-left', w: 70 }],
        },
        {
          grid: [4, 3, 3, 1],
          art: 'art/hands/spoon.webp',
          focus: '50% 50%',
          shot: 'The second kiss, deeper. Close on Kiran\'s hand reaching back for the counter edge, knocking the spoon off.',
          bubbles: [{ kind: 'narration', text: 'The second had Kiran reaching behind him for the counter and knocking his spoon to the floor.', at: 'top-right', w: 80 }],
          sfx: [{ text: 'clatter', at: [70, 58], size: 6, rotate: 10 }],
        },
        {
          grid: [1, 4, 6, 1],
          art: 'art/panels/p4-6-spoon-floor.webp',
          focus: '50% 85%',
          shot: 'Low angle: the spoon on the floor by the stool legs, their feet close together above it.',
          bubbles: [{ kind: 'narration', text: 'Neither of them went to pick it up.', at: 'top-left', w: 44 }],
        },
      ],
    },
    {
      rows: 4,
      panels: [
        {
          grid: [1, 1, 6, 1],
          art: 'art/panels/p5-1-phone.webp',
          focus: '50% 55%',
          shot: 'Dev\'s phone on the counter lights up as a song starts.',
          bubbles: [{ kind: 'narration', text: 'A song came on.', at: 'top-left' }],
          sfx: [{ text: '♪ ♫', at: [80, 45], size: 6, rotate: -6, quiet: true }],
        },
        {
          grid: [1, 2, 3, 1],
          art: 'art/panels/p5-2-reaching.webp',
          focus: '50% 40%',
          shot: 'Dev half-turns away, reaching for the phone to turn it off.',
        },
        {
          grid: [4, 2, 3, 1],
          art: 'art/hands/wrist.webp',
          focus: '50% 55%',
          shot: 'Close on Kiran\'s hand catching Dev\'s wrist.',
          bubbles: [{ who: 'Kiran', text: 'Leave it.', at: 'top-right', tail: 'bl' }],
        },
        {
          grid: [1, 3, 6, 2],
          art: 'art/cast/counter.webp',
          focus: '50% 40%',
          shot: 'Final panel: Kiran pulls Dev back by the apron strings, close, grinning; Dev flustered and giving in. (Reference: the counter scene on the design sheet.)',
          bubbles: [{ who: 'Kiran', text: 'I can make fun of your playlist tomorrow.', at: [50, 0], tail: 'br', w: 28 }],
        },
      ],
    },
  ],

  characters: [
    {
      name: 'Dev',
      role: 'Uke',
      // portrait shows to readers; look, acting, swatches, expressions and role are the artist's brief (Notes on).
      portrait: 'art/cast/dev.webp',
      summary: 'The café guy who has a plan for everything except Kiran.',
      look: 'Late twenties, Japanese-Indian, 185 cm. Tall, athletic and broad-shouldered, sharp jaw, neat black side part. Cream shirt with rolled sleeves, bottle-green apron with long ties, black trousers, brown shoes.',
      acting: 'Keep his hands busy when he\'s nervous: the cloth, the apron ties. When he asks to kiss Kiran, let him hold eye contact.',
      swatches: [
        { name: 'Shirt', hex: '#efe6d2' },
        { name: 'Apron', hex: '#2f5a45' },
        { name: 'Hair', hex: '#1d1b1a' },
      ],
      expressions: [
        { name: 'Focused', art: 'art/cast/dev-focused.webp' },
        { name: 'Flustered', art: 'art/cast/dev-flustered.webp' },
        { name: 'Earnest / asking', art: 'art/cast/dev-asking.webp' },
        { name: 'Softly smiling', art: 'art/cast/dev-smiling.webp' },
        { name: 'Startled', art: 'art/cast/dev-startled.webp' },
      ],
    },
    {
      name: 'Kiran',
      role: 'Seme',
      portrait: 'art/cast/kiran.webp',
      summary: 'Tired from working nights, still sharp enough to roast the playlist.',
      look: 'Late twenties, Indian, 175 cm. Compact, muscular and broad-chested, thick wavy dark curls, heavy brows, strong jaw, light stubble. Rust overshirt over a plum tee, dark jeans cuffed once, grey boots.',
      acting: 'One raised eyebrow when he teases. When he feels heard, his shoulders drop and the teacup goes still.',
      expressions: [
        { name: 'Knowing smirk', art: 'art/cast/kiran-smirk.webp' },
        { name: 'Tired', art: 'art/cast/kiran-tired.webp' },
        { name: 'Intent', art: 'art/cast/kiran-intent.webp' },
        { name: 'Laughing', art: 'art/cast/kiran-laughing.webp' },
      ],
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
      title: 'Design sheet',
      image: 'art/cast/design-sheet.webp',
      alt: 'The Dev and Kiran character design sheet: full figures, expressions, height lineup and the counter scene.',
      text: 'The final character designs. Match faces, builds and wardrobe to this sheet.',
    },
    {
      title: 'Setting and props',
      image: 'art/setting/cafe-sheet.webp',
      alt: 'The café after closing, with the teacup, teaspoon, phone and stool designs.',
      text: 'The café after closing and the props that recur: the leaf-motif teacup, the teaspoon, Dev\'s phone and the round stools.',
    },
    {
      title: 'Their dynamic',
      image: 'art/cast/counter.webp',
      alt: 'Kiran leaning on the counter, idly catching Dev\'s apron tie while Dev blushes and looks away.',
      text: [
        'Dev asks for the kiss. Kiran pulls him back by the apron strings and makes him forget the speech he had planned. Let the taller one blush.',
        'The contrast is in how they flirt: Dev thinks through every word; Kiran pulls him closer.',
      ],
    },
    {
      title: 'Colour manga notes',
      text: [
        'Silhouettes: both strong, Dev tall and athletic, Kiran compact, muscular and broad-chested, as on the design sheet. Faces should tell them apart even in black and white.',
        'Setting: the warm, rainy café after closing, with the green-and-rust wardrobe contrast.',
        'Opening panels: start with the cup between them. End the first scene on Dev\'s open hand and Kiran reaching for it.',
        'Continuation panels: let the stool scrape, the spoon clatter and the song do some of the talking. Close on Kiran pulling Dev back by the apron strings and saving the playlist joke for tomorrow.',
      ],
    },
  ],
});
