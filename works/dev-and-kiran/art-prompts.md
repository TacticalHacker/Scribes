# Dev & Kiran: image prompts

Prompts for generating the character design sheets. They follow the same structure as a shot-by-shot video brief: reference map, format, numbered blocks with exact framing, and a hard constraints list.

**Why this version exists.** A traditional artist reviewed the first sheet and pointed to the faces as the giveaway: they're too symmetrical, and the eyes have the generic "ChatGPT cartoon" look. Dev and Kiran were also built from the same handsome-face template. So each character now gets a fixed set of named asymmetries and his own eye construction, and the medium is specified as hand-drawn rather than left to the model.

**Generate in pieces.** Faces get worse when they're small. Make the head sheets (prompts 1 and 2) as separate images at full resolution, then the lineup (3), then panels. Generate every image without text, and add labels afterwards in a layout tool. Our rule is that lettering is never baked into art, and garbled captions are an AI tell of their own.

---

## Shared blocks

Paste these into every prompt.

### REFERENCE MAP

- **img1** = the existing Dev & Kiran sheet. Use it **only** for wardrobe, colours, body proportions and the 10 cm height gap.
- **Do not copy its faces.** They are the problem being fixed. Use the face specs below instead.

### FORMAT

- **Medium.** A hand-drawn manga character sheet, scanned from paper.
- **Pencil and ink.** Light blue-pencil construction lines stay visible under the ink: head circle, centre line, eye line.
- **Line.** Inked with a G-pen. Line weight swells on the shadow side and thins to a hairline on lit edges. Some lines overshoot at corners or break. Hatching is laid by hand and uneven.
- **Colour.** Transparent watercolour or marker washes, flat and slightly streaky:
  - pooled edges and small blooms where the wash dried
  - colour stepping a little outside the lines in places
  - white paper showing through for highlights
- **Paper.** Warm cream cartridge paper with visible tooth.
- **Lighting.** Plain and even, as on a design sheet. No dramatic rendering.

### PALETTE

| Item | Colour |
| --- | --- |
| Dev's shirt | cream `#efe6d2` |
| Dev's apron | bottle green `#2f5a45` |
| Dev's hair | near-black `#1d1b1a` |
| Kiran's overshirt | rust `#b4532a` |
| Kiran's tee | plum `#5b3150` |
| Kiran's jeans | dark denim `#2b3140` |

---

## Face specs

Each feature below is named on the character's own side: "his left" is the viewer's right in a front view. Every feature is **fixed**: it must appear in every view and every expression.

### Dev: 185 cm, late twenties, Japanese-Indian

- **Head.** Long, narrow face with a long chin. The jaw is defined but not chiselled, and the cheekbones are high and flat.
- **Eyes.**
  - Narrow, with a low single crease that disappears toward the inner corner (an inner epicanthic fold), and slightly down-turned outer corners.
  - **His right eye sits a little narrower and lower than his left.**
  - Small dark-brown irises. The upper lid covers the top of the iris, and white shows beneath it.
  - Upper lash line: a single tapered stroke, heaviest at the outer third, with no wing and no eyeliner look.
  - Lower lid: a short broken line under the outer half only.
  - One small square catchlight at most, or none.
- **Brows.** Straight and dark. Thicker at the inner ends, and slightly uneven: his left brow sits a hair higher.
- **Nose.**
  - Long and narrow.
  - A **small bump on the bridge**.
  - The tip turns very slightly toward his left.
- **Mouth.** Thin upper lip, fuller lower lip. At rest the mouth is a short, slightly crooked line.
- **Marks.** A **small mole high on his left cheekbone**.
- **Ears.** They stand out from the head a little.
- **Hair.**
  - Neat black side part on his left that doesn't stay neat.
  - **One cowlick at the crown sticks up.**
  - A few strands fall forward over his right brow.
- **Skin.** Warm light-olive.

### Kiran: 175 cm, late twenties, Indian

- **Head.** Broad and squarish. Wide jaw, short thick neck, solid cheeks.
- **Eyes.**
  - Deep-set under a heavy brow ridge. Hooded upper lids, so the crease hides under the fold.
  - **His left eyelid is heavier.**
  - Faint under-eye shadows from working nights.
  - Very dark brown irises that sit small in the eye.
  - The upper lash line is a thick, soft, slightly smudged stroke.
  - Lower lashes are suggested with two or three ticks.
  - No catchlight, or one dull one.
- **Brows.**
  - Thick, low and nearly meeting, with a light fuzz between them.
  - **At rest his left brow sits higher than his right.** That's his signature raised eyebrow, half-way there even when he's not teasing.
  - A **small pale nick through the outer end of the left brow**.
- **Nose.** Broad, with a rounded tip, and a slight bend below the bridge.
- **Mouth.**
  - Full lips.
  - His smile pulls up on **his right side first**.
  - A shallow dimple appears on that side only when he smiles.
- **Stubble.** Two or three days' growth, patchy along the cheeks and denser at the chin.
- **Hair.** Dark curls of uneven size that are clearly unbrushed: tighter at the nape, looser on top. One curl hangs onto his forehead.
- **Skin.** Medium-deep warm brown, with visible texture on the nose and cheeks.

### Telling them apart

The two must read as different people at thumbnail size, and in black and white. Check these four things:

- **Head shape.** Dev's is long and narrow. Kiran's is broad and square.
- **Eye shape.** Dev's are narrow and creased low. Kiran's are deep-set and hooded.
- **Brows.** Dev's are straight. Kiran's are low, heavy and uneven.
- **Hair silhouette.** Dev has a flat side part and a cowlick. Kiran has a cloud of curls.

---

## Prompt 1: Dev head sheet

```
[REFERENCE MAP] [FORMAT] [PALETTE] [Dev face spec]

Character head sheet for Dev, 16:9, cream paper, eight heads in two rows, each head large (at least a fifth of the sheet height). No text anywhere.

ROW 1, TURNAROUND, neutral expression: front, three-quarter facing his left, profile facing his left, three-quarter from behind. Construction lines visible. Every fixed feature in place in each view: mole high on left cheek, bridge bump, cowlick, right eye narrower and lower.

ROW 2, ACTING, collar and apron straps visible:
1. Focused. Eyes level and steady, lids relaxed, mouth closed in a short crooked line.
2. Flustered. Looking away to his right, eyes narrowed, brows pulled up and together at the inner ends, red flush across the nose and ears, mouth pressed thin. The ears go red first.
3. Small smile, watching someone. The smile reaches the eyes: the lower lids push up, there are crinkles at the outer corners, and the smile sits higher on his left.
4. "Can I kiss you?" Head slightly lowered, eyes up under the brows with steady direct eye contact, brows slightly raised at the inner ends, lips just parted. Nervous but holding.

The expressions differ in the eyes and brows, not only the mouth.
```

## Prompt 2: Kiran head sheet

```
[REFERENCE MAP] [FORMAT] [PALETTE] [Kiran face spec]

Character head sheet for Kiran, 16:9, cream paper, eight heads in two rows, each head large (at least a fifth of the sheet height). No text anywhere.

ROW 1, TURNAROUND, neutral expression: front, three-quarter facing his right, profile facing his right, three-quarter from behind. Construction lines visible. Every fixed feature in place in each view: left brow higher at rest, nick in the left brow, heavier left lid, bend in the nose, curl on the forehead.

ROW 2, ACTING, rust collar and plum neckline visible:
1. Teasing. Left brow fully raised, right brow low, eyes narrowed and sideways, the smile pulled up on his right side only, dimple showing.
2. Tired. Lids at half-mast, eyes unfocused and looking down, brows slack, jaw resting on his knuckles with the cheek pushed up by the hand.
3. Heard. Shoulders dropped, brows unknotting, eyes soft and wet at the lower lid, mouth open slightly as if about to speak and deciding not to.
4. Laughing. Eyes squeezed shut into creases, head tipped back a little, a wide open mouth with the top teeth showing, cheeks bunched.

The expressions differ in the eyes and brows, not only the mouth.
```

## Prompt 3: Lineup and dynamic

```
[REFERENCE MAP] [FORMAT] [PALETTE] [Dev face spec] [Kiran face spec]

Character lineup, 16:9, cream paper. No text, no numbers, no height chart labels; draw faint plain horizontal guide lines only.

LEFT, FULL-BODY LINEUP, front view, standing on the same ground line, relaxed stance, neutral faces:
- Dev, 185 cm. Tall, broad shoulders, lean arms. Cream shirt, sleeves rolled to the elbow, collar open. Bottle-green apron with long ties hanging past the knee. Black trousers, brown work shoes.
- Kiran, 175 cm. Compact and solid: wide chest, thick neck, sturdy legs, but not a bodybuilder (his upper arms are no thicker than Dev's). Rust overshirt open over a plum tee, dark jeans cuffed once, scuffed boots.
- The top of Kiran's head lands at the level of Dev's eyes.

RIGHT, INTERACTION SKETCH, cropped at the hips. Café counter after closing.
- Dev stands behind the counter. He looks down and away to his right, ears red, both hands busy with a cloth.
- Kiran leans on the customer side, forearms on the counter. His left brow is raised, his smile pulls up on his right side, and his eyes stay on Dev's face. His right hand has idly caught one of Dev's apron ties and is holding it loosely.
- One hand per job: Dev's two hands are on the cloth, and Kiran's right hand holds the tie while his left forearm rests flat.
```

## Prompt 4: Test panel, "Can I kiss you?"

This is the hardest face in the script. Run it before committing to an artist or a style.

```
[REFERENCE MAP] [FORMAT] [PALETTE] [Dev face spec] [Kiran face spec]

Single manga panel, 4:3, colour. No speech bubbles, no text.

Close two-shot over the café counter at night, warm light from a pendant lamp above, rain-streaked window behind going dark blue.
- Dev, on the left, has just stood up. His head is lowered toward Kiran, his eyes looking straight at Kiran, brows raised at the inner ends, lips parted, a flush across the nose and ears. He is holding very still.
- Kiran, on the right, is seated. He looks up at Dev with a soft face: brows unknotted, left brow still a little higher, a small smile starting on his right side, his thumb resting on the back of Dev's hand on the counter.
- Their eyes actually meet. Draw the eyelines so they converge on each other's eyes, not past them.
```

---

## CONSTRAINTS

Paste these into every prompt.

**Faces**
- No perfect bilateral symmetry. The named asymmetries appear in every view, and on the same side every time.
- Dev and Kiran never share a face. Different head shape, eye shape, nose, brows and mouth.
- No large glossy irises, no ring or sparkle highlights, no multiple catchlights, no wet doll eyes.
- No eyeliner wings and no thick black lash rims.
- No idealised or beauty-filter features: no snatched jaw, no button nose, no smooth poreless skin.
- Faces are not rendered more finely than the rest of the drawing. The same line quality goes everywhere.

**Bodies and hands**
- Kiran is compact and solid, not bulky. Neither character has gym-poster muscles.
- Five fingers per hand. One hand per job, as described. No hands appearing from outside the pose.

**Rendering**
- No airbrushed gradients, no rim light, no glow, no bloom, no lens effects.
- No 3D render look and no glossy digital-painting finish.

**Continuity**
- Wardrobe, hair and fixed facial features stay consistent across every image.

**Text**
- No text, letters, numbers, captions, labels, logos or signatures anywhere in the image.

---

## Checking the results

Before using an image, check these four things:

1. **Mirror test.** Flip the image horizontally. If the face looks the same, the asymmetries didn't land. Regenerate.
2. **Swap test.** Cover the hair on both heads. You should still be able to tell Dev from Kiran by the eyes, brows and nose alone.
3. **Eye test.** Count the catchlights, and check that the eyes look at something specific. Eyes that look at nothing in particular are the most common giveaway.
4. **Feature roll-call.** In every view, check for:
   - Dev's mole, bridge bump and cowlick
   - Kiran's raised left brow, the nick in it, and the bend in his nose

## Fixes for the first sheet

- **Garbled captions.** The "Scene Acting" caption has the typo "knowng up", and the line about apron strings is repeated. Generate without text and letter the sheet afterwards.
- **Misplaced arrow.** Kiran's "signature one-raised-eyebrow look" callout points at his shirt pocket.
- **Kiran's build.** He's drawn heavily muscular, but `script.md` asks for leaner shoulders and arms "so neither looks bulky". These prompts follow the script.
- **Same face.** Dev and Kiran have the same face underneath, with different hair and skin tone. This is the main thing the face specs fix.
