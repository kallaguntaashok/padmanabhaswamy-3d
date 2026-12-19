/**
 * padmanabhaswamy-vaults · the sanctum doorways
 *
 * The shot that stands in for the deity, and the truthful one: three doorways in a row in the dark
 * sanctum wall, and behind each opening a warm lamp glow falling off into black. Nothing is
 * modelled inside. Nobody standing at that temple sees more than a lit opening either - the image
 * is only ever visible a third at a time, through one door - so this is the architecture, which is
 * what this piece is good at.
 *
 * The narration's temple line (unit 2) says the deity reclines on Adisesha, the image is eighteen
 * feet, and darshan is through three doorways. This shot is the "three doorways" half of that.
 * When a generated mesh of the figure exists, it drops in behind the same openings and replaces
 * the glow.
 *
 * RECONSTRUCTION.
 */

const glowTexture = (T, seed = 3) => {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d");
  g.fillStyle = "#000000";
  g.fillRect(0, 0, 512, 512);
  // a warm pool, brightest low and centre, falling off fast
  const grad = g.createRadialGradient(256, 372, 8, 256, 340, 240);
  grad.addColorStop(0, "#d8a05a");
  grad.addColorStop(0.30, "#9a5c22");
  grad.addColorStop(0.65, "#3a1c07");
  grad.addColorStop(1, "#000000");
  g.fillStyle = grad;
  g.fillRect(0, 0, 512, 512);
  // dither: an 8-bit radial gradient bands into rings once it is scaled up across a doorway
  const img = g.getImageData(0, 0, 512, 512);
  const px = img.data;
  let s = seed;
  for (let i = 0; i < px.length; i += 4) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const n = ((s >> 16) & 3) - 1;
    px[i] = Math.max(0, Math.min(255, px[i] + n));
    px[i + 1] = Math.max(0, Math.min(255, px[i + 1] + n));
    px[i + 2] = Math.max(0, Math.min(255, px[i + 2] + n));
  }
  g.putImageData(img, 0, 0);
  const tex = new T.CanvasTexture(c);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
};


// A silhouette, not a model. The figure is a flat dark mass that interrupts the glow: no face,
// no crown, no hoods, no lotus, no ornament. It only has to read as a figure seen from a doorway.
export function buildFigure(T) {
  const g = new T.Group();
  const mat = new T.MeshBasicMaterial({ color: 0x070503 });

  // reclining: a long low body, head propped at one end, feet at the other
  const rec = new T.Group();
  const base = new T.Mesh(new T.BoxGeometry(1.24, 0.08, 0.50), mat);
  base.position.set(0, 0.04, 0);
  rec.add(base);
  const torso = new T.Mesh(new T.CapsuleGeometry(0.135, 0.34, 6, 14), mat);
  torso.rotation.z = Math.PI / 2;
  torso.position.set(-0.16, 0.235, 0);
  rec.add(torso);
  const legs = new T.Mesh(new T.CapsuleGeometry(0.098, 0.36, 6, 14), mat);
  legs.rotation.z = Math.PI / 2;
  legs.position.set(0.30, 0.205, 0);
  rec.add(legs);
  const shoulder = new T.Mesh(new T.SphereGeometry(0.155, 18, 14), mat);
  shoulder.position.set(-0.36, 0.265, 0);
  rec.add(shoulder);
  const neck = new T.Mesh(new T.CylinderGeometry(0.082, 0.098, 0.11, 14), mat);
  neck.position.set(-0.450, 0.360, 0);
  rec.add(neck);
  const head = new T.Mesh(new T.SphereGeometry(0.105, 18, 14), mat);
  head.position.set(-0.468, 0.432, 0);
  rec.add(head);
  const feet = new T.Mesh(new T.CylinderGeometry(0.030, 0.092, 0.20, 14), mat);
  feet.rotation.z = -Math.PI / 2;
  feet.position.set(0.560, 0.170, 0);
  rec.add(feet);
  g.add(rec);

  // seated cross-legged: a broad low mass with the head on top
  const seat = new T.Group();
  const s1 = new T.Mesh(new T.CylinderGeometry(0.30, 0.42, 0.24, 18), mat);
  s1.position.set(0, 0.12, 0);
  seat.add(s1);
  const s2 = new T.Mesh(new T.CapsuleGeometry(0.145, 0.24, 6, 12), mat);
  s2.position.set(0, 0.34, 0);
  seat.add(s2);
  const s3 = new T.Mesh(new T.CylinderGeometry(0.045, 0.058, 0.09, 10), mat);
  s3.position.set(0, 0.49, 0);
  seat.add(s3);
  const s4 = new T.Mesh(new T.SphereGeometry(0.10, 16, 12), mat);
  s4.position.set(0, 0.59, 0);
  seat.add(s4);
  g.add(seat);

  rec.visible = false;
  seat.visible = false;
  g.userData.variants = { recline: rec, seated: seat };
  return g;
}

export const SANCTUM_PASS = { left: 0, middle: 6.0, right: 12.0 };

export function buildSanctum(T, P) {
  const g = new T.Group();

  const wallMat = new T.MeshStandardMaterial({ color: 0x0d0a08, roughness: 1.0 });
  const sillMat = new T.MeshStandardMaterial({ color: 0x171310, roughness: 0.98 });

  const H = 2.45, TH = 0.5;
  const OPEN = [-2.60, 0, 2.60];

  // the wall: piers between and outside the three openings
  for (const [x, w] of [[-7.05, 6.10], [-3.675, 0.65], [-1.30, 1.10], [1.30, 1.10], [3.675, 0.65], [7.05, 6.10]]) {
    const m = new T.Mesh(new T.BoxGeometry(w, H, TH), wallMat);
    m.position.set(x, H / 2, 0);
    m.castShadow = true;
    m.receiveShadow = true;
    g.add(m);
  }
  const lintel = new T.Mesh(new T.BoxGeometry(14.2, 0.60, TH), wallMat);
  lintel.position.set(0, H + 0.30, 0);
  g.add(lintel);
  const plinth = new T.Mesh(new T.BoxGeometry(14.2, 1.60, TH), wallMat);
  plinth.position.set(0, -0.80, 0);
  g.add(plinth);

  // the wall continues below the sills, so the doorways sit in a mass and not on a floating base

  // behind each opening: the glow, and the lamp that makes it
  const tex = glowTexture(T);
  for (const x of OPEN) {
    const panel = new T.Mesh(
      new T.PlaneGeometry(2.8, 2.9),
      new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.55, depthWrite: false })
    );
    panel.position.set(x, 1.15, -1.20);
    g.add(panel);

    const deep = new T.Mesh(
      new T.PlaneGeometry(4.6, 4.6),
      new T.MeshBasicMaterial({ map: tex, transparent: true, opacity: 0.22, depthWrite: false })
    );
    deep.position.set(x, 1.10, -2.30);
    g.add(deep);

    // the jambs catch a little of the light, which is what sells it as an opening and not a screen
    const lamp = new T.PointLight(0xffa855, 5.5, 3.0, 2);
    lamp.position.set(x, 1.05, -0.72);
    g.add(lamp);

    // a stone sill under each doorway
    const sill = new T.Mesh(new T.BoxGeometry(1.6, 0.10, TH + 0.18), sillMat);
    sill.position.set(x, -0.02, 0.06);
    g.add(sill);
  }

  // a very dim fill so the wall reads as stone and not as a void
  const fill = new T.PointLight(0x3a4a5c, 0.9, 12, 2);
  fill.position.set(0, 3.2, 4.0);
  g.add(fill);

  return g;
}
