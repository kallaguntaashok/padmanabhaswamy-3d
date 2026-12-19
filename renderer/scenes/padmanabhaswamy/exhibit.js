/**
 * padmanabhaswamy-vaults · exhibit set
 *
 * The gold beats as catalogue photographs, not as a pile: one object per frame, large, on the
 * same near-black field, under the same light rig, with the same camera height. The series has to
 * be provably one shoot, so the ground, the key, the fill and the rim are built once by `rig()`
 * and placed at each object's own position. (The first version lit them from one place at the
 * group origin, which left the coin and the sack almost unlit and made the four look like two
 * different shoots.)
 */

const EX = { link: 0, crown: 5.4, coin: 10.8, sack: 16.2 };
export const EXHIBIT_X = EX;

/** the field: near-black, no horizon, so the object is the only thing in the frame */
export function fieldTexture(T) {
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(256, 256, 0, 256, 256, 256);
  g.addColorStop(0.00, "#17140f");
  g.addColorStop(0.50, "#0b0907");
  g.addColorStop(1.00, "#000000");
  x.fillStyle = g;
  x.fillRect(0, 0, 512, 512);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}

export function field(T) {
  const m = new T.Mesh(
    new T.PlaneGeometry(400, 400),
    new T.MeshStandardMaterial({ map: fieldTexture(T), color: 0xffffff, roughness: 0.92, metalness: 0.0 })
  );
  m.rotation.x = -Math.PI / 2;
  m.receiveShadow = true;
  return m;
}

/** the light rig, identical for every object, placed at that object's own x */
export function rig(T, parent, x) {
  const key = new T.PointLight(0xffd9a6, 40, 14, 2);
  key.position.set(x + 1.7, 4.6, 2.5);
  parent.add(key);
  const fill = new T.PointLight(0x9fb6cc, 9, 12, 2);
  fill.position.set(x - 3.2, 1.7, 2.0);
  parent.add(fill);
  const rim = new T.PointLight(0xfff2d0, 20, 12, 2);
  rim.position.set(x - 1.1, 2.3, -3.6);
  parent.add(rim);
}

/** one link, forged, with a second link threaded through so the loop and the join both read */
function chainLink(T, P, x) {
  const g = new T.Group();
  g.position.x = x;
  const link = (rad, tube) => {
    const t = new T.Mesh(new T.TorusGeometry(rad, tube, 16, 44), P.gold);
    t.castShadow = true;
    t.receiveShadow = true;
    return t;
  };
  // both links lean back on the ground, and the whole pair sits low enough to be inside the frame
  const a = link(0.90, 0.17);
  a.position.set(-0.10, 0.94, 0.10);
  a.rotation.set(0.98, 0.24, 0.04);
  g.add(a);
  // the join: the same cross-section, slightly swollen, continuous with the surface (no collar ring)
  const join = new T.Mesh(new T.TorusGeometry(0.17, 0.021, 10, 20), P.gold);
  join.rotation.copy(a.rotation);
  join.position.set(-0.10 + 0.86 * Math.cos(0.24), 0.94 + 0.20, 0.10 + 0.86 * Math.sin(0.24));
  g.add(join);
  const b = link(0.88, 0.165);
  b.position.set(0.28, 0.90, 0.98);
  b.rotation.set(0.06, 1.46, 0.05);
  g.add(b);
  return g;
}

/**
 * one crown: a kireetam, the tiered conical temple crown. Four stepped tiers, each narrower than
 * the one below, each with a rolled rim and a stud row on its band, rising to a finial. This is
 * the form the story needs; a ring of spikes would read as a European king's crown.
 */
function crown(T, P, x) {
  const g = new T.Group();
  g.position.x = x;
  const tier = (rBot, rTop, h, y, studs) => {
    const t = new T.Group();
    const band = new T.Mesh(new T.CylinderGeometry(rTop, rBot, h, 40), P.gold);
    band.castShadow = true;
    band.receiveShadow = true;
    t.add(band);
    // rolled rim at the top of the tier
    const rim = new T.Mesh(new T.TorusGeometry(rTop, h * 0.10, 10, 44), P.gold);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = h / 2;
    t.add(rim);
    // stud row round the foot of the tier
    for (let i = 0; i < studs; i++) {
      const a = (i / studs) * Math.PI * 2;
      const st = new T.Mesh(new T.SphereGeometry(Math.max(0.035, rBot * 0.07), 12, 9), P.gold);
      st.position.set(Math.cos(a) * rBot * 0.99, -h / 2 + h * 0.26, Math.sin(a) * rBot * 0.99);
      t.add(st);
    }
    t.position.y = y;
    return t;
  };
  // base band
  const base = new T.Mesh(new T.CylinderGeometry(1.02, 1.02, 0.26, 44), P.gold);
  base.position.y = 0.13;
  base.castShadow = true;
  g.add(base);
  for (const [ry, rr, tube] of [[0.26, 1.02, 0.055], [0.02, 1.02, 0.05]]) {
    const r = new T.Mesh(new T.TorusGeometry(rr, tube, 10, 46), P.gold);
    r.rotation.x = Math.PI / 2;
    r.position.y = ry;
    g.add(r);
  }
  // four stepped tiers, each narrower than the one below
  g.add(tier(0.94, 0.80, 0.44, 0.48, 20));
  g.add(tier(0.74, 0.60, 0.38, 0.89, 16));
  g.add(tier(0.54, 0.42, 0.32, 1.24, 13));
  g.add(tier(0.37, 0.26, 0.26, 1.53, 10));
  // the finial: a lotus base and a bud
  const lotus = new T.Mesh(new T.SphereGeometry(0.20, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), P.gold);
  lotus.position.y = 1.70;
  g.add(lotus);
  const bud = new T.Mesh(new T.SphereGeometry(0.115, 18, 14), P.gold);
  bud.scale.set(1, 1.35, 1);
  bud.position.y = 1.88;
  g.add(bud);
  const spike = new T.Mesh(new T.ConeGeometry(0.05, 0.20, 12), P.gold);
  spike.position.y = 2.06;
  g.add(spike);
  return g;
}

/** one coin face up; a second lies flat on the ground behind it, where it fell */
function coin(T, P, x) {
  const g = new T.Group();
  g.position.x = x;
  const face = () => {
    const c = new T.Group();
    const disc = new T.Mesh(new T.CylinderGeometry(1.0, 1.0, 0.13, 56), P.gold);
    disc.castShadow = true;
    c.add(disc);
    const rim = new T.Mesh(new T.TorusGeometry(0.955, 0.05, 12, 56), P.gold);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.05;
    c.add(rim);
    // a clean struck face: an inner ring and a bead ring, no blob
    const inner = new T.Mesh(new T.TorusGeometry(0.80, 0.020, 8, 52), P.gold);
    inner.rotation.x = Math.PI / 2;
    inner.position.y = 0.068;
    c.add(inner);
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const bead = new T.Mesh(new T.SphereGeometry(0.042, 10, 8), P.gold);
      bead.position.set(Math.cos(a) * 0.64, 0.070, Math.sin(a) * 0.64);
      c.add(bead);
    }
    return c;
  };
  const front = face();
  front.position.set(0, 0.075, 0.45);
  front.rotation.x = -0.05;
  g.add(front);
  // the second coin: flat on the field, behind and to the left, tilted only by resting on its rim
  const back = face();
  back.position.set(-0.75, 0.075, -1.55);
  back.rotation.set(0, 0.55, 0);
  back.scale.setScalar(0.86);
  g.add(back);
  return g;
}

/**
 * one sack: cloth, not a waterskin. Below the cord the fabric gathers into vertical folds that
 * flare toward the base, so the bottom edge is bumpy; the base slumps to one side so it could not
 * stand on its own; the mouth is a flap folded back over itself with an edge you can see; and the
 * coins come out as a mass, not a string.
 */
function sack(T, P, x) {
  const g = new T.Group();
  g.position.x = x;
  const cloth = new T.MeshStandardMaterial({ color: 0x40372a, roughness: 0.99 });
  const N = 34;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const r = 0.26 + 0.58 * Math.sin(Math.PI * Math.min(1, 0.14 + t * 0.92)) + 0.022 * Math.sin(t * Math.PI * 3.1);
    pts.push(new T.Vector2(Math.max(0.16, r), t * 1.40));
  }
  const body = new T.Mesh(new T.LatheGeometry(pts, 72), cloth);
  const pos = body.geometry.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i), vy = pos.getY(i), vz = pos.getZ(i);
    const t = Math.max(0, Math.min(1, vy / 1.40));
    const ang = Math.atan2(vz, vx);
    const rad = Math.hypot(vx, vz);
    // vertical folds: deeper toward the base, so the cloth gathers at the bottom and the
    // silhouette is bumpy there rather than a clean curve
    const folds = 1 + (0.075 + 0.085 * (1 - t)) * Math.cos(ang * 11 + t * 1.5);
    // the slump: the whole body leans as it rises, and the base rolls out to one side
    const lean = Math.pow(t, 1.5) * 0.42;
    const baseFlare = Math.pow(1 - t, 3) * 0.10;
    pos.setX(i, vx * folds + lean + baseFlare);
    pos.setZ(i, vz * folds + Math.pow(t, 1.5) * 0.14);
  }
  pos.needsUpdate = true;
  body.geometry.computeVertexNormals();
  body.castShadow = true;
  body.receiveShadow = true;
  g.add(body);

  // the cord, drawn tight below the mouth, with two ends hanging
  const cordMat = new T.MeshStandardMaterial({ color: 0x3a3025, roughness: 0.98 });
  const cord = new T.Mesh(new T.TorusGeometry(0.245, 0.038, 10, 34), cordMat);
  cord.rotation.x = Math.PI / 2;
  cord.position.set(0.38, 1.36, 0.14);
  g.add(cord);
  for (const [dx, dz] of [[-0.04, 0.06], [0.06, -0.05]]) {
    const end = new T.Mesh(new T.CylinderGeometry(0.024, 0.018, 0.46, 8), cordMat);
    end.position.set(0.60 + dx, 1.15, 0.14 + dz);
    end.rotation.set(0.10, 0, 0.38);
    g.add(end);
  }

  // the mouth: the cloth doubled back over the rim, edge visible, gold inside
  const mouthR = 0.30;
  const collar = new T.Mesh(new T.CylinderGeometry(mouthR * 1.06, 0.24, 0.22, 34, 1, true), cloth);
  collar.position.set(0.40, 1.47, 0.14);
  collar.rotation.z = -0.14;
  g.add(collar);
  const flap = new T.Mesh(new T.CylinderGeometry(mouthR * 1.22, mouthR * 1.02, 0.16, 34, 1, true), cloth);
  flap.position.set(0.42, 1.585, 0.15);
  flap.rotation.z = -0.30;
  g.add(flap);
  const flapEdge = new T.Mesh(new T.TorusGeometry(mouthR * 1.22, 0.030, 10, 36), cloth);
  flapEdge.rotation.set(Math.PI / 2 - 0.30, 0, 0);
  flapEdge.position.set(0.42, 1.585, 0.15);
  g.add(flapEdge);
  const inside = new T.Mesh(new T.CircleGeometry(mouthR * 0.98, 34), P.gold);
  inside.rotation.x = -Math.PI / 2;
  inside.rotation.z = 0.18;
  inside.position.set(0.40, 1.44, 0.14);
  g.add(inside);

  // the spill: a mass, not a string. Coins brim at the mouth, run over the lip in an irregular
  // stream, and pool into a real pile at the base, at every angle, some edge-on, some half buried
  let sd = 91;
  const rnd = () => { sd = (sd * 1103515245 + 12345) % 2147483648; return sd / 2147483648; };
  const coinAt = (cx, cy, cz, flat) => {
    const c = new T.Mesh(new T.CylinderGeometry(0.098, 0.098, 0.028, 16), P.gold);
    c.position.set(cx, cy, cz);
    if (flat) c.rotation.set(rnd() * 0.25, rnd() * 3, rnd() * 0.25);
    else c.rotation.set(rnd() * 1.6 - 0.8, rnd() * 3, rnd() * 1.6 - 0.8);
    c.castShadow = true;
    g.add(c);
  };
  // brimming at the mouth
  for (let i = 0; i < 22; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.24;
    coinAt(0.40 + Math.cos(a) * r, 1.45 + rnd() * 0.10, 0.14 + Math.sin(a) * r, rnd() < 0.5);
  }
  // over the lip and down the near face, in an irregular stream
  for (let i = 0; i < 26; i++) {
    const t = rnd();
    const a = -0.5 + (rnd() - 0.5) * 1.5;
    const spread = 0.10 + 0.30 * t;
    coinAt(0.46 + Math.cos(a) * spread + t * 0.34, 1.40 - t * 1.05, 0.20 + Math.sin(a) * spread + t * 0.50, rnd() < 0.35);
  }
  // the pile at the base, coins overlapping and some half buried
  for (let i = 0; i < 34; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * 0.46;
    const cx = 0.86 + Math.cos(a) * r, cz = 0.78 + Math.sin(a) * r * 0.85;
    const buried = rnd() < 0.28;
    coinAt(cx, buried ? 0.006 : 0.020 + rnd() * 0.075, cz, true);
  }
  // a harder key on this one object, so every fold throws its own shadow
  const hard = new T.PointLight(0xffd2a0, 46, 5.0, 2);
  hard.position.set(x + 0.85, 2.05, 1.55);
  g.add(hard);
  return g;
}

export function buildExhibit(T, P) {
  const g = new T.Group();
  g.add(field(T));
  for (const [name, x] of Object.entries(EX)) {
    rig(T, g, x);
    if (name === "link") g.add(chainLink(T, P, x));
    if (name === "crown") g.add(crown(T, P, x));
    if (name === "coin") g.add(coin(T, P, x));
    if (name === "sack") g.add(sack(T, P, x));
  }
  return g;
}
