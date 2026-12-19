/**
 * ABANDONED - do not wire this module.
 *
 * This was the first attempt at the deity: Adisesha as the couch with five hoods, two lotuses, the
 * right arm to a lingam, the dark katu-sarkara body with gold ornaments over it, shot through the
 * three sanctum doorways. It was built three times and never became showable: primitives cannot
 * render a deity. Spheres, cylinders and cones give mushrooms for the hoods, a party hat for the
 * kireetam and a tube for the body, however many passes they get, and a wrong-looking deity is the
 * one thing in this project that could actually hurt the channel.
 *
 * The shot that ships in the film instead is the truthful one, in sanctum.js: three doorways in a
 * dark wall with a warm lamp glow beyond each and nothing modelled inside. The figure itself comes
 * later as a generated, rigged, textured mesh, dropped behind the same openings.
 */
/**
 * padmanabhaswamy-vaults · the sanctum
 *
 * The deity as the temple actually lets anyone see it: three doorways in a row in the sanctum
 * wall, each framing about a third of the image - the face with the five hoods, the lotus rising
 * from the navel with Brahma, the feet. Nobody ever sees the whole figure at once, so neither does
 * the camera: each pass is shot through one opening, close, with the wall in shadow around it.
 *
 * Facts that shape the geometry (from the script, not from invention):
 *   - Vishnu reclines on Adisesha. The serpent is the COUCH: coils under the body, five hoods over
 *     the head turned inward. Not a ring around him.
 *   - Two lotuses, kept apart: one held in the raised left hand near the face, one rising from the
 *     navel with Brahma seated on it.
 *   - The right arm hangs down and rests on a Shiva lingam at the level of the couch.
 *   - The body is dark katu-sarkara, a herbal plaster over a wooden core, not stone and not gold.
 *     The gold a visitor sees is ornaments laid over it, so gold reads as separate pieces.
 *   - About eighteen feet end to end: a long, slender recumbent figure with a tall crown.
 *   - Small, dark sanctum; the image fills it. Not a hall.
 *   - The face is in shadow in every pass. It is never a modelled face.
 *
 * RECONSTRUCTION. No verified photograph of the image exists and photography inside is not allowed.
 */

import { dress } from "./surface.js";

const box = (T, parent, mat, x, y, z, w, h, d) => {
  const m = new T.Mesh(new T.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
const cyl = (T, parent, mat, x, y, z, r, h, axis = "y", seg = 18) => {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, h, seg), mat);
  m.position.set(x, y, z);
  if (axis === "z") m.rotation.x = Math.PI / 2;
  if (axis === "x") m.rotation.z = Math.PI / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
const ball = (T, parent, mat, x, y, z, r, sx = 1, sy = 1, sz = 1) => {
  const m = new T.Mesh(new T.SphereGeometry(r, 20, 14), mat);
  m.position.set(x, y, z);
  m.scale.set(sx, sy, sz);
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};
// a capsule lying along x: the body is built from these, so it reads as one soft mass
const capsule = (T, parent, mat, x, y, z, r, len) => {
  const m = new T.Mesh(new T.CapsuleGeometry(r, len, 8, 16), mat);
  m.position.set(x, y, z);
  m.rotation.z = Math.PI / 2;
  m.castShadow = true;
  m.receiveShadow = true;
  parent.add(m);
  return m;
};

export const DEITY_PASS = { face: 0, navel: 6.0, feet: 12.0 };

export function buildDeity(T, P, pass = "face") {
  const g = new T.Group();

  const body = new T.MeshStandardMaterial({ color: 0x2a1e17, roughness: 0.90, metalness: 0.02 });
  dress(T, body, "stone", { seed: 71, repeat: 3 });
  const darkBody = new T.MeshStandardMaterial({ color: 0x140e0a, roughness: 0.96 });
  const wallMat = new T.MeshStandardMaterial({ color: 0x0a0807, roughness: 1.0 });
  const serpent = new T.MeshStandardMaterial({ color: 0x20160f, roughness: 0.88 });
  const gold = new T.MeshStandardMaterial({ color: 0xb8892f, roughness: 0.36, metalness: 0.92, emissive: 0x140c02, emissiveIntensity: 0.3 });
  const stone = new T.MeshStandardMaterial({ color: 0x2b2620, roughness: 0.96 });
  const lotusMat = new T.MeshStandardMaterial({ color: 0xa8743c, roughness: 0.58, metalness: 0.30 });

  // ---- the sanctum wall: three openings, 1.5 m wide, centred on -2.60 / 0 / +2.60 -------------
  const H = 2.45, TH = 0.5;
  for (const [x, w] of [[-3.675, 0.65], [-1.30, 1.10], [1.30, 1.10], [3.675, 0.65]]) {
    box(T, g, wallMat, x, H / 2, 0, w, H, TH);
  }
  box(T, g, wallMat, 0, H + 0.30, 0, 8.6, 0.60, TH);
  box(T, g, wallMat, 0, -0.16, 0, 8.6, 0.32, TH);

  // ---- the couch: Adisesha's coils under the body -------------------------------------------
  box(T, g, stone, 0, 0.30, -1.60, 7.2, 0.30, 1.20);
  for (let i = 0; i < 10; i++) {
    const t = new T.Mesh(new T.TorusGeometry(0.38, 0.10, 10, 22), serpent);
    t.position.set(-3.1 + i * 0.68, 0.52, -1.58);
    t.rotation.set(Math.PI / 2, 0, 0.08 * (i % 2 ? 1 : -1));
    t.scale.set(1.0, 1.0, 0.5);
    g.add(t);
  }

  // ---- the body: one continuous mass, shoulders to hips, then a knee, then the feet ----------
  capsule(T, g, body, -0.30, 1.00, -1.58, 0.34, 3.1);      // torso
  capsule(T, g, body, 1.55, 0.98, -1.58, 0.30, 1.1);       // hips to knee
  capsule(T, g, body, 2.45, 1.00, -1.58, 0.24, 0.5);       // shin
  ball(T, g, body, -1.78, 1.06, -1.58, 0.36, 1.15, 1.0, 1.0);  // shoulders
  // the head: a dark mass, never a face
  ball(T, g, darkBody, -2.44, 1.20, -1.56, 0.27, 1.0, 1.12, 0.92);

  // ---- the kireetam: a tiered drum with a flared base and a finial --------------------------
  const baseBand = new T.Mesh(new T.CylinderGeometry(0.30, 0.33, 0.12, 24), gold);
  baseBand.position.set(-2.44, 1.36, -1.56);
  g.add(baseBand);
  for (let i = 0; i < 5; i++) {
    const rBot = 0.27 - i * 0.030;
    const rTop = 0.255 - i * 0.032;
    const drum = new T.Mesh(new T.CylinderGeometry(rTop, rBot, 0.14, 22), gold);
    drum.position.set(-2.44, 1.49 + i * 0.135, -1.56);
    drum.scale.z = 0.86;
    drum.castShadow = true;
    g.add(drum);
    const band = new T.Mesh(new T.TorusGeometry(rTop + 0.012, 0.014, 8, 24), gold);
    band.position.set(-2.44, 1.56 + i * 0.135, -1.56);
    band.rotation.x = Math.PI / 2;
    band.scale.y = 0.86;
    g.add(band);
  }
  ball(T, g, gold, -2.44, 2.18, -1.56, 0.055, 1, 1.6, 1);

  // ---- the five hoods: a shield, a neck, a head, turned inward ------------------------------
  for (let i = 0; i < 5; i++) {
    const off = (i - 2) * 0.23;
    const lift = 0.05 * (2 - Math.abs(i - 2));
    // neck rising from behind the shoulders
    const neck = new T.Mesh(new T.CylinderGeometry(0.085, 0.12, 0.72, 14), serpent);
    neck.position.set(-2.44 + off * 1.15, 1.80 + lift, -1.88 + Math.abs(off) * 0.12);
    neck.rotation.set(-0.34, 0, -off * 0.42);
    neck.castShadow = true;
    g.add(neck);
    // the hood itself: a flattened shield, wider than tall, facing the viewer
    const shield = ball(T, g, serpent, -2.44 + off * 1.22, 2.14 + lift, -1.78 + Math.abs(off) * 0.12, 0.20, 1.25, 1.15, 0.42);
    shield.rotation.set(-0.22, 0, -off * 0.5);
    // the head at the front of the shield, turned in toward the body
    const hd = ball(T, g, serpent, -2.44 + off * 1.22, 2.16 + lift, -1.60 + Math.abs(off) * 0.12, 0.070, 1.0, 0.85, 1.35);
    hd.rotation.set(0, 0, -off * 0.5);
    for (const s of [-1, 1]) {
      ball(T, g, gold, -2.44 + off * 1.22 + s * 0.040, 2.19 + lift, -1.54 + Math.abs(off) * 0.12, 0.017);
    }
  }

  // ---- lotus one: raised in the left hand, near the face ------------------------------------
  const arm = capsule(T, g, body, -2.00, 1.36, -1.34, 0.11, 0.44);
  arm.rotation.z = 0.9;
  const handL = ball(T, g, body, -1.74, 1.52, -1.34, 0.09);
  for (let ring = 0; ring < 2; ring++) {
    const n = ring ? 10 : 7;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ring * 0.3;
      const rr = ring ? 0.09 : 0.13;
      const petal = new T.Mesh(new T.ConeGeometry(0.055, ring ? 0.15 : 0.20, 8), lotusMat);
      petal.position.set(-1.74 + Math.cos(a) * rr, 1.60 + (ring ? 0.02 : 0), -1.34 + Math.sin(a) * rr);
      petal.rotation.set(Math.cos(a) * 0.75, 0, Math.sin(a) * 0.75);
      g.add(petal);
    }
  }
  ball(T, g, gold, -1.74, 1.62, -1.34, 0.045);

  // ---- lotus two: rising from the navel, Brahma seated on it --------------------------------
  cyl(T, g, lotusMat, 0.00, 1.34, -1.58, 0.045, 0.40, "y", 12);
  for (let ring = 0; ring < 2; ring++) {
    const n = ring ? 12 : 8;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + ring * 0.26;
      const rr = ring ? 0.14 : 0.21;
      const petal = new T.Mesh(new T.ConeGeometry(0.075, ring ? 0.22 : 0.30, 8), lotusMat);
      petal.position.set(Math.cos(a) * rr, ring ? 1.56 : 1.54, -1.58 + Math.sin(a) * rr);
      petal.rotation.set(Math.cos(a) * 1.15, 0, Math.sin(a) * 1.15);
      g.add(petal);
    }
  }
  // Brahma: a seated silhouette, four faces, no detail
  ball(T, g, darkBody, 0.00, 1.72, -1.58, 0.075, 1.0, 1.2, 0.9);
  for (const [dx, dz] of [[0, 0.055], [0, -0.055], [0.055, 0], [-0.045, 0]]) {
    ball(T, g, darkBody, 0.00 + dx, 1.82, -1.58 + dz, 0.035);
  }
  for (const s of [-1, 1]) ball(T, g, darkBody, 0.00 + s * 0.06, 1.66, -1.58, 0.032);

  // ---- the right arm down to the Shiva lingam ----------------------------------------------
  const armR = capsule(T, g, body, -1.50, 0.90, -1.30, 0.10, 0.60);
  armR.rotation.z = 0.18;
  ball(T, g, body, -1.44, 0.56, -1.28, 0.10);
  cyl(T, g, stone, -1.44, 0.40, -1.28, 0.15, 0.30, "y", 20);
  ball(T, g, stone, -1.44, 0.55, -1.28, 0.15, 1, 0.85, 1);
  cyl(T, g, stone, -1.44, 0.24, -1.28, 0.26, 0.10, "y", 20);

  // ---- the feet, at the right end ----------------------------------------------------------
  for (const s of [-1, 1]) {
    const foot = capsule(T, g, body, 2.66, 1.00, -1.58 + s * 0.17, 0.085, 0.22);
    foot.rotation.z = 0.08;
    const ank = new T.Mesh(new T.TorusGeometry(0.125, 0.024, 8, 16), gold);
    ank.position.set(2.46, 1.02, -1.58 + s * 0.17);
    ank.rotation.y = Math.PI / 2;
    g.add(ank);
  }

  // ---- ornaments laid over the dark body ---------------------------------------------------
  for (const x of [-1.55, -0.85, -0.20, 0.60, 1.30, 1.90]) {
    const band = new T.Mesh(new T.TorusGeometry(0.31, 0.028, 8, 22), gold);
    band.position.set(x, 1.00, -1.34);
    band.rotation.x = Math.PI / 2;
    band.scale.set(1.0, 1.0, 1.30);
    g.add(band);
  }

  // ---- light: warm and low, so the face stays dark and the gold catches the light -----------
  const l1 = new T.PointLight(0xffab55, 22, 3.2, 2);
  l1.position.set(-1.55, 0.95, -0.70);
  g.add(l1);
  const l2 = new T.PointLight(0xffbf72, 18, 3.4, 2);
  l2.position.set(1.30, 0.92, -0.72);
  g.add(l2);
  const l3 = new T.PointLight(0xffc98a, 12, 2.8, 2);
  l3.position.set(2.80, 0.80, -0.74);
  g.add(l3);
  const top = new T.PointLight(0xffd8a8, 9, 2.0, 2);
  top.position.set(-2.44, 2.55, -0.95);
  g.add(top);

  g.userData.pass = pass;
  return g;
}
