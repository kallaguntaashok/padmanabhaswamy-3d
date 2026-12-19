# The Padmanabhaswamy scene

These files are the scene: `index.html` holds the `PLAN` array (one entry per shot, weighted
inside a narration unit) and the camera rig; `sets.js`, `sets2.js`, `doors.js`, `exhibit.js`,
`detail.js`, `sanctum.js`, `deity.js` and `surface.js` build the geometry.

**Copied here for reference. It does not run from this repository yet.**

It was written to run inside `kallaguntaashok/instinct-3d`, against that repository's server root,
and it reaches outside its own folder by absolute path:

| What it asks for | Where that lives in instinct-3d |
| --- | --- |
| `/topics/padmanabhaswamy/core/runtime/*.js` | the render runtime |
| `/topics/padmanabhaswamy/narration/padmanabhaswamy/timings.json` | the narration timings the cut is built from |
| `/vendor/explainer-video/vendor/three.module.js` | three.js |
| `/vendor/explainer-video/vendor/three-addons/postprocessing/*.js` | EffectComposer, RenderPass, SSAOPass |
| `/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js` (in `surface.js`) | an npm dependency |

Until those ten paths are rewritten against this repo's layout (and `npm install` has run), the
working copy of the scene is the one in `instinct-3d`. That is the copy the current frames were
rendered from.
