# పద్మనాభస్వామి గుడి — the vaults film. Build brief.

This repository is the whole job. One page that shows a render running, this brief, the frames the
look is built toward, and the renderer itself. Nothing from the previous cut is in
here: no earlier renders, no stills, no previous film output. Build it new.

> **Build ten seconds first. Do not build the whole film.**
>
> Render the first ten seconds only, as a sample, and hand that back before anything else. The point
> is to see whether the look follows this brief before anyone spends a day on the other shots.
> Nothing else gets built until those ten seconds are approved.

> **Use only the frames the shot needs.** The reference set is a menu, not a checklist. Do not build
> or render every scene in it.

## What the film is

A Telugu YouTube piece about the sealed chambers under the Padmanabhaswamy temple in
Thiruvananthapuram: the six vaults, what was documented, what was found when they opened, and the
one door nobody has opened. The audience is Telugu-speaking, watching on a phone.

- **Format: vertical 9:16, 1080×1920, primary.** 16:9, 1920×1080, second. Both come off the same
  scene file, with no rebuilt geometry. See "Both aspect ratios come off one scene" below: this is
  a hard requirement, not a preference.
- **Narration-led.** The voice carries the film. The picture illustrates it, one shot per sentence or
  half-sentence.
- **Length: 2 minutes 36.4 seconds.** That is the narration in `narration/narration.m4a`, eleven
  units, and it is the film's length. Every visual is timed to it.

## Conditions and limits

These are the owner's rules and they are not negotiable by the renderer.

- **`index.html` opens first.** It is the page he looks at: it shows the render progressing step by
  step, which shot, which frame, how much is done, how much is left, and the state of every shot.
- **The narration is the spine.** The visuals are timed to it, never the other way round.
- **The story and the narration are matched to the 3D model, not the reverse.** The model is built to
  serve the line.

### Documented versus legend — keep this line sharp

Facts are stated as facts, legends as legends. The film never adjudicates which is true; it asks the
audience, and the voice is "I am putting the facts in front of you". Every number carries its source
and its date.

**Documented, and may be stated as fact on screen:**

- The Supreme Court order of 2011 to open, inventory and reseal the chambers.
- The opening of the chambers on 29 and 30 June 2011.
- The court committee's inventory: more than a thousand gold chains, three crowns, a gold image,
  sacks of coins, found under the slab in chamber 1.
- Silver vessels found inside the outer door of chamber 2, and the iron door beyond which the
  inventory did not proceed.
- The auditor Vinod Rai's reading of the temple registers: the outer door of chamber 2 opened at
  least seven times between 1990 and 2002.
- The royal family's contrary statement that only the outer room was opened.
- That no official valuation of the contents has been published.

**Legend, and must be labelled as such or attributed on screen:**

- That chamber 2 has never been opened at all. This is what people say; the registers say otherwise,
  and the film shows both.
- Snakes guarding the chamber, and disaster following anyone who opens it.
- The one lakh crore figure. It is a newspaper estimate, not a valuation.

**Never invent:** a number of tonnes or kilograms of gold, a valuation, a date of a decision, the
contents of chamber 2, or the identity of anyone inside the sanctum. If a fact is not in the lists
above, it does not go in the film.

### The other limits

- **No red anywhere.** Not in the temple compound and not in the town. The temple is white and gold
  and is the only warm thing in the frame. Houses are cream and stone with grey or slate roofs, shops
  are a darker blue-grey, and the crowd is one single colour.
- **Text budget.** No more than about 20 percent of the runtime may be text or document cards.
  Everything else is a built visual. Signage that lives inside the set is not a card and does not
  count against the budget.
- **Rights.** No third-party image sits in this repository except the one photograph the scene pastes
  into the set, credited in `renderer/styles/padmanabhaswamy-toy/CREDITS.md` (CC BY 4.0). That credit
  travels with the render wherever it is published.
- **Nothing from the previous cut.** No earlier render, still, contact sheet or clip is to be reused
  as footage, and no frame of ours is a plate to be cut into the film. Every shot is built.

## The frames are the reference

`references/` holds 21 scenes, each in both aspects under the same file name: `references/9x16/` at
941×1672 and `references/16x9/` at 1672×941. `references/FRAME-MAP.md` lists them in film order with
both paths, `references/SET.md` says in one line what each scene is and which of them are
reconstructed rather than photographed, and `references/CREDITS.md` gives the source photograph and
its licence for every scene.

**They are the reference for composition, camera height, density and what each shot contains.** Build
from them for that.

- **They are not plates.** Nothing in `references/` is cut into the film. Every shot is built.
- **Where a frame and the colour rules disagree, the rules win.** Several frames carry red roof tiles
  on the buildings beside the temple. No red goes in the film, so those roofs are built grey or slate.
- **Use only the frames the shot needs.** The set is a menu, not a checklist.
- **The renderer's tower still has to be rebuilt.** The frames show a Dravidian gopuram: a square,
  tapering, storeyed tower with straight-sided tiers, horizontal cornices and carved bands, and a
  barrel-vaulted crown. The geometry in `renderer/styles/padmanabhaswamy-toy/index.html` does not: it
  builds a stepped, pagoda-like form. Fix it before anything is rendered from this repository.

## The narration, as text, with its timings

This is the spine of the film. Every visual is timed to it, not the other way round. The narration is
one file, `narration/narration.m4a`: eleven units, 2:36.4 in total, 24 kHz mono AAC. A unit may be
cut into several shots, and the audio is continuous within a unit. The machine-readable form is
`renderer/styles/padmanabhaswamy-toy/timings.json`, rescaled from the earlier long recording by
dividing every start and duration by 1.25; the unit order and the boundaries are unchanged, and the
last unit still ends at the total.

| # | beat | starts at (s) | duration (s) | Telugu line |
|---|------|---------------|--------------|-------------|
| 01 | hook | 0.00 | 12.19 | తిరువనంతపురంలో ఒక గుడి ఉంది. నేల కింద ఆరు గదులు. ఐదు తెరిచి లెక్కపెట్టారు. ఆరోది మాత్రం ఎప్పుడూ తెరవలేదు అని జనం చెప్పుకుంటారు. అది నిజమా? |
| 02 | temple | 12.19 | 18.75 | పేరు శ్రీ పద్మనాభస్వామి గుడి. పాత కోట గోడల లోపల, ఊరి మధ్యలో. ఇక్కడ దేవుడు ఆదిశేషుడి మీద పడుకున్న విష్ణువు. విగ్రహం పద్దెనిమిది అడుగులు. మూడు ద్వారాల నుంచి దర్శనం. గర్భగుడి చుట్టూ, దాని లోపలా, నేల కిందా ఆ ఆరు గదులు. |
| 03 | order | 30.94 | 17.06 | రెండు వేల పదకొండులో, ఈ గుడిని ఎవరు నిర్వహించాలనే వివాదం కోర్టుకు వెళ్లింది. అప్పుడు సుప్రీంకోర్టు ఒక ఆదేశం ఇచ్చింది. గదులు తెరవండి, లోపల ఉన్నది లెక్కపెట్టండి, మళ్లీ మూసేయండి. దోచుకోవడానికి కాదు. లెక్క రాసుకోవడానికి. |
| 04 | hidden room | 48.00 | 21.38 | జూన్ ముప్పై, రెండు వేల పదకొండు. A గదిలో మొదట చూసినప్పుడు దాదాపు ఖాళీ. తర్వాత నేల మీది రాతి పలక ఎత్తారు. కింద మెట్లు. మెట్ల కింద ఇంకో గది. అందులో వెయ్యిన్ని దాటి బంగారు గొలుసులు, మూడు కిరీటాలు, బంగారు విగ్రహం, నాణేల సంచులు. ఇది కోర్టు కమిటీ రాసిన లెక్క. |
| 05 | other chambers | 69.38 | 13.57 | మిగిలిన గదుల్లో పెద్ద కథలు లేవు. పూజకు కావాల్సిన పాత్రలు, దీపాలు, కిరీటాలు. C గదిలో బంగారు కుండలు ఉన్నాయని ఒక నివేదిక అప్పుడు చెప్పింది. ఆ లెక్క కూడా అధికారికం కాదు. |
| 06 | iron door | 82.95 | 15.36 | B గది నైరుతి మూల. జూన్ ఇరవై తొమ్మిదిన బయటి తలుపు తెరిచారు. లోపల వెండి పాత్రలు. ఆ తర్వాత మందపాటి ఇనుప తలుపు. దాన్ని దాటలేకపోయారు. ఆ నివేదిక అక్కడితో ఆగిపోయింది. |
| 07 | register and family | 98.31 | 22.02 | కానీ ఈ గది మీద ఒక విషయం బయటకు వచ్చింది. కోర్టు నియమించిన ఆడిటర్ వినోద్ రాయ్, గుడి రిజిస్టర్లు చూసి చెప్పారు. తొంభై నుంచి రెండు వేల రెండు వరకు, B బయటి తలుపు కనీసం ఏడుసార్లు తెరిచారు అని. రాజకుటుంబం చెప్పేది వేరే. బయటి గది మాత్రమే తెరిచాం, లోపలి గది ఎప్పుడూ తెరవలేదు అని. ఇద్దరూ తమదే నిజమని చెప్తున్నారు. |
| 08 | stories | 120.33 | 10.37 | ఈ గది గురించి కథలూ ఉన్నాయి. పాములు కాపలా ఉన్నాయని కొందరంటారు. తెరిస్తే ప్రమాదం అని కొందరంటారు. అవి నిజమా కాదా అని నేను చెప్పను. |
| 09 | question | 130.70 | 4.67 | మరి నిజం ఏంటి? రెండూ మీ ముందు పెడుతున్నాను. కాలమే చెబుతుంది. |
| 10 | number and decision | 135.37 | 12.54 | మీరు విన్న లక్ష కోట్లు వార్తాపత్రికల అంచనా. అధికారిక విలువ ఇంతవరకూ రాలేదు. ఈ గది తెరవాలా వద్దా అనేది ఇప్పుడు గుడి కమిటీల చేతుల్లో. ఇంతవరకూ నిర్ణయం లేదు. |
| 11 | close | 147.91 | 8.51 | B లో ఏముందో నమోదు లేదు. మిగతాది ప్రజలు చెప్పుకునే మాటలు. నిజం తెలిసే రోజు వరకు, ఇంతే. |

## The look

Six rules, and two more set later. With the frames withdrawn, these are the whole visual specification.

1. **No red anywhere.** The temple is white and gold and is the only warm thing in the frame. Houses
   cream and stone with grey or slate roofs, shops a darker blue-grey, the crowd one single colour.
2. **Not a slideshow.** Every shot is real 3D that moves: the camera moves and something inside the
   frame moves too. A still with a slow push over it is not acceptable for a 3D shot. The one
   exception is the document treatment in the table below: a slow travelling camera across the
   paper.
3. **Geometry is deliberately simple.** Boxes, cylinders, cones, lathe shapes, simple extrusions. No
   photoreal surface work, no grime, no surface detail that exists only to look expensive. Nobody
   mistakes it for a photograph, and that is the point: the craft is not in the model, so time spent
   sculpting it is time not spent on the shot.
4. **Detail comes from real photographs pasted into the 3D space.** Shoot or source the photograph,
   cut it out if it needs a clean edge, put it on a flat plane in the scene with a soft contact
   shadow, and let the camera drift slowly past it. One photograph per shot is enough. A real object
   photographed and placed in a modelled room gives the eye somewhere to rest; a modelled version of
   the same object gives it nothing. Never texture a whole wall with a photograph: place an object.
5. **Labels are physical signs inside the set, not captions on screen.** A board bolted to a wall, a
   sign over a machine, a painted numeral on a door, a plaque on a stand. Small Telugu captions may
   also run, but the signage is what carries the naming.
6. **Numbers are shown as physical piles with a scale reference.** The pile is the number; one unit
   of the thing sits in front of the pile, and the shot sits long enough for the audience to do the
   comparison themselves.
7. **Scale comes from repetition, not from detail.** Hundreds of identical figures, the same size,
   the same spacing, no jitter, no random rotation, no variation beyond a small set of colours, plus
   one lone figure. The moment they differ, the crowd reads as chaos instead of scale.
8. **The camera is slow.** A dolly forward, a slow drift sideways, a slow orbit of a few degrees.
   Nothing fast, nothing clever, no cuts on the beat. If a move can be noticed as a move, it is too
   fast.

### Colour and light

Flat saturated colour, soft even light, no dramatic shadows, a darker ground under bright buildings.
Small palette: warm stone and gold inside, a pale sky and grey stone outside, one saturated accent
for metal. Light comes from everywhere at once: no key light, no rim, no long shadow. Keep the
background simple, sky, flat ground or a dark field, with no clutter behind the subject. One warm
source per interior set, everything else falling away to black, so the film feels like one world from
the first frame to the last.

### The owner's standard, in his words

> "We are not asking for everything to be detailed, but the elements have to fill the frame and the
> look has to come across. A slightly wider, longer view is acceptable if it renders well and gives
> the design feel."

This is what every frame is judged against. The two rules it implies are the ones a render most often
fails: the elements fill the frame, and the look comes across without needing a caption to explain it.

## Both aspect ratios come off one scene (hard requirement)

Every visual item renders in 9:16 (1080×1920) and 16:9 (1920×1080) from the same scene, without
being rebuilt. 9:16 is the primary cut and 16:9 the second, and they are the same film, so a shot
that only works in one of them is a failed shot.

### One build, two formats

The work is done once. The format is a setting on that one build, not a second job. **This supersedes
any reading of "two renders" as two pieces of work:** there is no 16:9 version to build alongside the
9:16 one, and no second pass to re-do by hand.

1. **One scene, one build.** The aspect ratio is a parameter, not a second job. Change the setting and
   the same scene renders the other format.
2. **The frame is filled by composing for it.** The camera moves, the framing changes, elements are
   placed by the ratio. Nothing is scaled non-uniformly to fit.
3. **Never letterbox, never pillarbox, never stretch, never squash.** If an element does not fit the
   wide frame, it is repositioned, or the camera moves back. It is not distorted into the frame.

Render it so it fills the screen in 16:9 as well, but do not stretch it: no stretching, no
compressing. The elements have to be rendered properly for the format, not distorted into it.

### The framing rule

**Fit the subject's height to the frame height, with a small margin, and let the width crop.** In
`c.radius` terms, the camera sits at `radius / tan(vfov / 2)`, times a small margin. Then the subject
is the same size in both ratios: 9:16 fills top to bottom, and 16:9 shows more of the town either
side of it.

**What was wrong, and what is now in the code.** `fitDistance()` in
`renderer/styles/padmanabhaswamy-toy/index.html` used to return
`Math.max(halfW / tan(hfov / 2), halfH / tan(vfov / 2))`, the maximum of a width fit and a height
fit. In a tall frame the horizontal field of view is narrow, so the width fit won, the camera pulled
back, and the subject landed at about half the frame height with empty margins above and below. That
was the "it does not fill the scene" the owner saw. It now fits the height and lets the width crop:
`halfH / tan(vfov / 2)` times a margin of 1.04.

What that changes, worked out on paper from the scene's own numbers (26° vertical field of view):

| Shot | Ratio | Before | After |
| --- | --- | --- | --- |
| 01, the approach street | 9:16 | 225 m back, subject 100% of frame height, 58 m of width visible | 234 m back, 96% of height, 61 m of width |
| 01, the approach street | 16:9 | 225 m back, 100% of height, 185 m of width | 234 m back, 96% of height, 192 m of width |
| 02, the compound from above | 9:16 | **1579 m back, subject 49% of height**, 410 m of width | **802 m back, 96% of height**, 208 m of width, sides cropped |
| 02, the compound from above | 16:9 | 771 m back, 100% of height, 633 m of width | 802 m back, 96% of height, 658 m of width |

So 9:16 now fills top to bottom, and 16:9 carries the same subject at the same size with more of the
town either side. Those are arithmetic, not rendered frames: run the test below on real pixels.

### The acceptance test, measured, not assumed

Render a frame in 9:16 and measure it. **The subject must fill at least 85 percent of the frame
height.** Measure on the rendered frame: find the topmost and bottommost pixel of the subject, and
divide by 1920. If the subject is a wide building, its mass, not its finials, is what fills the
frame. Do not assume the maths is right because the code looks right, and do not accept a frame
because the code was changed: look at the pixels.

The second half of the test: render the same shot in 16:9. The subject must still be whole and
readable, with more of its surroundings visible at the sides, and nothing that carries meaning may
sit in the part of the frame that only one ratio has.

## Slideshow or render: which treatment

Two treatments, and each shot is one of them. Getting this backwards is the most common failure.

| Shot content | Treatment |
| --- | --- |
| The court order of 2011 | **Slideshow.** A slow travelling camera across the paper itself, no invented 3D around it. |
| The temple registers that the auditor read | **Slideshow.** A slow travelling camera across the page, or across the register as an object. |
| The auditor's report | **Slideshow.** A slow travelling camera across the report. |
| The newspaper estimates of the value | **Slideshow.** A slow travelling camera across the cutting itself. |
| Everything else: the temple, the town, the street, the tank, the chambers, the door, the objects | **Render.** Real 3D that moves: the camera moves and something inside the frame moves too. |

Read that table the right way round: the slideshow treatment is for those four document subjects and
nothing else. Every other shot is a rendered set. A document shot is not an excuse to hold a still
with a slow push over it in place of a built set, and a built set is not an excuse to hold a static
frame.

## The layout, measured

From the survey shipped with the renderer, `renderer/styles/padmanabhaswamy-toy/SURVEY.md`, pulled
with Overpass on 19 December 2026. Metres computed at this latitude: 1 degree latitude is 111,320 m,
1 degree longitude 109,780 m.

| Element | OSM id | Size | Where it sits |
| --- | --- | --- | --- |
| Sri Padmanabhaswamy Temple compound | relation 1650471 | 215 m east-west by 157 m north-south | centre 8.48275, 76.94388 |
| Padmatheertha tank | way 28188008 | 151 m by 76 m | centre 8.48329, 76.94574: 204 m east and 59 m north of the compound centre; its west edge about 20 m from the compound's east edge |
| East Fort gate | way 1418125299 | 40 m by 10 m | centre 8.48279, 76.94728: 372 m east and 3 m north of the compound centre |
| East Fort | way 87394427 | 122 m by 14 m | the east side |
| Temple street | way 28188023 | 171 m long, 4 m wide | runs east from the compound to the gate |
| Temple parking | way 315268834 | 32 m by 89 m | south-west of the compound |

The correction that matters: **the tank is not due east of the sanctum.** It sits north-east, 204 m
east and 59 m north of the compound centre, between the compound and the gate. The gate is what
lines up east of the sanctum. Build that arrangement, not "the tank opposite the east entrance".

The gopuram the scene builds is about 80 m to the finial, eight tiers over a 54 m plinth: it is the
tallest thing in every frame it is in, and it is the only warm, gold-crested mass.

The internal arrangement follows the CC0 plan credited in
`renderer/styles/padmanabhaswamy-toy/CREDITS.md`: four corner towers, the outer enclosure, the
second ring, the sanctum with its mandapams, and the east entrance with its steps. The rule for
anyone building it: **OSM gives position and size, the CC0 plan gives the internal arrangement
only, and if the two ever conflict OSM wins on position.**

The scene as it ships: shot 01, 0.0 to 3.5 s, up the approach street to the East Fort gate, crowd on
both pavements, buses on the road, a slow push in. Shot 02, 3.5 to 10.0 s, the compound from above,
drifting, the tank at frame left.

## The renderer

`renderer/` is the renderer that produced tonight's clips, shipped as it ran. Its own
`README-SAMPLE.md` is the documentation; the short version:

```bash
cd renderer
npm install
node core/render/render-video.mjs styles/padmanabhaswamy-toy/index.html \
     --aspect 9:16 --fps 24 --duration 10 --out ./out/sample-916.mp4
node core/render/render-video.mjs styles/padmanabhaswamy-toy/index.html \
     --aspect 16:9 --fps 24 --duration 10 --out ./out/sample-169.mp4
```

- **Preview single frames without encoding:**
  `TARGET=styles/padmanabhaswamy-toy/index.html ASPECT=9:16 QS="aa=0" OUTD=/tmp/frames node core/scripts/preview-frames.mjs 1.5 6.0`
- **Entry point:** `renderer/core/render/render-video.mjs`. First argument is the scene HTML, or a
  style name under `styles/`.
- **Output:** an MP4 at the requested aspect, 1080×1920 or 1920×1080 at scale 1.
- **Cost:** the renderer is CPU-bound at about 1.6 s per frame at 1080×1920, so a 240-frame pass is
  roughly six minutes. `--time-budget N` stops a pass after N seconds and can be re-run to continue
  from the frames already on disk; it reports `partial` and `nextFrame`.
- **Dependencies:** Node 18 or newer, `three` and `playwright-core` (both in `package.json`), a local
  Chrome or Chromium for playwright to drive, and `ffmpeg` on the PATH. `npm install` is the whole
  setup.
- **The scene:** `renderer/styles/padmanabhaswamy-toy/index.html`, one file, both ratios, with
  `?aspect=9:16` or `?aspect=16:9` choosing the frame. Nothing about framing, signage or captions is
  baked for one ratio.

### Vendored code and fonts

The renderer core is from `doorlessai/explainer-video` (MIT, Copyright (c) 2026 Crazy Mei), vendored
and copied as-is: the renderer, the browser launcher, the static server, the runtime and the preview
script. Its copyright headers are intact and must stay intact. Three.js r170 comes from npm.
Noto Sans Telugu is bundled at `renderer/core/runtime/fonts/` for the Telugu captions, under the SIL
Open Font License 1.1, whose text is beside it.

## The status page

`index.html` at the root is the page the owner opens on his phone. It reads `renderer/status.json`
every three seconds and shows which shot is rendering, the frame count, a percentage, elapsed time,
time left, and the state of every shot. When nothing is rendering it says so.

`renderer/render-status.mjs` writes that file. One line in the frame loop is the whole integration:

```js
execFileSync("node", ["render-status.mjs", "tick", "--quiet"], { cwd: RENDERER_DIR });
```

and around each shot: `plan --file shots.json` once, then `start --shot S03 --frames 144`, then
`finish --shot S03`, and `done` at the end. `fail --shot S03 --error "…"` marks a shot failed. Run
`node render-status.mjs` with no arguments for the list. Because the page is served from the
repository, a status file only becomes visible after it is committed and pushed, and the Pages deploy
finishes, which took about 46 seconds when measured.

## What not to do

- Photoreal stone, carved detail for its own sake, grime, or textures that try to look real.
- Red anywhere, in the compound or the town.
- Long static frames held with nothing moving inside them.
- A film made mostly of document and paper cards.
- Captions carrying the whole story.
- Fast cuts, or cuts on the beat.
- Camera moves that draw attention to themselves.
- A small subject with dead space around it in the vertical frame.

## Acceptance: how you know a shot is done

1. **It is real 3D and it moves.** The camera moves and something inside the frame moves too, unless
   it is one of the four document shots.
2. **The subject fills the frame.** In 9:16, at least 85 percent of the frame height, measured on the
   rendered frame.
3. **Both ratios work.** The same shot rendered in 9:16 and 16:9 reads on its own, with nothing cut
   off, hidden or unreadable.
4. **No red.** Check the frame, not the palette file.
5. **Labels are true.** Every shot carries DOCUMENTED or RECONSTRUCTION, and the label matches what
   the shot shows.
6. **The timing holds.** The shot boundary lands on a sentence or clause boundary, and no shot runs
   longer than about 7.5 seconds.
7. **Ten seconds first.** The first ten seconds are rendered and approved before anything else is
   built.
8. **Sample stills per render.** For every ten seconds rendered, hand back two or three stills taken
   from the rendered frames, not from a viewport and not re-rendered specially, so the look can be
   judged before the whole film is rendered.
