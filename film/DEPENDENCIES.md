# What is in this repository, and what it is licensed under

Everything the brief needs in order to be built is here. Nothing has to be fetched from another
repository, and nothing here is paid, proprietary or behind an account.

| Path | What it is | Where it came from | Licence |
| --- | --- | --- | --- |
| `BRIEF.md` | the build brief | written for this project | ours |
| `core/` | the frame renderer, the Three.js runtime, the caption renderer, the bundled Telugu font, and the scripts (`dump-timeline`, `narration-check`, `preview-frames`) | `kallaguntaashok/instinct-3d`, `topics/padmanabhaswamy/core/`, itself a copy of `doorlessai/explainer-video`'s `core/` | MIT, `licences/explainer-video-LICENSE.txt` |
| `vendor/explainer-video/` | the upstream renderer as it stands: `core/render/` (frame capture, browser launcher, static server), `core/runtime/`, the vendored `three.module.js` (r170) and the `three-addons/` post-processing modules | `doorlessai/explainer-video`, commit `47369c4`, vendored unmodified; the addons are copied from `three` 0.170.0 `examples/jsm` | MIT, `licences/explainer-video-LICENSE.txt` |
| `narration/padmanabhaswamy/` | the recorded Telugu narration for this film: eleven line recordings and the assembled track, plus `script.json`, `timings.json` and `timeline-16x9.json` | recorded for this film | ours |
| `package.json`, `package-lock.json` | the two runtime dependencies | — | see below |
| `licences/` | the licence texts for everything above that is not ours | — | — |

## npm dependencies

Only two, both public and free:

- `three` (Three.js), MIT, `licences/three-LICENSE.txt`.
- `playwright-core`, Apache 2.0, `licences/playwright-core-LICENSE.txt`. It drives a headless Chrome
  or Edge to capture frames.

    npm install

## Not shipped, but needed on the machine

- **Chrome or Microsoft Edge.** Rendering is local WebGL. No cloud service, no API key, no per-frame
  cost.
- **ffmpeg.** Encodes the frames and muxes the narration.

## Font

The Telugu text on screen uses a subset of **Noto Sans Telugu**, SIL Open Font License 1.1. It is
bundled at `core/runtime/fonts/NotoSansTelugu-subset.woff2` so a render is identical on any machine
instead of depending on the host's fonts. Licence text: `licences/NotoSansTelugu-OFL.txt`.

## Audio format

The narration ships as flac to keep the repository small. `ffmpeg` reads it directly:

    node vendor/explainer-video/core/render/render-video.mjs <scene.html> \
      --aspect 9:16 --duration 195.52 --out out/film.mp4 \
      --audio narration/padmanabhaswamy/narration.flac

No conversion step is needed.

## What is deliberately not here

The scene, the sets, `styles/`, `preview/` and any rendered output are not in this repository. Those
are the creative work: build them from `BRIEF.md`.
