> **Build ten seconds first. Do not build the whole film.**
>
> Render the first ten seconds only, as a sample, and hand that back before anything else. The point
> is to see whether the look follows this brief before anyone spends a day on the other forty shots.
> Nothing else gets built until those ten seconds are approved.

# The 3D look of the Padmanabhaswamy vaults film — build brief

This is a build brief for the 3D look of one film. It is written to be followed by a 3D artist or by
a renderer working from code, without coming back with questions. `samples/frames/` holds seventeen
stills from our own scene, and `samples/FRAME-MAP.md` says which shot of the list each one covers.
Those frames are what we are building toward. This file says what to do, and where the current frames
still fall short of it.

## What the film is

A Telugu YouTube piece about the sealed chambers under the Padmanabhaswamy temple in
Thiruvananthapuram: the six vaults, what was documented, what was found when they opened, and the one
door nobody has opened. The audience is Telugu-speaking, watching on a phone.

- **Format: vertical 9:16, 1080×1920, primary; 16:9 second.** Both cuts come off the same scene file.
  See "Both aspect ratios come off one scene" below: this is a hard requirement, not a preference.
- **Narration-led.** The voice carries the film. The picture illustrates it.
- **Length: about 1 minute 40 seconds.** The current cut runs 3:15 and is too long for this format.
  At 1:40 there is room for roughly 20 to 25 shots of four to six seconds each, one per narration
  sentence or half-sentence.

Editorial rules about what is documented and what is legend are not in this file. This brief is only
about how the picture is built.

## What the samples are, and are not

The seventeen stills are our own work: a temple compound in daylight, a lit chamber run, a sealed
door, and five single objects alone on a plain ground. They are not finished frames and they are not
a reference to copy. They show the register we want, and in three places (listed at the end) they
still break the rules below. Where a frame and this brief disagree, this brief wins.

`samples/current-proof-shot.mp4` is six seconds of our own work in progress, one slow move over the
compound. It shows the geometry, the signage and the repetition working together, and it shows what
is missing: no photographic insert anywhere in it.

## The six rules of the look

### 1. Geometry is deliberately simple

Boxes, cylinders, cones, lathe shapes, simple extrusions. No photoreal surface work, no grime, no
surface detail that exists only to look expensive.

*In our frames.* Each of the five chambers is one box room with a flat door, a painted number and a
floor. The vessels are lathe shapes. The single-object shots are one shape on a plain plane. Nobody
in the audience mistakes any of it for a photograph, and that is the point: the craft is not in the
model, so time spent sculpting it is time not spent on the shot.

Where a repeating motif is the subject itself, as on the gopuram, the motif is allowed to be a
repeated element rather than modelled carving. See the last section.

### 2. Detail comes from real photographs pasted into the 3D space

Not from modelling. This is the rule that separates a rich frame from a thin one, and it is the rule
our current frames follow least.

*What it means in practice.* Shoot or source the photograph, cut it out if it needs a clean edge, put
it on a flat plane in the scene with a soft contact shadow, and let the camera move slowly past it.
One photograph per shot is enough. A real object photographed and placed in a modelled room gives the
eye somewhere to rest; a modelled version of the same object gives it nothing.

*Where it belongs in this film.* The gold: a real coin, a real chain link, a real woven sack, a real
vessel photographed close and placed in the chamber. The documents: a real survey page, a real
temple record, a real newspaper cutting. Anything the narration names as a thing that exists can be a
photograph rather than a model.

Do not texture a whole wall with a photograph. Place an object.

### 3. Labels are physical signs inside the set, not captions on screen

*In our frames.* Every chamber door carries its number, one to five, painted on the door at the size
a real painted numeral would be, and read from the camera's distance. In the route frame the six
doors are lit in the order they were opened and the numbers carry the order; nothing needs a caption
to explain it.

Text lives in the world: a board bolted to a wall, a sign over a machine, a painted numeral on a
door, a plaque on a stand. Small on-screen captions may also run, but the signage is what carries the
naming.

### 4. Numbers are shown as physical piles with a scale reference

*In our frames.* Chamber five puts a stack of gold bars beside a heap of coins, and the single-object
shots isolate one coin, one chain, one crown, one sack and one vessel. The single object is the unit;
the pile is the number. Put one unit of the thing in front of the pile and the audience does the
comparison themselves.

Whenever a number matters, build the pile, put one unit in front of it, and let the shot sit long
enough for the comparison to land.

### 5. Scale comes from repetition, not from detail

*In our frames.* The route frame shows all six chambers at once as one module repeated six times,
which is what makes the run of them read as a system rather than six rooms. The courtyard frame puts
pilgrims at the same size at the same spacing so the compound reads at its real size.

Every repeated figure the same size, the same spacing, no jitter, no random rotation, no variation
beyond a small set of colours. The moment they differ, the scale reads as chaos instead of a crowd.

Our current crowd frame is thin on this: about a dozen figures where the rule asks for many more.
See the last section.

### 6. The camera is slow

A dolly forward. A slow drift sideways. A slow orbit of a few degrees. Nothing fast, nothing clever,
no cuts on the beat.

*In our frames.* The proof shot is one slow move over the compound from beginning to end, and the
stills are frames from moves like it. If a move can be noticed as a move, it is too fast.

## How to build it

The seventeen frames in `samples/frames/` are the visual specification. Build the rendering from those
images, not from the video in `samples/`: the video is one moving example, the frames are the
standard. The six rules above say what those frames are doing.

Two rules apply to every step below.

- **This is a rendered film, not a slideshow.** Every shot is real 3D that moves: the camera moves,
  and something inside the frame moves too, the crowd walking, buses, water, lamps. A still image
  with a slow push over it is not acceptable as a shot.
- **Build every object the reference frames show.** Plain boxes are not enough.

Then, in this order:

1. **Read the narration script first.** `narration/SCRIPT.md` has the eleven lines with their measured
   durations, and `narration/narration-master.wav` is the recording. The audio is the spine: every
   shot is timed to one line of it, and the shot list follows the lines, not the other way round.
2. **Build the place before the shots.** Get the real layout from OpenStreetMap: the compound, the
   East Fort wall, Padmatheertha, the street and the blocks outside the wall, everything in metres.
   The measured ids and sizes are recorded in the render repository, `kallaguntaashok/instinct-3d`.
3. **Build every object as a reusable part**, and take the list from the reference frames rather than
   from imagination: the compound wall, the corridor ring, the sanctum, the tiers of the tower, the
   gate, the tank with its stone steps, the street, the shopfronts, the houses, buses, trees, lamp
   posts, flags, and one crowd figure instanced hundreds of times.
4. **Give each kind of thing its own colour**, so it is identifiable at phone size without reading
   anything: gold and ochre for the temple only, cream and terracotta for houses, blue-grey for
   shops, one single colour for the crowd.
5. **Light it flat and even.** No dramatic shadows.
6. **Then the camera.** One move per shot, slow.
7. **Signage and captions last**, placed by the ratio variable.

## Both aspect ratios come off one scene (hard requirement)

Every visual item must render in both 9:16 (1080×1920) and 16:9 (1920×1080) from the same scene,
without being rebuilt. 9:16 is the primary cut and 16:9 is the second, and they are the same film,
so a shot that only works in one of them is a failed shot.

- **Author the scene once.** The camera and the framing are parameters, not baked into the geometry.
  A camera position that is tuned for the vertical frame is a value passed in, not the only value the
  scene knows.
- **Nothing is composed only for vertical.** A shot that works in 9:16 only because the subject
  happens to fill the height is a failed shot. The subject, the crowd and the signage have to survive
  a horizontal crop as well: what is in frame in the tall version must still be in frame, and
  readable, in the wide one.
- **The same rule for text and signage.** Plaques, boards and captions are placed by a variable, so
  they can be re-laid for the wide frame instead of being burned in at one position. Nothing that
  carries meaning may sit in the part of the frame that only one ratio has.
- **The acceptance test, plainly.** Pick any three shots. Render each in both ratios. Both must read
  on their own, with no element cut off, hidden or unreadable.

## Colour and light

Flat saturated colours, soft even light, no dramatic shadows, a darker ground under bright buildings.

The palette in the frames is small: warm stone and gold inside, a pale sky and grey stone outside, one
saturated accent for metal. Light comes from everywhere at once; there is no key light, no rim, no
long shadow. The ground is darker than the buildings so the buildings read as objects sitting on it.
Keep the background simple: sky, flat ground, or a dark field. No clutter behind the subject.

## Narration first

The narration is written before any visual, and each shot illustrates one sentence of it. This is the
single biggest reason a film like this feels tight.

Do not build frames first and fit a story afterwards. For this film the narration exists as eleven
lines with measured durations; the shot list follows those lines, not the other way round. If a line
needs two shots, give it two; if a shot has no line, cut it.

## Text budget

No more than about 20 percent of the runtime may be text or document cards. Everything else is a
built visual. A card that shows a document, a page, a list or a caption counts against that budget.

Text that lives inside the set as signage is not a card and does not count against it. That is the
difference between a film with names in it and a film made of slides.

## What not to do

- Photoreal stone, carved detail for its own sake, grime, or textures that try to look real.
- Long static frames held for six seconds with nothing moving.
- A film made mostly of document and paper cards.
- Captions carrying the whole story.
- Fast cuts, or cuts on the beat.
- Camera moves that draw attention to themselves.

## Where the current frames do not yet follow these rules

Three places, stated plainly so nobody inherits them:

1. **The gopuram and the chamber walls carry sculpted and textured detail**, against rule 1. The
   gopuram's tiers are carved motifs and the chamber stone has surface texture. Keep the gopuram's
   repetition, since the motif is the subject, but do not extend that treatment to the walls, floors
   and props.
2. **There is no photographic insert anywhere**, against rule 2. This is the largest gap between the
   current frames and the look this brief asks for.
3. **The crowd frame is thin**, against rule 5: about a dozen figures where the compound needs many
   times that, at even spacing, before it reads at its real size.

## What to hand back

- A vertical MP4, 1080×1920, 24 or 30 fps, H.264, with the narration muxed in.
- The same film in 16:9, 1920×1080, rendered from the same scene file with no rebuilt geometry.
- One shot per narration line, in order, with the line each shot serves written down.
- A contact sheet: one frame per shot, so the whole film can be read at a glance.
- A list of which shots use a photographic insert, and where each photograph came from, so the rights
  are clear before anything is published.
