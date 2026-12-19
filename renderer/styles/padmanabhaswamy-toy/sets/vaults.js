import * as T from "three";
import {
  makeRng, box, cyl, slab,
  addSteppedPillar, addNilavilakku, addLatheVessel, addSculptedCrown, addChiseledPlaque,
  updateLamps, createDustMotes,
} from "./materials.js";

// Version 3 — Full Architectural Room-Seeing Redesign (native 9:16 mobile showcase).
// Every chamber uses the S07 mandapa principle: visible stone walls, stepped pillars,
// ceiling rafters, flagstones, warm architectural room fill, whole uncropped vessels/lamps,
// narrow doors recessed in wide granite walls, crystal-clear above-steps staircase (S11),
// true 360-degree octagonal room orbit (S17), and 100% real sculpted 3D Serpent Door & Cobras (S23–S24).
// Strictly ZERO red anywhere.

function buildStoneHall(parent, C, w, h, d, floorY = 0, pillarCoords = []) {
  slab(parent, w, d, C.vaultFloor, 0, 0, floorY);
  for (let gx = -Math.floor(w / 2) + 4; gx < w / 2; gx += 4) {
    box(parent, 0.08, 0.04, d, C.vaultStone, gx, floorY + 0.02, 0, false);
  }
  for (let gz = -Math.floor(d / 2) + 4; gz < d / 2; gz += 4) {
    box(parent, w, 0.04, 0.08, C.vaultStone, 0, floorY + 0.02, gz, false);
  }
  box(parent, w, 1.4, d, C.vaultStone, 0, floorY + h + 0.7, 0, false);
  for (let rz = -Math.floor(d / 2) + 5; rz <= d / 2 - 4; rz += 6) {
    box(parent, w - 1.5, 0.9, 1.1, C.vaultPier, 0, floorY + h - 0.35, rz, false);
  }
  box(parent, w, h, 1.6, C.vaultBack, 0, floorY + h / 2, -d / 2, false);
  box(parent, 1.6, h, d, C.vaultStone, -w / 2, floorY + h / 2, 0, false);
  box(parent, 1.6, h, d, C.vaultStone, w / 2, floorY + h / 2, 0, false);
  for (const [px, pz] of pillarCoords) {
    addSteppedPillar(parent, C, px, floorY, pz, h, 0.92);
  }
}

function addCorbel(parent, C, x, y, z, dirX) {
  box(parent, 1.9, 1.6, 1.15, C.vaultSill, x + dirX * 0.95, y, z, false);
}

// Deterministic jagged faceted rock/basalt wall plane (zero image textures)
function makeFacetedPlane(w, h, segW, segH, amp, seed, mat) {
  const geo = new T.PlaneGeometry(w, h, segW, segH);
  const pos = geo.attributes.position;
  const rng = makeRng(seed);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const edgeX = Math.min(1, (w / 2 - Math.abs(x)) / (w * 0.14));
    const edgeY = Math.min(1, (h / 2 - Math.abs(y)) / (h * 0.14));
    const fade = Math.max(0.2, edgeX * edgeY);
    const zOff = (rng() - 0.5) * 2.0 * amp * fade;
    const xOff = (rng() - 0.5) * 0.32 * amp * fade;
    const yOff = (rng() - 0.5) * 0.32 * amp * fade;
    pos.setXYZ(i, x + xOff, y + yOff, zOff);
  }
  geo.computeVertexNormals();
  return new T.Mesh(geo, mat);
}

// Custom tapered 3D snake body along a CatmullRomCurve3 with organic ribbed rings
function buildTaperedSnake(parent, points, segs, rStart, rEnd, radSegs, bodyMat, ringMat, ringEvery = 4) {
  const curve = new T.CatmullRomCurve3(points);
  const pts = curve.getSpacedPoints(segs);
  const frames = curve.computeFrenetFrames(segs, false);

  const positions = [];
  const indices = [];
  for (let i = 0; i <= segs; i++) {
    const u = i / segs;
    const baseR = T.MathUtils.lerp(rStart, rEnd, Math.pow(u, 0.85));
    const rib = 1.0 + 0.055 * Math.sin(i * 1.45);
    const r = baseR * rib;
    const p = pts[i];
    const N = frames.normals[i];
    const B = frames.binormals[i];
    for (let j = 0; j < radSegs; j++) {
      const a = (j / radSegs) * Math.PI * 2;
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      positions.push(
        p.x + r * (cos * N.x + sin * B.x),
        p.y + r * (cos * N.y + sin * B.y),
        p.z + r * (cos * N.z + sin * B.z)
      );
    }
  }
  for (let i = 0; i < segs; i++) {
    for (let j = 0; j < radSegs; j++) {
      const jn = (j + 1) % radSegs;
      const a = i * radSegs + j;
      const b = (i + 1) * radSegs + j;
      const c = (i + 1) * radSegs + jn;
      const d = i * radSegs + jn;
      indices.push(a, d, b, b, d, c);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  const body = new T.Mesh(geo, bodyMat);
  parent.add(body);

  // Subtle carved scale-ring collars along the serpent body
  const upAxis = new T.Vector3(0, 0, 1);
  for (let i = 2; i < segs - 1; i += ringEvery) {
    const u = i / segs;
    const r = T.MathUtils.lerp(rStart, rEnd, Math.pow(u, 0.85)) * 1.07;
    const ring = new T.Mesh(new T.TorusGeometry(r, Math.max(0.025, r * 0.16), 5, Math.max(8, radSegs)), ringMat);
    ring.position.copy(pts[i]);
    const tangent = frames.tangents[i].clone().normalize();
    ring.quaternion.setFromUnitVectors(upAxis, tangent);
    parent.add(ring);
  }
  return curve;
}

// Detailed 3D sculpted King Cobra head with flared multi-plate hood, jaws, fangs, forked tongue & glowing eyes
function buildCobraHead(parent, pos, lookTarget, scale, mats, opts = {}) {
  const grp = new T.Group();
  grp.position.copy(pos);
  grp.lookAt(lookTarget);
  grp.scale.setScalar(scale);

  // ---- Flared 3D Cobra Hood (behind skull, curved slightly forward) ----
  const hoodShape = new T.Shape();
  hoodShape.moveTo(0, -1.35);
  hoodShape.bezierCurveTo(0.85, -1.05, 1.55, -0.25, 1.48, 0.62);
  hoodShape.bezierCurveTo(1.38, 1.25, 0.62, 1.58, 0, 1.62);
  hoodShape.bezierCurveTo(-0.62, 1.58, -1.38, 1.25, -1.48, 0.62);
  hoodShape.bezierCurveTo(-1.55, -0.25, -0.85, -1.05, 0, -1.35);
  const hoodGeo = new T.ExtrudeGeometry(hoodShape, {
    depth: 0.24, bevelEnabled: true, bevelThickness: 0.11, bevelSize: 0.08, bevelSegments: 2,
  });
  const hood = new T.Mesh(hoodGeo, mats.snakeBody);
  hood.position.set(0, -0.10, -0.78);
  grp.add(hood);

  // Layered hood crest plates / side flanges for strong 3D silhouette
  for (const sgn of [-1, 1]) {
    const flange = new T.Mesh(new T.BoxGeometry(0.42, 1.45, 0.22), mats.snakeHighlight);
    flange.position.set(sgn * 1.12, 0.22, -0.52);
    flange.rotation.set(0.08, -sgn * 0.42, sgn * 0.18);
    grp.add(flange);

    const innerRib = new T.Mesh(new T.BoxGeometry(0.28, 1.65, 0.16), mats.snakeCrevice);
    innerRib.position.set(sgn * 0.56, 0.08, -0.44);
    innerRib.rotation.set(0, -sgn * 0.18, sgn * 0.10);
    grp.add(innerRib);
  }
  // Dorsal hood spine ridge
  const hoodSpine = new T.Mesh(new T.ConeGeometry(0.32, 2.2, 5), mats.snakeHighlight);
  hoodSpine.position.set(0, 0.45, -0.84);
  hoodSpine.rotation.x = -0.14;
  grp.add(hoodSpine);

  // ---- Muscular Neck Collar ----
  const neck = new T.Mesh(new T.CylinderGeometry(0.42, 0.56, 0.95, 7), mats.snakeBody);
  neck.rotation.x = Math.PI / 2;
  neck.position.set(0, -0.04, -0.34);
  grp.add(neck);

  // ---- Angular 3D Serpent Skull & Upper Jaw ----
  const skull = new T.Mesh(new T.BoxGeometry(0.92, 0.52, 0.98), mats.snakeBody);
  skull.position.set(0, 0.18, 0.24);
  grp.add(skull);
  const crown = new T.Mesh(new T.ConeGeometry(0.56, 0.72, 6), mats.snakeHighlight);
  crown.scale.set(1.0, 0.65, 1.35);
  crown.position.set(0, 0.44, 0.18);
  crown.rotation.x = Math.PI / 2 + 0.12;
  grp.add(crown);

  const snout = new T.Mesh(new T.BoxGeometry(0.68, 0.34, 0.78), mats.snakeHighlight);
  snout.position.set(0, 0.14, 0.88);
  snout.rotation.x = 0.06;
  grp.add(snout);

  // Brow ridges & recessed dark eye sockets + glowing pale silver eyes
  for (const sgn of [-1, 1]) {
    const brow = new T.Mesh(new T.BoxGeometry(0.30, 0.15, 0.58), mats.snakeHighlight);
    brow.position.set(sgn * 0.42, 0.38, 0.46);
    brow.rotation.z = -sgn * 0.28;
    grp.add(brow);
    const socket = new T.Mesh(new T.BoxGeometry(0.18, 0.18, 0.26), mats.snakeCrevice);
    socket.position.set(sgn * 0.44, 0.22, 0.52);
    grp.add(socket);
    const eye = new T.Mesh(new T.SphereGeometry(0.095, 8, 6), mats.eyeGlow);
    eye.position.set(sgn * 0.50, 0.22, 0.56);
    grp.add(eye);
  }

  // Open Lower Jaw & dark interior mouth cavity
  const mouthVoid = new T.Mesh(new T.BoxGeometry(0.54, 0.34, 0.72), mats.snakeCrevice);
  mouthVoid.position.set(0, -0.10, 0.72);
  grp.add(mouthVoid);
  const lowerJaw = new T.Mesh(new T.BoxGeometry(0.62, 0.20, 1.05), mats.snakeBody);
  lowerJaw.position.set(0, -0.34, 0.62);
  lowerJaw.rotation.x = 0.32;
  grp.add(lowerJaw);

  // Sharp curved twin ivory fangs
  for (const sgn of [-1, 1]) {
    const fang = new T.Mesh(new T.ConeGeometry(0.065, 0.46, 6), mats.fangIvory);
    fang.position.set(sgn * 0.22, -0.14, 1.12);
    fang.rotation.x = Math.PI + 0.14;
    grp.add(fang);
  }

  // Carved slender forked tongue (strictly cool slate-ivory, ZERO red)
  const tongueLen = opts.longTongue ? 1.55 : 0.72;
  const tongueGrp = new T.Group();
  tongueGrp.position.set(0, -0.22, 0.85);
  tongueGrp.rotation.x = opts.longTongue ? 0.58 : 0.22;
  const stem = new T.Mesh(new T.BoxGeometry(0.11, 0.05, tongueLen), mats.fangIvory);
  stem.position.set(0, 0, tongueLen / 2);
  tongueGrp.add(stem);
  for (const sgn of [-1, 1]) {
    const tine = new T.Mesh(new T.ConeGeometry(0.045, 0.42, 5), mats.fangIvory);
    tine.rotation.x = Math.PI / 2;
    tine.rotation.z = -sgn * 0.36;
    tine.position.set(sgn * 0.11, 0, tongueLen + 0.18);
    tongueGrp.add(tine);
  }
  grp.add(tongueGrp);

  parent.add(grp);
  return grp;
}

function createSerpentMaterials() {
  return {
    cavernWall: new T.MeshStandardMaterial({ color: 0x151920, roughness: 0.94, metalness: 0.06, flatShading: true }),
    cavernFloor: new T.MeshStandardMaterial({ color: 0x1a1e26, roughness: 0.88, metalness: 0.08, flatShading: true }),
    doorPanel: new T.MeshStandardMaterial({ color: 0x242a34, roughness: 0.68, metalness: 0.34, flatShading: true }),
    doorTrim: new T.MeshStandardMaterial({ color: 0x363e4a, roughness: 0.62, metalness: 0.36, flatShading: true }),
    snakeBody: new T.MeshStandardMaterial({ color: 0x454f5e, roughness: 0.54, metalness: 0.30, flatShading: true, side: T.DoubleSide }),
    snakeHighlight: new T.MeshStandardMaterial({ color: 0x677385, roughness: 0.40, metalness: 0.36, flatShading: true, side: T.DoubleSide }),
    snakeCrevice: new T.MeshStandardMaterial({ color: 0x0e1116, roughness: 0.94, metalness: 0.06, flatShading: true }),
    fangIvory: new T.MeshStandardMaterial({ color: 0xd0d6de, roughness: 0.35, metalness: 0.12, flatShading: true }),
    eyeGlow: new T.MeshBasicMaterial({ color: 0xdceafb }),
  };
}

// Reusable 100% real sculpted 3D Serpent Door (shared by S21–S22 "?" cutaway and S23–S24 cavern!)
// Local origin sits at threshold bottom-center (0, 0, 0), front facing +Z.
function buildSerpentDoorModel(mats) {
  const m = new T.Group();

  // Monumental narrow carved stone doorway (local z = 0)
  box(m, 7.8, 0.45, 3.0, mats.doorTrim, 0, 0.22, 0.30, false);
  box(m, 1.35, 9.5, 1.85, mats.doorTrim, -3.1, 4.75, 0, false);
  box(m, 1.35, 9.5, 1.85, mats.doorTrim, 3.1, 4.75, 0, false);
  // Stepped outer jamb molding
  box(m, 0.65, 9.8, 2.25, mats.cavernWall, -3.95, 4.9, -0.15, false);
  box(m, 0.65, 9.8, 2.25, mats.cavernWall, 3.95, 4.9, -0.15, false);
  // Stepped carved stone lintel
  box(m, 8.6, 1.35, 2.25, mats.doorTrim, 0, 10.05, 0.05, false);
  box(m, 9.6, 0.65, 2.65, mats.snakeBody, 0, 10.95, 0.15, false);

  // Double-leaf faceted slate-iron vault doors (each 2.52 x 9.0) + vertical seam + lotus medallions
  for (const sgn of [-1, 1]) {
    box(m, 2.52, 9.0, 0.52, mats.doorPanel, sgn * 1.30, 4.85, -0.25, false);
    box(m, 2.30, 0.28, 0.62, mats.doorTrim, sgn * 1.30, 8.95, -0.18, false);
    box(m, 2.30, 0.28, 0.62, mats.doorTrim, sgn * 1.30, 0.75, -0.18, false);
    box(m, 0.24, 8.4, 0.62, mats.doorTrim, sgn * 2.34, 4.85, -0.18, false);
    box(m, 0.20, 8.4, 0.62, mats.doorTrim, sgn * 0.22, 4.85, -0.18, false);

    // Twin carved circular lotus/mandala stone medallions
    const mx = sgn * 1.30, my = 3.1, mz = 0.05;
    for (const [r, t] of [[1.02, 0.08], [0.74, 0.06], [0.46, 0.05]]) {
      const ring = new T.Mesh(new T.TorusGeometry(r, t, 6, 18), mats.doorTrim);
      ring.position.set(mx, my, mz);
      m.add(ring);
    }
    const boss = new T.Mesh(new T.CylinderGeometry(0.28, 0.34, 0.22, 8), mats.snakeHighlight);
    boss.rotation.x = Math.PI / 2;
    boss.position.set(mx, my, mz + 0.04);
    m.add(boss);
    for (let p = 0; p < 8; p++) {
      const ang = (p / 8) * Math.PI * 2;
      const petal = new T.Mesh(new T.ConeGeometry(0.14, 0.38, 4), mats.snakeBody);
      petal.position.set(mx + Math.cos(ang) * 0.60, my + Math.sin(ang) * 0.60, mz + 0.03);
      petal.rotation.z = ang - Math.PI / 2;
      m.add(petal);
    }
  }
  box(m, 0.14, 9.0, 0.68, mats.snakeCrevice, 0, 4.85, -0.16, false);

  // 1 & 2. Left & Right Door-Relief S-Curved Cobras facing each other across the seam
  for (const sgn of [-1, 1]) {
    const sPts = [
      new T.Vector3(sgn * 2.25, 0.85, 0.28),
      new T.Vector3(sgn * 2.15, 2.05, 0.45),
      new T.Vector3(sgn * 1.35, 2.10, 0.52),
      new T.Vector3(sgn * 0.52, 3.10, 0.54),
      new T.Vector3(sgn * 1.65, 4.65, 0.58),
      new T.Vector3(sgn * 1.50, 5.75, 0.62),
      new T.Vector3(sgn * 0.92, 6.45, 0.70),
    ];
    buildTaperedSnake(m, sPts, 42, 0.16, 0.28, 8, mats.snakeBody, mats.snakeHighlight, 4);
    buildCobraHead(
      m,
      new T.Vector3(sgn * 0.88, 6.55, 0.78),
      new T.Vector3(-sgn * 0.95, 6.20, 1.45),
      0.56,
      mats
    );
  }

  // 3 & 4. Left & Right Pillar-Coiling Giant Serpents (tightly wrapping the stone jambs!)
  for (const sgn of [-1, 1]) {
    const px = sgn * 3.1;
    const coilPts = [];
    const steps = 32;
    for (let i = 0; i <= steps; i++) {
      const u = i / steps;
      const theta = u * Math.PI * 5.0 + (sgn > 0 ? 0.6 : Math.PI - 0.6);
      const y = 0.72 + u * 8.15;
      coilPts.push(new T.Vector3(px + Math.cos(theta) * 0.90, y, Math.sin(theta) * 1.12));
    }
    buildTaperedSnake(m, coilPts, 88, 0.25, 0.31, 10, mats.snakeBody, mats.snakeHighlight, 5);
    buildCobraHead(
      m,
      new T.Vector3(px - sgn * 0.25, 8.95, 1.45),
      new T.Vector3(-sgn * 0.6, 7.6, 7.8),
      0.58,
      mats
    );
  }

  // 5. Monumental Apex Lintel Guardian Cobra jutting forward with twin lintel tail coils
  for (const sgn of [-1, 1]) {
    const lintelPts = [
      new T.Vector3(sgn * 3.6, 10.18, 1.28),
      new T.Vector3(sgn * 2.5, 10.55, 1.48),
      new T.Vector3(sgn * 1.45, 9.95, 1.58),
      new T.Vector3(sgn * 0.38, 10.22, 1.65),
    ];
    buildTaperedSnake(m, lintelPts, 32, 0.19, 0.34, 10, mats.snakeBody, mats.snakeHighlight, 4);
  }
  buildCobraHead(
    m,
    new T.Vector3(0, 10.15, 1.82),
    new T.Vector3(0, 7.5, 8.4),
    0.98,
    mats,
    { longTongue: true }
  );

  return m;
}

export function buildVaultSets(scene, C) {
  const groups = {};
  const anims = {};

  // ================================================================ 0. PILLARED MANDAPA CORRIDOR (S07, room-seeing template!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.mandapa = g;

    buildStoneHall(g, C, 22, 16, 54, 0, []);
    const lamps = [];
    for (let i = 0; i < 7; i++) {
      const pz = 20 - i * 7.0;
      addSteppedPillar(g, C, -5.8, 0, pz, 16, 1.05);
      addSteppedPillar(g, C, 5.8, 0, pz, 16, 1.05);
      box(g, 2.2, 2.2, 1.4, C.vaultSill, -4.4, 13.8, pz, false);
      box(g, 2.2, 2.2, 1.4, C.vaultSill, 4.4, 13.8, pz, false);
      if (i % 2 === 1) {
        lamps.push(addNilavilakku(g, C, -4.2, 0, pz - 1.2, { scale: 0.92, intensity: 64, distance: 22, poolR: 4.0 }));
        lamps.push(addNilavilakku(g, C, 4.2, 0, pz - 1.2, { scale: 0.92, intensity: 64, distance: 22, poolR: 4.0 }));
      }
    }
    const portalGlow = new T.Mesh(
      new T.PlaneGeometry(6.8, 10.6),
      new T.MeshBasicMaterial({ color: 0xffebb8 })
    );
    portalGlow.position.set(0, 5.8, -26.0);
    g.add(portalGlow);
    for (let s = 0; s < 4; s++) {
      box(g, 7.6, 0.55, 1.2, C.vaultSill, 0, 0.28 + s * 0.55, -21.5 - s * 1.1, false);
    }
    const endSun = new T.PointLight(0xffe8b0, 180, 48, 1.4);
    endSun.position.set(0, 6.2, -20.5);
    g.add(endSun);
    g.add(new T.AmbientLight(0x28231c, 0.58));

    const dust = createDustMotes(g, C.dust, { x0: -5.5, x1: 5.5, y0: 1.5, y1: 13.5, z0: -22, z1: 18 }, 58, 707);
    anims.mandapa = (t) => { updateLamps(lamps, t); dust.update(t); };
  }

  // ================================================================ 1. VAULT A (S10 Long View, S11 Above-Steps Stairs, S12–S13 Full Rooms!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.vaultA = g;

    const lamps = [];

    // ---- Upper Chamber (S10 architectural long room: 18 m wide x 48 m deep, z = -16 .. +32)
    // Centered pit hole: x in [-2.5, +2.5], z in [-2.9, +2.9] (5.0 x 5.8)
    slab(g, 18, 13.1, C.vaultFloor, 0, -9.45, 0);   // North: z = -16 .. -2.9
    slab(g, 18, 29.1, C.vaultFloor, 0, 17.45, 0);   // South: z = +2.9 .. +32
    slab(g, 6.5, 5.8, C.vaultFloor, -5.75, 0, 0);   // West:  x = -9 .. -2.5
    slab(g, 6.5, 5.8, C.vaultFloor, 5.75, 0, 0);    // East:  x = +2.5 .. +9
    // Flagstone grid lines (separated Y heights prevent intersection flicker!)
    for (const gx of [-6, -3, 3, 6]) {
      box(g, 0.08, 0.04, 48, C.vaultStone, gx, 0.02, 8.0, false);
    }
    for (const gz of [-12, -8, -4, 4, 8, 12, 16, 20, 24, 28]) {
      box(g, 18, 0.04, 0.08, C.vaultStone, 0, 0.028, gz, false);
    }
    // Ceiling, rafters & stone enclosing walls
    box(g, 20, 1.4, 50, C.vaultStone, 0, 14.5, 8.0, false);
    box(g, 20, 14.5, 1.6, C.vaultBack, 0, 7.25, -16, false);
    box(g, 1.6, 14.5, 50, C.vaultStone, -9, 7.25, 8.0, false);
    box(g, 1.6, 14.5, 50, C.vaultStone, 9, 7.25, 8.0, false);
    for (const rz of [-12, -6, 0, 6, 12, 18, 24]) {
      box(g, 17.2, 0.9, 1.1, C.vaultPier, 0, 13.5, rz, false);
    }
    // 5 pairs of flanking stepped stone pillars with corbel brackets (mandapa rhythm!)
    for (const pz of [-10, -2, 6, 14, 22]) {
      addSteppedPillar(g, C, -6.8, 0, pz, 14, 0.88);
      addSteppedPillar(g, C, 6.8, 0, pz, 14, 0.88);
      addCorbel(g, C, -6.8, 12.6, pz, 1);
      addCorbel(g, C, 6.8, 12.6, pz, -1);
    }
    // Small subtle "A" stone keystone on back wall
    addChiseledPlaque(g, C, "A", 0, 9.8, -15.1, 0, 1.7, 1.15, { border: "#c9a44c", fontPx: 70 });

    // Bevelled stone pit rim framing (trimmed N/S bars — zero overlapping corner z-fighting!)
    box(g, 5.0, 0.45, 0.60, C.stoneDark, 0, 0.225, -3.2, false);
    box(g, 5.0, 0.45, 0.60, C.stoneDark, 0, 0.225, 3.2, false);
    box(g, 0.60, 0.45, 7.0, C.stoneDark, -2.8, 0.225, 0, false);
    box(g, 0.60, 0.45, 7.0, C.stoneDark, 2.8, 0.225, 0, false);

    // Sliding granite floor slab with brass lifting ring
    const slabGroup = new T.Group();
    box(slabGroup, 5.4, 0.80, 6.2, C.stoneMid, 0, 0.40, 0, false);
    box(slabGroup, 5.7, 0.20, 6.5, C.stoneDark, 0, 0.10, 0, false);
    const liftRing = new T.Mesh(new T.TorusGeometry(0.54, 0.10, 8, 16), C.brass);
    liftRing.rotation.x = Math.PI / 2; liftRing.position.set(0, 0.86, 1.6);
    slabGroup.add(liftRing);
    g.add(slabGroup);

    // 4 whole uncropped lamps neatly inside frame + warm architectural fill lighting
    lamps.push(addNilavilakku(g, C, -5.0, 0, -5.8, { scale: 0.90, intensity: 66, distance: 26, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, 5.0, 0, -5.8, { scale: 0.90, intensity: 66, distance: 26, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, -5.0, 0, 5.8, { scale: 0.90, intensity: 66, distance: 26, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, 5.0, 0, 5.8, { scale: 0.90, intensity: 66, distance: 26, poolR: 3.8 }));
    const upperFill = new T.PointLight(0xffe0a4, 115, 46, 1.25);
    upperFill.position.set(0, 10.8, 8.0); g.add(upperFill);
    const backFill = new T.PointLight(0xffdca0, 65, 30, 1.35);
    backFill.position.set(0, 9.2, -9.5); g.add(backFill);
    const pitLight = new T.PointLight(0xffe09a, 52, 24, 1.4);
    pitLight.position.set(0, -3.5, -0.8); g.add(pitLight);

    // ---- Stairwell (S11 crystal-clear descending view from ABOVE the steps into glowing lower room!)
    const floorY = -18.0;
    box(g, 1.2, 18.4, 15.0, C.vaultStone, -3.1, -9.0, -4.05, false);
    box(g, 1.2, 18.4, 15.0, C.vaultStone, 3.1, -9.0, -4.05, false);
    box(g, 7.0, 18.4, 1.2, C.vaultStone, 0, -9.0, 3.6, false);

    // 16 crisp non-overlapping carved granite steps (exact 0.84 pitch -> ZERO blinking/z-fighting!)
    for (let i = 0; i < 16; i++) {
      const yTop = -0.55 - i * 1.08;
      const zFront = 2.4 - i * 0.84;
      // Solid riser block
      box(g, 4.4, 1.08, 0.84, C.basaltLight, 0, yTop - 0.54, zFront + 0.42, false);
      // Contrasting lighter tread cap sitting strictly ON TOP (zero coplanar overlap!)
      box(g, 4.4, 0.10, 0.86, C.stone, 0, yTop + 0.05, zFront + 0.41, false);
      // Stepped stone side curbs strictly OUTSIDE x = +-2.20 with exact 0.84 pitch
      box(g, 0.40, 1.38, 0.84, C.stoneMid, -2.42, yTop - 0.25, zFront + 0.42, false);
      box(g, 0.40, 1.38, 0.84, C.stoneMid, 2.42, yTop - 0.25, zFront + 0.42, false);
    }
    // Carved stone archway portal at bottom of stairs (z = -11.4), capped solidly up to the ceiling slab
    box(g, 1.2, 9.6, 1.4, C.vaultPier, -2.85, -13.2, -11.4, false);
    box(g, 1.2, 9.6, 1.4, C.vaultPier, 2.85, -13.2, -11.4, false);
    box(g, 6.8, 1.2, 1.6, C.stoneMid, 0, -8.6, -11.4, false);
    box(g, 6.8, 6.2, 1.4, C.vaultStone, 0, -5.2, -11.4, false);
    // Warm stairwell side lamps
    lamps.push(addNilavilakku(g, C, -2.15, -4.4, -0.2, { scale: 0.54, intensity: 40, distance: 16, pool: false }));
    lamps.push(addNilavilakku(g, C, 2.15, -9.0, -4.0, { scale: 0.54, intensity: 40, distance: 16, pool: false }));
    lamps.push(addNilavilakku(g, C, -2.15, -13.6, -7.6, { scale: 0.54, intensity: 42, distance: 16, pool: false }));

    // ---- Lower Treasury Chamber (full lit rooms — split ceiling leaves stairwell shaft 100% open!)
    slab(g, 54, 40, C.vaultFloor, 0, -20, floorY);
    for (let gx = -20; gx <= 20; gx += 4) {
      box(g, 0.08, 0.04, 40, C.vaultStone, gx, floorY + 0.02, -20, false);
    }
    for (let gz = -36; gz <= -4; gz += 4) {
      box(g, 54, 0.04, 0.08, C.vaultStone, 0, floorY + 0.02, gz, false);
    }
    // 3 non-overlapping ceiling slabs leaving x in [-3.2, +3.2], z in [-11.5, +3.4] completely open
    box(g, 23.8, 1.2, 40, C.vaultStone, -15.1, floorY + 14.8, -20, false);
    box(g, 23.8, 1.2, 40, C.vaultStone, 15.1, floorY + 14.8, -20, false);
    box(g, 6.4, 1.2, 28.5, C.vaultStone, 0, floorY + 14.8, -25.75, false);
    // Outer stone walls & rafters
    box(g, 54, 14.8, 1.6, C.vaultBack, 0, floorY + 7.4, -36, false);
    box(g, 1.6, 14.8, 40, C.vaultStone, -19.2, floorY + 7.4, -20, false);
    box(g, 1.6, 14.8, 40, C.vaultStone, 19.6, floorY + 7.4, -20, false);
    for (const rz of [-14, -20, -26, -32]) {
      box(g, 40, 0.9, 1.2, C.vaultPier, 0, floorY + 13.8, rz, false);
    }
    // Center divider wall starts at z = -17.0 so the stairwell landing opens cleanly into BOTH bays!
    box(g, 2.2, 14.8, 19.5, C.vaultStone, 0, floorY + 7.4, -26.75, false);

    // Glowing lower landing glimpse right through the bottom archway of S11
    lamps.push(addNilavilakku(g, C, -1.5, floorY, -13.6, { scale: 0.85, intensity: 64, distance: 22, poolR: 3.8 }));
    box(g, 2.4, 1.3, 1.8, C.vaultSill, 1.2, floorY + 0.65, -14.8, false);
    addLatheVessel(g, C.goldBright, 1.0, floorY + 1.3, -14.8, 0.85, "kalash");
    addLatheVessel(g, C.gold, 1.9, floorY + 1.3, -14.4, 0.62, "bowl");
    const landingGlow = new T.PointLight(0xffd470, 82, 26, 1.35);
    landingGlow.position.set(0, floorY + 3.5, -14.0); g.add(landingGlow);

    // Bay 1 (x = -12, S12): Full Stone Room with Hanging Gold Chains
    for (const pz of [-16.5, -22.5, -28.5]) {
      addSteppedPillar(g, C, -16.8, floorY, pz, 14.2, 0.88);
      addSteppedPillar(g, C, -7.2, floorY, pz, 14.2, 0.88);
      addCorbel(g, C, -16.8, floorY + 12.6, pz, 1);
      addCorbel(g, C, -7.2, floorY + 12.6, pz, -1);
    }
    box(g, 8.2, 0.55, 7.6, C.vaultSill, -12.0, floorY + 0.275, -25.2, false);
    const linkGeo = new T.TorusGeometry(0.19, 0.068, 6, 10);
    const catenaries = [
      { x0: -14.8, x1: -9.4, z: -23.5, sag: 8.6, n: 34 },
      { x0: -15.2, x1: -11.4, z: -25.2, sag: 6.2, n: 26 },
      { x0: -12.6, x1: -8.6, z: -26.2, sag: 7.4, n: 30 },
      { x0: -14.2, x1: -9.8, z: -27.8, sag: 9.8, n: 38 },
      { x0: -13.8, x1: -10.2, z: -22.2, sag: 5.1, n: 22 },
      { x0: -15.4, x1: -12.0, z: -28.8, sag: 6.8, n: 28 },
    ];
    const totalLinks = catenaries.reduce((s, c) => s + c.n, 0);
    const chainInst = new T.InstancedMesh(linkGeo, C.goldBright, totalLinks);
    const dObj = new T.Object3D();
    let idx = 0;
    for (const cat of catenaries) {
      for (let i = 0; i < cat.n; i++) {
        const u = i / (cat.n - 1);
        dObj.position.set(T.MathUtils.lerp(cat.x0, cat.x1, u), floorY + 13.0 - Math.sin(u * Math.PI) * cat.sag, cat.z);
        dObj.rotation.set(0, (i % 2) * (Math.PI / 2), 0);
        dObj.scale.set(1, 1.15, 1);
        dObj.updateMatrix();
        chainInst.setMatrixAt(idx++, dObj.matrix);
      }
    }
    chainInst.instanceMatrix.needsUpdate = true;
    g.add(chainInst);
    lamps.push(addNilavilakku(g, C, -15.0, floorY, -19.2, { scale: 0.88, intensity: 74, distance: 26, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, -9.0, floorY, -19.2, { scale: 0.88, intensity: 74, distance: 26, poolR: 3.8 }));
    const bay1Fill = new T.PointLight(0xffdca0, 95, 36, 1.3);
    bay1Fill.position.set(-12.0, floorY + 10.2, -18.5); g.add(bay1Fill);

    // Bay 2 (x = +12, S13): Full Stone Room with 3 Crowns, Gold Idol, Sacks & 420 Coins (zero cropping!)
    for (const pz of [-16.5, -22.5, -28.5]) {
      addSteppedPillar(g, C, 6.6, floorY, pz, 14.2, 0.88);
      addSteppedPillar(g, C, 17.4, floorY, pz, 14.2, 0.88);
      addCorbel(g, C, 6.6, floorY + 12.6, pz, 1);
      addCorbel(g, C, 17.4, floorY + 12.6, pz, -1);
    }
    box(g, 8.2, 3.0, 3.4, C.vaultSill, 12.0, floorY + 1.5, -28.0, false);
    addSculptedCrown(g, C, 9.4, floorY + 3.0, -28.0, 0.82, 6);
    addSculptedCrown(g, C, 12.0, floorY + 3.0, -28.0, 0.92, 7);
    addSculptedCrown(g, C, 14.6, floorY + 3.0, -28.0, 0.82, 6);
    box(g, 2.0, 1.9, 2.0, C.vaultPier, 12.0, floorY + 3.95, -30.2, false);
    cyl(g, 0.44, 0.62, 2.7, 10, C.gold, 12.0, floorY + 6.25, -30.2, false);
    const idHead = new T.Mesh(new T.SphereGeometry(0.52, 10, 8), C.goldBright);
    idHead.position.set(12.0, floorY + 8.0, -30.2); g.add(idHead);
    const idCr = new T.Mesh(new T.ConeGeometry(0.46, 1.35, 8), C.goldBright);
    idCr.position.set(12.0, floorY + 8.95, -30.2); g.add(idCr);

    for (const [sx, sz, sc] of [[9.5, -24.0, 0.94], [14.5, -23.8, 0.98], [10.8, -25.4, 0.86]]) {
      cyl(g, 0.58 * sc, 0.96 * sc, 1.8 * sc, 10, C.sack, sx, floorY + 0.90 * sc, sz, false);
    }
    const coinMound = new T.Mesh(new T.ConeGeometry(3.0, 1.85, 14), C.gold);
    coinMound.position.set(12.0, floorY + 0.92, -23.2); g.add(coinMound);
    const coinRng = makeRng(909);
    const COIN_N = 420;
    const coinsInst = new T.InstancedMesh(new T.CylinderGeometry(0.22, 0.22, 0.075, 9), C.goldBright, COIN_N);
    for (let i = 0; i < COIN_N; i++) {
      const ang = coinRng() * Math.PI * 2;
      const rad = Math.sqrt(coinRng()) * 3.25;
      const moundH = Math.max(0, 1.72 * (1 - rad / 3.35));
      dObj.position.set(12.0 + Math.cos(ang) * rad, floorY + 0.05 + moundH * (0.85 + coinRng() * 0.25), -23.2 + Math.sin(ang) * rad);
      dObj.rotation.set((coinRng() - 0.5) * 0.55, coinRng() * Math.PI, (coinRng() - 0.5) * 0.55);
      dObj.scale.setScalar(0.84 + coinRng() * 0.34);
      dObj.updateMatrix();
      coinsInst.setMatrixAt(i, dObj.matrix);
    }
    coinsInst.instanceMatrix.needsUpdate = true;
    g.add(coinsInst);
    lamps.push(addNilavilakku(g, C, 8.6, floorY, -19.2, { scale: 0.88, intensity: 74, distance: 26, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, 15.4, floorY, -19.2, { scale: 0.88, intensity: 74, distance: 26, poolR: 3.8 }));
    const bay2Fill = new T.PointLight(0xffdca0, 95, 36, 1.3);
    bay2Fill.position.set(12.0, floorY + 10.2, -18.5); g.add(bay2Fill);

    g.add(new T.AmbientLight(0x2c261f, 0.78));
    const dust = createDustMotes(g, C.dust, { x0: -16, x1: 16, y0: floorY + 1, y1: 10, z0: -32, z1: 16 }, 54, 202);
    anims.vaultA = (t, shotId, k) => {
      updateLamps(lamps, t); dust.update(t);
      if (shotId === "S10") {
        const slide = T.MathUtils.smoothstep(k, 0.22, 0.86);
        slabGroup.position.x = slide * 4.8;
        slabGroup.position.y = Math.sin(slide * Math.PI) * 1.05;
      } else {
        slabGroup.position.set(4.8, 0, 0);
      }
    };
  }

  // ================================================================ 2. OTHER VAULTS (S14–S15, full lit stone rooms!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.otherVaults = g;

    buildStoneHall(g, C, 44, 14, 38, 0, [
      [-12, -14], [-2, -14], [4, -14], [14, -14],
      [-12, -8], [-2, -8], [4, -8], [14, -8],
      [-12, 4], [14, 4],
    ]);
    const lamps = [];

    // 3D foreground doorway border & 3 stone steps framing left bay (S14)
    box(g, 3.8, 14, 2.2, C.vaultStone, -12.6, 7.0, 6.2, false);
    box(g, 3.8, 14, 2.2, C.vaultStone, -1.4, 7.0, 6.2, false);
    box(g, 15.0, 3.0, 2.4, C.stoneDark, -7.0, 12.5, 6.2, false);
    for (let s = 0; s < 3; s++) {
      box(g, 8.2, 0.48, 1.4, C.vaultSill, -7.0, 0.24 + s * 0.48, 5.2 + s * 1.3, false);
    }

    // Left bay (x = -7, S14): ceremonial vessels & crowns framed by twin whole lamps
    addLatheVessel(g, C.goldBright, -7.0, 0, -4.0, 1.42, "kalash");
    addLatheVessel(g, C.gold, -9.0, 0, -2.5, 1.05, "pitcher");
    addLatheVessel(g, C.brass, -4.8, 0, -2.2, 1.12, "kalash");
    addLatheVessel(g, C.goldBright, -7.6, 0, -0.8, 0.96, "bowl");
    addLatheVessel(g, C.gold, -5.6, 0, -0.2, 0.80, "bowl");
    box(g, 5.2, 1.5, 2.2, C.vaultSill, -7.0, 0.75, -7.5, false);
    addSculptedCrown(g, C, -8.3, 1.5, -7.5, 0.65, 6);
    addSculptedCrown(g, C, -5.7, 1.5, -7.5, 0.65, 6);
    lamps.push(addNilavilakku(g, C, -9.6, 0, -0.5, { scale: 0.86, intensity: 72, distance: 24, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, -4.4, 0, -0.5, { scale: 0.86, intensity: 72, distance: 24, poolR: 3.8 }));
    const leftFill = new T.PointLight(0xffe0a4, 88, 34, 1.3);
    leftFill.position.set(-7.0, 9.8, 0.5); g.add(leftFill);

    // Right bay (x = +9, S15 — Chamber C alcove with generous room border & twin whole lamps)
    box(g, 8.2, 1.1, 6.4, C.vaultSill, 9.0, 0.55, -4.2, false);
    addLatheVessel(g, C.gold, 7.2, 1.1, -5.0, 1.12, "kalash");
    addLatheVessel(g, C.goldBright, 9.2, 1.1, -5.2, 1.28, "kalash");
    addLatheVessel(g, C.brass, 10.9, 1.1, -4.6, 1.06, "kalash");
    addLatheVessel(g, C.goldBright, 8.0, 1.1, -2.8, 1.00, "pitcher");
    addLatheVessel(g, C.gold, 10.2, 1.1, -2.8, 1.10, "kalash");
    addLatheVessel(g, C.goldBright, 9.0, 1.1, -1.6, 0.88, "bowl");
    addChiseledPlaque(g, C, "C", 9.0, 8.6, -17.9, 0, 1.8, 1.25, { border: "#8aa8c2", fontPx: 72 });
    lamps.push(addNilavilakku(g, C, 6.2, 0, -0.4, { scale: 0.86, intensity: 72, distance: 24, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, 11.8, 0, -0.4, { scale: 0.86, intensity: 72, distance: 24, poolR: 3.8 }));
    const rightFill = new T.PointLight(0xffe0a4, 88, 34, 1.3);
    rightFill.position.set(9.0, 9.8, 0.5); g.add(rightFill);

    g.add(new T.AmbientLight(0x2c261f, 0.78));
    const dust = createDustMotes(g, C.dust, { x0: -14, x1: 14, y0: 1, y1: 10, z0: -11, z1: 8 }, 42, 303);
    anims.otherVaults = (t) => { updateLamps(lamps, t); dust.update(t); };
  }

  // ================================================================ 3. VAULT B (S16–S18, S28 — Outer Corridor -> Narrow Door -> Circular Octagonal Room -> Narrow Iron Door!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.vaultB = g;

    const lamps = [];
    const OZ = -2.0; // Center of octagonal/circular silver room (radius 13.5 m, walls at z = +11.5 & z = -15.5)

    // ---- A. Outer Approach Corridor (z = +11.5 .. +34.0, width 18 m, height 15 m)
    slab(g, 18, 23, C.vaultFloor, 0, 22.75, 0);
    for (const gx of [-6, -3, 0, 3, 6]) box(g, 0.08, 0.04, 23, C.vaultStone, gx, 0.02, 22.75, false);
    for (const gz of [15, 19, 23, 27, 31]) box(g, 18, 0.04, 0.08, C.vaultStone, 0, 0.02, gz, false);
    box(g, 19.6, 1.2, 23.5, C.vaultStone, 0, 14.8, 22.75, false);
    for (const rz of [16, 22, 28]) box(g, 17.6, 0.9, 1.1, C.vaultPier, 0, 13.8, rz, false);
    box(g, 1.6, 15, 23.5, C.vaultStone, -9, 7.5, 22.75, false);
    box(g, 1.6, 15, 23.5, C.vaultStone, 9, 7.5, 22.75, false);
    // Close south end of outer corridor so S17b looking back through the open door shows stone walls, never void
    box(g, 19.6, 15, 1.6, C.vaultBack, 0, 7.5, 34.0, false);
    const outerBackFill = new T.PointLight(0xffdca0, 48, 28, 1.4);
    outerBackFill.position.set(0, 8.2, 29.0); g.add(outerBackFill);
    for (const pz of [15.5, 22.5]) {
      addSteppedPillar(g, C, -6.2, 0, pz, 14.2, 0.90);
      addSteppedPillar(g, C, 6.2, 0, pz, 14.2, 0.90);
      addCorbel(g, C, -6.2, 12.6, pz, 1);
      addCorbel(g, C, 6.2, 12.6, pz, -1);
    }
    const outerFill = new T.PointLight(0xffe0a4, 90, 36, 1.3);
    outerFill.position.set(0, 10.2, 19.5); g.add(outerFill);

    // ---- B. South Wall (z = +11.5) & Narrow Carved Double-Leaf Timber Door (3.6 m x 6.4 m)
    box(g, 7.4, 15, 1.8, C.vaultPier, -5.5, 7.5, 11.5, false);
    box(g, 7.4, 15, 1.8, C.vaultPier, 5.5, 7.5, 11.5, false);
    box(g, 19.6, 8.6, 1.9, C.stoneDark, 0, 10.7, 11.5, false);
    box(g, 0.70, 6.9, 2.35, C.stoneMid, -2.15, 3.45, 11.5, false);
    box(g, 0.70, 6.9, 2.35, C.stoneMid, 2.15, 3.45, 11.5, false);
    box(g, 5.2, 0.80, 2.50, C.stoneMid, 0, 6.95, 11.5, false);
    box(g, 4.9, 0.34, 2.75, C.vaultSill, 0, 0.17, 11.55, false);
    addChiseledPlaque(g, C, "B", 0, 8.3, 12.55, 0, 1.5, 1.05, { border: "#8aa8c2", fontPx: 68 });
    lamps.push(addNilavilakku(g, C, -3.4, 0, 13.8, { scale: 0.88, intensity: 72, distance: 24, poolR: 3.8 }));
    lamps.push(addNilavilakku(g, C, 3.4, 0, 13.8, { scale: 0.88, intensity: 72, distance: 24, poolR: 3.8 }));

    const buildTimberLeaf = (isRight) => {
      const sgn = isRight ? -1 : 1;
      const pivot = new T.Group();
      pivot.position.set(isRight ? 1.8 : -1.8, 0.18, 11.45);
      box(pivot, 1.76, 6.3, 0.34, C.woodDark, sgn * 0.88, 3.15, 0, false);
      box(pivot, 0.20, 6.3, 0.46, C.walnutDark, sgn * 0.10, 3.15, 0.04, false);
      box(pivot, 0.22, 6.3, 0.48, C.walnutDark, sgn * 1.66, 3.15, 0.05, false);
      const panelYs = [0.88, 2.36, 3.84, 5.32];
      for (const py of panelYs) {
        box(pivot, 1.30, 1.04, 0.42, C.walnut, sgn * 0.88, py, 0.05, false);
        box(pivot, 1.04, 0.78, 0.48, C.woodDark, sgn * 0.88, py, 0.07, false);
        for (const sx of [0.54, 0.88, 1.22]) for (const dy of [-0.20, 0.20]) {
          const stud = new T.Mesh(new T.SphereGeometry(0.07, 7, 6), C.brass);
          stud.position.set(sgn * sx, py + dy, 0.32); pivot.add(stud);
        }
      }
      for (const sy of [0.28, 1.62, 3.10, 4.58, 6.08]) {
        box(pivot, 1.72, 0.18, 0.48, C.ironBand, sgn * 0.88, sy, 0.08, false);
      }
      const boss = cyl(pivot, 0.20, 0.24, 0.14, 12, C.brass, sgn * 1.36, 3.10, 0.33, false);
      boss.rotation.x = Math.PI / 2;
      const ring = new T.Mesh(new T.TorusGeometry(0.20, 0.045, 8, 16), C.goldBright);
      ring.position.set(sgn * 1.36, 2.83, 0.40); pivot.add(ring);
      return pivot;
    };
    const leftLeaf = buildTimberLeaf(false);
    const rightLeaf = buildTimberLeaf(true);
    g.add(leftLeaf);
    g.add(rightLeaf);

    // ---- C. Spacious Circular / Octagonal Silver Antechamber (center = 0,0,-2.0, r = 13.5 m, h = 15 m)
    const circFloor = new T.Mesh(new T.CylinderGeometry(14.0, 14.0, 0.4, 16), C.vaultFloor);
    circFloor.position.set(0, -0.2, OZ);
    circFloor.receiveShadow = true;
    g.add(circFloor);
    // Concentric & radial stone floor inlay rings
    for (const rr of [4.2, 7.6, 11.0]) {
      const inlay = new T.Mesh(new T.RingGeometry(rr - 0.07, rr + 0.07, 32), C.vaultStone);
      inlay.rotation.x = -Math.PI / 2;
      inlay.position.set(0, 0.02, OZ);
      g.add(inlay);
    }
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const spoke = new T.Mesh(new T.BoxGeometry(0.10, 0.04, 24.0), C.vaultStone);
      spoke.position.set(0, 0.02, OZ);
      spoke.rotation.y = ang;
      g.add(spoke);
    }
    // Ceiling disc + central ring + 8 radial ceiling beams
    const ceilDisc = new T.Mesh(new T.CylinderGeometry(14.8, 14.8, 1.2, 16), C.vaultStone);
    ceilDisc.position.set(0, 14.8, OZ);
    g.add(ceilDisc);
    const ceilRing = new T.Mesh(new T.TorusGeometry(3.4, 0.45, 8, 24), C.vaultPier);
    ceilRing.rotation.x = Math.PI / 2;
    ceilRing.position.set(0, 14.0, OZ);
    g.add(ceilRing);
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      const beam = new T.Mesh(new T.BoxGeometry(0.95, 0.90, 25.0), C.vaultPier);
      beam.position.set(0, 14.0, OZ);
      beam.rotation.y = ang;
      g.add(beam);
    }
    // 6 perimeter granite octagon walls (East, West, NE, NW, SE, SW) connecting South & North walls seamlessly
    for (const deg of [45, 90, 135, 225, 270, 315]) {
      const rad = T.MathUtils.degToRad(deg);
      const wall = new T.Mesh(new T.BoxGeometry(12.2, 15.0, 1.8), C.vaultStone);
      wall.position.set(Math.sin(rad) * 13.5, 7.5, OZ - Math.cos(rad) * 13.5);
      wall.rotation.y = -rad;
      wall.receiveShadow = true;
      g.add(wall);
    }
    // 8 stepped stone colonnade pillars strictly OUTSIDE the r=9.4 orbit circle
    for (let i = 0; i < 8; i++) {
      const rad = T.MathUtils.degToRad(22.5 + i * 45);
      addSteppedPillar(g, C, Math.sin(rad) * 12.2, 0, OZ - Math.cos(rad) * 12.2, 14.2, 0.92);
    }
    // Central 2-tier circular carved stone treasure dais (all silver vessels compact inside r <= 2.4 m!)
    cyl(g, 2.6, 2.7, 0.45, 24, C.vaultSill, 0, 0.225, OZ, false);
    cyl(g, 1.35, 1.45, 0.35, 20, C.stoneMid, 0, 0.625, OZ, false);
    addLatheVessel(g, C.silver, 0, 0.80, OZ, 0.90, "kalash");
    for (let i = 0; i < 4; i++) {
      const a1 = (i * Math.PI) / 2 + Math.PI / 8;
      const a2 = a1 + Math.PI / 4;
      addLatheVessel(g, C.silver, Math.cos(a1) * 1.95, 0.45, OZ + Math.sin(a1) * 1.95, 0.76, i % 2 === 0 ? "pitcher" : "kalash");
      addLatheVessel(g, C.silverSoft, Math.cos(a2) * 1.95, 0.45, OZ + Math.sin(a2) * 1.95, 0.62, "bowl");
    }
    // Neat perimeter silver alcove sills (outside orbit circle)
    for (const sgn of [-1, 1]) {
      box(g, 2.2, 1.0, 5.8, C.vaultSill, sgn * 11.4, 0.5, OZ, false);
      addLatheVessel(g, C.silver, sgn * 11.4, 1.0, OZ - 1.6, 0.88, "kalash");
      addLatheVessel(g, C.silver, sgn * 11.4, 1.0, OZ, 0.96, "pitcher");
      addLatheVessel(g, C.silverSoft, sgn * 11.4, 1.0, OZ + 1.6, 0.74, "bowl");
    }
    // 4 whole flickering lamps at diagonal corners (r = 10.8 m)
    for (const [lx, lz] of [[-7.6, OZ + 7.6], [7.6, OZ + 7.6], [-7.6, OZ - 7.6], [7.6, OZ - 7.6]]) {
      lamps.push(addNilavilakku(g, C, lx, 0, lz, { scale: 0.92, intensity: 76, distance: 26, poolR: 4.0 }));
    }
    const circFill = new T.PointLight(0xffe4b0, 98, 36, 1.3);
    circFill.position.set(0, 11.4, OZ); g.add(circFill);

    // ---- D. North Wall (z = -15.5) & Narrow Forged Iron Vault Door (3.6 m x 6.4 m)
    box(g, 7.6, 15, 2.2, C.vaultStone, -5.6, 7.5, -15.5, false);
    box(g, 7.6, 15, 2.2, C.vaultStone, 5.6, 7.5, -15.5, false);
    box(g, 19.6, 8.6, 2.4, C.stoneDark, 0, 10.7, -15.5, false);
    box(g, 0.76, 6.9, 2.9, C.stoneMid, -2.18, 3.45, -15.35, false);
    box(g, 0.76, 6.9, 2.9, C.stoneMid, 2.18, 3.45, -15.35, false);
    box(g, 5.5, 0.85, 3.0, C.stoneMid, 0, 6.95, -15.3, false);
    box(g, 5.0, 0.36, 3.2, C.vaultSill, 0, 0.18, -15.2, false);
    // Double-leaf forged iron slab (3.6 m x 6.4 m)
    box(g, 3.6, 6.4, 0.92, C.iron, 0, 3.2, -15.55, false);
    box(g, 0.28, 6.25, 1.20, C.ironBand, 0, 3.2, -15.38, false);
    box(g, 0.30, 6.25, 1.20, C.ironBand, -1.66, 3.2, -15.38, false);
    box(g, 0.30, 6.25, 1.20, C.ironBand, 1.66, 3.2, -15.38, false);
    for (const by of [0.72, 2.38, 4.08, 5.72]) {
      box(g, 3.56, 0.36, 1.28, C.ironBand, 0, by, -15.34, false);
      for (const rx of [-1.34, -0.68, 0.68, 1.34]) {
        const rivet = new T.Mesh(new T.SphereGeometry(0.09, 7, 6), C.silverSoft);
        rivet.position.set(rx, by, -14.66); g.add(rivet);
      }
    }
    for (const py of [1.55, 3.23, 4.90]) {
      for (const lx of [-0.84, 0.84]) {
        for (const sgn of [-1, 1]) {
          const brace = new T.Mesh(new T.BoxGeometry(1.62, 0.14, 0.14), C.ironBand);
          brace.position.set(lx, py, -14.84);
          brace.rotation.z = sgn * 0.72;
          g.add(brace);
        }
      }
    }
    box(g, 1.9, 0.28, 0.26, C.stoneMid, 0, 3.2, -14.62, false);
    for (const lx of [-0.56, 0.56]) {
      const boss = cyl(g, 0.20, 0.24, 0.16, 12, C.stoneMid, lx, 3.2, -14.56, false);
      boss.rotation.x = Math.PI / 2;
      const ring = new T.Mesh(new T.TorusGeometry(0.25, 0.055, 8, 16), C.silverSoft);
      ring.position.set(lx, 2.75, -14.46); g.add(ring);
    }
    const centerLock = cyl(g, 0.30, 0.34, 0.26, 10, C.ironBand, 0, 3.2, -14.50, false);
    centerLock.rotation.x = Math.PI / 2;
    // Flanking stepped pillars & twin whole lamps for S18
    addSteppedPillar(g, C, -5.0, 0, -13.6, 14.2, 0.90);
    addSteppedPillar(g, C, 5.0, 0, -13.6, 14.2, 0.90);
    lamps.push(addNilavilakku(g, C, -3.1, 0, -12.6, { scale: 0.90, intensity: 82, distance: 26, poolR: 4.0 }));
    lamps.push(addNilavilakku(g, C, 3.1, 0, -12.6, { scale: 0.90, intensity: 82, distance: 26, poolR: 4.0 }));

    g.add(new T.AmbientLight(0x282c32, 0.78));
    const dust = createDustMotes(g, C.dust, { x0: -10, x1: 10, y0: 1, y1: 12, z0: -14, z1: 24 }, 52, 404);
    anims.vaultB = (t, shotId, k) => {
      updateLamps(lamps, t); dust.update(t);
      const openAmt = shotId === "S16" ? T.MathUtils.smoothstep(k, 0.20, 0.75) * 1.42 : 1.42;
      leftLeaf.rotation.y = openAmt;
      rightLeaf.rotation.y = -openAmt;
    };
  }

  // ================================================================ 4. VAULT B FRONT-TO-BACK CUTAWAY (S21–S22, matching 3D Serpent Door!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.vaultBSplit = g;

    box(g, 18.5, 2.2, 28.5, C.walnutDark, 0, -1.1, 0, false);
    box(g, 16.5, 0.55, 26.5, C.stone, 0, 0.25, 0, false);
    slab(g, 15.6, 25.6, C.vaultFloor, 0, 0, 0.55);
    // Side walls (x = +-8.0), back wall & divider wall strictly inset (w = 14.8 -> zero coplanar overlap!)
    box(g, 1.2, 5.2, 26.0, C.vaultPier, -8.0, 3.15, 0, false);
    box(g, 1.2, 5.2, 26.0, C.vaultPier, 8.0, 3.15, 0, false);
    box(g, 14.8, 6.2, 1.4, C.vaultStone, 0, 3.65, -13.0, false);
    box(g, 14.8, 8.4, 1.6, C.vaultPier, 0, 4.75, 0, false);

    // Mount the EXACT SAME sculpted 3D Serpent Door guarding the inner "?" chamber!
    const serpentMats = createSerpentMaterials();
    const miniSerpentDoor = buildSerpentDoorModel(serpentMats);
    miniSerpentDoor.scale.setScalar(0.56);
    miniSerpentDoor.position.set(0, 0.55, 0.95);
    g.add(miniSerpentDoor);

    const doorSpot = new T.PointLight(0xd4e6fa, 62, 16, 1.4);
    doorSpot.position.set(0, 5.2, 5.4); g.add(doorSpot);

    const lamps = [];
    lamps.push(addNilavilakku(g, C, -5.8, 0.55, 8.8, { scale: 0.82, intensity: 64, distance: 18, poolR: 3.6 }));
    // Arrange the 7 gold bars cleanly left & right so the 3D Serpent Door is 100% unobstructed!
    const barXs = [-5.6, -4.5, -3.4, -2.5, 3.4, 4.5, 5.6];
    for (let i = 0; i < barXs.length; i++) {
      cyl(g, 0.36, 0.42, 1.25 + (i % 2) * 0.25, 10, C.goldBright, barXs[i], 1.22 + (i % 2) * 0.12, 4.8, false);
    }
    addLatheVessel(g, C.silver, -2.8, 0.55, 8.2, 0.82, "kalash");
    addLatheVessel(g, C.silver, 0.4, 0.55, 8.8, 0.88, "pitcher");
    addLatheVessel(g, C.silverSoft, 3.4, 0.55, 8.0, 0.78, "bowl");
    addChiseledPlaque(g, C, "7×", 0, 8.15, 1.15, 0, 2.0, 1.25, { border: "#e8b942", fontPx: 74 });

    const innerRim = new T.PointLight(0x7c95b0, 34, 20, 1.45);
    innerRim.position.set(0, 6.2, -6.8); g.add(innerRim);
    addChiseledPlaque(g, C, "?", 0, 4.2, -11.9, 0, 2.2, 1.5, { border: "#8aa8c2", fontPx: 86 });

    g.add(new T.AmbientLight(0x21242a, 0.65));
    const dust = createDustMotes(g, C.dust, { x0: -7, x1: 7, y0: 1.5, y1: 8, z0: -10, z1: 10 }, 34, 505);
    anims.vaultBSplit = (t) => { updateLamps(lamps, t); dust.update(t); };
  }

  // ================================================================ 5. 100% REAL 3D SERPENT DOOR CAVERN (S23–S24, zero image!)
  {
    const g = new T.Group();
    g.visible = false;
    scene.add(g);
    groups.serpentDoor = g;

    const mats = createSerpentMaterials();

    // Faceted jagged volcanic basalt cavern enclosure
    const backWall = makeFacetedPlane(24, 20, 18, 14, 0.85, 811, mats.cavernWall);
    backWall.position.set(0, 9.2, -5.6);
    g.add(backWall);

    const leftWall = makeFacetedPlane(26, 20, 18, 12, 0.95, 812, mats.cavernWall);
    leftWall.rotation.y = Math.PI / 2 - 0.12;
    leftWall.position.set(-9.2, 9.2, 5.5);
    g.add(leftWall);

    const rightWall = makeFacetedPlane(26, 20, 18, 12, 0.95, 813, mats.cavernWall);
    rightWall.rotation.y = -Math.PI / 2 + 0.12;
    rightWall.position.set(9.2, 9.2, 5.5);
    g.add(rightWall);

    const ceilWall = makeFacetedPlane(24, 28, 14, 16, 0.85, 814, mats.cavernWall);
    ceilWall.rotation.x = Math.PI / 2;
    ceilWall.position.set(0, 17.5, 6.0);
    g.add(ceilWall);

    const cavFloor = makeFacetedPlane(22, 28, 18, 18, 0.18, 815, mats.cavernFloor);
    cavFloor.rotation.x = -Math.PI / 2;
    cavFloor.position.set(0, 0, 7.0);
    g.add(cavFloor);

    // Flanking carved stone guardian pedestals
    for (const sgn of [-1, 1]) {
      box(g, 1.55, 2.4, 1.55, mats.doorTrim, sgn * 5.2, 1.2, -3.4, false);
      box(g, 1.25, 0.45, 1.25, mats.snakeBody, sgn * 5.2, 2.62, -3.4, false);
      const urn = cyl(g, 0.28, 0.46, 0.72, 8, mats.snakeHighlight, sgn * 5.2, 3.2, -3.4, false);
      urn.rotation.y = Math.PI / 8;
    }

    // Shared 3D Sculpted Serpent Door at full scale (identical to S21–S22!)
    const fullSerpentDoor = buildSerpentDoorModel(mats);
    fullSerpentDoor.position.set(0, 0, -4.0);
    g.add(fullSerpentDoor);

    // Dramatic moody cool-moonlight sculpting (deep contrast, strictly zero red!)
    const moonSpot = new T.PointLight(0xc8dcf4, 125, 30, 1.45);
    moonSpot.position.set(-2.4, 9.2, 4.2); g.add(moonSpot);
    const upGlow = new T.PointLight(0x9ab2cc, 68, 20, 1.5);
    upGlow.position.set(0, 1.2, -0.4); g.add(upGlow);
    const topRim = new T.PointLight(0x7e9ab8, 52, 24, 1.5);
    topRim.position.set(0, 14.5, -1.8); g.add(topRim);
    g.add(new T.AmbientLight(0x161b22, 0.42));

    const dust = createDustMotes(g, C.dustCool, { x0: -6.8, x1: 6.8, y0: 0.8, y1: 15.0, z0: -3.5, z1: 10.0 }, 68, 606);
    anims.serpentDoor = (t) => {
      dust.update(t);
      moonSpot.position.x = Math.sin(t * 0.58) * 5.2;
      moonSpot.intensity = 120 + Math.sin(t * 1.1) * 16;
    };
  }

  return {
    groups,
    async initAssets() {},
    setActive(name) {
      for (const [k, grp] of Object.entries(groups)) grp.visible = k === name;
    },
    update(name, t, shotId, k) {
      if (anims[name]) anims[name](t, shotId, k);
    },
  };
}
