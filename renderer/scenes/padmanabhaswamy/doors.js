/**
 * padmanabhaswamy-vaults · door sets
 *
 * The door beats are the spine of this piece, so no two of them may show the same door from the
 * same distance. Each variant below gives a different physical relationship to the door:
 *   teak    - the whole door in its granite surround, seen down the passage
 *   grille  - the outer iron grille, bars filling the frame
 *   iron    - the iron face of the second door, close, for raking light
 *   gap     - the dark line under the iron door
 *   inside  - the door from inside the chamber, silhouetted against the light outside
 *   detail  - the bolt, the hinge and a stud, at object scale
 *   underside - the underside of the floor slab and the dark gap under it
 */

import { roundedBoxGeometry } from "./surface.js";


const box = (T, parent, mat, x, y, z, w, h, d) => {
  const m = new T.Mesh(roundedBoxGeometry(T, w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
const cyl = (T, parent, mat, x, y, z, r, h, axis = "y", seg = 16) => {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  if (axis === "z") m.rotation.x = Math.PI / 2;
  if (axis === "x") m.rotation.z = Math.PI / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};

const stud = (T, g, P, x, y, z, r = 0.11) => {
  const s = new T.Mesh(new T.SphereGeometry(r, 10, 8), P.brass);
  s.position.set(x, y, z);
  s.castShadow = true;
  g.add(s);
};

// the leaf itself: planked teak with studs, hinges, a bolt and a ring handle
function leaf(T, P, { w = 4.4, h = 5.6, iron = false, planks = 5 } = {}) {
  const g = new T.Group();
  const mat = iron ? P.iron : P.teak;
  box(T, g, mat, 0, h / 2, 0, w, h, 0.36);
  // plank seams
  for (let i = 1; i < planks; i++) {
    box(T, g, iron ? P.graniteDark : P.dark, -w / 2 + (i * w) / planks, h / 2, 0.19, 0.05, h * 0.98, 0.03);
  }
  // studs, in the grid the doors actually carry
  for (let r = 0; r < 6; r++) {
    for (let c = 0; c < 5; c++) {
      stud(T, g, P, -w / 2 + 0.5 + (c * (w - 1.0)) / 4, 0.7 + (r * (h - 1.4)) / 5, 0.2, iron ? 0.15 : 0.115);
    }
  }
  // two strap hinges on the left edge
  for (const hy of [h * 0.26, h * 0.74]) {
    box(T, g, iron ? P.iron : P.brass, -w / 2 + 0.9, hy, 0.22, 1.7, 0.30, 0.10);
    cyl(T, g, iron ? P.iron : P.brass, -w / 2 + 0.16, hy, 0.24, 0.13, 0.7, "y", 12);
  }
  // the bolt: a heavy bar in a keeper, low on the right
  box(T, g, iron ? P.iron : P.brass, w / 2 - 0.9, h * 0.34, 0.26, 1.9, 0.16, 0.16);
  box(T, g, iron ? P.iron : P.brass, w / 2 - 1.9, h * 0.34, 0.28, 0.34, 0.34, 0.30);
  cyl(T, g, iron ? P.iron : P.brass, w / 2 - 0.35, h * 0.34, 0.36, 0.22, 0.10, "z", 12);
  // ring handle
  const ringH = new T.Mesh(new T.TorusGeometry(0.26, 0.05, 6, 16), iron ? P.iron : P.brass);
  ringH.position.set(w / 2 - 1.35, h * 0.52, 0.30);
  g.add(ringH);
  return g;
}

export function buildDoorSet(T, P, kind = "teak") {
  const g = new T.Group();
  const wallMat = new T.MeshStandardMaterial({ color: 0x7d7466, roughness: 0.94 });
  const darkMat = new T.MeshStandardMaterial({ color: 0x0b0d0f, roughness: 1 });

  if (kind === "underside") {
    // the treasury floor with its slab lifted: shot from low in front, so the lit underside of the
    // stone, the props holding it and the dark gap with its steps all read in one frame
    const floorMat = new T.MeshStandardMaterial({ color: 0x9c9282, roughness: 0.95 });
    const shaftMat = new T.MeshStandardMaterial({ color: 0x4d4539, roughness: 1 });
    const FT = 0.42;
    // floor built round a 4.0 x 3.2 opening (x -2.0..2.0, z -1.2..2.0)
    box(T, g, floorMat, 0, -FT / 2, -4.1, 13, FT, 5.8);
    box(T, g, floorMat, 0, -FT / 2, 4.6, 13, FT, 5.2);
    for (const sx of [-1, 1]) box(T, g, floorMat, sx * 4.5, -FT / 2, 0.4, 5.0, FT, 3.2);
    // the shaft below: dark stone walls, so the gap reads as depth and not as a hole in the render
    for (const sx of [-1, 1]) {
      const w = new T.Mesh(new T.PlaneGeometry(3.2, 4.4), shaftMat);
      w.position.set(sx * 2.0, -FT - 2.2, 0.4); w.rotation.y = -sx * Math.PI / 2; g.add(w);
    }
    const backW = new T.Mesh(new T.PlaneGeometry(4.0, 4.4), shaftMat);
    backW.position.set(0, -FT - 2.2, 2.0); backW.rotation.y = Math.PI; g.add(backW);
    const frontW = new T.Mesh(new T.PlaneGeometry(4.0, 4.4), shaftMat);
    frontW.position.set(0, -FT - 2.2, -1.2); g.add(frontW);
    // steps going down into the gap
    for (let i = 0; i < 8; i++) {
      box(T, g, shaftMat, 0, -FT - 0.16 - i * 0.32, 1.75 - i * 0.36, 3.6, 0.32, 0.38);
    }
    // the slab, lifted at its near edge on two props, overhanging the gap
    const slab = box(T, g, P.granite, 0, 1.12, 1.95, 4.0, 0.52, 3.0);
    slab.rotation.x = -0.30;
    for (const sx of [-1, 1]) box(T, g, P.graniteDark, sx * 1.55, 0.62, 0.75, 0.6, 1.05, 0.85);
    // a lamp down in the gap, and a rim light along the near lip of the opening
    const up = new T.PointLight(0xffd7a0, 24, 6, 2);
    up.position.set(0, -2.1, 0.4);
    g.add(up);
    const rim = new T.PointLight(0xffe0b0, 30, 7, 2);
    rim.position.set(-1.8, 1.5, -1.8);
    g.add(rim);
    const lip = new T.Mesh(new T.PlaneGeometry(4.0, 0.3), new T.MeshBasicMaterial({ color: 0x1e1811 }));
    lip.position.set(0, -0.005, -1.05);
    lip.rotation.x = -Math.PI / 2;
    g.add(lip);
    return g;
  }

  // every other variant stands in a passage cut through stone. The three-doorways set is exempt:
  // its own row of leaves is 11.4 m wide and the passage piers would swallow the outer two.
  if (kind !== "three") {
    box(T, g, wallMat, -4.1, 4.2, 0, 3.0, 8.4, 3.4);
    box(T, g, wallMat, 4.1, 4.2, 0, 3.0, 8.4, 3.4);
    box(T, g, wallMat, 0, 8.6, 0, 11.2, 1.6, 3.4);
    box(T, g, P.graniteDark, 0, 0.1, 0, 11.2, 0.2, 5.0);
  }

  if (kind === "snakes") {
    // the legend door: two serpents locked round a central boss, carved in relief on dark timber.
    // RECONSTRUCTION only - no photograph of any vault door exists, so this is the legend, not the record.
    const timber = new T.MeshStandardMaterial({ color: 0x2b1a10, roughness: 0.88 });
    box(T, g, timber, 0, 3.0, 0, 4.7, 6.1, 0.36);
    // grain: thin strips of slightly different timber, so the panel is not a flat colour
    const grainMat = new T.MeshStandardMaterial({ color: 0x3a2416, roughness: 0.92 });
    for (let i = 0; i < 7; i++) {
      box(T, g, grainMat, -2.1 + i * 0.7, 3.0, 0.19, 0.09, 5.9, 0.02);
    }
    // raised frame round the panel and a row of brass studs inside it
    for (const sx of [-1, 1]) box(T, g, grainMat, sx * 2.15, 3.0, 0.30, 0.36, 5.9, 0.22);
    box(T, g, grainMat, 0, 5.85, 0.30, 4.7, 0.36, 0.22);
    box(T, g, grainMat, 0, 0.15, 0.30, 4.7, 0.36, 0.22);
    const studMat = new T.MeshStandardMaterial({ color: 0xc9a24a, metalness: 0.9, roughness: 0.3 });
    for (let i = 0; i < 9; i++) {
      for (const sx of [-1, 1]) {
        const st = new T.Mesh(new T.SphereGeometry(0.075, 8, 6), studMat);
        st.position.set(sx * 1.82, 0.65 + i * 0.6, 0.24); st.scale.z = 0.6; g.add(st);
      }
    }
    const brass = new T.MeshStandardMaterial({ color: 0xb8873a, metalness: 0.9, roughness: 0.35 });
    const eyeMat = new T.MeshStandardMaterial({ color: 0x120c06, metalness: 0.4, roughness: 0.25 });
    const tongueMat = new T.MeshStandardMaterial({ color: 0x7a2418, roughness: 0.6 });
    // the boss the two snakes lock around
    const boss = new T.Mesh(new T.TorusGeometry(0.62, 0.14, 10, 24), brass);
    boss.position.set(0, 3.0, 0.36); g.add(boss);
    const bossPlate = new T.Mesh(new T.CylinderGeometry(0.40, 0.40, 0.10, 18), brass);
    bossPlate.rotation.x = Math.PI / 2; bossPlate.position.set(0, 3.0, 0.34); g.add(bossPlate);
    // a body swept as overlapping spheres so the radius tapers from neck to tail, and the
    // highlight breaks up along the coils instead of running down one clean tube
    const body = (pts, rHead, rTail, n) => {
      const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], p[2])));
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1);
        const p = curve.getPoint(u);
        const r = rHead + (rTail - rHead) * Math.pow(u, 0.75);
        const s = new T.Mesh(new T.SphereGeometry(r, 10, 8), brass);
        s.position.copy(p); s.castShadow = true; g.add(s);
      }
      return curve;
    };
    // serpent A: tail low left, body up round the boss on the left, head rearing above it
    body([[-1.70, 0.70, 0.26], [-1.30, 1.50, 0.30], [-0.95, 2.30, 0.34], [-0.30, 2.95, 0.46],
          [0.45, 3.05, 0.46], [1.05, 3.75, 0.34], [0.95, 4.55, 0.30], [0.55, 5.00, 0.28]], 0.20, 0.045, 150);
    // serpent B: the mirror, tail low right, head rearing on the right
    body([[1.70, 0.70, 0.26], [1.30, 1.50, 0.30], [0.95, 2.30, 0.22], [0.30, 2.95, 0.16],
          [-0.45, 3.05, 0.16], [-1.05, 3.75, 0.30], [-0.95, 4.55, 0.30], [-0.55, 5.00, 0.28]], 0.20, 0.045, 150);
    // heads: broad wedge, jaw line, eyes proud of the skull, forked tongue
    for (const sx of [-1, 1]) {
      const hd = new T.Group();
      hd.position.set(sx * 0.55, 5.10, 0.30);
      hd.rotation.z = -sx * 0.35;
      const skull = new T.Mesh(new T.SphereGeometry(0.24, 12, 10), brass);
      skull.scale.set(1.55, 0.62, 1.0); skull.position.set(sx * 0.12, 0.10, 0); hd.add(skull);
      const snout = new T.Mesh(new T.ConeGeometry(0.15, 0.40, 8), brass);
      snout.rotation.z = -sx * Math.PI / 2; snout.position.set(sx * 0.42, 0.10, 0); hd.add(snout);
      const jaw = new T.Mesh(new T.BoxGeometry(0.36, 0.07, 0.20), brass);
      jaw.position.set(sx * 0.22, -0.03, 0); hd.add(jaw);
      for (const sz of [-1, 1]) {
        const eye = new T.Mesh(new T.SphereGeometry(0.068, 8, 6), eyeMat);
        eye.position.set(sx * 0.06, 0.20, sz * 0.17); hd.add(eye);
        const fork = new T.Mesh(new T.ConeGeometry(0.022, 0.34, 6), tongueMat);
        fork.rotation.z = -sx * (Math.PI / 2 - 0.25);
        fork.rotation.x = sz * 0.28;
        fork.position.set(sx * 0.62, -0.04, sz * 0.05); hd.add(fork);
      }
      g.add(hd);
    }
    const rakeL = new T.PointLight(0xffd9a0, 26, 8, 2);
    rakeL.position.set(-3.2, 2.4, 2.2); g.add(rakeL);
    const rakeR = new T.PointLight(0xffc27a, 14, 7, 2);
    rakeR.position.set(3.2, 4.6, 1.8); g.add(rakeR);
    const fill = new T.PointLight(0xbcd0e0, 8, 7, 2);
    fill.position.set(0.6, 1.4, 2.6); g.add(fill);
    return g;
  }

  if (kind === "snakes") {
    // the legend door: two interlocked serpents carved in relief on a teak leaf. RECONSTRUCTION
    // only - no photograph of any vault door exists, so this design is the legend, not the record.
    const leafMat = new T.MeshStandardMaterial({ color: 0x3e2718, roughness: 0.86 });
    box(T, g, leafMat, 0, 3.0, 0, 4.7, 6.1, 0.36);
    box(T, g, P.granite, 0, 6.35, 0, 5.5, 0.55, 0.75);
    for (const sx of [-1, 1]) box(T, g, P.granite, sx * 2.7, 3.0, 0, 0.8, 6.4, 0.75);
    const brass = new T.MeshStandardMaterial({ color: 0xc99b3c, metalness: 0.95, roughness: 0.24, emissive: 0x1a1004, emissiveIntensity: 0.2 });
    const tube = (pts, r) => {
      const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(p[0], p[1], p[2])));
      const m = new T.Mesh(new T.TubeGeometry(curve, 96, r, 10, false), brass);
      m.castShadow = true; g.add(m); return m;
    };
    tube([[-1.55, 0.55, 0.22], [-0.35, 1.35, 0.30], [0.85, 2.25, 0.30], [0.15, 3.15, 0.30],
          [-1.05, 3.85, 0.30], [-0.15, 4.85, 0.28], [0.95, 5.30, 0.26]], 0.155);
    tube([[1.55, 0.55, 0.22], [0.35, 1.35, 0.30], [-0.85, 2.25, 0.30], [-0.15, 3.15, 0.30],
          [1.05, 3.85, 0.30], [0.15, 4.85, 0.28], [-0.95, 5.30, 0.26]], 0.155);
    for (const sx of [-1, 1]) {
      const hood = new T.Mesh(new T.SphereGeometry(0.30, 12, 10), brass);
      hood.position.set(sx * 0.95, 5.12, 0.26); hood.scale.set(1.5, 0.55, 0.62); g.add(hood);
      const hd = new T.Mesh(new T.SphereGeometry(0.24, 12, 10), brass);
      hd.position.set(sx * 0.95, 5.38, 0.28); hd.scale.set(0.9, 0.72, 1.15); g.add(hd);
      // a tapered snout, so the head reads as a snake and not as a bead
      const snout = new T.Mesh(new T.ConeGeometry(0.16, 0.46, 10), brass);
      snout.position.set(sx * 0.72, 5.52, 0.30);
      snout.rotation.z = sx * 0.9; snout.rotation.x = -0.3; g.add(snout);
    }
    const rakeL = new T.PointLight(0xffd9a0, 30, 9, 2);
    rakeL.position.set(-3.4, 2.2, 2.4); g.add(rakeL);
    const rakeR = new T.PointLight(0xffc27a, 18, 8, 2);
    rakeR.position.set(3.4, 4.6, 2.0); g.add(rakeR);
    return g;
  }

  if (kind === "grille") {
    // the outer grille: iron bars in a stone frame, the teak door dark behind them
    box(T, g, darkMat, 0, 3.0, -1.1, 4.6, 6.0, 0.3);
    for (let i = 0; i < 9; i++) {
      cyl(T, g, P.iron, -2.1 + i * 0.525, 3.0, 0, 0.075, 6.0, "y", 10);
    }
    for (let r = 0; r < 4; r++) {
      box(T, g, P.iron, 0, 0.9 + r * 1.45, 0.02, 4.5, 0.14, 0.14);
    }
    box(T, g, P.granite, 0, 6.2, 0, 5.4, 0.6, 0.7);
    box(T, g, P.granite, -2.6, 3.0, 0, 0.8, 6.4, 0.7);
    box(T, g, P.granite, 2.6, 3.0, 0, 0.8, 6.4, 0.7);
    return g;
  }

  if (kind === "inside") {
    // seen from inside the chamber: the door dark against the light bleeding round its edges
    box(T, g, new T.MeshBasicMaterial({ color: 0xd9c9a8 }), 0, 3.0, 1.9, 7.4, 7.2, 0.2);
    const d = leaf(T, P, { w: 4.4, h: 5.6 });
    d.position.set(0, 0, 0);
    g.add(d);
    const back = new T.PointLight(0xffe4b8, 40, 14, 2);
    back.position.set(0, 3.0, 1.4);
    g.add(back);
    return g;
  }

  if (kind === "three") {
    // THREE DOORWAYS, seen together, for the line that says the deity is seen through three of
    // them. Three leaves in one row on one plinth, separated by four granite piers, each lit by its
    // own lamp, so the picture says "three" without any caption having to.
    const plinth = box(T, g, P.granite, 0, 0.20, 0, 13.0, 0.40, 2.6);
    plinth.receiveShadow = true;
    for (const dx of [-3.9, 0, 3.9]) {
      const one = leaf(T, P, { w: 2.5, h: 3.6 });
      one.position.set(dx, 0.40, 0);
      g.add(one);
      const dl = new T.PointLight(0xffd2a0, 30, 7.0, 2);
      dl.position.set(dx, 2.70, 1.9);
      g.add(dl);
    }
    for (const px of [-6.2, -1.95, 1.95, 6.2]) {
      box(T, g, P.granite, px, 2.20, 0, 0.55, 4.0, 0.9);
    }
    // the wall behind, well back, so the row stands against a ground and not against the void
    box(T, g, P.graniteDark, 0, 2.4, -2.0, 13.4, 5.6, 0.4);
    return g;
  }
  const d = leaf(T, P, { w: 4.4, h: 5.6, iron: kind === "iron" || kind === "gap" });
  // the "three" facade builds its own three leaves, so the single door leaf is not added for it
  if (kind !== "three") g.add(d);
  if (kind === "gap") {
    // the light on the far side of the door, leaking through the line under it
    box(T, g, new T.MeshBasicMaterial({ color: 0xffe0a8 }), 0, 0.03, -0.5, 4.3, 0.12, 0.5);
    const under = new T.PointLight(0xffd08a, 24, 6, 2);
    under.position.set(0, 0.15, 0.9);
    g.add(under);
  }
  if (kind === "iron" || kind === "gap" || kind === "detail") {
    // a lamp set low and to one side, so the surface rakes rather than faces the light
    const rake = new T.PointLight(0xffcf94, 90, 22, 2);
    rake.position.set(-3.4, 1.1, 3.4);
    g.add(rake);
  }
  if (kind === "detail") {
    // THE HARDWARE, AT OBJECT SCALE. Every shot in this set frames one object close enough that
    // its material has to hold up: the timber grain behind it, the brass of a stud, the iron of
    // the bolt and the strap hinge, the cut edge of the granite jamb, and a chain link and a coin
    // where the gold beat needs them.
    // timber face, filling the back of the frame
    const face = box(T, g, P.teak, 0, 2.2, 0, 6.2, 4.4, 0.30);
    // a few plank joints, so the timber reads as boards and not as one slab
    for (let i = 1; i < 4; i++) {
      box(T, g, new T.MeshStandardMaterial({ color: 0x2e1c10, roughness: 0.9 }), 0, 2.2, 0.16, 6.0, 0.03, 0.02);
      // (a joint line is enough; the boards are one face at this scale)
      break;
    }

    // ---- one stud: a domed head on a ring base, driven into the timber, plus its neighbours
    const stud = (x, y, r) => {
      const ring = new T.Mesh(new T.TorusGeometry(r * 1.06, r * 0.20, 8, 20), P.brass);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(x, y, 0.17);
      g.add(ring);
      const dome = new T.Mesh(new T.SphereGeometry(r, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), P.brass);
      dome.rotation.x = -Math.PI / 2;
      dome.position.set(x, y, 0.17);
      dome.castShadow = true;
      g.add(dome);
      // the socket shadow round the stud, so it sits in the wood rather than on it
      const socket = new T.Mesh(new T.TorusGeometry(r * 1.25, r * 0.10, 6, 18), new T.MeshStandardMaterial({ color: 0x140c06, roughness: 1 }));
      socket.rotation.x = Math.PI / 2;
      socket.position.set(x, y, 0.155);
      g.add(socket);
    };
    stud(-1.55, 2.55, 0.24);          // the hero stud, the one the camera frames
    for (const [sx, sy] of [[-2.35, 2.55], [-0.75, 2.55], [-2.35, 1.75], [-1.55, 1.75], [-0.75, 1.75]]) stud(sx, sy, 0.19);

    // ---- the bolt: an iron bar sliding through two staples, with a hasp over it
    const ironMat = P.iron;
    const bar = box(T, g, ironMat, 0.35, 2.02, 0.36, 2.9, 0.17, 0.17);
    for (const bx of [-0.55, 1.15]) {
      // staple: two legs and a bridge, standing proud of the timber
      for (const lx of [-0.11, 0.11]) box(T, g, ironMat, bx + lx, 2.02, 0.30, 0.07, 0.46, 0.07);
      box(T, g, ironMat, bx, 2.24, 0.34, 0.30, 0.07, 0.12);
    }
    // the handle ring on the end of the bar
    const pull = new T.Mesh(new T.TorusGeometry(0.20, 0.045, 8, 22), ironMat);
    pull.position.set(1.85, 1.90, 0.36);
    g.add(pull);

    // ---- the strap hinge: a tapered iron strap with a pin and rivets
    const strap = box(T, g, ironMat, -2.0, 2.95, 0.34, 1.9, 0.13, 0.10);
    strap.rotation.z = 0.02;
    const pin = new T.Mesh(new T.CylinderGeometry(0.075, 0.075, 0.9, 12), ironMat);
    pin.position.set(-2.98, 2.95, 0.36);
    g.add(pin);
    for (const rx of [-2.7, -2.15, -1.5]) {
      const rivet = new T.Mesh(new T.SphereGeometry(0.06, 10, 8), ironMat);
      rivet.position.set(rx, 2.95, 0.40);
      g.add(rivet);
    }

    // ---- the granite jamb: a cut edge on the right, with a chipped corner
    const jamb = box(T, g, P.granite, 2.95, 2.2, 0.55, 1.1, 4.4, 1.3);
    const chip = box(T, g, P.granite, 2.42, 3.95, 0.95, 0.26, 0.26, 0.26);
    chip.rotation.set(0.5, 0.4, 0.6);

    // ---- a single chain link, resting against the timber, for the gold beat's close-up
    const link = new T.Mesh(new T.TorusGeometry(0.34, 0.085, 10, 26), P.gold);
    link.position.set(1.75, 0.95, 0.55);
    link.rotation.set(0.35, 0.5, 0.15);
    link.castShadow = true;
    g.add(link);

    // ---- a coin, standing on edge against the timber, face to the camera
    const coin = new T.Group();
    const disc = new T.Mesh(new T.CylinderGeometry(0.30, 0.30, 0.055, 26), P.gold);
    disc.rotation.x = Math.PI / 2;
    coin.add(disc);
    const rim = new T.Mesh(new T.TorusGeometry(0.28, 0.022, 8, 30), P.gold);
    coin.add(rim);
    // a raised device on the face: a small cross and four beads, enough to read as a struck coin
    box(T, coin, P.gold, 0, 0, 0.035, 0.30, 0.045, 0.02);
    box(T, coin, P.gold, 0, 0, 0.035, 0.045, 0.30, 0.02);
    for (const [ax, ay] of [[0.16, 0.16], [-0.16, 0.16], [0.16, -0.16], [-0.16, -0.16]]) {
      const bead = new T.Mesh(new T.SphereGeometry(0.035, 8, 6), P.gold);
      bead.position.set(ax, ay, 0.035);
      coin.add(bead);
    }
    coin.position.set(0.55, 0.95, 0.45);
    coin.rotation.set(-0.10, 0.18, 0.06);
    g.add(coin);

    // raking key from the left, so every chamfer and every dome catches a highlight
    const key = new T.PointLight(0xffd2a0, 60, 8, 2);
    key.position.set(-2.6, 3.4, 2.4);
    g.add(key);
    const fill = new T.PointLight(0x9fb6cc, 10, 6, 2);
    fill.position.set(2.6, 1.8, 2.2);
    g.add(fill);
    return g;
  }
  // granite surround for the whole-door framings
  box(T, g, P.granite, -3.0, 3.2, 0.1, 1.7, 6.4, 1.5);
  box(T, g, P.granite, 3.0, 3.2, 0.1, 1.7, 6.4, 1.5);
  box(T, g, P.granite, 0, 6.8, 0.1, 7.7, 1.7, 1.5);
  return g;
}
