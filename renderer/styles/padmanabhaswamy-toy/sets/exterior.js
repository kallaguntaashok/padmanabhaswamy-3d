import * as T from "three";
import {
  makeRng, box, cyl, slab, blob, mountSign,
  addSteppedPillar, addNilavilakku, addLatheVessel, addSculptedCrown, addChiseledPlaque,
} from "./materials.js";

// Version 3 — Zero-Glitch Exterior Miniature Diorama:
//   - Cleanly separated Y planes (ground=-1.0, grass=-0.5, plaza=0.0, road=0.0 top +0.20,
//     water=2.0, ripples/nightReflects=2.30 with polygonOffset) -> ZERO z-fighting!
//   - sun.shadow.bias=-0.002 & sun.shadow.normalBias=0.75 -> ZERO shadow striping!
//   - Smooth sinusoidal crowd walking (ZERO modulo teleport glitches!)
//   - New South Nada tiered slate-roof gateway (S09, i02_south_nada feel, NO red!)
//   - New Dawn/Twilight Tank Mode (ext_dawn, S25, s07_tank_dawn feel, NO red!)
//   - Night Tank Mode (ext_night, S29, i05_tank_night feel)

export function buildExteriorSet(scene, C) {
  const root = new T.Group();
  scene.add(root);

  const rnd = makeRng(20251219);
  const jit = (a) => (rnd() * 2 - 1) * a;

  const CW = 107.5, CD = 78.5;
  const POND = { x: 204, z: -59, w: 151, d: 76 };
  const GATE = { x: 372, z: 0 };
  const STREET_W = 16;
  const TRENCH = { x0: -138, x1: -CW, z0: -58, z1: 42, depth: 20 };

  // Day lighting rig (high normalBias kills cutaway lip striping completely!)
  const dayHemi = new T.HemisphereLight(0xf6f9fc, 0xb8b0a2, 1.35);
  root.add(dayHemi);
  const sun = new T.DirectionalLight(0xfff8ea, 1.15);
  sun.position.set(220, 390, 180);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera;
  sc.left = -460; sc.right = 460; sc.top = 460; sc.bottom = -460; sc.near = 20; sc.far = 1600;
  sun.shadow.bias = -0.002;
  sun.shadow.normalBias = 0.75;
  root.add(sun);
  const fill = new T.DirectionalLight(0xeef4fa, 0.55);
  fill.position.set(-260, 260, -140);
  root.add(fill);
  const dayAmb = new T.AmbientLight(0xffffff, 0.35);
  root.add(dayAmb);

  // Dawn/Twilight Tank Mode lights (soft warm cream-gold low eastern sun + cool slate twilight fill)
  const dawnGroup = new T.Group();
  dawnGroup.visible = false;
  root.add(dawnGroup);
  dawnGroup.add(new T.HemisphereLight(0xd2cddb, 0x7e7a72, 1.05));
  const dawnSun = new T.DirectionalLight(0xffe7b8, 1.25);
  dawnSun.position.set(-180, 110, -240);
  dawnGroup.add(dawnSun);
  dawnGroup.add(new T.AmbientLight(0x6b6a78, 0.36));

  // Night Tank Mode lights (rich golden architectural uplighting — zero blown-out white)
  const nightGroup = new T.Group();
  nightGroup.visible = false;
  root.add(nightGroup);
  nightGroup.add(new T.AmbientLight(0x162640, 0.52));
  const gopUp1 = new T.PointLight(0xffe69c, 3000, 280, 1.75);
  gopUp1.position.set(CW + 44, 28, -12);
  nightGroup.add(gopUp1);
  const gopUp2 = new T.PointLight(0xffe69c, 2800, 260, 1.75);
  gopUp2.position.set(CW + 44, 58, 12);
  nightGroup.add(gopUp2);
  const gopTop = new T.PointLight(0xffecae, 2400, 220, 1.75);
  gopTop.position.set(CW + 30, 86, 0);
  nightGroup.add(gopTop);
  const gopDoorGlow = new T.PointLight(0xffdf80, 1800, 110, 1.6);
  gopDoorGlow.position.set(CW + 22, 10, 0);
  nightGroup.add(gopDoorGlow);
  const bankGlow = new T.PointLight(0xffe290, 420, 140, 1.8);
  bankGlow.position.set(POND.x - 10, 16, POND.z);
  nightGroup.add(bankGlow);

  // Cleanly separated horizontal layers (ZERO coplanar z-fighting!)
  const rectSlab = (x0, x1, z0, z1, m, y = 0) => {
    if (x1 <= x0 || z1 <= z0) return;
    slab(root, x1 - x0, z1 - z0, m, (x0 + x1) / 2, (z0 + z1) / 2, y);
  };
  rectSlab(TRENCH.x1, 1500, -1500, 1500, C.ground, -1.0);
  rectSlab(-1500, TRENCH.x0, -1500, 1500, C.ground, -1.0);
  rectSlab(TRENCH.x0, TRENCH.x1, -1500, TRENCH.z0, C.ground, -1.0);
  rectSlab(TRENCH.x0, TRENCH.x1, TRENCH.z1, 1500, C.ground, -1.0);

  rectSlab(TRENCH.x1, 620, -480, 480, C.grass, -0.5);
  rectSlab(-460, TRENCH.x0, -480, 480, C.grass, -0.5);
  rectSlab(TRENCH.x0, TRENCH.x1, -480, TRENCH.z0, C.grass, -0.5);
  rectSlab(TRENCH.x0, TRENCH.x1, TRENCH.z1, 480, C.grass, -0.5);

  rectSlab(-CW, 160, -118, 118, C.plaza, 0.0);
  rectSlab(TRENCH.x0 - 10, TRENCH.x0 - 4.75, -118, 118, C.plaza, 0.0);
  rectSlab(TRENCH.x0, -CW, -118, TRENCH.z0, C.plaza, 0.0);
  rectSlab(TRENCH.x0, -CW, TRENCH.z1, 118, C.plaza, 0.0);

  // Handcrafted Diorama Exhibition Plinth framing West cutaway trench (zero coplanar overlaps!)
  const tw = TRENCH.x1 - TRENCH.x0, td = TRENCH.z1 - TRENCH.z0;
  const tcx = (TRENCH.x0 + TRENCH.x1) / 2, tcz = (TRENCH.z0 + TRENCH.z1) / 2;
  slab(root, tw + 6, td + 6, C.trenchFloor, tcx, tcz, -19.8);
  box(root, tw + 8, 1.4, td + 8, C.trenchWall, tcx, -20.8, tcz, false);
  box(root, 4.6, 19.6, td + 10, C.walnut, TRENCH.x0 - 2.3, -10.3, tcz, false);
  box(root, 6.0, 2.2, td + 12, C.walnutDark, TRENCH.x0 - 3.0, -21.2, tcz, false);
  box(root, tw + 14, 19.6, 5, C.trenchWall, tcx + 4, -10.3, TRENCH.z0 - 2.0, false);
  box(root, tw + 14, 19.6, 5, C.trenchWall, tcx + 4, -10.3, TRENCH.z1 + 2.0, false);
  // Clean non-overlapping matte stone coping lip sitting strictly ON TOP of walnut/trenchWall (y in [-0.5, +0.65])
  const lipW = box(root, 4.8, 1.15, td + 10.2, C.stone, TRENCH.x0 - 2.3, 0.075, tcz, false);
  lipW.receiveShadow = false;
  box(root, tw - 0.15, 1.15, 3.2, C.stone, (TRENCH.x0 + 0.15 - CW) / 2, 0.075, TRENCH.z0 - 1.6, false).receiveShadow = false;
  box(root, tw - 0.15, 1.15, 3.2, C.stone, (TRENCH.x0 + 0.15 - CW) / 2, 0.075, TRENCH.z1 + 1.6, false).receiveShadow = false;

  // Curved-trunk coconut palms & faceted low-poly trees
  const tree = (x, z, s = 1) => {
    cyl(root, 0.42 * s, 0.68 * s, 4.8 * s, 6, C.trunk, x, 1.9 * s, z, false);
    blob(root, 3.9 * s, rnd() > 0.45 ? C.leaf : C.leafDark, x, 6.4 * s, z, false);
  };
  const palm = (x, z, s = 1) => {
    const h = 11.8 * s;
    const leanX = jit(1.4 * s), leanZ = jit(1.4 * s);
    const trunkCurve = new T.CatmullRomCurve3([
      new T.Vector3(x, -0.5, z),
      new T.Vector3(x + leanX * 0.45, h * 0.5, z + leanZ * 0.45),
      new T.Vector3(x + leanX, h, z + leanZ),
    ]);
    root.add(new T.Mesh(new T.TubeGeometry(trunkCurve, 7, 0.42 * s, 6, false), C.trunk));
    const tx = x + leanX, tz = z + leanZ;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + rnd() * 0.2;
      const frond = new T.Mesh(new T.BoxGeometry(5.6 * s, 0.30 * s, 1.35 * s), C.palmLeaf);
      frond.position.set(tx + Math.cos(a) * 2.5 * s, h + 0.1 * s, tz + Math.sin(a) * 2.5 * s);
      frond.rotation.y = -a; frond.rotation.z = -0.38;
      root.add(frond);
    }
  };

  // True pitched gable roofs (zero z-fighting)
  const gableCache = {};
  const addPitchedRoof = (w, d, h, m, x, yBase, z, alongX = true) => {
    const key = `${Math.round(w)}_${Math.round(d)}_${Math.round(h)}_${alongX ? 1 : 0}`;
    if (!gableCache[key]) {
      const span = alongX ? d : w;
      const len = alongX ? w : d;
      const sh = new T.Shape();
      sh.moveTo(-span / 2 - 0.8, 0);
      sh.lineTo(0, h);
      sh.lineTo(span / 2 + 0.8, 0);
      sh.closePath();
      const geo = new T.ExtrudeGeometry(sh, { depth: len + 1.4, bevelEnabled: false });
      geo.center();
      if (alongX) geo.rotateY(Math.PI / 2);
      gableCache[key] = geo;
    }
    const mesh = new T.Mesh(gableCache[key], m);
    mesh.position.set(x, yBase + h / 2, z);
    mesh.receiveShadow = true;
    root.add(mesh);
  };

  // Surrounding miniature town (keeps South Nada approach street z ∈ [CD, CD+140], |x|<24 clear too!)
  const town = (x0, x1, z0, z1, stepX, stepZ) => {
    for (let x = x0; x < x1; x += stepX) {
      for (let z = z0; z < z1; z += stepZ) {
        const cx = x + stepX / 2, cz = z + stepZ / 2;
        if (cx > -CW - 22 && cx < CW + 22 && cz > -CD - 22 && cz < CD + 22) continue;
        if (cx > -245 && cx < -CW && cz > -92 && cz < 78) continue;
        if (Math.abs(cz) < STREET_W + 18 && cx > CW - 10 && cx < GATE.x + 40) continue;
        if (Math.abs(cx) < 28 && cz > CD && cz < CD + 180) continue; // South Nada avenue!
        if (cx > POND.x - POND.w / 2 - 22 && cx < POND.x + POND.w / 2 + 22 &&
            cz > POND.z - POND.d / 2 - 22 && cz < POND.z + POND.d / 2 + 22) continue;
        if (cx > CW - 10 && cx < CW + 60 && Math.abs(cz) < 76) continue;
        if (rnd() < 0.28) {
          if (rnd() > 0.36) palm(cx + jit(6), cz + jit(6), 0.9 + rnd() * 0.42);
          else tree(cx + jit(6), cz + jit(6), 0.95 + rnd() * 0.38);
          continue;
        }
        const h = 6 + rnd() * 14;
        const w = stepX * (0.56 + rnd() * 0.26), d = stepZ * (0.56 + rnd() * 0.26);
        const nearStreet = cx > CW - 20 && cx < GATE.x + 20 && Math.abs(cz) < 130;
        const wallPick = [C.townA, C.townC, C.townD, C.townE][Math.floor(rnd() * 4)];
        const roofPick = [C.roofA, C.roofB, C.roofC][Math.floor(rnd() * 3)];
        if (nearStreet) {
          box(root, w, h, d, C.shopWall, cx, h / 2 - 0.5, cz, false);
          addPitchedRoof(w, d, 3.6, C.shopRoof, cx, h - 0.5, cz, w > d);
          // Distinct offset base band avoiding coplanar side overlap
          box(root, w + 0.7, 2.8, d + 0.7, C.shopBand, cx, 0.9, cz, false);
        } else {
          box(root, w, h, d, wallPick, cx, h / 2 - 0.5, cz, false);
          if (rnd() > 0.3) addPitchedRoof(w, d, 4.2, roofPick, cx, h - 0.5, cz, w > d);
          else box(root, w + 1.2, 1.2, d + 1.2, roofPick, cx, h + 0.1, cz, false);
        }
      }
    }
  };
  town(-460, 560, -400, 400, 38, 32);

  // East approach street (top at +0.20, clearly above plaza at 0.0 and grass at -0.5)
  box(root, GATE.x - CW + 90, 0.4, STREET_W, C.road, (CW + GATE.x + 90) / 2, 0.0, 0, false);
  slab(root, GATE.x - CW + 90, 32, C.plaza, (CW + GATE.x + 90) / 2, 0, -0.2);

  // South approach street leading straight to South Nada gateway
  box(root, 18, 0.4, 160, C.road, 0, 0.0, CD + 80, false);
  slab(root, 38, 160, C.plaza, 0, CD + 80, -0.2);

  for (let i = 0; i < 24; i++) tree(CW + 26 + i * 10, (i % 2 ? -1 : 1) * (STREET_W + 9), 0.95 + rnd() * 0.25);
  for (let i = 0; i < 16; i++) palm(POND.x - POND.w / 2 - 10 + i * 11, POND.z - POND.d / 2 - 11, 1.0 + rnd() * 0.35);
  for (let i = 0; i < 10; i++) palm(POND.x + POND.w / 2 + 12, POND.z - POND.d / 2 + i * 9, 0.95 + rnd() * 0.3);
  for (let i = 0; i < 12; i++) palm(-88 + i * 17, -CD - 11, 0.95 + rnd() * 0.3);
  for (let i = 0; i < 10; i++) {
    const px = -88 + i * 19;
    if (Math.abs(px) < 24) continue;
    palm(px, CD + 11, 0.95 + rnd() * 0.3);
  }
  for (let i = 0; i < 22; i++) {
    const x = CW + 28 + i * 10.5;
    for (const s of [-1, 1]) {
      const z = s * (STREET_W + 5);
      box(root, 6.6, 3.5, 5.0, C.stallBody, x, 1.25, z, false);
      addPitchedRoof(6.6, 5.0, 1.4, C.stallRoof, x, 3.0, z, true);
    }
  }

  // Compound perimeter walls (gap left at South Nada x ∈ [-16, +16])
  const WH = 6.5, WT = 3.2;
  box(root, CW * 2 + WT, WH, WT, C.wall, 0, WH / 2, -CD);
  box(root, CW - 16, WH, WT, C.wall, -(CW + 16) / 2, WH / 2, CD);
  box(root, CW - 16, WH, WT, C.wall, (CW + 16) / 2, WH / 2, CD);
  box(root, WT, WH, CD * 2, C.wall, -CW, WH / 2, 0);
  box(root, WT, WH, CD - 25, C.wall, CW, WH / 2, -(CD + 25) / 2);
  box(root, WT, WH, CD - 25, C.wall, CW, WH / 2, (CD + 25) / 2);
  box(root, CW * 2 + WT + 0.6, 1.1, WT + 0.8, C.wallTop, 0, WH + 0.55, -CD);
  box(root, CW - 16, 1.1, WT + 0.8, C.wallTop, -(CW + 16) / 2, WH + 0.55, CD);
  box(root, CW - 16, 1.1, WT + 0.8, C.wallTop, (CW + 16) / 2, WH + 0.55, CD);
  box(root, WT + 0.8, 1.1, CD * 2 + 0.6, C.wallTop, -CW, WH + 0.55, 0);
  box(root, WT + 0.8, 1.1, CD - 25, C.wallTop, CW, WH + 0.55, -(CD + 25) / 2);
  box(root, WT + 0.8, 1.1, CD - 25, C.wallTop, CW, WH + 0.55, (CD + 25) / 2);

  // ---- NEW: South Nada Tiered Slate-Roof Gateway (x = 0, z = +CD, inspired by i02_south_nada.jpg, NO red!)
  const buildSouthNada = (sx, sz) => {
    box(root, 34, 2.2, 18, C.stoneDark, sx, 1.1, sz);
    // Descending South stone steps
    for (let i = 0; i < 4; i++) box(root, 18 + i * 2, 0.55, 2.2, C.stone, sx, 1.8 - i * 0.48, sz + 9.5 + i * 1.9, false);
    // Pillared lower gateway hall
    box(root, 30, 10.5, 14, C.temple, sx, 7.2, sz);
    // Dark stone doorway opening + framing pilasters
    box(root, 10.6, 9.6, 15.2, C.stoneDark, sx, 6.2, sz);
    box(root, 7.2, 8.2, 16.0, C.doorway, sx, 5.4, sz, false);
    for (const px of [-12, -8.5, 8.5, 12]) {
      addSteppedPillar(root, C, sx + px, 2.2, sz + 7.4, 9.5, 0.52, C.stoneMid);
    }
    // Lower porch pitched slate roof over entrance
    addPitchedRoof(14, 9.5, 3.6, C.slateRoof, sx, 11.4, sz + 6.5, true);
    // Main two-tier pitched Kerala slate-grey gateway roof with ornate triangular gable crest
    addPitchedRoof(34, 17, 6.2, C.slateRoof, sx, 12.2, sz, true);
    addPitchedRoof(26, 11, 5.2, C.slateRoofDark, sx, 16.2, sz, true);
    // Front central gable dormer peak
    const gableSh = new T.Shape();
    gableSh.moveTo(-4.8, 0); gableSh.lineTo(0, 6.8); gableSh.lineTo(4.8, 0); gableSh.closePath();
    const gMesh = new T.Mesh(new T.ExtrudeGeometry(gableSh, { depth: 1.6, bevelEnabled: false }), C.stoneMid);
    gMesh.position.set(sx, 12.5, sz + 7.8);
    root.add(gMesh);
    // Gold ridge line + 5 tiny finials
    box(root, 24, 0.65, 1.0, C.gold, sx, 21.4, sz, false);
    for (let f = -2; f <= 2; f++) {
      cyl(root, 0.25, 0.42, 1.2, 6, C.goldBright, sx + f * 5.0, 22.1, sz, false);
    }
    // Flanking palms along South street
    palm(sx - 21, sz + 18, 1.15);
    palm(sx + 21, sz + 18, 1.12);
    tree(sx - 18, sz + 34, 1.05);
    tree(sx + 18, sz + 34, 1.02);
  };
  buildSouthNada(0, CD);

  // Dravidian East Gopuram (7 straight-sided tapering tiers + barrel-vaulted crown + 7 gold finials)
  const buildGopuram = (gx, gz) => {
    box(root, 30, 3.0, 52, C.stoneDark, gx, 1.5, gz);
    box(root, 28.5, 1.0, 50.5, C.stoneMid, gx, 3.5, gz);
    for (let i = 0; i < 6; i++) {
      const stepW = 24 + i * 2.2;
      const sy = 3.0 - i * 0.52;
      box(root, 2.6, sy, stepW, C.stone, gx + 15.0 + i * 2.3, sy / 2, gz, false);
    }
    box(root, 26, 13.0, 48, C.temple, gx, 10.0, gz);
    box(root, 27.4, 1.2, 49.6, C.templeCornice, gx, 16.4, gz);
    box(root, 27.6, 0.55, 49.8, C.gold, gx, 17.25, gz);
    for (const sgn of [1, -1]) {
      const fx = gx + sgn * 13.2;
      box(root, 3.4, 12.6, 17.2, C.stoneDark, fx, 9.8, gz);
      box(root, 4.2, 12.0, 2.8, C.stoneMid, fx + sgn * 0.5, 9.5, gz - 7.4);
      box(root, 4.2, 12.0, 2.8, C.stoneMid, fx + sgn * 0.5, 9.5, gz + 7.4);
      box(root, 4.6, 2.2, 19.2, C.stoneDark, fx + sgn * 0.4, 15.2, gz);
      box(root, 4.8, 0.7, 20.0, C.stoneMid, fx + sgn * 0.6, 16.3, gz);
      box(root, 2.4, 9.6, 10.6, C.doorway, fx + sgn * 1.1, 7.8, gz, false);
      for (const zz of [-18.5, -13.0, 13.0, 18.5]) {
        box(root, 0.8, 6.2, 2.8, C.templeShade, fx - sgn * 0.1, 9.4, gz + zz, false);
        box(root, 1.1, 1.0, 3.6, C.templeCornice, fx, 12.6, gz + zz, false);
      }
      const canopy = new T.Mesh(new T.BoxGeometry(5.6, 1.2, 22.0), C.templeShade);
      canopy.position.set(fx + sgn * 2.2, 16.8, gz);
      canopy.rotation.z = sgn * -0.26;
      root.add(canopy);
      box(root, 2.6, 3.2, 6.8, C.temple, fx + sgn * 1.2, 18.8, gz);
      box(root, 2.8, 1.0, 7.6, C.gold, fx + sgn * 1.2, 20.6, gz);
    }
    const tiers = 7, tierH = 7.1, startY = 17.5;
    const baseZ = 46.0, topZ = 28.0, baseX = 24.0, topX = 12.2;
    for (let i = 0; i < tiers; i++) {
      const t = i / (tiers - 1);
      const wZ = baseZ + (topZ - baseZ) * t;
      const dX = baseX + (topX - baseX) * t;
      const y0 = startY + i * tierH;
      const yc = y0 + tierH / 2;
      box(root, dX, tierH, wZ, C.temple, gx, yc, gz);
      box(root, dX + 1.5, 0.95, wZ + 1.6, C.templeCornice, gx, y0 + tierH - 0.35, gz);
      box(root, dX + 1.75, 0.38, wZ + 1.85, C.gold, gx, y0 + tierH + 0.18, gz);
      box(root, dX + 0.5, 1.1, wZ + 0.6, C.templeShade, gx, y0 + 0.6, gz, false);
      const baysPerSide = Math.max(2, Math.round(wZ / 7.5));
      const usableZ = wZ / 2 - 4.2;
      for (const sgn of [1, -1]) {
        const fx = gx + sgn * (dX / 2);
        const winH = tierH * 0.62;
        const winW = Math.max(2.6, 3.6 - i * 0.12);
        box(root, 1.5, tierH * 0.88, winW + 2.4, C.templeShade, fx + sgn * 0.35, yc - 0.1, gz, false);
        box(root, 1.8, 0.9, winW + 3.0, C.templeCornice, fx + sgn * 0.5, y0 + tierH - 0.9, gz, false);
        box(root, 0.8, winH, winW, C.doorway, fx + sgn * 0.85, yc - 0.25, gz, false);
        const kudu = new T.Mesh(new T.ConeGeometry(winW * 0.42, 1.25, 4), C.templeCornice);
        kudu.rotation.y = Math.PI / 4; kudu.position.set(fx + sgn * 0.9, y0 + tierH - 0.1, gz);
        root.add(kudu);
        for (const side of [-1, 1]) {
          for (let b = 0; b < baysPerSide; b++) {
            const frac = (b + 0.5) / baysPerSide;
            const bz = gz + side * (4.2 + frac * usableZ);
            const isCorner = b === baysPerSide - 1;
            const bw = isCorner ? 2.8 : 2.3;
            const bd = isCorner ? 1.55 : 1.15;
            box(root, bd, tierH * 0.72, bw, i % 2 === 0 ? C.templeShade : C.temple, fx + sgn * (bd * 0.35), yc - 0.3, bz, false);
            box(root, bd + 0.35, 1.1, bw + 0.45, C.templeCornice, fx + sgn * (bd * 0.4), y0 + tierH * 0.78, bz, false);
            box(root, 0.35, tierH * 0.34, bw * 0.45, C.stoneDark, fx + sgn * (bd * 0.85), yc - 0.5, bz, false);
          }
        }
      }
      for (const side of [-1, 1]) {
        const fz = gz + side * (wZ / 2);
        const sideBays = Math.max(2, Math.round(dX / 5.2));
        for (let b = 0; b < sideBays; b++) {
          const frac = (b + 0.5) / sideBays - 0.5;
          const bx = gx + frac * (dX - 2.6);
          box(root, 2.0, tierH * 0.74, 1.1, C.templeShade, bx, yc - 0.25, fz + side * 0.3, false);
          box(root, 2.3, 1.0, 1.4, C.templeCornice, bx, y0 + tierH * 0.78, fz + side * 0.35, false);
        }
      }
    }
    const crownBaseY = startY + tiers * tierH;
    box(root, topX - 0.4, 2.2, topZ - 0.4, C.templeShade, gx, crownBaseY + 1.1, gz);
    box(root, topX + 1.2, 0.9, topZ + 1.2, C.templeCornice, gx, crownBaseY + 2.35, gz);
    const vaultR = 6.2, vaultLen = topZ + 1.4;
    const vaultGeo = new T.CylinderGeometry(vaultR, vaultR, vaultLen, 16, 1, false, 0, Math.PI);
    vaultGeo.rotateZ(Math.PI / 2); vaultGeo.rotateY(Math.PI / 2);
    const vault = new T.Mesh(vaultGeo, C.temple);
    vault.scale.set(1.02, 1.18, 1.0); vault.position.set(gx, crownBaseY + 2.4, gz);
    root.add(vault);
    box(root, vaultR * 2.02, 1.4, vaultLen, C.templeShade, gx, crownBaseY + 2.8, gz);
    for (const side of [-1, 1]) {
      const ez = gz + side * (vaultLen / 2 - 0.4);
      const endArchGeo = new T.CylinderGeometry(vaultR + 0.65, vaultR + 0.65, 1.5, 14, 1, false, 0, Math.PI);
      endArchGeo.rotateZ(Math.PI / 2); endArchGeo.rotateY(Math.PI / 2);
      const endArch = new T.Mesh(endArchGeo, C.templeCornice);
      endArch.scale.set(1.04, 1.22, 1.0); endArch.position.set(gx, crownBaseY + 2.4, ez);
      root.add(endArch);
      const horn = new T.Mesh(new T.ConeGeometry(2.1, 4.6, 4), C.templeShade);
      horn.position.set(gx, crownBaseY + vaultR * 1.18 + 3.2, ez + side * 0.4);
      horn.rotation.y = Math.PI / 4; horn.rotation.x = side * 0.28;
      root.add(horn);
    }
    const ridgeY = crownBaseY + 2.4 + vaultR * 1.18;
    box(root, 1.6, 0.85, vaultLen + 0.6, C.gold, gx, ridgeY, gz);
    for (let i = 0; i < 7; i++) {
      const fz = gz - 11.4 + i * 3.8;
      cyl(root, 0.68, 0.92, 1.0, 10, C.gold, gx, ridgeY + 0.85, fz);
      const bulb = new T.Mesh(new T.SphereGeometry(0.92, 10, 8), C.goldBright);
      bulb.position.set(gx, ridgeY + 2.0, fz); root.add(bulb);
      const spire = new T.Mesh(new T.ConeGeometry(0.55, 2.2, 8), C.goldBright);
      spire.position.set(gx, ridgeY + 3.6, fz); root.add(spire);
    }
  };
  buildGopuram(CW, 0);

  // Golden Dwajasthambam flagstaff
  box(root, 5.2, 2.4, 5.2, C.stone, 60, 1.2, 0);
  cyl(root, 0.72, 0.98, 22, 10, C.goldBright, 60, 13.4, 0, true);
  box(root, 2.6, 0.55, 2.6, C.gold, 60, 24.4, 0, false);

  // Prakaram corridor ring
  const PW = 74, PD = 54, CH = 8;
  const corridor = (x, z, w, d) => {
    box(root, w, 1.3, d, C.slateRoof, x, CH, z);
    const along = w > d;
    box(root, along ? w : w * 0.55, 1.1, along ? d * 0.55 : d, C.slateRoofDark, x, CH + 1.15, z, false);
    const n = Math.floor((along ? w : d) / 7);
    for (let i = 0; i <= n; i++) {
      const px = along ? x - w / 2 + i * 7 : x;
      const pz = along ? z : z - d / 2 + i * 7;
      box(root, 1.1, CH, 1.1, C.pillar, px, CH / 2, pz);
    }
  };
  corridor(0, -PD, PW * 2, 10); corridor(0, PD, PW * 2, 10);
  corridor(-PW, 0, 10, PD * 2); corridor(PW, 0, 10, PD * 2);

  // Sreekovil Sanctum
  box(root, 48, 3.0, 36, C.stone, 0, 1.5, 0);
  box(root, 40, 10.5, 28, C.temple, 0, 8.25, 0);
  box(root, 1.2, 6.8, 5.2, C.doorway, 20.1, 6.4, 0, false);
  box(root, 1.2, 6.8, 5.2, C.doorway, -20.1, 6.4, 0, false);
  box(root, 42.2, 1.0, 30.2, C.templeCornice, 0, 13.7, 0);
  box(root, 42.4, 0.45, 30.4, C.gold, 0, 14.3, 0);
  addPitchedRoof(44, 32, 4.4, C.slateRoof, 0, 14.4, 0, true);
  box(root, 24.0, 3.2, 15.0, C.templeShade, 0, 19.6, 0);
  addPitchedRoof(26.5, 17.5, 3.6, C.slateRoofDark, 0, 21.0, 0, true);
  box(root, 20.0, 1.1, 2.8, C.gold, 0, 24.6, 0);
  for (const fx of [-6.0, 0, 6.0]) {
    cyl(root, 0.48, 0.7, 0.9, 8, C.gold, fx, 25.4, 0);
    const fCone = new T.Mesh(new T.ConeGeometry(0.55, 2.1, 8), C.goldBright);
    fCone.position.set(fx, 26.8, 0); root.add(fCone);
  }

  const mandapam = (w, h, d, x, z, roofMat = C.slateRoof) => {
    box(root, w, h, d, C.temple, x, h / 2, z);
    addPitchedRoof(w, d, 2.8, roofMat, x, h, z, w > d);
  };
  mandapam(24, 9, 16, -46, 0); mandapam(20, 8, 14, 44, 6);
  mandapam(52, 9, 15, -10, -62); mandapam(38, 7, 13, 46, -56);
  mandapam(22, 7, 12, -80, 46); mandapam(18, 6, 11, 80, 52);

  for (let i = 0; i < 16; i++) {
    const x = -88 + (i % 6) * 30, z = -58 + Math.floor(i / 6) * 34;
    if (Math.abs(x) < 32 && Math.abs(z) < 28) continue;
    box(root, 5.6, 4.8 + rnd() * 2.5, 5.6, C.temple, x, 2.4, z, false);
    addPitchedRoof(5.6, 5.6, 1.5, C.slateRoof, x, 5.2, z, true);
  }
  for (let i = 0; i < 20; i++) {
    const x = -94 + (i % 7) * 28, z = -66 + Math.floor(i / 7) * 44;
    box(root, 1.1, 4.0, 1.1, C.stone, x, 2.0, z, false);
    blob(root, 0.95, C.gold, x, 4.4, z, false);
  }

  // Toggleable subtle chamber plan markers A–F (S06)
  const planMarkers = new T.Group();
  planMarkers.visible = false;
  root.add(planMarkers);
  const chamberSpots = [
    { lbl: "A", x: -16, z: 34, col: "#e8b942" },
    { lbl: "B", x: -48, z: 36, col: "#8aa8c2" },
    { lbl: "C", x: 18, z: 34, col: "#e8b942" },
    { lbl: "D", x: 46, z: -26, col: "#e8b942" },
    { lbl: "E", x: 0, z: -38, col: "#e8b942" },
    { lbl: "F", x: -42, z: -32, col: "#e8b942" },
  ];
  for (const ch of chamberSpots) {
    const plate = new T.Mesh(
      new T.BoxGeometry(15, 0.65, 11),
      new T.MeshBasicMaterial({ color: ch.lbl === "B" ? 0x5d7e9e : 0xe8b942, transparent: true, opacity: 0.72 })
    );
    plate.position.set(ch.x, 12.2, ch.z); planMarkers.add(plate);
    addChiseledPlaque(planMarkers, C, ch.lbl, ch.x, 17.5, ch.z, -Math.PI / 2, 6.2, 4.2, {
      border: ch.col, rotX: -0.45, fontPx: 82,
    });
  }

  // West six-vault miniature cutaway (facing -X, zero coplanar overlaps!)
  const VAULT_TOP = -0.5, VAULT_BOT = -20.0;
  const VAULT_PITCH = 16.0, VAULT_Z_START = -56.0, VAULT_DEPTH = 19.0, VAULT_FRONT_X = -CW;
  // Back wall, floor (y in [-19.7, -18.5], strictly above -19.8 trenchFloor), roof (y in [-2.9, -0.5])
  box(root, 1.6, 15.6, 98.0, C.vaultBack, VAULT_FRONT_X + VAULT_DEPTH, -10.7, -8.0, false);
  box(root, VAULT_DEPTH + 1.5, 1.2, 98.0, C.vaultStone, VAULT_FRONT_X + VAULT_DEPTH / 2, -19.1, -8.0, false);
  box(root, VAULT_DEPTH + 1.8, 2.4, 98.4, C.stoneDark, VAULT_FRONT_X + VAULT_DEPTH / 2, -1.7, -8.0, false);
  for (let p = 0; p <= 6; p++) {
    const pz = VAULT_Z_START + p * VAULT_PITCH;
    // Divider piers strictly BETWEEN floor (-18.5) and roof (-2.9)
    box(root, VAULT_DEPTH - 1.0, 15.6, 2.2, C.vaultPier, VAULT_FRONT_X + VAULT_DEPTH / 2 - 0.5, -10.7, pz, false);
    addSteppedPillar(root, C, VAULT_FRONT_X + 1.2, -18.5, pz, 15.5, 0.9, C.vaultPier);
  }

  const cutLamps = [];
  for (let c = 0; c < 6; c++) {
    const cz = VAULT_Z_START + (c + 0.5) * VAULT_PITCH;
    const cx = VAULT_FRONT_X + 7.5;
    // Bay backing wall strictly inset between dividers, floor & roof
    box(root, 0.8, 15.4, 13.4, C.vaultStone, VAULT_FRONT_X + VAULT_DEPTH - 1.2, -10.7, cz, false);
    if (c === 0) {
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 4.5, -18.5, cz - 4.2, { scale: 1.35, intensity: 48, distance: 26, poolR: 2.4 }));
      const mound = new T.Mesh(new T.ConeGeometry(4.6, 4.4, 12), C.gold);
      mound.position.set(cx + 1.5, -16.3, cz + 0.8); root.add(mound);
    } else if (c === 1) {
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 4.5, -18.5, cz - 4.4, { scale: 1.35, intensity: 48, distance: 26, poolR: 2.4 }));
      box(root, 0.55, 0.55, 11.4, C.stoneMid, VAULT_FRONT_X + 7.2, -10.8, cz, false);
      for (let k = 0; k < 4; k++) {
        const zOff = -4.0 + k * 2.65;
        const loop = new T.Mesh(new T.TorusGeometry(1.75 + (k % 2) * 0.45, 0.34, 8, 18, Math.PI), C.goldBright);
        loop.rotation.y = Math.PI / 2; loop.rotation.x = Math.PI;
        loop.position.set(VAULT_FRONT_X + 7.2, -13.6, cz + zOff); root.add(loop);
        box(root, 0.45, 3.0, 0.45, C.gold, VAULT_FRONT_X + 7.2, -12.2, cz + zOff - 1.45, false);
        box(root, 0.45, 3.0, 0.45, C.gold, VAULT_FRONT_X + 7.2, -12.2, cz + zOff + 1.45, false);
      }
    } else if (c === 2) {
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 4.5, -18.5, cz + 4.2, { scale: 1.35, intensity: 48, distance: 26, poolR: 2.4 }));
      box(root, 5.0, 3.6, 11.6, C.vaultSill, cx + 1.8, -16.7, cz, false);
      for (const zo of [-3.4, 0, 3.4]) addSculptedCrown(root, C, cx + 1.5, -14.9, cz + zo, 1.35, 6);
    } else if (c === 3) {
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 4.5, -18.5, cz - 4.2, { scale: 1.35, intensity: 48, distance: 26, poolR: 2.4 }));
      addLatheVessel(root, C.goldBright, cx + 0.5, -18.5, cz - 2.6, 1.6, "kalash");
      addLatheVessel(root, C.gold, cx + 2.0, -18.5, cz + 0.6, 2.0, "kalash");
      addLatheVessel(root, C.brass, cx + 0.2, -18.5, cz + 3.3, 1.4, "bowl");
    } else if (c === 4) {
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 4.5, -18.5, cz - 4.2, { scale: 1.35, intensity: 48, distance: 26, poolR: 2.4 }));
      for (let layer = 0; layer < 4; layer++) {
        const count = 4 - layer;
        for (let b = 0; b < count; b++) {
          box(root, 3.4, 1.3, 2.1, (layer + b) % 2 ? C.goldBright : C.gold,
            cx + 1.2, -17.85 + layer * 1.35, cz - (count - 1) * 1.25 + b * 2.5, false);
        }
      }
    } else {
      // Narrowed Vault 6 forged iron door (5.6 m x 9.6 m) — strictly non-overlapping side walls, lintel & stepped X relief!
      const dx = VAULT_FRONT_X + 5.8;
      const dy = -13.7;
      // Side vaultPier walls: y in [-18.5, -8.9] (height 9.6, centered at -13.7)
      box(root, 2.2, 9.6, 3.8, C.vaultPier, dx, -13.7, cz - 4.7, false);
      box(root, 2.2, 9.6, 3.8, C.vaultPier, dx, -13.7, cz + 4.7, false);
      // Lintel strictly ON TOP of side walls: y in [-8.9, -5.9] (zero shared face with piers or roof!)
      box(root, 2.4, 3.0, 13.4, C.stoneDark, dx, -7.4, cz, false);
      // Door slab: front face at dx - 0.40
      box(root, 1.0, 9.6, 5.6, C.iron, dx + 0.1, dy, cz, false);
      // Frame & horizontal cross-bars: x in [dx - 0.76, dx - 0.40] (centered at dx - 0.58)
      box(root, 0.36, 9.4, 0.36, C.ironBand, dx - 0.58, dy, cz, false);
      for (const sz of [-2.55, 2.55]) box(root, 0.36, 9.4, 0.42, C.ironBand, dx - 0.58, dy, cz + sz, false);
      for (const by of [-17.1, -13.7, -10.3]) {
        box(root, 0.36, 0.56, 5.5, C.ironBand, dx - 0.58, by, cz, false);
        for (const rz of [-2.0, -1.0, 1.0, 2.0]) {
          const rv = new T.Mesh(new T.SphereGeometry(0.14, 6, 5), C.silverSoft);
          rv.position.set(dx - 0.80, by, cz + rz); root.add(rv);
        }
      }
      // Diagonal X-bracing iron straps strictly in front of door slab (dx - 0.78)
      for (const py of [-15.4, -12.0]) {
        for (const sgn of [-1, 1]) {
          for (const side of [-1.25, 1.25]) {
            const diag = new T.Mesh(new T.BoxGeometry(0.16, 3.0, 0.22), C.ironBand);
            diag.position.set(dx - 0.78, py, cz + side);
            diag.rotation.x = sgn * 0.62;
            root.add(diag);
          }
        }
      }
      // Central sliding lock bar (dx - 0.96) & twin forged iron pull rings (dx - 1.02)
      box(root, 0.24, 0.36, 2.6, C.stoneMid, dx - 0.96, dy, cz, false);
      for (const rz of [-0.95, 0.95]) {
        const ring = new T.Mesh(new T.TorusGeometry(0.38, 0.08, 7, 14), C.silverSoft);
        ring.rotation.y = Math.PI / 2;
        ring.position.set(dx - 1.02, dy - 0.65, cz + rz);
        root.add(ring);
      }
      cutLamps.push(addNilavilakku(root, C, VAULT_FRONT_X + 2.6, -18.5, cz - 4.4, { scale: 1.15, light: false, pool: false }));
    }
    addChiseledPlaque(root, C, String(c + 1), VAULT_FRONT_X - 1.55, VAULT_TOP - 1.75, cz, -Math.PI / 2, 2.4, 1.5, {
      border: c === 5 ? "#8aa8c2" : "#c9a44c", fontPx: 76,
    });
  }

  // Padmatheertha tank (basin top at 1.65, water clearly visible at 2.40, ripples 2.52, reflections 2.58!)
  box(root, POND.w, 1.5, POND.d, C.stone, POND.x, 0.75, POND.z, false);
  box(root, POND.w - 10, 0.5, POND.d - 10, C.stoneMid, POND.x, 1.40, POND.z, false);
  const iw = POND.w - 22, id = POND.d - 22, bw = 8;
  // Non-overlapping parapet walls (y in [1.75, 2.95], East/West trimmed to id - bw*2)
  box(root, iw, 1.20, bw, C.stone, POND.x, 2.35, POND.z - id / 2 + bw / 2, false);
  box(root, iw, 1.20, bw, C.stone, POND.x, 2.35, POND.z + id / 2 - bw / 2, false);
  box(root, bw, 1.20, id - bw * 2, C.stone, POND.x - iw / 2 + bw / 2, 2.35, POND.z, false);
  box(root, bw, 1.20, id - bw * 2, C.stone, POND.x + iw / 2 - bw / 2, 2.35, POND.z, false);
  const water = new T.Mesh(new T.PlaneGeometry(iw - bw * 2, id - bw * 2), C.water);
  water.rotation.x = -Math.PI / 2; water.position.set(POND.x, 2.40, POND.z);
  root.add(water);

  const addGhatPavilion = (px, pz) => {
    box(root, 11, 2.8, 11, C.stoneMid, px, 1.4, pz, false);
    for (const dx of [-4.2, 4.2]) for (const dz of [-4.2, 4.2]) {
      box(root, 1.0, 5.4, 1.0, C.pillar, px + dx, 5.4, pz + dz, false);
    }
    const roof = new T.Mesh(new T.ConeGeometry(8.8, 4.8, 4), C.slateRoof);
    roof.rotation.y = Math.PI / 4; roof.position.set(px, 10.4, pz);
    root.add(roof);
  };
  addGhatPavilion(POND.x - 36, POND.z + POND.d / 2 - 4);
  addGhatPavilion(POND.x + 28, POND.z - POND.d / 2 + 4);

  const ripples = [];
  const rippleMat = new T.MeshBasicMaterial({
    color: 0xaad0d4, transparent: true, opacity: 0.10, depthWrite: false,
    polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  for (let i = 0; i < 8; i++) {
    const rip = new T.Mesh(new T.PlaneGeometry(8 + (i % 3) * 5, 20 + (i % 2) * 14), rippleMat);
    rip.rotation.x = -Math.PI / 2;
    rip.position.set(POND.x - 42 + i * 12, 2.52, POND.z + ((i % 2) * 2 - 1) * 7);
    root.add(rip); ripples.push({ mesh: rip, x0: rip.position.x, phase: i * 1.1 });
  }

  // Golden reflections (shared by Dawn & Night tank shots!)
  const tankReflects = new T.Group();
  tankReflects.visible = false;
  root.add(tankReflects);
  const reflStrips = [];
  for (let i = 0; i < 16; i++) {
    const f = i / 15;
    const strip = new T.Mesh(
      new T.PlaneGeometry(18 + (i % 3) * 8, 3.6),
      new T.MeshBasicMaterial({
        color: i % 2 ? 0xffe08a : 0xe3b648, transparent: true, opacity: 0.36 - f * 0.14,
        depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      })
    );
    strip.rotation.x = -Math.PI / 2; strip.rotation.z = -0.52;
    const rx = POND.x - 44 + f * 82, rz = POND.z + 18 - f * 36;
    strip.position.set(rx, 2.58, rz);
    tankReflects.add(strip);
    reflStrips.push({ mesh: strip, x0: rx, baseOp: 0.36 - f * 0.14, phase: i * 0.85 });
  }

  // Buses (extended wrap range outside frame)
  const buses = [];
  for (let i = 0; i < 7; i++) {
    const x = CW + 38 + i * 32 + jit(2.0);
    const z = (i % 2 ? 5.6 : -5.6) + jit(0.8);
    const body = box(root, 11, 3.0, 3.0, C.bus, x, 1.9, z, false);
    const glass = box(root, 10.2, 1.0, 3.1, C.busGlass, x, 2.6, z, false);
    const skirt = box(root, 10.8, 0.7, 3.05, C.busSkirt, x, 0.45, z, false);
    const wheels = [];
    for (const wx of [-3.6, 3.6]) for (const wz of [-1.45, 1.45]) {
      const w = new T.Mesh(new T.CylinderGeometry(0.55, 0.55, 0.5, 10), C.tyre);
      w.rotation.x = Math.PI / 2; w.position.set(x + wx, 0.55, z + wz); w.userData.dx = wx;
      root.add(w); wheels.push(w);
    }
    buses.push({ body, glass, skirt, wheels, x0: x, z, speed: 2.2 + (i % 4) * 0.65 });
  }
  const BUS_LO = CW + 28, BUS_HI = GATE.x + 80;

  // Flags
  const flags = [];
  const flag = (x, y, z, h) => {
    box(root, 0.4, h, 0.4, C.stone, x, y + h / 2, z, false);
    const cloth = new T.Mesh(new T.PlaneGeometry(3.4, 1.8), new T.MeshStandardMaterial({ color: 0xe8b942, roughness: 0.7, side: T.DoubleSide }));
    cloth.position.set(x + 1.8, y + h - 1.0, z); root.add(cloth); flags.push(cloth);
  };
  flag(CW - 6, 17.5, -18, 8); flag(CW - 6, 17.5, 18, 8);
  flag(-24, 16, 22, 9); flag(24, 16, 22, 9);

  // Uniform crowd with SMOOTH CONTINUOUS sinusoidal walking (ZERO teleport popping!)
  const N = 2200;
  const figGeo = new T.CylinderGeometry(0.42, 0.52, 1.8, 6);
  const figs = new T.InstancedMesh(figGeo, new T.MeshStandardMaterial({ color: 0x4c6276, roughness: 0.88 }), N);
  figs.castShadow = false;
  figs.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const headGeo = new T.SphereGeometry(0.30, 6, 5);
  const heads = new T.InstancedMesh(headGeo, new T.MeshStandardMaterial({ color: 0x2c343e, roughness: 0.90 }), N);
  heads.castShadow = false;
  heads.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const dummy = new T.Object3D();
  const slots = [];
  const push = (x, z) => { if (slots.length < N) slots.push([x, z]); };
  const rows = (x0, z0, cols, lines, dx, dz) => {
    for (let r = 0; r < lines; r++) for (let i = 0; i < cols; i++) push(x0 + i * dx, z0 + r * dz);
  };
  rows(CW + 28, -STREET_W / 2 - 4.0, 36, 2, 6.2, 2.2);
  rows(CW + 28, STREET_W / 2 + 2.0, 36, 2, 6.2, 2.2);
  rows(CW + 24, -10, 6, 5, 2.4, 4.4);
  rows(-12, CD + 22, 6, 5, 4.2, 5.2); // Devotees outside South Nada!
  rows(-PW + 6, -PD + 3.0, 96, 1, 1.5, 0);
  rows(-PW + 6, PD - 3.0, 96, 1, 1.5, 0);
  rows(-PW + 3.0, -PD + 6, 1, 48, 0, 2.1);
  rows(PW - 3.0, -PD + 6, 1, 48, 0, 2.1);
  rows(-46, 22, 16, 6, 5.6, 2.8);
  rows(-58, -46, 20, 8, 5.2, 2.6);
  rows(22, -46, 18, 7, 5.2, 2.6);
  const seedOf = slots.map(() => rnd());
  const spdOf = slots.map(() => 0.35 + rnd() * 0.25);
  const sizeOf = slots.map(() => 0.94 + rnd() * 0.14);
  root.add(figs); root.add(heads);

  const lone = new T.Mesh(new T.CylinderGeometry(0.45, 0.55, 1.9, 6), new T.MeshStandardMaterial({ color: 0xf0e8d6, roughness: 0.86 }));
  lone.position.set(-16, 0.95, 34); root.add(lone);

  function initSigns() {
    mountSign(root, C, "శ్రీ పద్మనాభస్వామి ఆలయం", CW + 16.4, 13.7, 0, 17.8, 2.8, Math.PI / 2, 0, { fontPx: 56 });
  }

  return {
    root,
    initSigns,
    setMode(mode) {
      const isNight = mode === "ext_night";
      const isDawn = mode === "ext_dawn";
      const isDay = !isNight && !isDawn;
      dayHemi.visible = isDay;
      sun.visible = isDay;
      fill.visible = isDay;
      dayAmb.visible = isDay;
      dawnGroup.visible = isDawn;
      nightGroup.visible = isNight;
      tankReflects.visible = isNight || isDawn;
      water.material = isNight ? C.waterNight : (isDawn ? C.waterDawn : C.water);
      planMarkers.visible = mode === "ext_plan";
    },
    setVisible(v) {
      root.visible = v;
    },
    update(t, mode) {
      if (!root.visible) return;
      for (let i = 0; i < N; i++) {
        const [x, z] = slots[i] || [0, 0];
        const phase = t * spdOf[i] + seedOf[i] * Math.PI * 2;
        const walk = Math.sin(phase) * 2.4;
        const vel = Math.cos(phase);
        const sc = sizeOf[i];
        dummy.position.set(x + walk, 0.9 * sc, z);
        dummy.rotation.set(0, vel >= 0 ? Math.PI / 2 : -Math.PI / 2, 0);
        dummy.scale.set(1, sc, 1);
        dummy.updateMatrix();
        figs.setMatrixAt(i, dummy.matrix);
        dummy.position.set(x + walk, 2.02 * sc, z);
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        heads.setMatrixAt(i, dummy.matrix);
      }
      figs.instanceMatrix.needsUpdate = true;
      heads.instanceMatrix.needsUpdate = true;

      const span = BUS_HI - BUS_LO;
      for (const b of buses) {
        const x = BUS_LO + (((b.x0 - BUS_LO) + b.speed * t) % span + span) % span;
        b.body.position.x = x; b.glass.position.x = x; b.skirt.position.x = x;
        for (const w of b.wheels) w.position.x = x + w.userData.dx;
      }
      for (let i = 0; i < flags.length; i++) flags[i].rotation.y = Math.sin(t * 1.9 + i) * 0.25;
      for (const rp of ripples) rp.mesh.position.x = rp.x0 + Math.sin(t * 0.8 + rp.phase) * 3.5;
      if (mode === "ext_night" || mode === "ext_dawn") {
        for (const rs of reflStrips) {
          rs.mesh.position.x = rs.x0 + Math.sin(t * 1.3 + rs.phase) * 2.2;
          rs.mesh.material.opacity = rs.baseOp * (0.76 + 0.30 * Math.sin(t * 2.1 + rs.phase));
        }
      }
      for (let i = 0; i < cutLamps.length; i++) {
        const l = cutLamps[i];
        const f = 1 + 0.04 * Math.sin(t * 2.8 + i * 1.7);
        l.flame.scale.set(0.92 * f, 1.08 * f, 0.92 * f);
        if (l.light) l.light.intensity = l.baseIntensity * (0.96 + 0.04 * Math.sin(t * 2.8 + i * 1.7));
      }
    },
  };
}
