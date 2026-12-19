# Padmanabhaswamy sample scene

A single Three.js scene and the renderer it runs on. No media files, no renders, no previous outputs.

## Run it

```
npm install
node core/render/render-video.mjs styles/padmanabhaswamy-toy/index.html --aspect 9:16 --fps 24 --duration 10 --out ./out/sample-916.mp4
node core/render/render-video.mjs styles/padmanabhaswamy-toy/index.html --aspect 16:9 --fps 24 --duration 10 --out ./out/sample-169.mp4
```

Preview single frames without encoding:

```
TARGET=styles/padmanabhaswamy-toy/index.html ASPECT=9:16 QS="aa=0" OUTD=/tmp/frames node core/scripts/preview-frames.mjs 1.5 6.0
```

The renderer is CPU-bound and takes about 1.6 s per frame at 1080x1920, so a 240-frame pass needs roughly 6 minutes. `--time-budget N` stops a pass after N seconds and can be re-run to continue from the frames already on disk; it reports `partial` and `nextFrame`.

## What is in it

- `core/` the renderer: `render/render-video.mjs` (frame loop, ffmpeg encode), `render/server.mjs` (live preview), `scripts/preview-frames.mjs`, `runtime/fonts/NotoSansTelugu.ttf` (the captions use it), plus the shared runtime modules.
- `styles/padmanabhaswamy-toy/index.html` the scene. One file, both ratios. `?aspect=9:16` or `?aspect=16:9` sets the frame; nothing about framing, signage or captions is baked for one ratio.
- `styles/padmanabhaswamy-toy/SURVEY.md` the OSM survey the layout is built from, with every way and relation id.
- `styles/padmanabhaswamy-toy/CREDITS.md` licence and attribution for the plan the internal arrangement follows.
- `package.json`, `package-lock.json` dependencies (Three.js r170).

## The scene

Shot 01, 0.0 to 3.5 s: up the approach street to the East Fort gate, crowd walking on both pavements, buses on the road, slow push in.
Shot 02, 3.5 to 10.0 s: the compound from above, drifting, with the Padmatheertha tank at frame left.

Layout in metres from OpenStreetMap: compound relation 1650471 (215 x 157 m), tank way 28188008 (151 x 76 m, 204 m east and 59 m north of the compound centre), East Fort gate way 1418125299, East Fort way 87394427, temple street way 28188023, parking way 315268834. Internal arrangement from the CC0 plan credited in CREDITS.md.

## Rules the scene follows

- No red anywhere. Temple white with gold; town in cream, stone and greys with slate roofs; ochre only as a shadow tone.
- Every shot is real 3D that moves: camera moves and something inside the frame moves.
- Figures stand in rows, one colour, with per-figure height variation; one lone cream figure marks scale.
