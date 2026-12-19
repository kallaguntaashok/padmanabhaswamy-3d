import * as T from "three";

// Version 2 — Miniature Diorama Edition material palette & handcrafted architectural builders.
// Strictly NO red anywhere: ivory/gold temple (only warm mass), slate roofs, cool-slate crowd
// + 1 lone cream scale figure, dark-teak/walnut exhibition plinth, gleaming metallic gold/silver/iron.

const std = (hex, roughness = 0.85, metalness = 0.0, extra = {}) =>
  new T.MeshStandardMaterial({ color: hex, roughness, metalness, ...extra });

export function createPalette() {
  return {
    // Ground & environment (matte architectural scale-model clay/felt tones)
    ground: std(0x6c7264, 0.96, 0.0),
    grass: std(0x5a6b4b, 0.94, 0.0),
    plaza: std(0x9d9a90, 0.90, 0.0),
    road: std(0x545960, 0.92, 0.0),
    trenchWall: std(0x363a40, 0.90, 0.0),
    trenchFloor: std(0x23262c, 0.92, 0.0),
    walnut: std(0x33281f, 0.68, 0.06),
    walnutDark: std(0x211913, 0.64, 0.05),
    water: std(0x22687e, 0.14, 0.22),
    waterDawn: std(0x1d4d68, 0.14, 0.24),
    waterNight: std(0x081a34, 0.12, 0.26, { emissive: 0x040d1d }),

    // Temple — matte warm plaster/ivory + gleaming metallic gold
    temple: std(0xf3ebd4, 0.86, 0.0),
    templeShade: std(0xe0d2b0, 0.88, 0.0),
    templeCornice: std(0xd3c7ae, 0.86, 0.0),
    wall: std(0xece4d1, 0.88, 0.0),
    wallTop: std(0xc6c0b2, 0.88, 0.0),
    pillar: std(0xe3d8c2, 0.86, 0.0),
    stone: std(0xb9b3a4, 0.90, 0.0),
    stoneDark: std(0x464c54, 0.88, 0.04),
    stoneMid: std(0x5f6770, 0.86, 0.03),
    slateRoof: std(0x5c646e, 0.85, 0.04),
    slateRoofDark: std(0x4d555f, 0.86, 0.04),
    slateRoofLight: std(0x6d7580, 0.84, 0.04),
    gold: std(0xe8b942, 0.28, 0.82),
    goldBright: std(0xf5d063, 0.24, 0.86),
    brass: std(0xcfa13e, 0.36, 0.75),
    brassDark: std(0x9a7830, 0.42, 0.72),
    silver: std(0xd2dae2, 0.24, 0.86),
    silverSoft: std(0xbcc6d0, 0.30, 0.80),
    doorway: std(0x16191e, 0.96, 0.0),
    woodDark: std(0x2c2620, 0.82, 0.04),
    iron: std(0x262b32, 0.48, 0.68),
    ironBand: std(0x3d4550, 0.42, 0.72),
    plaque: std(0x181f27, 0.76, 0.12),

    // Town (cream/stone walls with slate roofs; blue-grey shops — ZERO red)
    townA: std(0xe5dfd0, 0.90, 0.0),
    townC: std(0xd5cdbd, 0.90, 0.0),
    townD: std(0xcdd1d4, 0.90, 0.0),
    townE: std(0xb4bac0, 0.90, 0.0),
    roofA: std(0x636b74, 0.86, 0.02),
    roofB: std(0x747c85, 0.86, 0.02),
    roofC: std(0x525a64, 0.86, 0.02),
    shopWall: std(0x6a7584, 0.88, 0.02),
    shopRoof: std(0x47505d, 0.85, 0.04),
    shopBand: std(0x333b47, 0.88, 0.02),
    stallBody: std(0x838e9c, 0.88, 0.0),
    stallRoof: std(0x555e6b, 0.86, 0.02),

    // Trees & foliage
    trunk: std(0x5a5248, 0.94, 0.0),
    leaf: std(0x4b773a, 0.90, 0.0),
    leafDark: std(0x3b602d, 0.92, 0.0),
    palmLeaf: std(0x457036, 0.88, 0.0),

    // Buses
    bus: std(0x526172, 0.70, 0.18),
    busGlass: std(0x232e3a, 0.25, 0.45),
    busSkirt: std(0x323c48, 0.80, 0.12),
    tyre: std(0x1f2226, 0.94, 0.0),

    // Vault & sanctum interiors (near-black stone + obsidian deity silhouette)
    vaultStone: std(0x191b20, 0.92, 0.0),
    vaultFloor: std(0x242830, 0.86, 0.02),
    vaultPier: std(0x3a3f48, 0.84, 0.04),
    vaultBack: std(0x1c1f25, 0.90, 0.0),
    vaultSill: std(0x494f5a, 0.82, 0.05),
    basalt: std(0x22262c, 0.80, 0.06),
    basaltLight: std(0x353b44, 0.78, 0.08),
    obsidian: std(0x0b0d11, 0.45, 0.18),
    serpentStone: std(0x585f6a, 0.76, 0.08),
    serpentDark: std(0x343942, 0.84, 0.05),
    serpentLight: std(0x747c88, 0.70, 0.12),
    sack: std(0x8e8062, 0.96, 0.0),
    lampPole: std(0x4a4232, 0.42, 0.65),
    lampGlow: new T.MeshBasicMaterial({ color: 0xffe594 }),
    lampFloorPool: new T.MeshBasicMaterial({
      color: 0xffd978, transparent: true, opacity: 0.20, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3,
    }),

    // Tabletop miniature artifacts (zero PPT slides)
    desk: std(0x221b15, 0.62, 0.08),
    leather: std(0x2f2822, 0.74, 0.05),
    paperEdge: std(0xd8cfb8, 0.94, 0.0),
    glassLens: new T.MeshStandardMaterial({
      color: 0xdce6ee, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.34,
    }),

    // Ambient motes
    dust: new T.MeshBasicMaterial({ color: 0xf2e6c6, transparent: true, opacity: 0.38, depthWrite: false }),
    dustCool: new T.MeshBasicMaterial({ color: 0xc2ceda, transparent: true, opacity: 0.32, depthWrite: false }),
  };
}

export function makeRng(seed = 20251219) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function box(parent, w, h, d, m, x, y, z, shadow = true) {
  const o = new T.Mesh(new T.BoxGeometry(w, h, d), m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}

export function cyl(parent, rt, rb, h, seg, m, x, y, z, shadow = true) {
  const o = new T.Mesh(new T.CylinderGeometry(rt, rb, h, seg), m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  o.receiveShadow = true;
  parent.add(o);
  return o;
}

export function slab(parent, w, d, m, x, z, y = 0.12) {
  const o = new T.Mesh(new T.PlaneGeometry(w, d), m);
  o.rotation.x = -Math.PI / 2;
  o.position.set(x, y, z);
  o.receiveShadow = true;
  parent.add(o);
  return o;
}

export function blob(parent, r, m, x, y, z, shadow = true) {
  const o = new T.Mesh(new T.IcosahedronGeometry(r, 0), m);
  o.position.set(x, y, z);
  o.castShadow = shadow;
  parent.add(o);
  return o;
}

// Authentic carved South Indian stepped stone pillar (v01–v06 aesthetic)
export function addSteppedPillar(parent, C, x, yBase, z, height = 12, scale = 1.0, matBody = null) {
  const mB = matBody || C.vaultPier;
  const mS = C.vaultSill;
  const s = scale;
  const grp = new T.Group();
  grp.position.set(x, yBase, z);
  // Wide molded base plinth
  box(grp, 2.2 * s, 0.7 * s, 2.2 * s, mS, 0, 0.35 * s, 0, false);
  box(grp, 1.75 * s, 0.55 * s, 1.75 * s, mB, 0, 0.97 * s, 0, false);
  // Lower square shaft block
  const midH = Math.max(2.0, height - 3.6 * s);
  box(grp, 1.38 * s, midH * 0.34, 1.38 * s, mB, 0, 1.25 * s + midH * 0.17, 0, false);
  // Recessed octagonal/chamfered neck band
  cyl(grp, 0.62 * s, 0.62 * s, midH * 0.18, 8, mS, 0, 1.25 * s + midH * 0.43, 0, false);
  // Upper square block
  box(grp, 1.32 * s, midH * 0.30, 1.32 * s, mB, 0, 1.25 * s + midH * 0.67, 0, false);
  // Upper neck collar
  box(grp, 1.56 * s, 0.5 * s, 1.56 * s, mS, 0, height - 2.0 * s, 0, false);
  // Flared corbel capital (bracket)
  box(grp, 2.35 * s, 0.65 * s, 1.5 * s, mS, 0, height - 1.35 * s, 0, false);
  box(grp, 1.5 * s, 0.65 * s, 2.35 * s, mS, 0, height - 1.35 * s, 0, false);
  box(grp, 2.5 * s, 0.65 * s, 2.5 * s, mB, 0, height - 0.55 * s, 0, false);
  parent.add(grp);
  return grp;
}

// Sculpted LatheGeometry traditional Kerala standing brass oil lamp (nilavilakku)
let _nilavilakkuGeo = null;
function getNilavilakkuGeo() {
  if (_nilavilakkuGeo) return _nilavilakkuGeo;
  const pts = [
    new T.Vector2(0.0, 0.0),
    new T.Vector2(0.72, 0.0),
    new T.Vector2(0.68, 0.14),
    new T.Vector2(0.42, 0.28),
    new T.Vector2(0.24, 0.55),
    new T.Vector2(0.16, 1.35),
    new T.Vector2(0.25, 1.65),
    new T.Vector2(0.14, 1.95),
    new T.Vector2(0.15, 2.65),
    new T.Vector2(0.58, 2.90),
    new T.Vector2(0.68, 3.05),
    new T.Vector2(0.56, 3.12),
    new T.Vector2(0.18, 2.98),
    new T.Vector2(0.0, 2.98),
  ];
  _nilavilakkuGeo = new T.LatheGeometry(pts, 14);
  return _nilavilakkuGeo;
}

export function addNilavilakku(parent, C, x, yBase, z, opts = {}) {
  const s = opts.scale || 1.0;
  const grp = new T.Group();
  grp.position.set(x, yBase, z);

  const stand = new T.Mesh(getNilavilakkuGeo(), C.brass);
  stand.scale.set(s, s, s);
  grp.add(stand);

  // Warm flickering teardrop flame
  const flame = new T.Mesh(new T.ConeGeometry(0.26 * s, 0.92 * s, 8), C.lampGlow);
  const fy = 3.42 * s;
  flame.position.set(0, fy, 0);
  grp.add(flame);

  // Tiny soft inner base glow
  const bulb = new T.Mesh(new T.SphereGeometry(0.22 * s, 8, 6), C.lampGlow);
  bulb.position.set(0, 3.16 * s, 0);
  grp.add(bulb);

  if (opts.pool !== false) {
    const pool = new T.Mesh(new T.CircleGeometry((opts.poolR || 4.8) * s, 20), C.lampFloorPool);
    pool.rotation.x = -Math.PI / 2;
    pool.position.set(0, 0.05, 0);
    grp.add(pool);
  }

  let light = null;
  if (opts.light !== false) {
    const intensity = opts.intensity || 65;
    light = new T.PointLight(0xffeaa8, intensity, opts.distance || 30, 1.45);
    light.position.set(0, fy + 0.5 * s, 0);
    grp.add(light);
  }

  parent.add(grp);
  return { flame, baseY: fy, scale: s, light, baseIntensity: opts.intensity || 65 };
}

// Sculpted LatheGeometry temple vessels: "kalash" (pot/urn), "bowl" (wide offering bowl), "pitcher"
const _vesselGeos = {};
export function addLatheVessel(parent, mat, x, yBase, z, scale = 1.0, variant = "kalash") {
  if (!_vesselGeos[variant]) {
    let pts;
    if (variant === "bowl") {
      pts = [
        new T.Vector2(0.0, 0.0),
        new T.Vector2(0.55, 0.0),
        new T.Vector2(0.92, 0.25),
        new T.Vector2(1.08, 0.65),
        new T.Vector2(1.02, 0.85),
        new T.Vector2(0.90, 0.82),
        new T.Vector2(0.76, 0.25),
        new T.Vector2(0.0, 0.14),
      ];
    } else if (variant === "pitcher") {
      pts = [
        new T.Vector2(0.0, 0.0),
        new T.Vector2(0.45, 0.0),
        new T.Vector2(0.78, 0.45),
        new T.Vector2(0.84, 1.05),
        new T.Vector2(0.46, 1.55),
        new T.Vector2(0.32, 1.95),
        new T.Vector2(0.50, 2.28),
        new T.Vector2(0.42, 2.34),
        new T.Vector2(0.24, 1.95),
        new T.Vector2(0.0, 1.7),
      ];
    } else {
      // kalash / sacred urn
      pts = [
        new T.Vector2(0.0, 0.0),
        new T.Vector2(0.58, 0.0),
        new T.Vector2(0.96, 0.55),
        new T.Vector2(0.98, 1.10),
        new T.Vector2(0.62, 1.55),
        new T.Vector2(0.44, 1.82),
        new T.Vector2(0.64, 2.02),
        new T.Vector2(0.56, 2.08),
        new T.Vector2(0.0, 1.8),
      ];
    }
    _vesselGeos[variant] = new T.LatheGeometry(pts, 16);
  }
  const mesh = new T.Mesh(_vesselGeos[variant], mat);
  mesh.position.set(x, yBase, z);
  mesh.scale.set(scale, scale, scale);
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

// Sculpted gold temple crown (kireetam) with beaded rim + spires
export function addSculptedCrown(parent, C, x, yBase, z, scale = 1.0, spikes = 7) {
  const grp = new T.Group();
  grp.position.set(x, yBase, z);
  grp.scale.set(scale, scale, scale);
  cyl(grp, 0.92, 0.78, 0.95, 14, C.goldBright, 0, 0.48, 0, false);
  const rim = new T.Mesh(new T.TorusGeometry(0.82, 0.11, 8, 18), C.gold);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.08;
  grp.add(rim);
  for (let i = 0; i < spikes; i++) {
    const a = (i / spikes) * Math.PI * 2;
    const h = i % 2 === 0 ? 0.92 : 0.62;
    const cone = new T.Mesh(new T.ConeGeometry(0.22, h, 5), i % 2 === 0 ? C.goldBright : C.gold);
    cone.position.set(Math.cos(a) * 0.70, 0.95 + h / 2, Math.sin(a) * 0.70);
    grp.add(cone);
  }
  const centerPeak = new T.Mesh(new T.ConeGeometry(0.38, 1.55, 8), C.goldBright);
  centerPeak.position.y = 1.65;
  grp.add(centerPeak);
  const finial = new T.Mesh(new T.SphereGeometry(0.16, 8, 6), C.goldBright);
  finial.position.y = 2.48;
  grp.add(finial);
  parent.add(grp);
  return grp;
}

// Subtle chiseled dark-stone architectural marker (NO loud PPT banners!)
export function addChiseledPlaque(parent, C, text, x, y, z, rotY = 0, w = 3.2, h = 2.1, opts = {}) {
  const cv = document.createElement("canvas");
  cv.width = opts.cw || 256;
  cv.height = opts.ch || 168;
  const g = cv.getContext("2d");
  g.fillStyle = "#262b33";
  g.fillRect(0, 0, cv.width, cv.height);
  g.strokeStyle = opts.border || "#8e8268";
  g.lineWidth = 6;
  g.strokeRect(8, 8, cv.width - 16, cv.height - 16);
  g.fillStyle = opts.fg || "#e8e2d2";
  g.font = `700 ${opts.fontPx || 96}px ${opts.family || "sans-serif"}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cv.width / 2, cv.height / 2 + 4);
  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;

  const grp = new T.Group();
  grp.position.set(x, y, z);
  grp.rotation.order = "YXZ";
  grp.rotation.y = rotY;
  if (opts.rotX) grp.rotation.x = opts.rotX;
  const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }));
  const back = new T.Mesh(new T.BoxGeometry(w + 0.16, h + 0.16, opts.backThick || 0.25), C.stoneDark);
  back.position.z = -0.14;
  grp.add(back);
  grp.add(face);
  parent.add(grp);
  return grp;
}

export function mountSign(parent, C, text, x, y, z, w, h, rotY = 0, rotX = 0, opts = {}) {
  const cv = document.createElement("canvas");
  cv.width = opts.cw || 768;
  cv.height = opts.ch || 180;
  const g = cv.getContext("2d");
  g.fillStyle = opts.bg || "#1a2028";
  g.fillRect(0, 0, cv.width, cv.height);
  g.strokeStyle = opts.border || "#c9a44c";
  g.lineWidth = opts.borderW || 7;
  g.strokeRect(8, 8, cv.width - 16, cv.height - 16);
  g.fillStyle = opts.fg || "#f4efe4";
  g.font = `600 ${opts.fontPx || 68}px ${opts.family || "NotoTelugu, sans-serif"}`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, cv.width / 2, cv.height / 2 + 4);
  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;

  const grp = new T.Group();
  grp.position.set(x, y, z);
  grp.rotation.order = "YXZ";
  grp.rotation.y = rotY;
  grp.rotation.x = rotX;
  const face = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: tex }));
  const backThick = opts.backThick !== undefined ? opts.backThick : 0.35;
  const back = new T.Mesh(new T.BoxGeometry(w + 0.2, h + 0.2, backThick), C.plaque);
  back.position.z = -backThick * 0.55 - 0.02;
  grp.add(back);
  grp.add(face);
  parent.add(grp);
  return grp;
}

export function updateLamps(lamps, t) {
  for (let i = 0; i < lamps.length; i++) {
    const l = lamps[i];
    const f = 1 + 0.04 * Math.sin(t * 2.8 + i * 1.8);
    l.flame.scale.set(0.92 * f, 1.08 * f, 0.92 * f);
    l.flame.position.y = l.baseY + (f - 1) * 0.12 * l.scale;
    if (l.light) {
      l.light.intensity = l.baseIntensity * (0.96 + 0.04 * Math.sin(t * 2.8 + i * 1.8));
    }
  }
}

export function createDustMotes(parent, mat, bounds, count = 48, seed = 77) {
  const rng = makeRng(seed);
  const motes = [];
  const geo = new T.SphereGeometry(0.085, 5, 4);
  for (let i = 0; i < count; i++) {
    const m = new T.Mesh(geo, mat);
    const x0 = bounds.x0 + rng() * (bounds.x1 - bounds.x0);
    const y0 = bounds.y0 + rng() * (bounds.y1 - bounds.y0);
    const z0 = bounds.z0 + rng() * (bounds.z1 - bounds.z0);
    m.position.set(x0, y0, z0);
    parent.add(m);
    motes.push({
      mesh: m, x0, y0, z0,
      spdY: 0.22 + rng() * 0.42,
      ampX: 0.28 + rng() * 0.55,
      phase: rng() * Math.PI * 2,
      spanY: bounds.y1 - bounds.y0,
    });
  }
  return {
    update(t) {
      for (const p of motes) {
        p.mesh.position.x = p.x0 + Math.sin(t * 0.55 + p.phase) * p.ampX;
        p.mesh.position.y = bounds.y0 + (((p.y0 - bounds.y0) + t * p.spdY) % p.spanY);
      }
    },
  };
}
