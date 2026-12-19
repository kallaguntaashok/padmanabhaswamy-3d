# The 3D look of the Padmanabhaswamy vaults film — build brief

This is a build brief for the 3D look of one film. It is written to be followed by a 3D artist or
by a renderer working from code, without coming back with questions. The three videos in `samples/`
show the look; this file says what to do and what not to do.

## What the film is

A Telugu YouTube piece about the sealed chambers under the Padmanabhaswamy temple in
Thiruvananthapuram: the six vaults, what was documented, what was found when they opened, and the
one door nobody has opened. The audience is Telugu-speaking, watching on a phone.

- **Format: vertical 9:16, 1080×1920, primary.** A 16:9 version may be made later from the same
  scenes; it is not the target and nothing should be composed for it first.
- **Narration-led.** The voice carries the film. The picture illustrates it.
- **Length: about 1 minute 40 seconds.** The current cut runs 3:15 and is too long for this format.
  At 1:40 there is room for roughly 20 to 25 shots of four to six seconds each, one per narration
  sentence or half-sentence.

Editorial rules about what is documented and what is legend are not in this file. This brief is only
about how the picture is built.

## The three samples, and what each one teaches

**`samples/reference-1-tirumala-model.mp4`** (72 s) — a model village of the Tirumala queue complex.
Worth studying for: the temple and the queue sheds are stacked boxes with flat colour; every label
in the film is a physical board in the scene ("VAIVIKUNTAM QUEUE COMPLEX", the compartment numbers
03, 06, 07, 10, a "STEPS" sign); and the scale of the crowd comes from hundreds of tiny identical
figures walking in rows. The one photographic element is a darshan token card sitting on a modelled
stand.

**`samples/reference-2-hundi-journey.mp4`** (94 s) — the better teacher. A hundi's journey through
sorting and counting. Worth studying for: a real photographed pile of currency notes filling the
frame inside a modelled room; a blue "SORTER" board over the coin machine with glass bins of coins
below it; a counting hall of two hundred identical seated figures in identical rows at identical
desks; bundles of notes laid in a grid on a plain floor to show a number; and a real ten rupee note
held close to camera at the end. Almost all of its detail comes from those photographs, not from
modelling.

**`samples/current-proof-shot.mp4`** (6 s) — our own work in progress, from before reference two
arrived. It gets the crude geometry, the signage and the rows of identical figures right. It misses
the photographic insert completely, which is why it feels thinner than either reference. It is not a
reference to copy; it is here so you can see where we got to.

## The six rules of the look

### 1. Geometry is deliberately crude

Boxes, cylinders, cones, simple extrusions. No stone texture, no carving, no grime, no photoreal
surface work.

*Example.* In reference one the temple is a stack of boxes with flat colour, and the queue sheds are
long boxes with a pitched roof; in our proof shot the gopuram is a stack of striped boxes. Nobody
in the audience mistakes either for a photograph, and that is fine. If a shape has to be understood,
it is a box, a cylinder, a cone or an extrusion. The craft is not in the model.

### 2. Detail comes from real photographs pasted into the 3D space

Not from modelling. This is the rule that separates a rich frame from a thin one.

*Example.* In reference two the opening shot is a real photographed pile of Indian and foreign
currency filling the frame inside a modelled room, and the closing shot is a real ten rupee note
held close to camera against a modelled wall. In reference one, the darshan token is a photograph on
a modelled stand. That is where the eye gets its detail.

*How to do it.* Shoot or source the photograph, cut it out if it needs a clean edge, put it on a
flat plane in the scene with a soft contact shadow, and let the camera move slowly past it. One
photograph per shot is enough. Do not texture a whole wall with a photograph; place an object.

### 3. Labels are physical signs inside the set, not captions on screen

*Example.* A black board bolted to a wall reading GOLD, SILVER, FOREIGN CURRENCY. A blue sign over a
machine reading COIN SORTING MACHINE. Reference two does exactly this over the coin sorter; reference
one does it with the queue complex board and the compartment numbers; our proof shot does it with
black boards on the walls.

Text lives in the world, at the size it would really be, seen from the camera's distance. Small
on-screen captions may also run, but the signage is what carries the naming.

### 4. Numbers are shown as physical piles with a scale reference

*Example.* Eleven thousand kilos of gold becomes a floor of stacked gold bars with one single bar
laid in front of them. Reference two does the same thing with money: a grid of note bundles on a
plain floor, with the number written above it. The comparison explains the number, so the narration
does not have to.

Whenever a number matters, build the pile, put one unit of it in front, and let the shot sit long
enough for the audience to do the comparison themselves.

### 5. Scale comes from repetition, not from detail

*Example.* Reference two's counting hall: rows and rows of identical figures at identical desks,
every one the same size and the same spacing. Reference one's queue: hundreds of tiny identical
people walking in rows into the complex. One lone figure standing in the middle for scale, or
thousands of tiny identical people in a courtyard below.

Every figure the same size, the same spacing, no jitter, no random rotation, no variation in colour
beyond a small set. The moment they differ, the scale reads as chaos instead of a crowd.

### 6. The camera is slow

A dolly forward. A slow drift sideways. A slow orbit of a few degrees. Nothing fast, nothing clever,
no cuts on the beat.

*Example.* Every shot in both references holds one slow move from beginning to end; the counting
hall pushes forward gently over the desks, the model village drifts across the sheds. If a move can
be noticed as a move, it is too fast.

## Colour and light

Flat saturated colours, soft even light, no dramatic shadows, a dark ground under bright buildings.

The palette in the references is small: a green ground, red or terracotta roofs, white or cream
walls, one saturated accent (blue for a sign, gold for metal). Light comes from everywhere at once;
there is no key light, no rim, no long shadow. The ground is darker than the buildings so the
buildings read as objects sitting on it. Keep the background simple: sky, or flat ground, or a
dark field. No clutter behind the subject.

## Narration first

The narration is written before any visual, and each shot illustrates one sentence of it. This is
the single biggest reason the references feel tight.

Do not build frames first and fit a story afterwards. For this film the narration already exists as
eleven lines with measured durations; the shot list follows those lines, not the other way round. If
a line needs two shots, give it two; if a shot has no line, cut it.

## Text budget

No more than about 20 percent of the runtime may be text or document cards. Everything else is a
built visual. A card that shows a document, a page, a list or a caption counts against that budget.

The references are mostly built scenes, with text appearing as signage inside them rather than as
full-frame cards.

## What not to do

- Photoreal stone, carved detail, grime, or textures that try to look real.
- Long static frames held for six seconds with nothing moving.
- A film made mostly of document and paper cards.
- Captions carrying the whole story.
- Fast cuts, or cuts on the beat.
- Camera moves that draw attention to themselves.

## What to hand back

- A vertical MP4, 1080×1920, 24 or 30 fps, H.264, with the narration muxed in.
- One shot per narration line, in order, with the line each shot serves written down.
- A contact sheet: one frame per shot, so the whole film can be read at a glance.
- A list of which shots use a photographic insert, and where each photograph came from, so the
  rights are clear before anything is published.
