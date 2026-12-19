/**
 * padmanabhaswamy-vaults · sets
 *
 * Two visual registers, kept deliberately separate:
 *   EXTERIOR  - the building as it actually is: broad seven-tier gopuram, the East Fort gate,
 *               the shop street, the Padmatheertham tank. Grounded, lit like daylight.
 *   SURVEY    - the vault interiors, which no photograph covers: measured section, line and mass,
 *               labels and scale bars, lit like a drawing rather than a film set.
 *
 * Everything is primitive geometry so the picture is code and re-renders identically.
 */

import { roundedBoxGeometry, dress } from "./surface.js";


export function palette(T) {
  return {
    granite: new T.MeshStandardMaterial({ color: 0x8d8074, roughness: 0.88, metalness: 0.04 }),
    graniteDark: new T.MeshStandardMaterial({ color: 0x5d554c, roughness: 0.9, metalness: 0.03 }),
    stucco: new T.MeshStandardMaterial({ color: 0xba8a4e, roughness: 0.8, metalness: 0.02 }),
    stuccoLight: new T.MeshStandardMaterial({ color: 0xcf9f63, roughness: 0.78, metalness: 0.02 }),
    gold: new T.MeshStandardMaterial({ color: 0xe8b34a, roughness: 0.16, metalness: 0.96, emissive: 0x2a1c05, emissiveIntensity: 0.35 }),
    whitewash: new T.MeshStandardMaterial({ color: 0xefe9dd, roughness: 0.8, metalness: 0.02 }),
    terracotta: new T.MeshStandardMaterial({ color: 0x9d4b2c, roughness: 0.85, metalness: 0.02 }),
    teak: new T.MeshStandardMaterial({ color: 0x4a2f1c, roughness: 0.62, metalness: 0.05 }),
    brass: new T.MeshStandardMaterial({ color: 0xc08b2c, roughness: 0.35, metalness: 0.8 }),
    iron: new T.MeshStandardMaterial({ color: 0x3a3d40, roughness: 0.6, metalness: 0.7 }),
    sand: new T.MeshStandardMaterial({ color: 0xa89680, roughness: 0.95 }),
    tarmac: new T.MeshStandardMaterial({ color: 0x55524d, roughness: 0.95 }),
    water: new T.MeshStandardMaterial({ color: 0x2f4f45, roughness: 0.15, metalness: 0.35 }),
    shadow: new T.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.35 }),
    ink: new T.MeshBasicMaterial({ color: 0xdfe6ee }),
    dark: new T.MeshStandardMaterial({ color: 0x14171a, roughness: 0.95 }),
  };
}

const box = (T, parent, mat, x, y, z, w, h, d) => {
  const m = new T.Mesh(roundedBoxGeometry(T, w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
const cyl = (T, parent, mat, x, y, z, r, h, axis = "y", seg = 24) => {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  if (axis === "z") m.rotation.x = Math.PI / 2;
  if (axis === "x") m.rotation.z = Math.PI / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};

/* ------------------------------------------------------------------ gopuram
   Broad, seven tiers, ~35 m, widest at the base with a slight flare at the crown,
   granite below and Vijayanagara stucco above, seven gold finials on the ridge.
   Scale comes from width and the density of carving, not from height alone.       */
export function buildGopuram(T, P, opts = {}) {
  const g = new T.Group();
  const tiers = opts.tiers || 7;
  const baseW = opts.baseW || 20;
  const baseD = opts.baseD || 15;
  let y = 0;
  // plinth
  box(T, g, P.granite, 0, 2.75, 0, baseW + 4, 5.5, baseD + 4);
  box(T, g, P.graniteDark, 0, 0.5, 0, baseW + 6, 1.0, baseD + 6);
  y = 5.5;
  const tierH = 3.35;
  for (let i = 0; i < tiers; i++) {
    const t = i / (tiers - 1);
    // slight flare at the crown: the taper eases off in the top two tiers
    const taper = 1 - 0.40 * Math.pow(t, 1.25);
    const w = baseW * taper;
    const d = baseD * taper;
    const mat = i < 2 ? P.granite : i % 2 ? P.stucco : P.stuccoLight;
    box(T, g, mat, 0, y + tierH / 2, 0, w, tierH, d);
    // cornice lip
    box(T, g, P.graniteDark, 0, y + tierH, 0, w + 1.5, 0.7, d + 1.5);
    // carving rows on the two faces the street sees
    const n = Math.max(5, Math.round(w / 1.55));
    for (let k = 0; k < n; k++) {
      const cx = -w / 2 + (k + 0.5) * (w / n);
      const ch = tierH * 0.52;
      box(T, g, P.stuccoLight, cx, y + tierH * 0.46, d / 2 + 0.18, w / n - 0.32, ch, 0.36);
      box(T, g, P.graniteDark, cx, y + tierH * 0.46 + ch * 0.5, d / 2 + 0.34, w / n - 0.5, 0.22, 0.22);
    }
    for (let k = 0; k < Math.round(n * 0.6); k++) {
      const cz = -d / 2 + (k + 0.5) * (d / Math.round(n * 0.6));
      box(T, g, P.stuccoLight, w / 2 + 0.18, y + tierH * 0.46, cz, 0.36, tierH * 0.5, d / Math.round(n * 0.6) - 0.32);
    }
    y += tierH;
  }
  // crowning barrel roof + seven finials
  const crownW = baseW * 0.52;
  box(T, g, P.stuccoLight, 0, y + 1.0, 0, crownW + 1.6, 2.0, baseD * 0.52 + 1.6);
  box(T, g, P.stucco, 0, y + 2.4, 0, crownW + 0.4, 1.0, baseD * 0.52 + 0.4);
  const roof = new T.Mesh(new T.CylinderGeometry(crownW * 0.30, crownW * 0.30, baseD * 0.52, 18, 1, false, 0, Math.PI), P.stuccoLight);
  roof.rotation.z = Math.PI / 2;
  roof.rotation.y = Math.PI / 2;
  roof.position.set(0, y + 3.1, 0);
  roof.castShadow = true;
  g.add(roof);
  for (let i = 0; i < 7; i++) {
    const fx = -crownW * 0.42 + (i * crownW * 0.84) / 6;
    cyl(T, g, P.gold, fx, y + 4.2, 0, 0.30, 1.7, "y", 12);
    const bulb = new T.Mesh(new T.SphereGeometry(0.40, 10, 8), P.gold);
    bulb.position.set(fx, y + 5.2, 0);
    g.add(bulb);
  }
  // the dark arched entrance under the tower
  box(T, g, P.dark, 0, 4.6, baseD / 2 + 0.05, 5.4, 8.4, 0.5);
  box(T, g, P.granite, 0, 9.6, baseD / 2 + 0.1, 7.0, 1.0, 0.7);
  g.userData.height = y + 5;
  return g;
}

/* ------------------------------------------------------------------ street
   East Fort gate at the near end, a straight shop street, the gopuram closing the far end. */
function gableRoof(T, parent, P, x, y, z, w, d, rise = 2.0) {
  const slope = Math.atan2(rise, w / 2);
  const len = Math.hypot(w / 2, rise);
  for (const s of [-1, 1]) {
    const slab = new T.Mesh(new T.BoxGeometry(len + 0.3, 0.22, d), P.terracotta);
    slab.position.set(x + s * (w / 4), y + rise / 2, z);
    slab.rotation.z = s * -slope;
    slab.castShadow = true;
    slab.receiveShadow = true;
    parent.add(slab);
  }
  // ridge
  const ridge = new T.Mesh(new T.BoxGeometry(0.3, 0.22, d), P.terracotta);
  ridge.position.set(x, y + rise, z);
  parent.add(ridge);
}

export function buildStreet(T, P) {
  const g = new T.Group();
  // ground and road
  const ground = new T.Mesh(new T.PlaneGeometry(420, 420), P.sand);
  ground.rotation.x = -Math.PI / 2;
  ground.position.set(0, -0.02, 60);
  ground.receiveShadow = true;
  g.add(ground);
  const road = new T.Mesh(new T.PlaneGeometry(22, 132), P.tarmac);
  road.rotation.x = -Math.PI / 2;
  road.position.set(0, 0.02, 66);
  road.receiveShadow = true;
  g.add(road);
  // shop rows, gable roofs and awnings
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 6; i++) {
      const z = 22 + i * 16;
      const h = 4.4 + (i % 3) * 0.8;
      box(T, g, P.whitewash, side * 15.5, h / 2, z, 9, h, 14);
      gableRoof(T, g, P, side * 15.5, h, z, 9.6, 14.4, 2.0);
      box(T, g, P.stucco, side * 10.4, 3.3, z, 1.4, 0.2, 13);
      // dark shopfront opening
      box(T, g, P.dark, side * 11.0, 1.9, z, 0.2, 3.0, 9.0);
    }
  }
  // East Fort gate: whitewashed piers, lintel, a small tower over the arch
  const gate = new T.Group();
  gate.position.set(0, 0, 6);
  box(T, gate, P.whitewash, -9.2, 6.5, 0, 5.4, 13, 5);
  box(T, gate, P.whitewash, 9.2, 6.5, 0, 5.4, 13, 5);
  box(T, gate, P.whitewash, 0, 13.8, 0, 24, 2.6, 5);
  box(T, gate, P.stucco, 0, 15.4, 0, 24.6, 0.9, 5.6);
  const arch = new T.Mesh(new T.TorusGeometry(9.2, 1.4, 8, 24, Math.PI), P.whitewash);
  arch.position.set(0, 12.5, 0);
  arch.castShadow = true;
  gate.add(arch);
  box(T, gate, P.whitewash, 0, 17.2, 0, 7.2, 3.2, 4.2);
  gableRoof(T, gate, P, 0, 18.8, 0, 7.8, 4.6, 1.2);
  g.add(gate);
  return g;
}

/* ------------------------------------------------------------------ tank
   Padmatheertham: rectangular granite tank, a small mandapam, low white buildings
   with terracotta roofs along the edge, the gopuram behind them. */
export function buildTank(T, P) {
  const g = new T.Group();
  const w = 46, d = 34, depth = 5;
  // stepped granite sides
  for (let i = 0; i < 4; i++) {
    const inset = i * 1.4;
    box(T, g, P.granite, 0, 0.55 + i * 0.9, -d / 2 + inset, w - inset * 2, 0.9, 1.4);
    box(T, g, P.granite, 0, 0.55 + i * 0.9, d / 2 - inset, w - inset * 2, 0.9, 1.4);
    box(T, g, P.granite, -w / 2 + inset, 0.55 + i * 0.9, 0, 1.4, 0.9, d - inset * 2);
    box(T, g, P.granite, w / 2 - inset, 0.55 + i * 0.9, 0, 1.4, 0.9, d - inset * 2);
  }
  const water = new T.Mesh(new T.PlaneGeometry(w - 8, d - 8), P.water);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 1.6;
  g.add(water);
  // mandapam on the east bank
  const mand = new T.Group();
  mand.position.set(w / 2 + 5, 0, 0);
  for (const [mx, mz] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) {
    cyl(T, mand, P.granite, mx, 2.2, mz, 0.42, 4.4, "y", 12);
  }
  box(T, mand, P.granite, 0, 4.7, 0, 6.4, 0.7, 6.4);
  box(T, mand, P.stucco, 0, 5.5, 0, 5.0, 1.1, 5.0);
  g.add(mand);
  // low white buildings with terracotta roofs behind
  for (let i = 0; i < 4; i++) {
    const bx = -w / 2 - 8 + i * 16;
    box(T, g, P.whitewash, bx, 2.2, -d / 2 - 9, 14, 4.4, 9);
    const roof = new T.Mesh(new T.CylinderGeometry(0.01, 5.2, 14, 4, 1, false), P.terracotta);
    roof.rotation.set(0, Math.PI / 4, Math.PI / 2);
    roof.position.set(bx, 5.6, -d / 2 - 9);
    roof.scale.set(1, 1, 0.34);
    g.add(roof);
  }
  return g;
}

/* ------------------------------------------------------------------ survey register
   The vault interiors are never shown as photographed space. They are a measured section:
   dark mass, thin lit edges, doors as objects, contents as inventory. The vault is never "seen". */

const SURVEY_EDGE = 0x14181c;

// A section drawing hatches what it cuts. Diagonal hatching on the cut faces is what tells the
// eye "this is a section", so every chamber carries it on its front cut plane.
let HATCH_MAT = null;
function hatchMat(T) {
  if (HATCH_MAT) return HATCH_MAT;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const x = c.getContext("2d");
  x.clearRect(0, 0, 64, 64);
  x.strokeStyle = "rgba(18,22,26,0.62)";
  x.lineWidth = 3;
  for (let i = -64; i < 64; i += 11) {
    x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 64, 64); x.stroke();
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  HATCH_MAT = new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.95, depthWrite: false });
  return HATCH_MAT;
}
function hatchQuad(T, parent, x, y, z, w, h) {
  const m = new T.Mesh(new T.PlaneGeometry(w, h), hatchMat(T));
  m.position.set(x, y, z);
  m.renderOrder = 2;
  parent.add(m);
  return m;
}
function edged(T, mesh, color = SURVEY_EDGE, opacity = 0.95) {
  const lines = new T.LineSegments(
    new T.EdgesGeometry(mesh.geometry, 24),
    new T.LineBasicMaterial({ color, transparent: true, opacity })
  );
  lines.position.copy(mesh.position);
  lines.rotation.copy(mesh.rotation);
  mesh.parent.add(lines);
  return lines;
}

function chamber(T, P, { name, w = 6, d = 5.6, h = 4.2, open = "z+", gap = null, dark = false }) {
  const g = new T.Group();
  const t = 0.42;
  const wallMat = new T.MeshStandardMaterial({ color: dark ? 0x322e27 : 0xd6cec0, roughness: dark ? 0.98 : 0.92, metalness: 0.0 });
  const mk = (x, y, z, ww, hh, dd) => {
    const m = box(T, g, wallMat, x, y, z, ww, hh, dd);
    edged(T, m);
    return m;
  };
  const floorMat = new T.MeshStandardMaterial({ color: dark ? 0x2a2620 : 0xb8ae9b, roughness: 0.95 });
  const floorPiece = (x, z, ww, dd) => {
    const m = box(T, g, floorMat, x, -t / 2, z, ww, t, dd);
    edged(T, m, SURVEY_EDGE, 0.9);
    return m;
  };
  if (!gap) {
    floorPiece(0, 0, w + t * 2, d + t * 2);
  } else {
    const gw = gap[0], gd = gap[1];
    const sideW = (w - gw) / 2;
    floorPiece(-(gw / 2 + sideW / 2), 0, sideW, d);
    floorPiece(gw / 2 + sideW / 2, 0, sideW, d);
    floorPiece(0, -(gd / 2 + (d - gd) / 4), gw, (d - gd) / 2);
    floorPiece(0, gd / 2 + (d - gd) / 4, gw, (d - gd) / 2);
  }
  if (open !== "z+") mk(0, h / 2, d / 2 + t / 2, w + t * 2, h, t);
  if (open !== "z-") mk(0, h / 2, -d / 2 - t / 2, w + t * 2, h, t);
  if (open !== "x-") mk(-w / 2 - t / 2, h / 2, 0, t, h, d);
  if (open !== "x+") mk(w / 2 + t / 2, h / 2, 0, t, h, d);
  // ceiling stays on so the room reads as a room, not a pit
  const ceil = box(T, g, wallMat, 0, h + t / 2, 0, w + t * 2, t, d + t * 2);
  edged(T, ceil, SURVEY_EDGE, 0.9);
  // hatching on the cut plane, so the section reads as a cut and not as a box
  const fz = d / 2 + 0.012;
  hatchQuad(T, g, -(w / 2 + t / 2), h / 2, fz, t, h);
  hatchQuad(T, g, w / 2 + t / 2, h / 2, fz, t, h);
  hatchQuad(T, g, 0, -t / 2, fz, w + t * 2, t);
  hatchQuad(T, g, 0, h + t / 2, d / 2 + t + 0.012, w + t * 2, t);
  g.userData.size = { w, d, h };
  g.userData.name = name;
  return g;
}

function teakDoor(T, P, { w = 3.4, h = 4.0, studs = true, iron = false } = {}) {
  const g = new T.Group();
  const mat = iron ? P.iron : P.teak;
  const leaf = box(T, g, mat, 0, h / 2, 0, w, h, 0.34);
  edged(T, leaf, iron ? 0x9aa6b2 : 0xd6b98a);
  if (studs) {
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 4; c++) {
        const s = new T.Mesh(new T.SphereGeometry(iron ? 0.14 : 0.11, 8, 6), iron ? P.iron : P.brass);
        s.position.set(-w / 2 + 0.42 + c * ((w - 0.84) / 3), 0.55 + r * ((h - 1.0) / 4), 0.19);
        g.add(s);
      }
    }
  }
  if (iron) {
    box(T, g, P.iron, 0, h * 0.42, 0.2, w * 0.96, 0.3, 0.12);
    box(T, g, P.iron, 0, h * 0.72, 0.2, w * 0.96, 0.3, 0.12);
  }
  return g;
}

function coinSack(T, P) {
  const g = new T.Group();
  const sackMat = new T.MeshStandardMaterial({ color: 0x4a4031, roughness: 0.98 });
  const s = new T.Mesh(new T.SphereGeometry(0.55, 14, 11), sackMat);
  s.scale.set(1, 0.82, 0.94);
  s.position.y = 0.46;
  g.add(s);
  // cloth folds, so the sack reads as cloth and not as a dome
  const foldMat = new T.MeshStandardMaterial({ color: 0x3c332a, roughness: 0.98 });
  for (let i = 0; i < 4; i++) {
    const f = new T.Mesh(new T.TorusGeometry(0.50 - i * 0.06, 0.035, 6, 18), foldMat);
    f.rotation.x = Math.PI / 2;
    f.position.y = 0.28 + i * 0.17;
    f.scale.set(1, 1, 0.9);
    g.add(f);
  }
  // a cinched neck, so it reads as a tied sack and not as a ball
  const neck = new T.Mesh(new T.CylinderGeometry(0.26, 0.34, 0.22, 14, 1, true), sackMat);
  neck.position.y = 0.90;
  g.add(neck);
  const tie = new T.Mesh(new T.TorusGeometry(0.30, 0.045, 6, 16), foldMat);
  tie.rotation.x = Math.PI / 2;
  tie.position.y = 0.80;
  g.add(tie);
  const mouth = new T.Mesh(new T.CylinderGeometry(0.24, 0.24, 0.06, 14), P.gold);
  mouth.position.y = 0.96;
  g.add(mouth);
  g.add(neck);
  // coins spilling out of the mouth and across the floor round it
  for (let i = 0; i < 9; i++) {
    const c = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.045, 10), P.gold);
    c.position.set((Math.random() - 0.5) * 0.34, 0.98 + Math.random() * 0.16, (Math.random() - 0.5) * 0.34);
    c.rotation.set(Math.random() * 0.5, Math.random() * 3, Math.random() * 0.5);
    g.add(c);
  }
  for (let i = 0; i < 14; i++) {
    const c = new T.Mesh(new T.CylinderGeometry(0.13, 0.13, 0.045, 10), P.gold);
    const ang = Math.random() * Math.PI * 2, rad = 0.55 + Math.random() * 0.55;
    c.position.set(Math.cos(ang) * rad, 0.03 + Math.random() * 0.04, Math.sin(ang) * rad);
    c.rotation.set(Math.random() * 0.25, Math.random() * 3, Math.random() * 0.25);
    g.add(c);
  }
  return g;
}

function chainLink(T, P) {
  const g = new T.Group();
  for (let i = 0; i < 9; i++) {
    const t = new T.Mesh(new T.TorusGeometry(0.16, 0.045, 6, 14), P.gold);
    t.position.set(0, i * 0.26, 0);
    t.rotation.y = i % 2 ? Math.PI / 2 : 0;
    g.add(t);
  }
  return g;
}

function crown(T, P) {
  const g = new T.Group();
  // flared band, a row of studs, tapered spikes with a bead on each tip
  const band = new T.Mesh(new T.CylinderGeometry(0.54, 0.45, 0.36, 22, 1, true), P.gold);
  band.position.y = 0.18; g.add(band);
  const rim = new T.Mesh(new T.TorusGeometry(0.54, 0.035, 6, 20), P.gold);
  rim.rotation.x = Math.PI / 2; rim.position.y = 0.31; g.add(rim);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const st = new T.Mesh(new T.SphereGeometry(0.045, 8, 6), P.gold);
    st.position.set(Math.cos(a) * 0.52, 0.18, Math.sin(a) * 0.52); g.add(st);
  }
  // leaf-shaped spikes: a blade flattened across its width and leaning out, with a jewel
  // between each pair, so the crown reads as a crown and not as a row of cones
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = new T.Mesh(new T.CylinderGeometry(0.008, 0.10, 0.34, 5), P.gold);
    leaf.scale.set(1, 1, 0.30);
    leaf.position.set(Math.cos(a) * 0.44, 0.48, Math.sin(a) * 0.44);
    leaf.rotation.y = -a;
    leaf.rotation.z = -0.16;
    g.add(leaf);
    const tip = new T.Mesh(new T.SphereGeometry(0.026, 7, 6), P.gold);
    tip.position.set(Math.cos(a) * 0.475, 0.655, Math.sin(a) * 0.475);
    g.add(tip);
    const ja = a + Math.PI / 6;
    const jewel = new T.Mesh(new T.OctahedronGeometry(0.055, 0), P.gold);
    jewel.position.set(Math.cos(ja) * 0.50, 0.40, Math.sin(ja) * 0.50);
    jewel.scale.set(1, 1.5, 0.6);
    jewel.rotation.y = -ja;
    g.add(jewel);
  }
  const top = new T.Mesh(new T.SphereGeometry(0.09, 10, 8), P.gold);
  top.position.y = 0.80; g.add(top);
  return g;
}

function gridTexture(T) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d");
  x.fillStyle = "#f2efe8";
  x.fillRect(0, 0, 512, 512);
  x.strokeStyle = "#c9c3b6";
  x.lineWidth = 2;
  for (let i = 0; i <= 8; i++) {
    const p = (i / 8) * 512;
    x.beginPath(); x.moveTo(p, 0); x.lineTo(p, 512); x.stroke();
    x.beginPath(); x.moveTo(0, p); x.lineTo(512, p); x.stroke();
  }
  const tex = new T.CanvasTexture(c);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.repeat.set(6, 6);
  return tex;
}

export function buildSurvey(T, P) {
  const g = new T.Group();
  const pad = new T.Mesh(new T.PlaneGeometry(48, 26), new T.MeshStandardMaterial({ map: gridTexture(T), roughness: 1 }));
  pad.rotation.x = -Math.PI / 2;
  pad.position.set(0, -0.52, 1.5);
  g.add(pad);

  const rooms = {};
  // one row of six chambers, open to the front, so the whole set reads as a section
  const layout = [
    { name: "A", x: -15, w: 5.6, d: 6.0, h: 4.4 },
    { name: "B", x: -9, w: 5.2, d: 5.8, h: 4.2 },
    { name: "C", x: -3, w: 5.0, d: 5.4, h: 4.0 },
    { name: "D", x: 3, w: 4.8, d: 5.2, h: 3.9 },
    { name: "E", x: 9, w: 4.8, d: 5.2, h: 3.9 },
    { name: "F", x: 15, w: 4.8, d: 5.2, h: 3.9 },
  ];
  for (const r of layout) {
    const room = chamber(T, P, { name: r.name, w: r.w, d: r.d, h: r.h, open: "z+", gap: r.name === "A" ? [1.9, 1.9] : null, dark: r.name === "A" });
    room.position.set(r.x, 0, 0);
    g.add(room);
    rooms[r.name] = room;
  }

  // A: the floor slab, the shaft and steps under it, and the ante-chamber finds
  const a = rooms.A;
  const slabMat = new T.MeshStandardMaterial({ color: 0x4b463c, roughness: 0.97 });
  // the slab, lifted and shoved aside so its cut edge overhangs the dark opening
  const slab = box(T, a, slabMat, 1.15, 0.42, -0.55, 2.1, 0.30, 1.8);
  slab.rotation.z = 0.07;
  slab.rotation.y = 0.10;
  edged(T, slab, 0x14181c, 0.95);
  // the dark under the floor: what the lifted slab exposes
  const voidMat = new T.MeshStandardMaterial({ color: 0x0e0d0b, roughness: 1 });
  const voidPlane = new T.Mesh(new T.PlaneGeometry(2.3, 2.3), voidMat);
  voidPlane.rotation.x = -Math.PI / 2;
  // the dark of the opening, kept narrow enough that the top step and the cut edges show round it
  voidPlane.position.set(0.15, -0.05, 0.2);
  a.add(voidPlane);

  const slabLight = new T.PointLight(0xffd9a6, 9, 5, 2);
  slabLight.position.set(1.7, 0.95, 0.9);
  a.add(slabLight);
  const shaftStoneMat = new T.MeshStandardMaterial({ color: 0x3a342b, roughness: 1 });
  const shaft = new T.Group();
  shaft.position.set(0.15, 0, 0.2);
  a.add(shaft);
  for (let i = 0; i < 4; i++) {
    const st = box(T, shaft, shaftStoneMat, 0, -0.22 - i * 0.42, 0.62 - i * 0.42, 1.85, 0.4, 0.5);
    edged(T, st, 0x151a1f, 0.95);
  }
  const landing = box(T, shaft, shaftStoneMat, 0, -1.95, -0.85, 1.9, 0.28, 1.5);
  edged(T, landing, 0x151a1f, 0.9);
  const shaftLight = new T.PointLight(0xffe9c4, 9, 5, 2);
  shaftLight.position.set(0, -0.7, 0.2);
  shaft.add(shaftLight);
  // One heap, not a hundred objects. What reads as wealth is mass with the crest lit and the
  // sides falling away into darkness, so there are fewer things and the light does the work.
  // Every object rests on the mound surface, so nothing floats.
  const heapX = -1.35, heapZ = 0.15;
  let seed = 991;
  const rnd = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const moundRX = 1.26, moundRZ = 1.12, moundTop = 0.68;
  // the height of the heap at any point on it, so a chain link or a crown can sit on the surface
  const moundH = (x, z) => {
    const dx = (x - heapX) / moundRX, dz = (z - heapZ) / moundRZ;
    const r = Math.min(1, Math.hypot(dx, dz));
    return moundTop * Math.sqrt(Math.max(0, 1 - r * r));
  };
  const moundMat = new T.MeshStandardMaterial({ color: 0x2b2115, roughness: 0.95 });
  const mound = new T.Mesh(new T.SphereGeometry(1.2, 26, 18), moundMat);
  mound.scale.set(moundRX / 1.2, moundTop / 1.2, moundRZ / 1.2);
  mound.position.set(heapX, 0.0, heapZ);
  mound.castShadow = true; mound.receiveShadow = true;
  a.add(mound);

  // chains: fewer and bigger, lying on the heap rather than hanging in the air
  // chains lie flat on the heap and run in one direction, so each link reads as a link and not
  // as a squiggle: the run is laid on its side and given a heading, with only a slight tilt
  for (let i = 0; i < 34; i++) {
    const ang = rnd() * Math.PI * 2, rad = Math.sqrt(rnd()) * 1.0;
    const px = heapX + Math.cos(ang) * rad, pz = heapZ + Math.sin(ang) * rad * 0.9;
    const ch = chainLink(T, P);
    ch.position.set(px, moundH(px, pz) * 0.96 + 0.012, pz);
    ch.rotation.set(Math.PI / 2 + (rnd() - 0.5) * 0.35, rnd() * Math.PI, (rnd() - 0.5) * 0.35);
    ch.scale.setScalar(0.46 + rnd() * 0.16);
    a.add(ch);
  }

  // three crowns, separated in depth so they never merge into one row of spikes
  const crownSpots = [
    [-0.42, -0.62, 0.62],
    [0.22, 0.10, 0.78],
    [0.58, 0.66, 0.55],
  ];
  for (const [ox, oz, sc] of crownSpots) {
    const c = crown(T, P);
    const px = heapX + ox, pz = heapZ + oz;
    c.position.set(px, moundH(px, pz) * 0.92 + 0.06, pz);
    c.rotation.set((rnd() - 0.5) * 0.30, rnd() * 1.4, (rnd() - 0.5) * 0.30);
    c.scale.setScalar(sc);
    a.add(c);
  }

  // ingots: staggered, at different angles, some half buried in the heap, none on a grid
  const ingotMat = new T.MeshStandardMaterial({ color: 0xe6b64c, metalness: 0.96, roughness: 0.15 });
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 4; c++) {
      const px = heapX - 1.05 + c * 0.40 + (rnd() - 0.5) * 0.10;
      const pz = heapZ - 1.18 + (r % 2) * 0.12 + (rnd() - 0.5) * 0.10;
      const py = 0.05 + r * 0.115 - (r === 0 ? 0.035 : 0);
      const ing = box(T, a, ingotMat, px, py, pz, 0.33, 0.10, 0.18);
      ing.rotation.y = (r % 2) * 0.16 + (rnd() - 0.5) * 0.34;
      ing.rotation.z = (rnd() - 0.5) * 0.05;
      edged(T, ing, 0x8a6412, 0.8);
    }
  }
  // a second, smaller stack half swallowed by the heap, so the ingots are not one neat wall
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 3; c++) {
      const px = heapX + 0.95 + c * 0.34, pz = heapZ - 0.55 + r * 0.26;
      const ing = box(T, a, ingotMat, px, moundH(px, pz) * 0.5 + 0.03 + r * 0.10, pz, 0.30, 0.09, 0.17);
      ing.rotation.y = (rnd() - 0.5) * 0.5;
      edged(T, ing, 0x8a6412, 0.8);
    }
  }

  // cloth: rolled bundles tied with a band, which read as cloth far more easily than a dome does.
  // Two sacks survive at the back, in the dark, where they only have to read as mass.
  const canvasMat = new T.MeshStandardMaterial({ color: 0x6d5b42, roughness: 0.98 });
  dress(T, canvasMat, "cloth", { seed: 41, repeat: 2 });
  const bandMat = new T.MeshStandardMaterial({ color: 0x322a20, roughness: 0.98 });
  const bundle = (x, z, len, rad, rot) => {
    const g2 = new T.Group();
    const body = new T.Mesh(new T.CylinderGeometry(rad, rad * 0.94, len, 14), canvasMat);
    body.rotation.z = Math.PI / 2;
    body.castShadow = true; body.receiveShadow = true;
    g2.add(body);
    for (const e of [-1, 1]) {
      const cap = new T.Mesh(new T.SphereGeometry(rad * 0.96, 12, 10), canvasMat);
      cap.scale.set(0.55, 1, 1);
      cap.position.x = e * len * 0.5;
      g2.add(cap);
    }
    // two tie bands, and a fold running the length so the roll is not a smooth tube
    for (const bx of [-len * 0.22, len * 0.24]) {
      const band = new T.Mesh(new T.CylinderGeometry(rad * 1.04, rad * 1.04, 0.09, 14), bandMat);
      band.rotation.z = Math.PI / 2;
      band.position.x = bx;
      g2.add(band);
    }
    const fold = new T.Mesh(new T.TorusGeometry(rad * 0.86, 0.035, 6, 16, Math.PI * 1.2), canvasMat);
    fold.rotation.y = Math.PI / 2;
    fold.rotation.z = 0.4;
    fold.position.x = len * 0.06;
    g2.add(fold);
    // the open end: the cloth is peeled back, so there is a lip and a dark inside to see
    const inside = new T.Mesh(new T.CircleGeometry(rad * 0.92, 14), bandMat);
    inside.rotation.y = Math.PI / 2;
    inside.position.x = len * 0.5 + 0.005;
    g2.add(inside);
    for (const sgn of [1, -1]) {
      const lip = new T.Mesh(new T.CylinderGeometry(rad * 0.99, rad * 0.80, rad * 0.9, 12, 1, true), canvasMat);
      lip.rotation.z = Math.PI / 2;
      lip.rotation.y = sgn * 0.5;
      lip.position.set(len * 0.5 + rad * 0.28, rad * 0.10 * sgn, 0);
      g2.add(lip);
    }
    g2.position.set(x, rad, z);
    g2.rotation.y = rot;
    a.add(g2);
  };
  bundle(heapX - 0.55, heapZ + 1.25, 1.10, 0.21, 0.20);
  bundle(heapX + 1.25, heapZ + 0.85, 0.95, 0.19, -0.55);
  bundle(heapX - 1.45, heapZ + 0.95, 0.85, 0.18, 0.85);
  for (let i = 0; i < 2; i++) {
    const s2 = coinSack(T, P);
    s2.position.set(heapX + (i ? 1.55 : -1.65), 0, heapZ + (i ? -0.35 : -0.5));
    s2.rotation.y = rnd() * Math.PI;
    s2.scale.setScalar(0.52 + rnd() * 0.08);
    a.add(s2);
  }
  // loose coins on the floor, in contact with it
  for (let i = 0; i < 34; i++) {
    const c = new T.Mesh(new T.CylinderGeometry(0.115, 0.115, 0.04, 12), P.gold);
    const ang = rnd() * Math.PI * 2, rad = 0.5 + rnd() * 1.45;
    c.position.set(heapX + Math.cos(ang) * rad, 0.025 + rnd() * 0.02, heapZ + Math.sin(ang) * rad * 0.9);
    c.rotation.set((rnd() - 0.5) * 0.25, rnd() * 3, (rnd() - 0.5) * 0.25);
    a.add(c);
  }
  // the gold idol, out of the camera line and half in the dark behind the heap
  const idol = new T.Group();
  cyl(T, idol, P.gold, 0, 0.85, 0, 0.38, 1.6, "y", 14);
  const head = new T.Mesh(new T.SphereGeometry(0.30, 12, 10), P.gold);
  head.position.y = 1.85;
  idol.add(head);
  idol.position.set(heapX - 2.15, 0.03, heapZ + 2.35);
  idol.scale.setScalar(0.42);
  a.add(idol);
  // light does the work: a warm key on the crest, a low cool fill, a rim behind for the edges.
  // The fill is deliberately weak so the sides of the heap fall into darkness.
  const goldKey = new T.PointLight(0xffe0a8, 26, 5.0, 2);
  goldKey.position.set(heapX - 1.2, 1.45, heapZ + 1.0);
  a.add(goldKey);
  const goldFill = new T.PointLight(0x9fc0dd, 5, 4.2, 2);
  goldFill.position.set(heapX + 1.7, 1.0, heapZ - 1.0);
  a.add(goldFill);
  const goldRim = new T.PointLight(0xfff2d0, 12, 4.0, 2);
  goldRim.position.set(heapX + 0.3, 1.0, heapZ - 1.7);
  a.add(goldRim);

  // B: silver vessels, then the iron door at the back wall
  const b = rooms.B;
  for (let i = 0; i < 5; i++) {
    cyl(T, b, new T.MeshStandardMaterial({ color: 0xb9bfc6, roughness: 0.35, metalness: 0.7 }),
      -1.4 + i * 0.7, 0.3, 1.4, 0.24, 0.6, "y", 14);
  }
  const ironDoor = teakDoor(T, P, { w: 2.6, h: 3.2, studs: true, iron: true });
  ironDoor.position.set(0, 0, -b.userData.size.d / 2 + 0.35);
  b.add(ironDoor);

  // C: vessels and lamps
  const c = rooms.C;
  for (let i = 0; i < 4; i++) {
    cyl(T, c, P.brass, -1.4 + i * 0.9, 0.35, 1.2, 0.26, 0.7, "y", 14);
  }
  for (let i = 0; i < 3; i++) {
    const lamp = new T.Group();
    cyl(T, lamp, P.brass, 0, 0.26, 0, 0.24, 0.52, "y", 12);
    cyl(T, lamp, P.brass, 0, 0.58, 0, 0.05, 0.2, "y", 8);
    const flame = new T.Mesh(new T.ConeGeometry(0.08, 0.22, 8), new T.MeshStandardMaterial({ color: 0xffcf7a, emissive: 0xff9a2e, emissiveIntensity: 1.3 }));
    flame.position.y = 0.8;
    lamp.add(flame);
    lamp.position.set(-1.0 + i * 1.0, 0, -1.5);
    c.add(lamp);
  }
  // D/E/F stay empty: the record has nothing to put in them
  return { group: g, rooms };
}

/* ------------------------------------------------------------------ doors, close
   The doors and walls carry the tension, so each gets its own frame. */
export function buildDoorCloseup(T, P, kind = "teak") {
  const g = new T.Group();
  // stone surround
  box(T, g, P.granite, -2.9, 3.0, 0, 1.6, 6.0, 1.4);
  box(T, g, P.granite, 2.9, 3.0, 0, 1.6, 6.0, 1.4);
  box(T, g, P.granite, 0, 6.4, 0, 7.4, 1.6, 1.4);
  const d = teakDoor(T, P, { w: 4.4, h: 5.6, studs: true, iron: kind === "iron" });
  d.position.set(0, 0, 0);
  g.add(d);
  return g;
}

/* ------------------------------------------------------------------ the family
   Ordinary people, ordinary house: a table, a register, paper. No crown, no palace. */
export function buildHouse(T, P) {
  const g = new T.Group();
  // plain room
  box(T, g, P.whitewash, 0, 2.2, -6, 16, 4.4, 0.3);
  box(T, g, P.whitewash, -8, 2.2, 0, 0.3, 4.4, 12);
  box(T, g, P.granite, 0, 0, 0, 16, 0.2, 12);
  // table
  box(T, g, P.teak, 0, 1.5, 0, 3.4, 0.16, 1.7);
  for (const [x, z] of [[-1.5, -0.7], [1.5, -0.7], [-1.5, 0.7], [1.5, 0.7]]) cyl(T, g, P.teak, x, 0.75, z, 0.08, 1.5, "y", 8);
  // open register: two pale leaves with ruled lines
  const book = new T.Group();
  book.position.set(-0.6, 1.62, 0.1);
  book.rotation.y = -0.12;
  box(T, book, new T.MeshStandardMaterial({ color: 0xf3ead6, roughness: 0.9 }), -0.42, 0.02, 0, 0.84, 0.05, 1.2);
  box(T, book, new T.MeshStandardMaterial({ color: 0xefe4cc, roughness: 0.9 }), 0.42, 0.02, 0, 0.84, 0.05, 1.2);
  for (let i = 0; i < 9; i++) {
    box(T, book, new T.MeshBasicMaterial({ color: 0x8a7a5e }), -0.42, 0.05, -0.5 + i * 0.12, 0.7, 0.004, 0.012);
    box(T, book, new T.MeshBasicMaterial({ color: 0x8a7a5e }), 0.42, 0.05, -0.5 + i * 0.12, 0.7, 0.004, 0.012);
  }
  g.add(book);
  // loose papers
  for (let i = 0; i < 3; i++) {
    const p = box(T, g, new T.MeshStandardMaterial({ color: 0xf6f1e4, roughness: 0.9 }), 1.1 + i * 0.06, 1.6, 0.3 - i * 0.05, 0.6, 0.012, 0.8);
    p.rotation.y = 0.2 - i * 0.1;
  }
  // two ordinary figures, seated, seen from behind/side: no faces, no ornament
  // seated people: shoulders, head, arms resting on the table - ordinary, no ornament
  const figure = (x, z, ry, clothColor) => {
    const f = new T.Group();
    const cloth = new T.MeshStandardMaterial({ color: clothColor, roughness: 0.92 });
    const skin = new T.MeshStandardMaterial({ color: 0x8a6a52, roughness: 0.85 });
    const torso = new T.Mesh(new T.CylinderGeometry(0.24, 0.30, 0.62, 14), cloth);
    torso.position.y = 0.92;
    f.add(torso);
    const shoulders = new T.Mesh(new T.SphereGeometry(0.27, 14, 10), cloth);
    shoulders.scale.set(1.15, 0.6, 0.8);
    shoulders.position.y = 1.2;
    f.add(shoulders);
    const neck = new T.Mesh(new T.CylinderGeometry(0.07, 0.07, 0.12, 10), skin);
    neck.position.y = 1.3;
    f.add(neck);
    const head = new T.Mesh(new T.SphereGeometry(0.145, 14, 12), skin);
    head.position.y = 1.45;
    f.add(head);
    const hair = new T.Mesh(new T.SphereGeometry(0.15, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), new T.MeshStandardMaterial({ color: 0x2b2622, roughness: 0.95 }));
    hair.position.y = 1.47;
    f.add(hair);
    for (const s2 of [-1, 1]) {
      const arm = new T.Mesh(new T.CylinderGeometry(0.06, 0.07, 0.5, 10), cloth);
      arm.position.set(s2 * 0.28, 1.0, 0.12);
      arm.rotation.set(0.9, 0, s2 * 0.16);
      f.add(arm);
    }
    const lap = new T.Mesh(new T.BoxGeometry(0.42, 0.2, 0.5), cloth);
    lap.position.set(0, 0.62, 0.16);
    f.add(lap);
    f.position.set(x, 0.1, z);
    f.rotation.y = ry;
    return f;
  };
  g.add(figure(-1.5, 1.45, 0.25, 0x6b5a4a));
  g.add(figure(1.6, 1.35, -0.30, 0x7a6a58));
  return g;
}

/* ------------------------------------------------------------------ the number
   Newspapers on a table: the lakh-crore figure is a newspaper estimate, and it is
   shown as one - a stack of pages, not a monument. */
export function buildDocument(T, P) {
  const g = new T.Group();
  box(T, g, P.teak, 0, 1.4, 0, 3.6, 0.12, 2.2);
  const sheet = box(T, g, new T.MeshStandardMaterial({ color: 0xf4eee0, roughness: 0.94 }), 0, 1.47, 0, 2.1, 0.02, 1.55);
  sheet.rotation.y = -0.04;
  const inkMat = new T.MeshBasicMaterial({ color: 0x6a6252 });
  const inkDark = new T.MeshBasicMaterial({ color: 0x3f3a30 });
  box(T, g, inkDark, -0.62, 1.49, -0.62, 0.85, 0.004, 0.05);
  box(T, g, inkDark, -0.72, 1.49, -0.54, 0.65, 0.004, 0.03);
  const lens = [1.5, 1.72, 1.42, 1.66, 1.3, 1.6, 1.48, 0.9];
  lens.forEach((len, i) => {
    box(T, g, inkMat, -0.98 + len / 2, 1.49, -0.34 + i * 0.12, len, 0.004, 0.022);
  });
  const stamp = new T.Mesh(new T.RingGeometry(0.11, 0.15, 20), new T.MeshBasicMaterial({ color: 0x7a3b3b }));
  stamp.rotation.x = -Math.PI / 2;
  stamp.position.set(0.62, 1.5, 0.44);
  g.add(stamp);
  return g;
}

export function buildPress(T, P) {
  const g = new T.Group();
  box(T, g, P.teak, 0, 1.4, 0, 4.2, 0.14, 2.4);
  const paperMat = new T.MeshStandardMaterial({ color: 0xeae6db, roughness: 0.94 });
  const ink = new T.MeshBasicMaterial({ color: 0x3d3a34 });
  const inkLight = new T.MeshBasicMaterial({ color: 0x8d8880 });
  for (let i = 0; i < 5; i++) {
    const sheet = box(T, g, paperMat, -0.2 + i * 0.02, 1.5 + i * 0.012, 0, 2.6, 0.012, 1.9);
    sheet.rotation.y = 0.04 * i;
  }
  // the top sheet carries the page furniture
  const top = 1.515 + 4 * 0.012;
  box(T, g, ink, -0.2, top, -0.72, 2.3, 0.004, 0.09);           // masthead rule
  box(T, g, ink, -1.15, top, -0.62, 0.9, 0.004, 0.06);          // masthead block
  box(T, g, ink, -0.2, top, -0.44, 2.2, 0.004, 0.11);           // headline bar
  box(T, g, inkLight, -0.75, top, -0.30, 1.1, 0.004, 0.045);    // subhead
  for (let c = 0; c < 3; c++) {
    const cx = -1.15 + c * 0.78;
    for (let k = 0; k < 9; k++) {
      const w2 = 0.66 - (k === 8 ? 0.24 : 0);
      box(T, g, inkLight, cx + w2 / 2, top, -0.12 + k * 0.115, w2, 0.004, 0.022);
    }
  }
  // a photograph block in the middle column
  box(T, g, new T.MeshBasicMaterial({ color: 0x9aa0a4 }), -0.37, top + 0.001, 0.28, 0.7, 0.004, 0.42);
  return g;
}
