# పద్మనాభస్వామి గుడి — the vaults film. Build brief.

You are building a short Telugu documentary explainer about the sealed chambers under the
Padmanabhaswamy temple in Thiruvananthapuram. This file is the whole brief. It assumes you have
never seen this repository and cannot ask anyone a question. Read it top to bottom before you
write code.

**Where everything is.** This repository already carries everything the film needs to be built and
rendered, except the film itself.

- `core/` the renderer, the runtime, the caption renderer, the bundled Telugu font, and the checking
  scripts.
- `vendor/explainer-video/` the MIT frame renderer, unmodified.
- `narration/padmanabhaswamy/` the real Telugu recording and its measured timings.
- `package.json` the two npm dependencies.
- `DEPENDENCIES.md` what each of those is, where it came from, and its licence.

There is no scene, no set and no shot in this repository. That is the work. Build it here in
whatever structure you think is right; nothing in this file assumes a folder layout, and section 8
describes one possible stack rather than a required one.

**You are not required to use the renderer that is here.** A previous attempt at this film exists in
a different repository, `kallaguntaashok/instinct-3d`, under `topics/padmanabhaswamy/`. You may read
its scene and its sets to see how the idea was tried before, or ignore it entirely and use your own
stack. It is a reference, not the specification. This file is the specification. Where that
implementation and this brief disagree, this brief wins.

If you do read it, note that it carries the mistakes listed in section 4. Do not inherit them just
because they are already in the code.

Primary format is vertical, 9:16, 1080x1920. Everything in this brief assumes that frame unless it
says otherwise.

**There are no reference images in this folder, on purpose.** You are being asked to realise this
concept with your own judgement, not to copy someone else's render. Everything you need to know
about how it should look is written in section 3 and section 6. Where this brief describes a look,
it is describing intent, not a target frame. Make your own choices and make them well.

---

## 1. The story

The film is 195.52 seconds of Telugu narration in eleven lines. It answers one question: **is there
a sealed chamber full of gold under this temple, and what do we actually know about it?** It answers
by putting the record next to the legend and refusing to pick a side.

The order of the argument, which is also the order of the narration:

1. **The hook.** There is a temple in Thiruvananthapuram. Under its floor, six chambers. Five were
   opened and their contents counted. The sixth, people say, has never been opened. Is that true?
2. **The place.** Its name is Sree Padmanabhaswamy. It sits inside the old fort walls, in the middle
   of the city. The deity here is Vishnu, reclining on Adisesha. The image is eighteen feet long.
   Darshan is through three doorways. The six chambers are around the sanctum, inside it, and under
   the floor.
3. **The order.** In 2011 a dispute over who should administer the temple went to court. The Supreme
   Court gave an order: open the chambers, count what is inside, seal them again. Not to loot them.
   To write the inventory down.
4. **The hidden room.** 30 June 2011. Chamber 1 looked almost empty at first. Then they lifted the
   stone slab in its floor. Steps below. Below the steps, another room. In it, more than a thousand
   gold chains, three crowns, a gold image, sacks of coins. This is the count the court committee
   wrote down.
5. **The other chambers.** The rest hold no great story: vessels for worship, lamps, crowns. One
   report of the time said chamber 3 held gold pots. That count too is not official.
6. **The iron door.** Chamber 2 is in the south-west corner. On 29 June they opened its outer door.
   Inside, silver vessels. After that, a thick iron door. They could not get past it. The report
   stops there.
7. **The register and the family.** One thing did come out about this chamber. The court-appointed
   auditor Vinod Rai read the temple registers and said that between 1990 and 2002 the outer door of
   chamber 2 was opened at least seven times. The royal family says something else: only the outer
   room was opened, the inner room never. Both say they are telling the truth.
8. **The stories.** There are stories about this chamber. Some say snakes guard it. Some say opening
   it brings disaster. Whether they are true, I do not say.
9. **The question.** Then what is true? I am putting both in front of you. Time will tell.
10. **The number and the decision.** The one lakh crore you have heard is a newspaper estimate. An
    official valuation has not come out. Whether to open this chamber is now with the temple
    committees. So far there is no decision.
11. **The close.** What is in chamber 2 is not on record. The rest is what people say. Until the day
    the truth is known, that is all there is.

### Documented versus legend — keep this line sharp

The film's editorial rule, set by the channel owner, is that facts are stated as facts and legends
as legends, the film never adjudicates which is true, it asks the audience, and the voice is "I am
putting the facts in front of you". Every number carries its source and its date.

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
- That chamber 2 has never been opened at all. This is what people say; the registers say otherwise
  and the film shows both.
- Snakes guarding the chamber, and disaster following anyone who opens it.
- The one lakh crore figure. It is a newspaper estimate, not a valuation.

**Never invent:** a number of tonnes or kilograms of gold, a valuation, a date of a decision, the
contents of chamber 2, or the identity of anyone inside the sanctum. If a fact is not in the list
above, it does not go in the film.

---

## 2. The narration

Eleven recorded Telugu lines, 195.52 seconds in total, delivered flat and unhurried. The audio files
and the measured timings are in `narration/padmanabhaswamy/` in this repository: `audio/01.wav` to
`audio/11.wav`, the concatenated mix `narration.wav`, the text in `script.json`, and the measured
line spans in `timings.json`. Do not re-record, re-time or re-order without re-running the timing
chain described in section 8.

| unit | beat | span (s) | what the line does |
|---|---|---|---|
| 1 | hook | 0.00–15.24 | the temple, six chambers, five counted, the sixth never opened — is it true? |
| 2 | temple | 15.24–38.68 | name, fort walls, reclining Vishnu, eighteen feet, three doorways, six chambers around/inside/below |
| 3 | order | 38.68–60.00 | 2011 dispute, Supreme Court order: open, count, reseal — not to loot, to record |
| 4 | hidden room | 60.00–86.72 | 30 June 2011, chamber 1 nearly empty, slab lifted, steps, room below, the inventory |
| 5 | other chambers | 86.72–103.68 | vessels, lamps, crowns; a report claimed gold pots in chamber 3, not official |
| 6 | iron door | 103.68–122.88 | chamber 2, south-west, outer door opened 29 June, silver, the iron door, report stops |
| 7 | register and family | 122.88–150.40 | Vinod Rai and the registers, seven openings 1990–2002, the family's contrary account |
| 8 | stories | 150.40–163.36 | snakes, danger — attributed, not asserted |
| 9 | question | 163.36–169.20 | both in front of you, time will tell |
| 10 | number and decision | 169.20–184.88 | one lakh crore is a newspaper estimate, no official value, decision with the committees |
| 11 | close | 184.88–195.52 | chamber 2 is not on record, the rest is what people say |

The full text, line by line, exactly as recorded:

1. తిరువనంతపురంలో ఒక గుడి ఉంది. నేల కింద ఆరు గదులు. ఐదు తెరిచి లెక్కపెట్టారు. ఆరోది మాత్రం ఎప్పుడూ తెరవలేదు అని జనం చెప్పుకుంటారు. అది నిజమా?
2. పేరు శ్రీ పద్మనాభస్వామి గుడి. పాత కోట గోడల లోపల, ఊరి మధ్యలో. ఇక్కడ దేవుడు ఆదిశేషుడి మీద పడుకున్న విష్ణువు. విగ్రహం పద్దెనిమిది అడుగులు. మూడు ద్వారాల నుంచి దర్శనం. గర్భగుడి చుట్టూ, దాని లోపలా, నేల కిందా ఆ ఆరు గదులు.
3. రెండు వేల పదకొండులో, ఈ గుడిని ఎవరు నిర్వహించాలనే వివాదం కోర్టుకు వెళ్లింది. అప్పుడు సుప్రీంకోర్టు ఒక ఆదేశం ఇచ్చింది. గదులు తెరవండి, లోపల ఉన్నది లెక్కపెట్టండి, మళ్లీ మూసేయండి. దోచుకోవడానికి కాదు. లెక్క రాసుకోవడానికి.
4. జూన్ ముప్పై, రెండు వేల పదకొండు. A గదిలో మొదట చూసినప్పుడు దాదాపు ఖాళీ. తర్వాత నేల మీది రాతి పలక ఎత్తారు. కింద మెట్లు. మెట్ల కింద ఇంకో గది. అందులో వెయ్యిన్ని దాటి బంగారు గొలుసులు, మూడు కిరీటాలు, బంగారు విగ్రహం, నాణేల సంచులు. ఇది కోర్టు కమిటీ రాసిన లెక్క.
5. మిగిలిన గదుల్లో పెద్ద కథలు లేవు. పూజకు కావాల్సిన పాత్రలు, దీపాలు, కిరీటాలు. C గదిలో బంగారు కుండలు ఉన్నాయని ఒక నివేదిక అప్పుడు చెప్పింది. ఆ లెక్క కూడా అధికారికం కాదు.
6. B గది నైరుతి మూల. జూన్ ఇరవై తొమ్మిదిన బయటి తలుపు తెరిచారు. లోపల వెండి పాత్రలు. ఆ తర్వాత మందపాటి ఇనుప తలుపు. దాన్ని దాటలేకపోయారు. ఆ నివేదిక అక్కడితో ఆగిపోయింది.
7. కానీ ఈ గది మీద ఒక విషయం బయటకు వచ్చింది. కోర్టు నియమించిన ఆడిటర్ వినోద్ రాయ్, గుడి రిజిస్టర్లు చూసి చెప్పారు. తొంభై నుంచి రెండు వేల రెండు వరకు, B బయటి తలుపు కనీసం ఏడుసార్లు తెరిచారు అని. రాజకుటుంబం చెప్పేది వేరే. బయటి గది మాత్రమే తెరిచాం, లోపలి గది ఎప్పుడూ తెరవలేదు అని. ఇద్దరూ తమదే నిజమని చెప్తున్నారు.
8. ఈ గది గురించి కథలూ ఉన్నాయి. పాములు కాపలా ఉన్నాయని కొందరంటారు. తెరిస్తే ప్రమాదం అని కొందరంటారు. అవి నిజమా కాదా అని నేను చెప్పను.
9. మరి నిజం ఏంటి? రెండూ మీ ముందు పెడుతున్నాను. కాలమే చెబుతుంది.
10. మీరు విన్న లక్ష కోట్లు వార్తాపత్రికల అంచనా. అధికారిక విలువ ఇంతవరకూ రాలేదు. ఈ గది తెరవాలా వద్దా అనేది ఇప్పుడు గుడి కమిటీల చేతుల్లో. ఇంతవరకూ నిర్ణయం లేదు.
11. B లో ఏముందో నమోదు లేదు. మిగతాది ప్రజలు చెప్పుకునే మాటలు. నిజం తెలిసే రోజు వరకు, ఇంతే.

### The A–F letters become numerals

Lines 4, 5 and 6 name chambers as "A గది", "C గది" and "B గది". A Telugu viewer counting chambers
says one, two, three, not A, B, C. The on-screen labels and the diagram are therefore numbered 1 to
6, left to right in the row, in this order: chamber 1 at x = −15, 2 at −9, 3 at −3, 4 at +3, 5 at +9,
6 at +15.

That leaves the recorded voice saying a letter while the eye reads a numeral, which cannot ship.
When the narration is re-recorded, these are the replacement lines. Write them into the script
before recording, and keep the metre and the length as close to the original as you can so the
timings barely move:

- unit 4, first sentence: **మొదటి గదిలో మొదట చూసినప్పుడు దాదాపు ఖాళీ.**
- unit 5, third sentence: **మూడో గదిలో బంగారు కుండలు ఉన్నాయని ఒక నివేదిక అప్పుడు చెప్పింది.**
- unit 6, first sentence: **రెండో గది నైరుతి మూల.**
- unit 7, second half: **రెండో గది బయటి తలుపు కనీసం ఏడుసార్లు తెరిచారు అని.**

Numbering follows position in the row, not the order the narration walks them, so the film speaks
of 1, then 3, then 2 — which is the true order of the story and reads correctly on a plan.

---

## 3. The look

Two registers, and nothing in between. Every shot belongs to one of them and is labelled with it on
screen, top right, in small caps: **DOCUMENTED** or **RECONSTRUCTION**.

### Register A — grounded exterior (DOCUMENTED)

The real place, as a landscape. The east gate, the bazaar street, the seven-storey gopuram, the
temple tank, the fort wall. Warm off-white plaster and laterite, terracotta roofs, a low warm sun, a
hazy sky, people small at the bottom of the frame. The subject is the building and the street, not a
detail on it. Camera far back, level or slightly above, long lens feel.

These are reconstructions drawn in 3D, but they are labelled DOCUMENTED because what they show —
the mass, the proportions, the street — is on the record. They must never show a detail that nobody
has photographed: no invented carving, no invented interior.

### Register B — diagrammatic survey (RECONSTRUCTION)

Everything unseen is drawn as a survey drawing, not as a photograph of a room. Cream drafting paper,
fine black linework, hatching on cut planes, a scale bar, a dimension line. The six chambers are
section drawings: walls cut and hatched, floors, open fronts, one chamber shown in cutaway with the
slab lifted and steps below.

This register is the film's strongest asset. It is honest (a drawing never claims to be a
photograph), it is cheap to build, and it reads at any size. Lean on it.

### The sanctum

The sanctum is never shown as a photographed room. It is a dark wall with three doorways and a warm
lamp glow beyond each opening, with a small reclining figure inside the middle opening, seen only as
a flat dark silhouette: no face, no crown, no hoods, no lotus, no ornament, no texture. It occupies
the lower third of the opening, not the whole opening. Label RECONSTRUCTION.

### Doors and hardware

The doors get their own close-ups in the current cut: teak leaves with brass studs, a grille, an
iron door with a bar and a ring, a stone slab, the gap under a door. In the vertical format these
become medium shots with the door filling the frame, never a small object in a large empty field.

### Palette and light, one world

The whole film sits in one tonal world: near-black ground, one warm source per set, everything else
falling away. Exteriors are the only daylight in the film and they are low and warm, never midday
white. Interiors and diagrams are lit by a single warm lamp with a soft edge vignette. No even
studio lighting, no white page glowing at the viewer, no blue-grey fill.

### Never

- A modelled deity. Primitives cannot make a deity, and a wrong-looking deity is the one thing that
  can damage the channel. The silhouette is the ceiling until a generated mesh exists.
- Invented detail inside a space nobody has photographed: no lamp fixture inside the doorways, no
  carvings on the iron door, no treasure visible behind an opening.
- Lit restaurant fronts, string lights, glowing shopfronts. The street shops in this setting are
  tarpaulin and canvas stalls with cloth awnings and goods hanging.
- On-screen text that adjudicates a contested fact. The film never says which side is right.
- Burned-in captions on the horizontal cut. The vertical cut carries burned-in Telugu captions (see
  section 7) because the platform's own captions are unreliable for Telugu.

---

## 4. What went wrong in v1 — do not repeat any of this

This section is the most valuable part of the brief. Every item cost a review round.

1. **Close 3D framings expose the geometry.** A camera pushed into a primitive-built object shows
   that it is a box with a bevel. The fix is not better modelling, it is distance: wide landscape,
   subject small in frame, atmosphere over detail. In v1 a whole pass of close-ups had to be pushed
   back after the first screening.

2. **A deity built from primitives.** Three attempts — a face with five hoods, a navel lotus, feet —
   every one read as a mushroom, a party hat or a tube. It was abandoned. If the film needs the
   deity, it needs a generated mesh from a proper tool, and until then the silhouette in the
   doorway is the whole answer.

3. **Shops that read as restaurants.** The bazaar was built as lit fronts with bulbs strung up. In
   this setting the shops are stalls: canvas awnings, tarpaulin, goods hanging, no glass, no bulbs.

4. **No people.** A temple with nobody in it reads as a model, not a place. Small, low-detail,
   moving figures at human scale against the architecture — a dozen in a street shot, none in the
   interiors. They need to move and to be the right size, not to have faces.

5. **The named object present but not the subject of the frame.** This is the note that took
   longest to understand, because it looks like a sync problem and is not one. When the narration
   says "the deity reclines on Adisesha" and the frame is a wide dark wall where the figure is
   forty pixels tall, the ear has named something the eye cannot find. The picture is not late; it
   is not salient. Fix: at the moment the key noun is spoken, that thing is the largest lit object
   in the frame. Measure it (section 9), do not eyeball it.

6. **Letters where the audience counts in numerals.** Chambers labelled A to F. A Telugu viewer
   counts one, two, three. Numbered 1 to 6 now, and the voice has to follow.

7. **Dead space in the vertical frame.** The v1 shots were composed for 16:9 and simply cropped or
   padded for 9:16, which leaves the subject small at the bottom with black around it. The Instagram
   accounts the owner watches fill the frame with a complete view. Every vertical shot must fill the
   frame edge to edge with something that belongs there.

8. **A stale timeline that made the check lie.** The shipped package carried an old timeline file
   with 37 shots while the scene had 45, and the timing check passed against the stale file. Any
   check that reads a file rather than the scene can lie. Regenerate before every check.

9. **Packaging drift.** A documented scene path that did not exist in the package, a `--target` flag
   that the renderer does not take, a flat zip described as a folder. If you ship anything, describe
   what is actually in the archive and count the files from the archive itself.

---

## 5. The visual rules that worked

- **Wide landscape over close-up.** The subject sits in its setting. If a shot needs to show a
  detail, show the object that carries it at a readable size inside a wider frame.
- **Diagrams for anything unseen.** Section, plan, cutaway, exploded. Never a fake photograph of an
  unphotographed room.
- **The named thing is the largest lit thing when the word lands.** This is the sync rule that
  actually matters. It is measurable; measure it.
- **Small moving figures for life.** Human scale, no detail, always moving.
- **DOCUMENTED / RECONSTRUCTION in the corner of every shot**, small, consistent, never animated in
  a way that draws attention.
- **One warm source per interior set.** Everything else falls to black. The film should feel like
  one world from the first frame to the last.
- **Cut on the sentence.** Every shot boundary lands on a sentence or a clause boundary in the
  narration, never mid-word, never mid-phrase. Nothing inside a narration line may cut the audio.
- **No shot longer than about 7.5 seconds.** The timing check enforces this; keep it.
- **Let the diagram do the counting.** When the narration counts chambers, gold, or years, the
  picture counts with it.

---

## 6. The shots the owner has asked for and does not have yet

These are not optional. They are the reason v1 was rejected. Build them.

### 6.1 The exploded view — the centrepiece

The owner's words: when the narration says the doors under the temple, show a layer under the
temple, like when you build a house and the top layer goes away and you see the rooms below, and a
navigation comes out of it — which one was opened, which room you went from and to.

Three states, cut in sequence, each held long enough to read:

1. **Intact.** The temple mass sits on the ground: a platform, an enclosure wall, a tapering gopuram,
   a small sanctum block. Seen from a high three-quarter angle so the ground plane reads.
2. **Lifted.** The mass rises and goes out of frame, the ground opens over a trench, and the six
   chambers are exposed below ground level, open-fronted, numbered 1 to 6 along the row. The lift
   happens inside the shot, over roughly the first half of it, not between shots.
3. **Traced.** The doors light one by one in the order the narration walks them — chamber 1, then 3,
   then 2 — and a warm route is drawn on the ground from the entrance to 1, from 1 to 3, and from 3
   to 2. Each door lights as its segment is drawn.

There is no reference image for this shot, deliberately. Build it from the description above and
from your own judgement about what reads clearly on a phone. The three things that matter, in
order: the six chambers must be unmistakable as six separate rooms, the doors lighting in sequence
must be readable at a glance, and the route between them must be obvious without a legend. Make it
big in frame. A dark ground with lit openings is the film's register, so the lit doors and the route
should be the only bright things on screen.

Place it where the narration is talking about the chambers: on the six-chambers sentence at the end
of the temple line, and again on "open the chambers, count what is inside, seal them again" in the
order line. That is where it earns its time. It does not need new narration; it takes its time from
the survey shots that currently sit there.

### 6.2 The top view

A plan view from above: the stalls below, people moving between them, the corner of the temple or
the tank at one side. Flat, diagrammatic, life in it. This is the shot that makes the place feel
inhabited without modelling a crowd.

### 6.3 The fort wall line

When the narration says "inside the old fort walls", the frame currently shows the gate frame in
front of the temple instead of the temple. The picture must agree with the line: a view that reads
as a walled compound with the temple inside it, or the wall in the foreground with the gopuram
behind.

---

## 7. Format specifications

| format | size | role |
|---|---|---|
| 9:16 | 1080x1920 | **primary.** Instagram Reels, then YouTube Shorts |
| 16:9 | 1920x1080 | third option, to be validated later |

**The vertical cut is the film, not a crop of it.** Compose every shot for 1080x1920 from the start.
The subject fills the frame: a door fills the width, a street fills the height with the gopuram
rising out of the top, a diagram is rotated or re-laid so it reads tall. A close-up with black
around it is acceptable when the subject is big in frame; a small subject at the bottom of a tall
frame with dead space above is not.

**Captions.** The horizontal cut carries no burned-in captions. The vertical cut carries burned-in
Telugu captions, because platform auto-captions are unreliable for Telugu: two lines maximum,
bottom third, inside the safe area, large enough to read on a phone, high contrast, no animation
beyond a simple fade at the line boundary. The repository already has a caption renderer
(`core/runtime/captions.js`) and a bundled Telugu font; use them, and run the font coverage check so
no glyph falls back to a box.

**Safe areas.** Keep all text and the DOCUMENTED / RECONSTRUCTION badge inside the central safe area,
clear of the platform UI at the right edge and the bottom quarter.

**Audio.** Same narration, same 195.52 s, both formats. Do not re-time the voice for the vertical cut.

---

## 8. The technical build

### Dependencies and licensing, stated plainly

Nothing here is paid, proprietary, or gated behind an account. You do not need anyone to give you
access to anything.

- **The frame renderer is not ours.** The first version uses an open-source project,
  `doorlessai/explainer-video`, MIT licensed: free to use, modify and redistribute. A copy of it
  sits in this repository under `vendor/explainer-video/`. If you build your own stack you do not
  need it at all.
- **Two npm packages.** `three` (Three.js, MIT) for the 3D, and `playwright-core` (Apache 2.0) which
  drives a headless Chrome to capture frames. Both are public and free.
- **A browser.** Rendering needs Chrome or Edge installed on the machine. No cloud service, no API
  key, no per-frame cost.
- **ffmpeg.** Needed to encode the frames and mux the narration. Free, public.
- **The Telugu font.** Noto Sans Telugu, SIL Open Font License, bundled in `core/runtime/fonts/`
  with its licence file. Subset it or use the full font, but keep the licence with
  whatever you ship.
- **What is ours:** the scene code, the sets, the research, the script, the narration recording and
  its measured timings. That is the part that makes this film what it is.

The practical consequence for you: you can build the whole thing on a laptop with Node, Chrome and
ffmpeg, with no accounts anywhere.


### The reference implementation, if you choose to use it

Everything below describes the code that is already in this repository, in `core/` and `vendor/`.
Paths in this subsection are relative to the repository root. If you build your own stack, take the
ideas and leave the code.

- `core/render/render-video.mjs` — the renderer. It serves the scene over HTTP, drives headless
  Chrome, calls `window.seekTo(t)` per frame and screenshots. The target is a **positional first
  argument**. There is no `--target` flag; passing one makes it look for a file named `--target`.
- `core/runtime/` — the stage, the caption renderer, the fonts, motion helpers.
- `core/scripts/dump-timeline.mjs` — loads the scene, reads its shot list, writes a timeline JSON.
- `core/scripts/narration-check.mjs` — compares a timeline against the narration timings and prints
  per-unit drift and PASS/FAIL.
- `core/scripts/preview-frames.mjs` — renders still frames at given times, for checking framing.
- `styles/<name>/index.html` — a scene. This is the folder you create. The previous attempt put its
  scene at `styles/padmanabhaswamy/` as `index.html` plus `sets.js`, `sets2.js`, `doors.js`,
  `exhibit.js`, `detail.js`, `sanctum.js`, `explode.js` and `surface.js`. That is one way to split
  it, not a requirement.
- `narration/padmanabhaswamy/` — `script.json` (the text and unit order), `timings.json` (measured
  line spans), `audio/01..11.wav`, `narration.wav` (the mix), `timeline-16x9.json` (a generated
  artifact; regenerate it, never hand-edit).

**The narration audio and its timings are already here**, in `narration/padmanabhaswamy/`, and they
are the real recording, not a placeholder. Use them as they are rather than re-recording, unless you
have a strong reason not to, and note that the voice still says "A గది",
"B గది" and "C గది" where the labels now read 1, 2, 3 — see section 2 for the four replacement
sentences if you do re-record.

### How a scene is structured

This subsection and the two after it describe the reference implementation only. If you build your
own stack, the principles still apply — shots weighted inside a narration unit so the picture cannot
drift from the voice, a timeline you regenerate rather than hand-edit, a check that compares the two
— but the file names and commands below will not.

`index.html` holds a `PLAN` array. Each entry is one shot:

```
{ u: 3, w: 1.0, set: "survey", kind: REC,
  cam: { target: [-15, 1.3, 0.6], dir: [0.14, 0.16, 1], radius: 6.6 },
  label: "1వ గది" }
```

- `u` is the narration unit index (0-based). Shots are grouped by unit and their `w` weights are
  normalised **within that unit**, so the unit always spans exactly its narration line and the
  picture cannot drift from the voice. Changing a weight redistributes time inside one line only.
- `set` selects which set group is visible; `kind` is DOCUMENTED or RECONSTRUCTION; `cam` is
  `{target, dir, radius}` in set-local space; a new set needs an entry in `OFFSET` and a line in
  `setVisibility()` or it will never appear.
- Extra flags gate variants inside a set: `door: "teak" | "iron" | "underside" | "snakes" | ...`,
  `figure: "recline"`, `explode: "intact" | "lifted" | "traced"`. Follow the same pattern for
  anything new.

The render callback runs per frame with `t`, so anything that must animate inside a shot (the mass
lifting, doors lighting in sequence, a route drawing itself) is driven by `t` relative to
`shot.start` and `shot.end`. Do not animate between shots.

### The commands

```
npm install

node core/scripts/dump-timeline.mjs styles/padmanabhaswamy/index.html --aspect 9:16 --out /tmp/tl.json
node core/scripts/narration-check.mjs --timings narration/padmanabhaswamy/timings.json \
  --timeline /tmp/tl.json --units --max-shot 7.5

node core/render/render-video.mjs styles/padmanabhaswamy/index.html \
  --aspect 9:16 --duration 195.52 --out out/padmanabhaswamy-9x16.mp4 \
  --audio narration/padmanabhaswamy/narration.wav
```

Resume after an interruption with `--frame-dir out/frames --time-budget 600`; frames already on disk
are skipped, and the encode runs once every frame exists.

Check the output:

```
ffprobe -v error -show_entries format=duration:stream=width,height,codec_name -of default=nw=1 out/padmanabhaswamy-9x16.mp4
```

Expect width 1080, height 1920, h264, duration 195.52, plus one aac audio stream.

### The traps

- **A stale timeline lies.** `narration-check` validates a file, not the scene. Always run
  `dump-timeline` immediately before `narration-check`, and read the shot count it prints. If the
  count does not match the scene, stop and fix it rather than reconciling by hand.
- **Weights are per unit.** A weight change moves every shot in that line, not just the one you
  edited. Re-dump after every edit and read the resulting times.
- **The renderer takes the target positionally.** No `--target`.
- **A new set needs three things**: built and added to `SETS`, an `OFFSET` entry, and a visibility
  line in `setVisibility()`. Miss the last one and it silently never renders.
- **Fonts.** Telugu needs the bundled font; check coverage before rendering captions.
- **Screenshot timing is not a sync source.** Frames are captured by seeking the scene clock, so
  slow rendering cannot shift the picture. If audio and picture ever disagree, the cause is in the
  edit or the audio file, not in the capture loop.

---

## 9. Acceptance — how you know it is done

A shot is not finished because it renders. It is finished when all of these hold.

1. **Drift zero.** `narration-check` prints `drift +0.00s` and `PASS`, with the shot count that
   `dump-timeline` just reported from the scene. No shot longer than 7.5 s.
2. **Every key noun on screen before it is spoken.** For each narration line, list the key noun, the
   timestamp it is spoken, and the timestamp the answering image is on screen. The gap must be zero
   or negative (image first, by up to about two seconds). Measure the spoken time from the audio
   (silence detection gives you sentence anchors) rather than guessing from character counts.
3. **The named thing is the largest lit object at that moment.** Take a still at the word and look
   at it. If the noun is a detail in the corner, the shot fails even with a perfect gap.
4. **Labels correct.** Every shot carries DOCUMENTED or RECONSTRUCTION, and the label is true: no
   invented interior labelled DOCUMENTED, no real exterior labelled RECONSTRUCTION.
5. **No empty vertical frames.** Take a still from every shot at 1080x1920 and look at it. The
   subject must fill the frame; dead space at the top or bottom fails.
6. **A contact sheet of every shot**, one cell per shot, in order, with its timecode. Look at the
   whole sheet before you declare the film finished: tonal consistency, shot variety, no two
   adjacent shots that read the same.
7. **The film plays end to end** with the audio, at the final settings, and the first thirty seconds
   hold attention without a caption.

Report what you did, what you could not do, and every place where the brief left you a choice and
you made one.
