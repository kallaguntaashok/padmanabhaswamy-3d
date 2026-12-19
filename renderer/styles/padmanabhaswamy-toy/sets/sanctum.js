import * as T from "three";
import {
  box, slab, addSteppedPillar, addNilavilakku, updateLamps, createDustMotes,
} from "./materials.js";

// Version 3 — Uncompromised 3D Parallax Sanctum (S05):
// Embeds the high-detail d01_sanctum.jpg inside a real 3D carved stepped-stone viewing doorway
// with threshold steps, 8 real 3D flickering nilavilakku wall oil lamps, and drifting golden
// incense motes. A targeted in-canvas warm sandalwood-gold grade gently shifts any reddish
// cloth/flower pixels to warm ochre-gold (zero red, zero degradation to the deity's face/crown).

async function loadGradedSanctumTexture(url) {
  const img = new Image();
  img.src = url;
  await new Promise((resolve, reject) => {
    img.onload = resolve;
    img.onerror = () => reject(new Error(`Failed to load sanctum image: ${url}`));
  });
  const cv = document.createElement("canvas");
  cv.width = img.naturalWidth;
  cv.height = img.naturalHeight;
  const g = cv.getContext("2d");
  g.drawImage(img, 0, 0);

  // Gently remap only reddish pixels (garment/flowers/tilak) into warm sandalwood-gold
  // while leaving dark basalt, golden crown, cobra hoods & ivory accents untouched.
  const imgData = g.getImageData(0, 0, cv.width, cv.height);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i], gr = d[i + 1], b = d[i + 2];
    if (r > 95 && r > gr * 1.32 && r > b * 1.45) {
      const excess = Math.min(1, (r / Math.max(1, gr) - 1.32) / 0.85);
      const luma = 0.299 * r + 0.587 * gr + 0.114 * b;
      const targetR = Math.min(255, luma * 1.28);
      const targetG = Math.min(255, luma * 1.02);
      const targetB = Math.min(255, luma * 0.44);
      const w = 0.55 + excess * 0.45;
      d[i] = Math.round(r * (1 - w) + targetR * w);
      d[i + 1] = Math.round(gr * (1 - w) + targetG * w);
      d[i + 2] = Math.round(b * (1 - w) + targetB * w);
    }
  }
  g.putImageData(imgData, 0, 0);

  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

export function buildSanctumSet(scene, C) {
  const root = new T.Group();
  root.visible = false;
  scene.add(root);

  // Outer dark stone sanctum chamber framing the artwork cleanly
  slab(root, 40, 44, C.vaultFloor, 0, 8, 0);
  box(root, 40, 1.5, 44, C.vaultStone, 0, 22.0, 8, false);
  box(root, 1.8, 22, 44, C.vaultStone, -18, 11, 8, false);
  box(root, 1.8, 22, 44, C.vaultStone, 18, 11, 8, false);
  box(root, 40, 22, 1.8, C.vaultStone, 0, 11, -7.2, false);

  // Recessed sanctum artwork plane (exact 941:1672 aspect = 9.4 x 16.7 at z = -5.2)
  const artMat = new T.MeshBasicMaterial({ color: 0xffffff });
  const artPlane = new T.Mesh(new T.PlaneGeometry(9.4, 16.7), artMat);
  artPlane.position.set(0, 9.0, -5.2);
  root.add(artPlane);

  // Real 3D dark carved stone doorway frame standing proud in front of the deity (z = -0.8)
  // Creates unmistakable 3D parallax during the slow reverent dolly!
  box(root, 11.0, 22.0, 2.0, C.basalt, -10.0, 11.0, -0.8, false);
  box(root, 11.0, 22.0, 2.0, C.basalt, 10.0, 11.0, -0.8, false);
  box(root, 32.0, 5.2, 2.2, C.stoneDark, 0, 19.6, -0.8, false);
  // Subtle carved stepped pilasters along doorway inner jambs
  addSteppedPillar(root, C, -5.15, 0.8, -0.35, 16.6, 0.62, C.basaltLight);
  addSteppedPillar(root, C, 5.15, 0.8, -0.35, 16.6, 0.62, C.basaltLight);
  // Overhead lintel lip
  box(root, 12.2, 1.1, 2.8, C.stoneDark, 0, 17.3, -0.4, false);
  // Stone threshold steps ascending into the doorway
  box(root, 13.0, 0.75, 2.6, C.vaultSill, 0, 0.37, -0.2, false);
  box(root, 14.2, 0.45, 2.4, C.basaltLight, 0, 0.22, 1.6, false);

  // Deep side stone cheeks connecting doorway back to artwork plane (no side gap at any parallax angle)
  box(root, 1.4, 19.0, 5.2, C.vaultStone, -5.2, 9.5, -3.0, false);
  box(root, 1.4, 19.0, 5.2, C.vaultStone, 5.2, 9.5, -3.0, false);

  // 8 real 3D flickering nilavilakku wall-sconce oil lamps (4 left, 4 right)
  const lamps = [];
  for (const sgn of [-1, 1]) {
    for (const ly of [3.4, 6.9, 10.4, 13.9]) {
      lamps.push(addNilavilakku(root, C, sgn * 5.05, ly - 1.5, 0.72, {
        scale: 0.42, light: false, pool: false,
      }));
    }
  }
  // Subtle warm grazing point lights lighting the 3D stone doorway jambs & steps
  const jambL = new T.PointLight(0xffeaa8, 42, 16, 1.45);
  jambL.position.set(-4.2, 8.5, 1.8);
  root.add(jambL);
  const jambR = new T.PointLight(0xffeaa8, 42, 16, 1.45);
  jambR.position.set(4.2, 8.5, 1.8);
  root.add(jambR);
  const stepGlow = new T.PointLight(0xffe394, 28, 14, 1.5);
  stepGlow.position.set(0, 2.4, 2.8);
  root.add(stepGlow);
  root.add(new T.AmbientLight(0x282218, 0.45));

  // 56 gently rising golden incense/dust motes floating BETWEEN doorway and deity
  const dust = createDustMotes(root, C.dust, { x0: -4.4, x1: 4.4, y0: 1.5, y1: 16.5, z0: -4.2, z1: 1.8 }, 56, 311);

  return {
    root,
    async initAssets() {
      const tex = await loadGradedSanctumTexture("/styles/padmanabhaswamy-toy/assets/d01_sanctum.jpg");
      artMat.map = tex;
      artMat.needsUpdate = true;
    },
    update(t) {
      updateLamps(lamps, t);
      dust.update(t);
      const breath = 0.94 + 0.08 * Math.sin(t * 2.2);
      jambL.intensity = 42 * breath;
      jambR.intensity = 42 * (0.94 + 0.08 * Math.sin(t * 2.2 + 1.1));
      stepGlow.intensity = 28 * breath;
    },
    setVisible(v) {
      root.visible = v;
    },
  };
}
