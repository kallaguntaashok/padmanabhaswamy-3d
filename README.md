# padmanabhaswamy-3d

The home of the Padmanabhaswamy vaults film. One repository: the brief, the frames, the narration,
the render code and the studio page that shows the render happening.

**The studio page: https://kallaguntaashok.github.io/padmanabhaswamy-3d/studio/**

## Where everything is

| What | Where |
| --- | --- |
| The brief. Read this first. | [`BRIEF-3D.md`](BRIEF-3D.md) |
| The look, in seventeen frames | [`samples/frames/`](samples/frames) and [`samples/FRAME-MAP.md`](samples/FRAME-MAP.md), which says which shots each frame covers |
| The proof shot, six seconds of our own work | `samples/current-proof-shot.mp4` |
| The narration, and its script with the measured unit table | [`narration/`](narration) |
| How these films are rendered, what that buys and what it costs | [`PIPELINE.md`](PIPELINE.md) |
| The render code: the frame-by-frame renderer, the runtime, the vendored three.js | [`film/`](film) |
| The scene: the `PLAN` shot list and the geometry | [`film/scenes/padmanabhaswamy/`](film/scenes/padmanabhaswamy) |
| The studio page: render status and the style board | [`studio/`](studio) |

`studio/README.md` covers the status script, the `status.json` contract and the one line the render
loop needs. `film/DEPENDENCIES.md` covers what the renderer needs installed.

## The state of the look, said plainly

The compound's layout is real, measured from OpenStreetMap. The look is still being corrected, so the
two frames on the studio page are work in progress and not the final frames.

## The scene does not run from this repository yet

`film/scenes/padmanabhaswamy/` holds the scene, copied here so the work is in one place. It was
written to run inside `kallaguntaashok/instinct-3d`, against that repository's server root, and it
reaches outside its own folder by absolute path: the render runtime, the narration timings, three.js,
the postprocessing addons and one npm geometry helper. Ten paths in all, listed in
[`film/scenes/padmanabhaswamy/NOTE.md`](film/scenes/padmanabhaswamy/NOTE.md).

So the runnable copy is still the one in `instinct-3d`, which is what the current frames were
rendered from. To make this one run, those ten paths get rewritten against `film/`'s layout and
`npm install` runs in `film/`. That is a small job, but it needs a render to prove it, so it has not
been done blind.

## Running it

- **The studio page** needs nothing: open `studio/index.html`, or use the live URL above. It is one
  static file with inline CSS and JS.
- **The renderer** lives in `film/`. Install its dependencies with `npm install` in that folder, then
  use the scripts in `film/package.json` (`render`, `readcheck`, `serve`).

## What this repository replaces

`kallaguntaashok/padmanabhaswamy-film` and `kallaguntaashok/padmanabhaswamy-studio` are superseded by
this one. Both have been left exactly as they were, with their history intact. **They should be
deleted once Ashok agrees**, and nothing else depends on them.

## The rule at the top of the brief

Build ten seconds first. Render the first ten seconds as a sample and hand that back for approval
before building the other forty shots. See the top of `BRIEF-3D.md`.
