# padmanabhaswamy-3d

A style and build brief for the 3D look of the Padmanabhaswamy vaults film: a Telugu YouTube
piece about the sealed chambers under the temple in Thiruvananthapuram, vertical 9:16, led by
narration, about one minute forty seconds.

- **[BRIEF-3D.md](BRIEF-3D.md)** — the brief. Read this first. It is the deliverable; the frames
  and the proof shot exist to illustrate it.
- **[PIPELINE.md](PIPELINE.md)** — what the films are actually rendered with, what that buys and
  what it costs, and what a 3D artist needs in order to pick it up.
- **`samples/frames/`** — seventeen stills from our own scene at 1080×1920, the exterior and crowd,
  the route, the five chamber interiors, the sealed door, and five single objects shot alone on a
  plain ground. These are the look we are building toward.
- **[samples/FRAME-MAP.md](samples/FRAME-MAP.md)** — which frame covers which shot of the 48-shot
  list, and one line on what each one shows.
- **`samples/current-proof-shot.mp4`** — six seconds of our own work in progress, a single camera
  move over the temple compound. It shows the geometry, the signage and the repetition working, and
  it shows what is still missing: it has no photographic insert anywhere.

The narration is in `narration/`: `narration-master.wav` (the real recording, eleven units joined,
3:15.52, 24 kHz mono), `narration-125.wav` (the same at 1.25 speed, 2:36.4) and `SCRIPT.md` (the
eleven units with their measured durations and the Telugu lines). The audio is the spine of the
film; every visual is timed to it.

**First deliverable: ten seconds, not the whole film.** See the rule at the top of BRIEF-3D.md.
Render the first ten seconds as a sample and hand that back for approval before building the rest.

Everything in `samples/` is our own render. There is no third-party footage in the working tree.

**History note.** Two third-party reference videos appear in the first two commits only. They were
removed from the working tree and the history was deliberately left alone. This repository must not
be made public: publish a clean copy made from the current working tree instead.
