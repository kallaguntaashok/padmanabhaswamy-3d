# Vendored third-party code

## explainer-video (renderer + runtime)

- Source: https://github.com/doorlessai/explainer-video
- Commit vendored: `47369c4ae24036b039a5edf14ee260b03a516355` (2026-12-18)
- Licence: MIT, Copyright (c) 2026 Crazy Mei (@CrazyKaomei / github.com/kaomei)
- Full licence text: `vendor/explainer-video/LICENSE` (kept verbatim)

### What is included, unmodified

| Path | Upstream path | Purpose |
| --- | --- | --- |
| `core/render/render-video.mjs` | `core/render/render-video.mjs` | Headless frame capture to H.264 MP4 |
| `core/render/browser.mjs` | `core/render/browser.mjs` | Finds local Chrome/Edge, launches Playwright-Core |
| `core/render/server.mjs` | `core/render/server.mjs` | Zero-dependency static server used during capture |
| `core/runtime/*.js` | `core/runtime/*.js` | Deterministic stage, motion/easing, primitives |
| `vendor/three.module.js` | `docs/vendor/three.module.js` | Three.js ES module build the demos import |

These files are copied as-is. Their copyright headers are intact and must stay
intact. Local changes to this repository do not belong in this folder; put
project code in `studio/` and `topics/` instead.

### What is not included

Upstream's `styles/` (132 style templates, ~12 MB) and `docs/` (demos and
generated cards, ~104 MB) are left out to keep the clone small. Pull them from
the upstream repository if you want the full template gallery.

## three-addons (post-processing modules)

- Source: the `three` npm package at the version pinned in the root `package.json` (0.170.0), the
  same revision as the vendored `three.module.js` (r170).
- Licence: MIT, Copyright (c) 2010-2024 three.js authors. Same licence as Three.js itself.
- Path here: `vendor/explainer-video/vendor/three-addons/`

Upstream ships these under `examples/jsm/`. They are copied unmodified because a scene needs
`EffectComposer`, `RenderPass` and `SSAOPass` for ambient occlusion, and the studio's static server
serves `vendor/` but not `node_modules/`. Only what is needed is here:

| Path | Upstream path |
| --- | --- |
| `postprocessing/EffectComposer.js` | `examples/jsm/postprocessing/EffectComposer.js` |
| `postprocessing/RenderPass.js` | `examples/jsm/postprocessing/RenderPass.js` |
| `postprocessing/SSAOPass.js` | `examples/jsm/postprocessing/SSAOPass.js` |
| `postprocessing/Pass.js` | `examples/jsm/postprocessing/Pass.js` |
| `postprocessing/MaskPass.js` | `examples/jsm/postprocessing/MaskPass.js` |
| `postprocessing/ShaderPass.js` | `examples/jsm/postprocessing/ShaderPass.js` |
| `shaders/CopyShader.js` | `examples/jsm/shaders/CopyShader.js` |
| `shaders/SSAOShader.js` | `examples/jsm/shaders/SSAOShader.js` |
| `math/SimplexNoise.js` | `examples/jsm/math/SimplexNoise.js` |

They import `three` by bare specifier, which the scene's import map points at the vendored
`three.module.js`, so there is only ever one copy of Three.js in a page.

### Three.js

Three.js is installed from npm (`three` in `package.json`) and is also vendored
at `vendor/explainer-video/vendor/three.module.js` because some runtime files
import it by absolute path. Three.js is MIT licensed,
Copyright (c) 2010-2024 three.js authors.
