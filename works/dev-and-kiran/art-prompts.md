# Dev & Kiran: image prompts

Prompts for redrawing the Dev & Kiran character design sheet. They follow the structure of a shot-by-shot brief: reference map, format, numbered blocks with exact framing, and a hard constraints list.

**What stays.** The approved sheet (img1) is the design. Keep the style, the wardrobe, the colours, the layout, and how both men look: handsome romance leads, drawn in a clean ink-and-wash manga style.

**What changes.** A traditional artist said the faces give the AI away: they're too symmetrical, and the eyes are the generic "ChatGPT cartoon" kind. So the faces get small, specific refinements, a few percent each, and nothing that reads as a flaw. If a change makes either man less attractive, it has gone too far.

**Generate in pieces.** Faces get worse when they're small. Make each head sheet as its own image first, then the full sheet. Generate without text and add labels afterwards: garbled captions are an AI tell too, and our rule is that lettering is never baked into art.

---

## Shared blocks

Paste these into every prompt.

### REFERENCE MAP

- **img1** = the approved Dev & Kiran sheet. Match each man's face, hair, build, wardrobe and colours to it exactly. This is the same two people, redrawn by a more careful hand.

### FORMAT

- Hand-drawn manga character art, matching img1's style.
- **Ink.** Line weight varies: fuller on the shadow side and under the jaw, thinning to a hairline on lit edges. Lines are confident but not machine-perfect.
- **Colour.** Soft watercolour-style washes, with a little texture and the paper tone showing through. Flat shadow shapes, no airbrushed gradients.
- **Paper.** Warm cream, as in img1.

---

## Face refinements

These are additions to img1's faces, not replacements. "His left" means the viewer's right in a front view. Each refinement appears in every view and every expression.

### Dev

Keep: the sharp jaw, long face, neat black side part, calm handsome look.

- **Eyes.**
  - Keep the shape from img1, but make the two eyes very slightly different: **his right eye a touch narrower**.
  - The upper lid covers the top edge of the iris.
  - Dark-brown irises of normal size, with **one small catchlight**, placed the same in both eyes.
  - Upper lash line: a single tapered ink stroke, heaviest at the outer corner. No eyeliner look.
  - Lower lid: a light, short line under the outer half only.
- **Brows.** Straight and dark. His left brow sits a hair higher than his right.
- **Hair.** The side part, but not salon-perfect: two or three loose strands falling toward his right brow.
- **Mouth.** At rest, his left corner sits very slightly higher than his right.
- **Optional mark.** A tiny mole under his left eye, kept small and subtle.

### Kiran

Keep: the thick wavy dark curls, heavy brows, strong jaw, light stubble shadow, warm knowing look, and the build from img1.

- **Eyes.**
  - Slightly deep-set under the heavy brows, with the upper lid a little hooded.
  - Very dark brown irises of normal size, with **one soft catchlight**, placed the same in both eyes.
  - Upper lash line: a thicker, softer stroke than Dev's.
- **Brows.** **His left brow sits slightly higher, even at rest.** That's the start of his signature raised eyebrow.
- **Smile.** It lifts on **his right side first**. At rest, there's the faintest hint of that lift.
- **Hair.** Curls of uneven size, a little unbrushed, with one curl falling onto his forehead.
- **Stubble.** An even, light shadow, as in img1.

### Telling them apart

The two must read as different people at thumbnail size, and in black and white:

- **Head shape.** Dev's face is longer and narrower. Kiran's is broader, with a wider jaw.
- **Eyes.** Dev's are cleaner and more open. Kiran's are deeper-set under heavier brows.
- **Brows.** Dev's are straight and nearly level. Kiran's are thicker, with the left one higher.
- **Hair.** Dev has a flat side part. Kiran has a cloud of curls.

---

## Prompt 1: Dev head sheet

```
[REFERENCE MAP] [FORMAT] [Dev refinements]

Redraw Dev from img1 as a head sheet, 16:9, cream paper. Six heads in two rows, each one large. No text anywhere.

ROW 1, TURNAROUND, calm neutral expression, collar and apron straps visible: front, three-quarter, profile.

ROW 2, ACTING, the three expressions from img1:
1. Focused. Steady eye contact, relaxed lids, mouth closed.
2. Flustered. Looking away to his right, brows pulled up at the inner ends, a blush across the nose and ears, mouth pressed thin.
3. "Can I kiss you?" Head slightly lowered, eyes up under the brows, direct steady eye contact, lips just parted. Nervous but holding.

Keep his face from img1, with the refinements. The expressions differ in the eyes and brows, not only the mouth.
```

## Prompt 2: Kiran head sheet

```
[REFERENCE MAP] [FORMAT] [Kiran refinements]

Redraw Kiran from img1 as a head sheet, 16:9, cream paper. Six heads in two rows, each one large. No text anywhere.

ROW 1, TURNAROUND, neutral expression with his resting half-raised left brow, rust collar and plum tee visible: front, three-quarter, profile.

ROW 2, ACTING, the three expressions from img1:
1. Knowing smirk. Left brow fully up, eyes locked forward with a dry, confident look, the smile pulling up on his right side.
2. Tired. Heavy lids, jaw resting on his hand, softening.
3. Intent. Looking up with a soft, confident, affectionate gaze.

Keep his face from img1, with the refinements. The expressions differ in the eyes and brows, not only the mouth.
```

## Prompt 3: Full character sheet

```
[REFERENCE MAP] [FORMAT] [Dev refinements] [Kiran refinements]

Redraw the whole of img1 with the same layout:
- Dev full body on the left, with his three expression heads.
- The height lineup and the counter scene in the middle.
- Kiran full body on the right, with his three expression heads.

Leave every text area blank (no title, labels, captions, numbers or arrows); keep the space so labels can be added afterwards. Keep the faint height-chart grid lines.

Keep everything from img1: style, wardrobe, colours, poses, the counter scene with Kiran catching Dev's apron tie. Apply the face refinements to every head.
```

## Prompt 4: Test panel, "Can I kiss you?"

The hardest face in the script. Run it to check that the faces hold up in a real scene.

```
[REFERENCE MAP] [FORMAT] [Dev refinements] [Kiran refinements]

A single manga panel, 4:3, in colour. No speech bubbles, no text.

A close two-shot over the café counter at night. Warm light comes from a pendant lamp above, and a rain-streaked window behind is going dark blue.
- Dev, on the left, has just stood up. His head is lowered toward Kiran, and he looks straight at him: brows raised at the inner ends, lips parted, a blush across the nose and ears.
- Kiran, on the right, is seated and looks up at Dev with a soft expression. His left brow is still a little higher, a small smile is starting on his right side, and his thumb rests on the back of Dev's hand on the counter.
- Their eyes actually meet: their eyelines converge on each other, not past.
```

---

## CONSTRAINTS

Paste these into every prompt.

**Faces**
- Same two men as img1. Keep them handsome: no exaggerated or caricatured features.
- No perfect mirror symmetry. The small refinements appear in every view, on the same side every time.
- Dev and Kiran never share a face template.
- No oversized glossy irises, no sparkle or ring highlights, and no more than one catchlight per eye.
- No eyeliner wings and no thick black rims around the eyes.
- No airbrushed, poreless beauty-filter skin.

**Hands**
- Five fingers per hand, one hand per job, and no hands appearing from outside the pose.

**Rendering**
- No glossy digital-painting finish, no 3D render look, no rim light, glow or lens effects.

**Text**
- No text, letters, numbers, captions, labels, logos or signatures anywhere.

---

## Checking the results

1. **Same people?** Put each result next to img1. If Dev or Kiran looks like someone else, regenerate.
2. **Mirror test.** Flip the image horizontally. The face should look subtly different, not identical.
3. **Eye test.** One catchlight per eye, placed the same in both eyes, and the eyes looking at something specific.
4. **Swap test.** Cover the hair on both heads. You should still be able to tell Dev from Kiran by face shape, eyes and brows.

## Fixes for the first sheet

- **Garbled caption.** The "Scene Acting" caption has the typo "knowng up", and its apron-strings line is repeated.
- **Misplaced arrow.** Kiran's "signature one-raised-eyebrow look" callout points at his shirt pocket.
- **Kiran's build.** He's labelled "heavily muscular", while `script.md` asks for leaner shoulders and arms "so neither looks bulky". These prompts keep his build from img1. Change `script.md` or the sheet, whichever you prefer.
