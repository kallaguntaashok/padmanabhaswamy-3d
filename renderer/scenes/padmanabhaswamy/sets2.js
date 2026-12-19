/**
 * padmanabhaswamy-vaults · exterior sets, second pass
 *
 * The gopuram is rebuilt for silhouette and rhythm: a continuous taper, seven carved storeys,
 * arched niches between pilasters, strong cornice shadow lines, a corbelled roof and a row of
 * seven gold finials. It sits on a granite plinth with a tall dark entrance, at the end of the
 * shop street that runs from the East Fort gate.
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
const cyl = (T, parent, mat, x, y, z, r, h, axis = "y", seg = 20) => {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  if (axis === "z") m.rotation.x = Math.PI / 2;
  if (axis === "x") m.rotation.z = Math.PI / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};

function finial(T, g, mat, x, y, z, s = 1) {
  let yy = y;
  for (const [rt, rb, hh] of [[0.34, 0.40, 0.55], [0.24, 0.30, 0.48], [0.14, 0.19, 0.42]]) {
    const m = new T.Mesh(new T.CylinderGeometry(rt * s, rb * s, hh * s, 10), mat);
    m.position.set(x, yy + (hh * s) / 2, z);
    g.add(m);
    yy += hh * s * 0.92;
  }
  const bulb = new T.Mesh(new T.SphereGeometry(0.17 * s, 10, 8), mat);
  bulb.position.set(x, yy + 0.12 * s, z);
  g.add(bulb);
  const spike = new T.Mesh(new T.ConeGeometry(0.08 * s, 0.40 * s, 8), mat);
  spike.position.set(x, yy + 0.44 * s, z);
  g.add(spike);
}

export function buildGopuram(T, P, opts = {}) {
  const g = new T.Group();
  const tiers = opts.tiers || 7;
  const baseW = opts.baseW || 26;
  const baseD = opts.baseD || 19;
  const plinthH = opts.plinthH || 9.0;
  const nicheMat = new T.MeshStandardMaterial({ color: 0x3a2e22, roughness: 0.96, metalness: 0.0 });
  const figMat = new T.MeshStandardMaterial({ color: 0x9a7d56, roughness: 0.9 });

  // granite plinth with the tall arched entrance passing through it
  // the plinth is built round the entrance, not solid behind it: two masses and a lintel, so the
  // arched opening is a real passage with a lit interior at the far end
  const plinthW = baseW + 2.4, plinthD = baseD + 2.4;
  const fz = plinthD / 2;
  const ew = 7.6, erect = 4.8, er = ew / 2;
  const sideW = (plinthW - ew) / 2;
  for (const sx of [-1, 1]) {
    box(T, g, P.granite, sx * (ew / 2 + sideW / 2), plinthH / 2, 0, sideW, plinthH, plinthD);
  }
  const lintelH = plinthH - (erect + er);
  box(T, g, P.granite, 0, erect + er + lintelH / 2, 0, ew, Math.max(0.5, lintelH), plinthD);
  // inside the passage: a stone floor and a warm wall at the far end, so the opening glows
  box(T, g, P.graniteDark, 0, 0.12, 0, ew, 0.24, 6.4);
  // a lit back wall only four metres in, so the opening reads as a warm interior rather than a hole
  const innerWall = new T.Mesh(new T.PlaneGeometry(ew * 1.02, erect + er),
    new T.MeshStandardMaterial({ color: 0xb0703a, emissive: 0xffb066, emissiveIntensity: 1.15, roughness: 0.95 }));
  innerWall.position.set(0, (erect + er) / 2, -2.6);
  g.add(innerWall);
  const lampIn = new T.PointLight(0xffb877, 70, 16, 2);
  lampIn.position.set(0, 2.6, -1.2);
  g.add(lampIn);
  for (const sx of [-1, 1]) {
    const jamb = new T.Mesh(new T.PlaneGeometry(4.0, erect + er),
      new T.MeshStandardMaterial({ color: 0x8a5a30, emissive: 0xc07c34, emissiveIntensity: 0.35, roughness: 0.95 }));
    jamb.position.set(sx * (ew / 2 - 0.02), (erect + er) / 2, -2.0);
    jamb.rotation.y = -sx * Math.PI / 2;
    g.add(jamb);
  }
  // base moulding, moulding courses and corner pilasters
  box(T, g, P.graniteDark, 0, 0.55, 0, plinthW + 1.8, 1.1, plinthD + 1.8);
  box(T, g, P.graniteDark, 0, plinthH - 0.32, 0, plinthW + 0.8, 0.64, plinthD + 0.8);
  for (const my of [2.4, 7.4]) {
    box(T, g, P.graniteDark, 0, my, 0, plinthW + 0.5, 0.26, plinthD + 0.5);
  }
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      box(T, g, P.granite, sx * (plinthW / 2 - 0.4), plinthH / 2, sz * (plinthD / 2 - 0.4), 1.5, plinthH, 1.5);
      box(T, g, P.graniteDark, sx * (plinthW / 2 - 0.4), plinthH - 0.5, sz * (plinthD / 2 - 0.4), 1.9, 0.5, 1.9);
    }
  }
  // jambs and the arch ring on the front face
  for (const sx of [-1, 1]) {
    box(T, g, P.granite, sx * (ew / 2 + 0.85), (erect + er) / 2, fz + 0.2, 1.5, erect + er, 0.9);
  }
  const ring = new T.Mesh(new T.TorusGeometry(er + 0.55, 0.44, 8, 20, Math.PI), P.granite);
  ring.position.set(0, erect, fz + 0.26);
  ring.castShadow = true;
  g.add(ring);
  for (let i = 0; i < 3; i++) {
    box(T, g, P.graniteDark, 0, 0.12 + i * 0.22, fz + 0.5 + i * 0.3, ew + 1.6, 0.22, 0.34);
  }

  // seven storeys on one nearly continuous wall face: thin shadow bands mark them, not slabs
  let y = plinthH;
  const factor = (i) => 1 - 0.46 * Math.pow(i / (tiers - 1), 1.28);
  for (let i = 0; i < tiers; i++) {
    const h = 3.62 - 0.20 * i;
    const w = baseW * factor(i);
    const d = baseD * factor(i);
    const mat = i < 2 ? P.granite : i % 2 ? P.stucco : P.stuccoLight;
    // the face is inset behind a shallow frame, so every storey edge carries a shadow reveal
    box(T, g, mat, 0, y + h / 2, 0, w - 0.42, h, d - 0.42);
    for (const [ox, oz, bw, bd] of [[0, d / 2 - 0.1, w, 0.42], [0, -d / 2 + 0.1, w, 0.42], [w / 2 - 0.1, 0, 0.42, d], [-w / 2 + 0.1, 0, 0.42, d]]) {
      const fr = box(T, g, mat, ox, y + h / 2, oz, bw, h, bd);
      fr.castShadow = false;
    }

    const row = (faceW, depth, axis, sign) => {
      // fewer, deeper, larger; one big niche at the centre of the face, smaller ones flanking
      let n = Math.max(3, Math.round(faceW / 3.4));
      if (n % 2 === 0) n -= 1;
      const slot = faceW / n;
      const mid = (n - 1) / 2;
      for (let k = 0; k < n; k++) {
        const big = Math.abs(k - mid) < 0.01;
        const c = -faceW / 2 + (k + 0.5) * slot;
        const nw = slot * (big ? 0.62 : 0.44);
        const nh = h * (big ? 0.66 : 0.50);
        const ny = y + h * 0.20;
        const deep = big ? 0.42 : 0.30;
        const ox = axis === "x" ? c : sign * (depth / 2 - deep / 2 + 0.02);
        const oz = axis === "x" ? sign * (depth / 2 - deep / 2 + 0.02) : c;
        // the recess itself: a box set into the wall, so the inside is in genuine shadow
        const nb = box(T, g, nicheMat, ox, ny + nh / 2, oz, axis === "x" ? nw : deep, nh, axis === "x" ? deep : nw);
        nb.castShadow = false;
        // corbelled head: two shrinking courses over the recess, which reads as an arch
        for (let c2 = 0; c2 < 3; c2++) {
          const hw = nw * (1 - c2 * 0.26);
          const hh = nh * 0.10;
          const hy = ny + nh + c2 * hh;
          const hx = axis === "x" ? ox : ox;
          const hz = axis === "x" ? oz : oz;
          const hb = box(T, g, nicheMat, hx, hy, hz, axis === "x" ? hw : deep * 0.9, hh, axis === "x" ? deep * 0.9 : hw);
          hb.castShadow = false;
        }
        if (big) {
          const fig = new T.Mesh(new T.CylinderGeometry(nw * 0.16, nw * 0.22, nh * 0.56, 8), figMat);
          fig.position.set(ox, ny + nh * 0.36, oz);
          g.add(fig);
        }
      }
      // pilasters between the niches, shallow so the face stays one plane
      for (let k = 0; k <= n; k += 2) {
        const c = -faceW / 2 + k * slot;
        const ox = axis === "x" ? c : sign * (depth / 2 + 0.10);
        const oz = axis === "x" ? sign * (depth / 2 + 0.10) : c;
        const pl = box(T, g, mat, ox, y + h / 2, oz, axis === "x" ? 0.26 : 0.20, h * 0.96, axis === "x" ? 0.20 : 0.26);
        pl.castShadow = false;
      }
    };
    row(w, d, "z", 1);
    row(d, w, "x", 1);
    row(d, w, "x", -1);

    // a thin projecting lip and a shadow band: a cornice, not a tray
    box(T, g, P.graniteDark, 0, y + h + 0.05, 0, w + 0.42, 0.10, d + 0.42);
    box(T, g, nicheMat, 0, y + h - 0.10, 0, w + 0.06, 0.22, d + 0.06);
    y += h + 0.16;
  }

  // corbelled roof: three courses stepping in, then a low ridge carrying the seven finials
  const topW = baseW * factor(tiers - 1);
  const topD = baseD * factor(tiers - 1);
  for (const [k, s2] of [[0, 0.94], [1, 0.80], [2, 0.66]]) {
    box(T, g, P.stuccoLight, 0, y + 0.26 + k * 0.52, 0, topW * s2, 0.52, topD * s2);
    box(T, g, P.graniteDark, 0, y + 0.54 + k * 0.52, 0, topW * s2 + 0.30, 0.12, topD * s2 + 0.30);
  }
  const ridgeY = y + 2.1;
  box(T, g, P.stucco, 0, ridgeY, 0, topW * 0.22, 0.5, topD * 0.86);
  const ridgeD = topD * 0.92;
  for (let i = 0; i < 7; i++) {
    const t2 = Math.abs(i - 3) / 3;
    finial(T, g, P.gold, 0, ridgeY + 0.55 + (1 - t2) * 0.35, -ridgeD / 2 + (i * ridgeD) / 6, 1.5 + (1 - t2) * 0.35);
  }
  g.userData.height = ridgeY + 1.4;
  return g;
}

/* ------------------------------------------------------------------ street
   East Fort gate behind the camera, a straight shop street with the buildings tight against
   both edges, and the gopuram closing the far end of the road.                          */
function gableRoof(T, parent, P, x, y, z, w, d, rise = 2.0) {
  const slope = Math.atan2(rise, w / 2);
  const len = Math.hypot(w / 2, rise);
  for (const s of [-1, 1]) {
    const slab = new T.Mesh(new T.BoxGeometry(len + 0.3, 0.22, d), P.terracotta);
    slab.position.set(x + (s * w) / 4, y + rise / 2, z);
    slab.rotation.z = s * -slope;
    slab.castShadow = true;
    slab.receiveShadow = true;
    parent.add(slab);
  }
  const ridge = new T.Mesh(new T.BoxGeometry(0.32, 0.24, d), P.terracotta);
  ridge.position.set(x, y + rise, z);
  parent.add(ridge);
}

export function buildStreet(T, P, opts = {}) {
  const g = new T.Group();
  const far = opts.far || 120;
  const ground = new T.Mesh(new T.PlaneGeometry(600, 600), P.sand);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.02, 40);
  ground.receiveShadow = true;
  g.add(ground);

  // the road runs from the gate (z = 4) to the temple plinth (z = 112)
  const road = new T.Mesh(new T.PlaneGeometry(13, 116), P.tarmac);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.02, 58);
  road.receiveShadow = true;
  g.add(road);
  for (const sx of [-1, 1]) {
    box(T, g, P.graniteDark, sx * 6.9, 0.16, 58, 0.9, 0.32, 116);
  }
  // a row of street lamps on both kerbs: they break the empty road in the foreground and give
  // the wet-looking dusk street some warm points of light
  const lampHead = new T.MeshStandardMaterial({ color: 0x3a2a14, emissive: 0xffc07a, emissiveIntensity: 1.6, roughness: 0.8 });
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const lz = 10 + i * 14;
      cyl(T, g, P.graniteDark, sx * 6.2, 2.3, lz, 0.10, 4.6, "y", 6);
      box(T, g, P.graniteDark, sx * 6.2, 4.66, lz, 0.42, 0.14, 0.42);
      const hd = new T.Mesh(new T.SphereGeometry(0.26, 10, 8), lampHead);
      hd.position.set(sx * 6.2, 4.86, lz);
      g.add(hd);
      if (i % 3 === 1) {
        const lp = new T.PointLight(0xffb877, 26, 20, 2);
        lp.position.set(sx * 6.2, 4.9, lz);
        g.add(lp);
      }
    }
  }

  // shop rows tight against both edges of the road. The street is what gives the tower its
  // scale, so it has to be dense: open fronts with warm light, signboards at different heights,
  // awnings and counters projecting into the road, goods out front.
  // most of the street is dark timber and weathered whitewash, so the few coloured boards and
  // the light spilling out of the open fronts are what carry the colour
  const weathered = new T.MeshStandardMaterial({ color: 0xc9c1b0, roughness: 0.94, metalness: 0.02 });
  const timber = new T.MeshStandardMaterial({ color: 0x4b3627, roughness: 0.88, metalness: 0.02 });
  const walls = [P.whitewash, timber, weathered, P.whitewash, timber, weathered, P.whitewash, timber];
  const boardNeutral = new T.MeshStandardMaterial({ color: 0xd9d0bf, roughness: 0.85 });
  const boardDark = new T.MeshStandardMaterial({ color: 0x3c3126, roughness: 0.85 });
  const boardColour = [
    new T.MeshStandardMaterial({ color: 0x6f2f24, roughness: 0.8 }),  // faded maroon
    new T.MeshStandardMaterial({ color: 0x2f4a3c, roughness: 0.8 }),  // dull green
    new T.MeshStandardMaterial({ color: 0x8a6a30, roughness: 0.8 }),  // ochre
  ];
  const litMat = new T.MeshStandardMaterial({ color: 0x2a1a0c, emissive: 0xffa552, emissiveIntensity: 1.15, roughness: 0.9 });
  const dimMat = new T.MeshStandardMaterial({ color: 0x2a1a0c, emissive: 0xffa552, emissiveIntensity: 0.45, roughness: 0.9 });
  for (const sx of [-1, 1]) {
    let z = 8;
    for (let i = 0; i < 12; i++) {
      const len = 7.4 + ((i * 5) % 4) * 1.3;
      const h = 4.2 + ((i * 7) % 4) * 0.85;
      const setback = (i % 3) * 0.55;
      const mat = walls[(i + (sx > 0 ? 3 : 0)) % walls.length];
      const cx = sx * (13.2 + setback);
      const cz = z + len / 2;
      const face = sx * (7.4 + setback);
      const open = (i + (sx > 0 ? 1 : 0)) % 3 !== 2;
      box(T, g, P.graniteDark, cx, 0.22, cz, 12.4, 0.44, len);
      box(T, g, mat, cx, 0.44 + h / 2, cz, 12.0, h, len - 0.45);
      // colonnade facing the road
      const bays = Math.max(2, Math.round(len / 3.0));
      for (let k = 0; k <= bays; k++) {
        const bz = cz - len / 2 + 0.55 + (k * (len - 1.1)) / bays;
        cyl(T, g, P.whitewash, face, 0.44 + h * 0.42, bz, 0.24, h * 0.84, "y", 10);
      }
      box(T, g, mat, face + sx * 0.3, 0.44 + h * 0.9, cz, 1.3, 0.5, len - 0.3);
      // the shopfront: open and lit, or shuttered
      if (open) {
        // a recess behind the opening, so the front reads as a room and not a painted panel
        box(T, g, P.dark, face - sx * 0.9, 0.44 + h * 0.34, cz, 1.8, h * 0.62, len - 2.2);
        box(T, g, dimMat, face - sx * 1.75, 0.44 + h * 0.34, cz, 0.14, h * 0.60, len - 2.4);
        box(T, g, litMat, face - sx * 1.6, 0.44 + h * 0.18, cz, 0.10, h * 0.28, len - 3.0);
        // counter projecting into the street, and goods on it
        box(T, g, P.teak, face - sx * 0.85, 0.95, cz, 1.7, 0.16, len - 2.6);
        for (let k = 0; k < 3; k++) {
          const gw = 0.4 + (k % 2) * 0.2;
          box(T, g, k % 2 ? boardDark : weathered, face - sx * (0.8 + (k % 2) * 0.3), 1.1 + gw / 2, cz - len * 0.22 + k * (len * 0.2), gw, gw, gw);
        }
      } else {
        box(T, g, P.teak, face - sx * 0.4, 0.44 + h * 0.36, cz, 0.2, h * 0.64, len - 2.4);
        for (let k = 1; k < 5; k++) {
          box(T, g, P.dark, face - sx * 0.52, 0.44 + h * 0.36, cz - len * 0.4 + (k * len * 0.8) / 5, 0.06, h * 0.62, 0.10);
        }
      }
      // signboard above the front, at a height and colour of its own, sometimes projecting
      const colourIdx = (i + (sx > 0 ? 1 : 0)) % 5;
      const signMat = colourIdx === 0 || colourIdx === 2
        ? boardColour[(i + (sx > 0 ? 1 : 0)) % 3]
        : (i % 2 ? boardNeutral : boardDark);
      const sh = 0.75 + (i % 3) * 0.18;
      box(T, g, signMat, face - sx * (i % 2 ? 0.5 : 0.15), 0.44 + h * 0.74, cz, i % 2 ? 1.2 : 0.22, sh, len * 0.55);
      // awning over some of them
      if (i % 4 === 0) {
        const aw = new T.Mesh(new T.BoxGeometry(1.25, 0.08, len - 2.2), i % 8 === 0 ? P.terracotta : weathered);
        aw.position.set(face - sx * 0.55, 0.44 + h * 0.80, cz);
        aw.rotation.z = sx * 0.12;
        aw.castShadow = true;
        g.add(aw);
      }
      gableRoof(T, g, P, cx, 0.44 + h, cz, 12.6, len - 0.2, 1.9 + (i % 3) * 0.3);
      z += len + 0.35;
      if (z > 108) break;
    }
  }

  // East Fort gate at the near end, behind the opening shot
  const gate = new T.Group();
  gate.position.set(0, 0, 2);
  box(T, gate, P.whitewash, -10.5, 7.0, 0, 6.4, 14, 5.4);
  box(T, gate, P.whitewash, 10.5, 7.0, 0, 6.4, 14, 5.4);
  box(T, gate, P.whitewash, 0, 14.4, 0, 27, 2.8, 5.4);
  box(T, gate, P.stucco, 0, 16.1, 0, 27.6, 0.9, 6.0);
  const arch = new T.Mesh(new T.TorusGeometry(10.0, 1.5, 8, 22, Math.PI), P.whitewash);
  arch.position.set(0, 13.0, 0);
  arch.castShadow = true;
  gate.add(arch);
  box(T, gate, P.whitewash, 0, 18.0, 0, 7.6, 3.4, 4.6);
  gableRoof(T, gate, P, 0, 19.7, 0, 8.2, 5.0, 1.4);
  g.add(gate);
  g.userData.far = far;
  return g;
}

/* ------------------------------------------------------------------ tank
   Padmatheertham: stepped granite tank, a mandapam, low white buildings with terracotta
   roofs along the far edge, and the gopuram rising behind them.                        */
export function buildTank(T, P) {
  const g = new T.Group();
  const w = 46, d = 34;
  for (let i = 0; i < 4; i++) {
    const inset = i * 1.4;
    box(T, g, P.granite, 0, 0.55 + i * 0.9, -d / 2 + inset, w - inset * 2, 0.9, 1.4);
    box(T, g, P.granite, 0, 0.55 + i * 0.9, d / 2 - inset, w - inset * 2, 0.9, 1.4);
    box(T, g, P.granite, -w / 2 + inset, 0.55 + i * 0.9, 0, 1.4, 0.9, d - inset * 2);
    box(T, g, P.granite, w / 2 - inset, 0.55 + i * 0.9, 0, 1.4, 0.9, d - inset * 2);
  }
  const water = new T.Mesh(new T.PlaneGeometry(w - 8, d - 8), P.water);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 1.7;
  g.add(water);

  // mandapam on the east bank
  const mand = new T.Group();
  mand.position.set(w / 2 + 6, 0, 4);
  for (const [mx, mz] of [[-2.6, -2.6], [2.6, -2.6], [-2.6, 2.6], [2.6, 2.6]]) {
    cyl(T, mand, P.granite, mx, 2.4, mz, 0.44, 4.8, "y", 12);
  }
  box(T, mand, P.granite, 0, 5.0, 0, 7.0, 0.7, 7.0);
  box(T, mand, P.stucco, 0, 5.9, 0, 5.4, 1.2, 5.4);
  box(T, mand, P.granite, 0, 0.2, 0, 8.4, 0.4, 8.4);
  g.add(mand);

  // low white buildings with terracotta tiled roofs along the far edge
  for (let i = 0; i < 6; i++) {
    const bx = -w / 2 - 2 + i * 10;
    const h = 4.0 + (i % 3) * 0.8;
    box(T, g, P.whitewash, bx, h / 2, -d / 2 - 10, 9.2, h, 8.5);
    gableRoof(T, g, P, bx, h, -d / 2 - 10, 9.8, 9.2, 2.0);
    box(T, g, P.dark, bx, h * 0.32, -d / 2 - 5.7, 3.0, h * 0.6, 0.3);
  }
  // a low retaining wall so the bank reads as a place, not a hole in a plane
  box(T, g, P.graniteDark, 0, 0.5, -d / 2 - 4.4, w + 8, 1.0, 0.8);
  return g;
}
