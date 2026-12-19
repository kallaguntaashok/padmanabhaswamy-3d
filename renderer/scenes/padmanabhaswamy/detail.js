/**
 * padmanabhaswamy-vaults · close detail set
 *
 * The hardware, shot close, on the same field and the same light rig as the gold exhibits so the
 * two series sit in one visual language. Four objects, one per shot:
 *
 *   stud   a domed brass stud on a ring base, driven into timber, with the socket shadow in the
 *          wood and a worn arris along the edge of the board
 *   bolt   an iron bolt bar through two staples, with a pull ring, rust in the pits
 *   hinge  a strap hinge with its pin and rivets, iron on timber
 *   jamb   the cut edge of a granite jamb with a chipped corner, and the step below it
 *
 * The material is the subject here: stone grain, iron with rust sitting in the low places, timber
 * with the arris worn pale where hands have passed.
 */

import { field, rig } from "./exhibit.js";
import { dress } from "./surface.js";

const DET = { stud: 0, bolt: 4.6, hinge: 9.2, jamb: 13.8 };
export const DETAIL_X = DET;

function timberBoard(T, P, x, w = 2.6, h = 1.9) {
  const g = new T.Group();
  g.position.x = x;
  const teak = new T.MeshStandardMaterial({ color: 0x3f2817, roughness: 0.72, metalness: 0.04 });
  dress(T, teak, "wood", { seed: 61, repeat: 2 });
  const board = new T.Mesh(new T.BoxGeometry(w, h, 0.34), teak);
  board.position.set(0, h / 2 - 0.05, 0);
  board.castShadow = true;
  board.receiveShadow = true;
  g.add(board);
  // the worn arris: the top edge of the board is pale where hands and cloth have rubbed it
  const worn = new T.MeshStandardMaterial({ color: 0x8a6a45, roughness: 0.55, metalness: 0.03 });
  const arris = new T.Mesh(new T.BoxGeometry(w, 0.05, 0.05), worn);
  arris.position.set(0, h - 0.07, 0.165);
  g.add(arris);
  const arrisSide = new T.Mesh(new T.BoxGeometry(0.05, h, 0.05), worn);
  arrisSide.position.set(w / 2 - 0.02, h / 2 - 0.05, 0.165);
  g.add(arrisSide);
  return { group: g, board };
}

/** a domed stud on a ring base, set into the timber, with its socket shadow */
function studSet(T, P, x) {
  const { group } = timberBoard(T, P, x);
  // dull brass, not polished: darker, rougher, with tarnish sitting in the crevices
  const brass = new T.MeshStandardMaterial({ color: 0x866322, roughness: 0.66, metalness: 0.55 });
  dress(T, brass, "metal", { seed: 64, repeat: 2 });
  const tarnish = new T.MeshStandardMaterial({ color: 0x241a0c, roughness: 1.0, metalness: 0.15 });
  const one = (sx, sy, r) => {
    // the socket: a dark disc let into the wood, behind the ring, so the stud sits IN the timber
    // a shallow socket: the dome sits into the timber, not above a black ring
    const socket = new T.Mesh(new T.CylinderGeometry(r * 0.90, r * 0.90, 0.02, 24), tarnish);
    socket.rotation.x = Math.PI / 2;
    socket.position.set(sx, sy, 0.169);
    group.add(socket);
    // the ring base: a torus already faces +z, no rotation needed
    const ring = new T.Mesh(new T.TorusGeometry(r * 0.96, r * 0.085, 8, 26), brass);
    ring.position.set(sx, sy, 0.171);
    group.add(ring);
    // the dome: a hemisphere turned to face the camera, flattened so it is a dome and not a ball
    const dome = new T.Mesh(new T.SphereGeometry(r * 0.98, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2), brass);
    dome.rotation.x = Math.PI / 2;
    dome.scale.set(1, 1, 0.58);
    dome.position.set(sx, sy, 0.169);
    dome.castShadow = true;
    group.add(dome);
  };
  one(0, 1.15, 0.26);
  for (const [sx, sy] of [[-0.60, 1.15], [0.60, 1.15], [-0.60, 0.55], [0.60, 0.55], [0, 0.55]]) one(sx, sy, 0.20);
  return group;
}

/** iron, with rust sitting in the low places */
function ironMaterial(T) {
  const m = new T.MeshStandardMaterial({ color: 0x35322d, roughness: 0.74, metalness: 0.60 });
  dress(T, m, "metal", { seed: 62, repeat: 3 });
  return m;
}
/** rust: flat patches sunk into the surface, never raised balls */
function rustPatches(T, parent, spots) {
  const rust = new T.MeshStandardMaterial({ color: 0x3f2410, roughness: 1.0, metalness: 0.0 });
  for (const [px, py, pz, pr] of spots) {
    const p = new T.Mesh(new T.CircleGeometry(pr, 10), rust);
    p.position.set(px, py, pz);
    parent.add(p);
  }
}

/** the bolt bar through two staples, with a pull ring: round bar stock, not planks */
function boltSet(T, P, x) {
  const { group } = timberBoard(T, P, x);
  const iron = ironMaterial(T);
  const bar = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 1.9, 16), iron);
  bar.rotation.z = Math.PI / 2;
  bar.position.set(0, 1.05, 0.28);
  bar.castShadow = true;
  group.add(bar);
  rustPatches(T, group, [[-0.45, 1.10, 0.352, 0.035], [0.28, 1.00, 0.352, 0.028], [0.74, 1.09, 0.352, 0.030]]);
  // staples: two legs and a bridge, all round stock, standing proud of the board
  for (const bx of [-0.60, 0.52]) {
    for (const lx of [-0.09, 0.09]) {
      const leg = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.40, 10), iron);
      leg.position.set(bx + lx, 1.05, 0.20);
      group.add(leg);
    }
    const bridge = new T.Mesh(new T.CylinderGeometry(0.035, 0.035, 0.24, 10), iron);
    bridge.rotation.z = Math.PI / 2;
    bridge.position.set(bx, 1.25, 0.20);
    group.add(bridge);
    for (const lx of [-0.09, 0.09]) {
      const elbow = new T.Mesh(new T.SphereGeometry(0.035, 10, 8), iron);
      elbow.position.set(bx + lx, 1.25, 0.20);
      group.add(elbow);
    }
  }
  // the pull ring, small and hanging from the end of the bar
  const ring = new T.Mesh(new T.TorusGeometry(0.13, 0.030, 10, 26), iron);
  ring.position.set(1.00, 0.94, 0.28);
  ring.rotation.y = 0.15;
  ring.castShadow = true;
  group.add(ring);
  const eye = new T.Mesh(new T.TorusGeometry(0.045, 0.018, 8, 16), iron);
  eye.position.set(1.00, 1.04, 0.28);
  group.add(eye);
  return group;
}

/** the strap hinge: strap, pin, rivets */
function hingeSet(T, P, x) {
  const { group } = timberBoard(T, P, x);
  const iron = ironMaterial(T);
  const strap = new T.Mesh(new T.BoxGeometry(1.30, 0.11, 0.055), iron);
  strap.position.set(0.30, 1.30, 0.235);
  strap.rotation.z = 0.012;
  strap.castShadow = true;
  group.add(strap);
  // the free end tapers: a flattened cone, small, blending into the strap
  const tip = new T.Mesh(new T.CylinderGeometry(0.012, 0.062, 0.26, 4), iron);
  tip.rotation.z = -Math.PI / 2;
  tip.rotation.x = Math.PI / 4;
  tip.scale.set(1, 1, 0.42);
  tip.position.set(1.06, 1.30, 0.235);
  group.add(tip);
  // the pin: the knuckle the strap turns on
  const pin = new T.Mesh(new T.CylinderGeometry(0.062, 0.062, 0.86, 14), iron);
  pin.position.set(-0.42, 1.30, 0.24);
  pin.castShadow = true;
  group.add(pin);
  for (const py of [-0.30, 0.30]) {
    const cap = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.05, 14), iron);
    cap.position.set(-0.42, 1.30 + py, 0.24);
    group.add(cap);
  }
  // rivets: domed heads, sunk slightly into the strap
  for (const rx of [-0.05, 0.42, 0.88]) {
    const rivet = new T.Mesh(new T.SphereGeometry(0.045, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), iron);
    rivet.rotation.x = Math.PI / 2;
    rivet.scale.set(1, 1, 0.6);
    rivet.position.set(rx, 1.30, 0.262);
    group.add(rivet);
  }
  rustPatches(T, group, [[-0.30, 1.34, 0.265, 0.045], [0.62, 1.26, 0.265, 0.035]]);
  return group;
}

/** granite, close up: speckle, because at this range a flat grey is cardboard */
function graniteTexture(T) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d");
  x.fillStyle = "#6b6b68";
  x.fillRect(0, 0, 512, 512);
  let sd = 17;
  const rnd = () => { sd = (sd * 1103515245 + 12345) % 2147483648; return sd / 2147483648; };
  for (let i = 0; i < 14000; i++) {
    const px = rnd() * 512, py = rnd() * 512, r = 0.6 + rnd() * 2.4;
    const v = rnd();
    x.fillStyle = v < 0.45 ? "rgba(40,40,38,0.55)" : v < 0.85 ? "rgba(150,150,144,0.45)" : "rgba(210,208,200,0.5)";
    x.beginPath();
    x.arc(px, py, r, 0, Math.PI * 2);
    x.fill();
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

/** the cut edge of a granite jamb, with a chipped corner, and the step below it */
function jambSet(T, P, x) {
  const g = new T.Group();
  g.position.x = x;
  const gtex = graniteTexture(T);
  const stone = new T.MeshStandardMaterial({ map: gtex, color: 0x8f8f8b, roughness: 0.96, metalness: 0.03 });
  const fresh = new T.MeshStandardMaterial({ map: gtex, color: 0xadaba1, roughness: 1.0, metalness: 0.02 });
  // the block is built in two pieces so the top corner is genuinely missing, not covered by a plate
  const main = new T.Mesh(new T.BoxGeometry(1.35, 1.9, 0.9), stone);
  main.position.set(-0.175, 0.95, -0.1);
  main.castShadow = true;
  main.receiveShadow = true;
  g.add(main);
  const lowCorner = new T.Mesh(new T.BoxGeometry(0.35, 1.60, 0.9), stone);
  lowCorner.position.set(0.675, 0.80, -0.1);
  lowCorner.castShadow = true;
  lowCorner.receiveShadow = true;
  g.add(lowCorner);
  // the fracture: irregular, angled facets instead of a clean step, with chips running off it
  const facets = [
    [0.560, 1.575, -0.10, 0.13, 0.10, 0.88, 0.22, 0.10],
    [0.660, 1.620, -0.10, 0.15, 0.13, 0.88, -0.16, 0.22],
    [0.745, 1.545, -0.10, 0.09, 0.09, 0.88, 0.34, -0.08],
  ];
  for (const [fx, fy, fz, fw, fh, fd, ra, rb] of facets) {
    const f = new T.Mesh(new T.BoxGeometry(fw, fh, fd), fresh);
    f.position.set(fx, fy, fz);
    f.rotation.set(ra, rb, 0.18);
    g.add(f);
  }
  // the vertical break face, three angled panels rather than one flat plane
  for (const [py, ph, ang] of [[1.70, 0.34, -0.10], [1.44, 0.26, 0.12], [1.20, 0.20, -0.06]]) {
    const panel = new T.Mesh(new T.BoxGeometry(0.03, ph, 0.86), fresh);
    panel.position.set(0.503, py, -0.10);
    panel.rotation.set(ang, 0.06, 0.04);
    g.add(panel);
  }
  // two smaller chips running off the break, taking the arris with them
  for (const [cx, cy, cz, cr, cr2] of [[0.47, 1.865, 0.20, 0.075, 0.05], [0.30, 1.880, 0.26, 0.055, 0.03]]) {
    const chip = new T.Mesh(new T.IcosahedronGeometry(cr, 0), fresh);
    chip.position.set(cx, cy, cz);
    chip.rotation.set(cr * 7, cr2 * 9, cr * 5);
    g.add(chip);
  }
  // the arris of the cut edge, worn a shade lighter
  const arris = new T.Mesh(new T.BoxGeometry(1.35, 0.025, 0.025), fresh);
  arris.position.set(-0.175, 1.885, 0.345);
  g.add(arris);
  // debris on the step: what came off the corner
  for (const [dx, dy, dz, dr] of [[0.44, 0.02, 0.62, 0.060], [0.62, 0.02, 0.52, 0.040], [0.28, 0.02, 0.74, 0.032], [0.52, 0.02, 0.80, 0.026]]) {
    const bit = new T.Mesh(new T.IcosahedronGeometry(dr, 0), stone);
    bit.position.set(dx, dy, dz);
    bit.rotation.set(dx * 3, dy * 9, dz * 5);
    g.add(bit);
  }
  // the step below, so the jamb has something to stand on
  const step = new T.Mesh(new T.BoxGeometry(2.6, 0.30, 1.1), stone);
  step.position.set(0, 0.15, 0.55);
  step.receiveShadow = true;
  g.add(step);
  // turned so the key rakes across the face and the break instead of hitting it square
  g.rotation.y = -0.34;
  return g;
}

export function buildDetail(T, P) {
  const g = new T.Group();
  g.add(field(T));
  for (const [name, x] of Object.entries(DET)) {
    rig(T, g, x);
    if (name === "stud") g.add(studSet(T, P, x));
    if (name === "bolt") g.add(boltSet(T, P, x));
    if (name === "hinge") g.add(hingeSet(T, P, x));
    if (name === "jamb") g.add(jambSet(T, P, x));
  }
  return g;
}
