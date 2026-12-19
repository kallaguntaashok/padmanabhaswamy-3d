# How these films are actually rendered

Plainly, because it comes up: the film is built in code, not in a 3D application and not in a video
editor.

## What the pipeline is

Each scene is a 3D scene file written as code: geometry, materials, camera and text in one file, with
three.js doing the drawing. A small renderer drives a headless Chrome frame by frame, screenshots
each frame, and hands the frames to ffmpeg to encode into an MP4 with the narration muxed in.

So: **three.js in a headless browser, rendered frame by frame.** Not Blender. Not After Effects. Not
Premiere.

## What that buys

- **The scene is text.** It diffs. A change to a camera, a colour or a label shows up as a line in a
  diff and can be reviewed like code, instead of hiding inside a binary project file.
- **The camera is a parameter.** The same scene renders 9:16 and 16:9 because the framing is a value,
  not something baked into the geometry. See the aspect section of `BRIEF-3D.md`.
- **The render is repeatable.** The same input gives the same frames. There is no "render it again
  and hope"; a frame that looked right yesterday looks the same today.
- **No manual timeline work.** The shot list, the durations and the narration timings are numbers in
  a file. Re-timing the audio re-times the cut, because the cut is derived from it.

## What it costs

- **Art direction is slower than in Blender.** Every shape is written or generated. There is no
  grabbing a form in a viewport and pushing it around.
- **No sculpting, no texture painting.** There is no brush. Anything organic, a face, a cloth fold, a
  tree, has to be assembled from primitives or come in as a generated mesh.
- **Detail is expensive in time**, which is exactly why the look leans on real photographs placed in
  the scene rather than on modelled detail (rule 2 in the brief).

## Where the reference channels probably sit

The look these films are chasing, low-poly modelled, flat lit, toy-like, is almost certainly made in
Blender or something similar: a modelled low-poly scene, simple materials, simple lights. We are not
claiming to match their tool, and we are not using Blender. We are matching the look with a different
tool, and in places that tool does things theirs cannot: the camera and the layout are parameters, so
one scene gives both aspect ratios, and a re-render is exact.

## What a 3D artist needs in order to pick this up

- **The scene file.** One scene file per film. Inside it: the sets (each a function that returns
  geometry), the shot plan (an array, one entry per shot), the camera rig, and the text.
- **How a shot is defined.** A shot is one entry in the plan: which set, where the camera stands and
  what it looks at, which register it belongs to (documented or reconstruction), and the label it
  carries. Durations come from the narration timings, not from the shot.
- **Where the camera lives.** The camera target, direction and distance are values on the shot entry,
  not baked into the set, so the same set can be framed tight or wide, and in either aspect.
- **Where the text lives.** Labels and captions are drawn by a captions module with the bundled Telugu
  font, positioned from variables per aspect, so they can be re-laid for the wide frame instead of
  being burned in at one position.
- **How to render one shot in both ratios.** One command, run twice, changing only the aspect
  argument: the renderer takes the scene file as its first argument, then the aspect, the duration
  and the output path, and the audio track if there is one.

A working example of exactly this layout, with the renderer and the narration, is in the
`instinct-3d` repository under `topics/padmanabhaswamy/`. Access can be given if it is useful; the
brief in this repository is still the specification, and the example is only an example.
