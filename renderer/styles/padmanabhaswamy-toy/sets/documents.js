import * as T from "three";
import { box, cyl, slab } from "./materials.js";

// Version 2 — Tactile 3D Tabletop Miniature Artifacts (ZERO PowerPoint slides!).
// Every document subject sits physically on a warm-lit dark walnut study desk with real 3D props:
//   1. sc_order       (S08): Deckle-edged legal sheets + embossed brass seal + miniature gavel + fountain pen
//   2. auditor_report (S19): Open curved leather-bound report book + brass magnifying glass
//   3. registers      (S20): Open curved temple register ledger (7 entries, 1990–2002) + brass magnifying glass
//   4. newspaper      (S26): Folded broadsheet newspaper + brass reading spectacles + brass tumbler
// ZERO red ink anywhere: dark charcoal ink, muted slate rules, warm brass/gold highlights.

function makePaperTexture(kind, side = "full") {
  const W = side === "full" ? 1280 : 960;
  const H = 1600;
  const cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d");

  // Warm tactile rag paper / newsprint base with subtle fiber speckles
  g.fillStyle = kind === "newspaper" ? "#ded8c8" : "#ebe2cd";
  g.fillRect(0, 0, W, H);
  g.fillStyle = "rgba(85, 72, 52, 0.04)";
  for (let y = 0; y < H; y += 6) g.fillRect(0, y, W, 1);

  if (kind === "sc_order") {
    g.strokeStyle = "#3d444d";
    g.lineWidth = 6;
    g.strokeRect(56, 56, W - 112, H - 112);
    g.strokeStyle = "#9e8d6c";
    g.lineWidth = 2;
    g.strokeRect(72, 72, W - 144, H - 144);

    // Subtle crest circle
    g.strokeStyle = "#48525e";
    g.lineWidth = 4;
    g.beginPath(); g.arc(W / 2, 185, 58, 0, Math.PI * 2); g.stroke();
    g.fillStyle = "#48525e";
    g.font = "700 22px serif";
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText("2011", W / 2, 185);

    g.fillStyle = "#1c222a";
    g.font = "700 44px serif";
    g.fillText("SUPREME COURT OF INDIA", W / 2, 310);
    g.font = "700 54px NotoTelugu, sans-serif";
    g.fillText("సుప్రీంకోర్టు ఆదేశం", W / 2, 396);
    g.fillStyle = "#5a5e64";
    g.fillRect(140, 456, W - 280, 3);

    const lines = [
      { n: "I.", te: "గదులు తెరవండి", en: "Open the chambers" },
      { n: "II.", te: "లోపల ఉన్నది లెక్కపెట్టండి", en: "Inventory the contents" },
      { n: "III.", te: "మళ్లీ మూసేయండి", en: "Reseal the chambers" },
    ];
    let y = 580;
    g.textAlign = "left";
    for (const ln of lines) {
      g.fillStyle = "#2b3542";
      g.font = "700 46px serif";
      g.fillText(ln.n, 140, y);
      g.font = "700 50px NotoTelugu, sans-serif";
      g.fillText(ln.te, 230, y);
      g.fillStyle = "#555c66";
      g.font = "italic 34px serif";
      g.fillText(ln.en, 230, y + 66);
      g.fillStyle = "rgba(70,76,84,0.22)";
      g.fillRect(140, y + 114, W - 280, 2);
      y += 225;
    }

    g.textAlign = "center";
    g.fillStyle = "#2a333e";
    g.font = "700 40px NotoTelugu, sans-serif";
    g.fillText("లెక్క రాసుకోవడానికి మాత్రమే", W / 2, 1345);
    g.fillStyle = "#666b72";
    g.font = "600 24px serif";
    g.fillText("ORDER FOR INVENTORY & RESEALING · 2011", W / 2, 1405);
  } else if (kind === "ledger_left") {
    // Left arched page of the open temple register book
    g.fillStyle = "#dfd5be";
    g.fillRect(W - 44, 0, 44, H); // Gutter shadow
    g.strokeStyle = "#6e6556";
    g.lineWidth = 3;
    g.strokeRect(52, 60, W - 104, H - 120);

    g.fillStyle = "#222933";
    g.textAlign = "center";
    g.font = "700 44px serif";
    g.fillText("AUDITOR REVIEW", W / 2, 150);
    g.font = "700 46px NotoTelugu, sans-serif";
    g.fillText("వినోద్ రాయ్ నివేదిక", W / 2, 235);
    g.fillStyle = "#8a7e64";
    g.fillRect(100, 295, W - 200, 3);

    g.textAlign = "left";
    g.fillStyle = "#2b323b";
    g.font = "700 36px NotoTelugu, sans-serif";
    g.fillText("గుడి రిజిస్టర్ల పరిశీలన:", 100, 390);
    g.font = "600 34px NotoTelugu, sans-serif";
    g.fillText("1990 – 2002 మధ్య", 100, 475);
    g.fillText("B బయటి తలుపు కనీసం", 100, 540);
    g.fillStyle = "#182028";
    g.font = "700 44px NotoTelugu, sans-serif";
    g.fillText("7 సార్లు తెరిచారు.", 100, 620);

    // Subtle ruled background ledger lines
    g.fillStyle = "rgba(80, 74, 62, 0.25)";
    for (let i = 0; i < 9; i++) g.fillRect(100, 730 + i * 54, W - 210, 4);

    g.fillStyle = "#48525e";
    g.font = "italic 28px serif";
    g.fillText("Royal family statement:", 100, 1295);
    g.fillStyle = "#222a33";
    g.font = "600 34px NotoTelugu, sans-serif";
    g.fillText("బయటి గది మాత్రమే తెరిచాం.", 100, 1365);
    g.fillText("లోపలి గది తెరవలేదు.", 100, 1425);
  } else if (kind === "ledger_right") {
    // Right arched page: 7 highlighted register entries
    g.fillStyle = "#dfd5be";
    g.fillRect(0, 0, 44, H); // Gutter shadow
    g.strokeStyle = "#6e6556";
    g.lineWidth = 3;
    g.strokeRect(52, 60, W - 104, H - 120);

    g.fillStyle = "#222933";
    g.textAlign = "center";
    g.font = "700 40px serif";
    g.fillText("TEMPLE REGISTERS", W / 2, 145);
    g.font = "700 32px serif";
    g.fillStyle = "#525860";
    g.fillText("CHAMBER B OUTER DOOR · 1990–2002", W / 2, 208);

    let y = 278;
    for (let r = 1; r <= 7; r++) {
      g.fillStyle = r % 2 ? "#e2d8bf" : "#ebe2cd";
      g.fillRect(92, y, W - 184, 138);
      g.fillStyle = "#c99a32";
      g.fillRect(92, y + 8, 12, 122);
      g.strokeStyle = "#8a806e";
      g.lineWidth = 2;
      g.strokeRect(92, y, W - 184, 138);
      g.fillStyle = "#1b222a";
      g.textAlign = "left";
      g.font = "700 40px serif";
      g.fillText(`0${r}`, 130, y + 72);
      g.font = "700 32px sans-serif";
      g.fillText("1990–2002 · B OUTER", 230, y + 72);
      g.fillStyle = "#3e5166";
      g.textAlign = "right";
      g.font = "700 28px sans-serif";
      g.fillText("OPENED", W - 125, y + 72);
      y += 148;
    }

    g.textAlign = "center";
    g.fillStyle = "#48515c";
    g.font = "600 28px sans-serif";
    g.fillText("SOURCE: AUDITOR VINOD RAI", W / 2, 1425);
  } else {
    // Folded broadsheet newspaper (zero red ink)
    g.fillStyle = "#1e2329";
    g.fillRect(72, 68, W - 144, 12);
    g.fillStyle = "#182028";
    g.font = "700 42px serif";
    g.textAlign = "center";
    g.fillText("DAILY EDITION · NEWS REPORT", W / 2, 136);
    g.fillRect(72, 178, W - 144, 5);

    g.font = "700 66px NotoTelugu, sans-serif";
    g.fillText("వార్తాపత్రిక అంచనా", W / 2, 290);

    g.fillStyle = "#d0c9b7";
    g.fillRect(96, 360, W - 192, 340);
    g.strokeStyle = "#2b333d";
    g.lineWidth = 6;
    g.strokeRect(96, 360, W - 192, 340);
    g.fillStyle = "#182028";
    g.font = "700 112px serif";
    g.fillText("₹ 1,00,000", W / 2, 495);
    g.font = "700 64px NotoTelugu, sans-serif";
    g.fillText("లక్ష కోట్ల రూపాయలు*", W / 2, 622);

    // Subtle dark-slate & brass disclaimer stamp
    g.fillStyle = "#202a36";
    g.fillRect(150, 770, W - 300, 175);
    g.fillStyle = "#d4aa44";
    g.fillRect(150, 770, W - 300, 10);
    g.fillRect(150, 935, W - 300, 10);
    g.fillStyle = "#f2ecdc";
    g.font = "700 44px NotoTelugu, sans-serif";
    g.fillText("* అధికారిక విలువ కాదు", W / 2, 838);
    g.font = "600 26px sans-serif";
    g.fillText("NO OFFICIAL VALUATION PUBLISHED", W / 2, 896);

    // Newsprint text columns
    g.fillStyle = "#6c7076";
    for (let c = 0; c < 3; c++) {
      const x0 = 96 + c * 372;
      for (let i = 0; i < 10; i++) {
        g.fillRect(x0, 1030 + i * 44, 336 - (i === 9 ? 110 : 0), 10);
      }
    }
    // Soft center fold crease shadow
    const fold = g.createLinearGradient(0, 760, 0, 840);
    fold.addColorStop(0, "rgba(0,0,0,0)");
    fold.addColorStop(0.5, "rgba(0,0,0,0.12)");
    fold.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = fold;
    g.fillRect(0, 760, W, 80);
  }

  const tex = new T.CanvasTexture(cv);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

// Create gently curved book page geometry (arches softly upward from spine gutter)
function makeCurvedPageGeo(w, d, isRight = true) {
  const geo = new T.PlaneGeometry(w, d, 18, 1);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i); // -w/2 .. +w/2
    const u = isRight ? (x + w / 2) / w : (w / 2 - x) / w; // 0 at spine -> 1 at outer edge
    const arch = Math.sin(u * Math.PI * 0.85) * 0.52;
    pos.setY(i, arch);
  }
  geo.computeVertexNormals();
  return geo;
}

export function buildDocumentSet(scene, C) {
  const root = new T.Group();
  root.visible = false;
  scene.add(root);

  // Warm-lit dark walnut study desk
  slab(root, 96, 96, C.desk, 0, 0, 0);
  // Subtle wood strip inlay trim
  box(root, 96, 0.06, 0.35, C.walnutDark, 0, 0.03, -12, false);
  box(root, 96, 0.06, 0.35, C.walnutDark, 0, 0.03, 12, false);

  // Warm brass study lamp rig
  const lamp = new T.PointLight(0xffecc0, 260, 80, 1.35);
  lamp.position.set(-7, 17, -6);
  root.add(lamp);
  const rim = new T.PointLight(0x9cb0c8, 52, 65, 1.5);
  rim.position.set(14, 12, 10);
  root.add(rim);
  root.add(new T.AmbientLight(0xd8dfe6, 0.42));

  // ---------- Vignette 1: Supreme Court Legal Dossier + Brass Seal + Miniature Gavel (sc_order)
  const dossierGrp = new T.Group();
  dossierGrp.visible = false;
  root.add(dossierGrp);
  // Layered paper stack angled gently on desk
  box(dossierGrp, 11.4, 0.42, 14.4, C.paperEdge, -0.35, 0.21, 0.25, true).rotation.y = 0.08;
  box(dossierGrp, 11.2, 0.22, 14.2, C.paperEdge, 0.12, 0.48, -0.08, true).rotation.y = -0.04;
  const orderSheet = new T.Mesh(
    new T.PlaneGeometry(10.8, 13.5),
    new T.MeshStandardMaterial({ map: makePaperTexture("sc_order"), roughness: 0.90, metalness: 0.0 })
  );
  orderSheet.rotation.x = -Math.PI / 2;
  orderSheet.rotation.z = -0.04;
  orderSheet.position.set(0.12, 0.61, -0.08);
  dossierGrp.add(orderSheet);
  // Embossed 3D brass/gold wax seal medallion at lower-right corner (clear of Telugu text!)
  const seal = cyl(dossierGrp, 0.82, 0.90, 0.22, 18, C.gold, 3.9, 0.72, 5.45, true);
  seal.castShadow = true;
  const sealRim = new T.Mesh(new T.TorusGeometry(0.75, 0.10, 8, 20), C.goldBright);
  sealRim.rotation.x = Math.PI / 2;
  sealRim.position.set(3.9, 0.82, 5.45);
  dossierGrp.add(sealRim);
  // Turned walnut & brass miniature judge's gavel resting beside the paper
  const gavel = new T.Group();
  gavel.position.set(-7.2, 0.72, 2.2);
  gavel.rotation.y = 0.55;
  const gHead = cyl(gavel, 0.85, 0.85, 3.2, 14, C.walnut, 0, 0.12, 0, true);
  gHead.rotation.z = Math.PI / 2;
  for (const gx of [-1.2, 1.2]) {
    const band = cyl(gavel, 0.90, 0.90, 0.28, 14, C.brass, gx, 0.12, 0, false);
    band.rotation.z = Math.PI / 2;
  }
  const gHandle = cyl(gavel, 0.24, 0.34, 6.2, 10, C.walnutDark, 0, 0.0, 3.1, true);
  gHandle.rotation.x = Math.PI / 2;
  dossierGrp.add(gavel);
  // Brass fountain pen diagonally across upper-right edge
  const pen = cyl(dossierGrp, 0.16, 0.18, 6.4, 10, C.brass, 6.8, 0.18, -3.5, true);
  pen.rotation.x = Math.PI / 2;
  pen.rotation.z = -0.35;

  // ---------- Vignette 2: Open Leather-Bound Temple Ledger Book + Brass Magnifying Glass
  const ledgerGrp = new T.Group();
  ledgerGrp.visible = false;
  root.add(ledgerGrp);
  // Leather cover boards + stitched spine
  box(ledgerGrp, 9.2, 0.32, 13.8, C.leather, -4.8, 0.16, 0, true);
  box(ledgerGrp, 9.2, 0.32, 13.8, C.leather, 4.8, 0.16, 0, true);
  box(ledgerGrp, 1.2, 0.48, 14.0, C.walnutDark, 0, 0.24, 0, true);
  // Brass corner protectors
  for (const sx of [-9.0, 9.0]) for (const sz of [-6.5, 6.5]) {
    box(ledgerGrp, 0.85, 0.40, 0.85, C.brass, sx, 0.20, sz, false);
  }
  // Stacked page block thickness
  box(ledgerGrp, 8.6, 0.48, 13.0, C.paperEdge, -4.5, 0.56, 0, false);
  box(ledgerGrp, 8.6, 0.48, 13.0, C.paperEdge, 4.5, 0.56, 0, false);
  // Gently curved left & right arched pages
  const leftPage = new T.Mesh(
    makeCurvedPageGeo(8.5, 12.8, false),
    new T.MeshStandardMaterial({ map: makePaperTexture("ledger_left", "half"), roughness: 0.90 })
  );
  leftPage.position.set(-4.35, 0.82, 0);
  ledgerGrp.add(leftPage);
  const rightPage = new T.Mesh(
    makeCurvedPageGeo(8.5, 12.8, true),
    new T.MeshStandardMaterial({ map: makePaperTexture("ledger_right", "half"), roughness: 0.90 })
  );
  rightPage.position.set(4.35, 0.82, 0);
  ledgerGrp.add(rightPage);

  // Brass magnifying glass resting naturally across the right ledger page
  const mag = new T.Group();
  mag.position.set(5.4, 1.48, 2.8);
  mag.rotation.y = -0.65;
  const magRing = new T.Mesh(new T.TorusGeometry(1.75, 0.16, 10, 26), C.brass);
  magRing.rotation.x = Math.PI / 2;
  mag.add(magRing);
  const lens = new T.Mesh(new T.CylinderGeometry(1.65, 1.65, 0.12, 24), C.glassLens);
  mag.add(lens);
  const magHandle = cyl(mag, 0.22, 0.30, 4.2, 10, C.walnut, 0, 0.05, 3.6, true);
  magHandle.rotation.x = Math.PI / 2;
  ledgerGrp.add(mag);

  // ---------- Vignette 3: Folded Broadsheet Newspaper + Brass Reading Spectacles + Tumbler
  const newsGrp = new T.Group();
  newsGrp.visible = false;
  root.add(newsGrp);
  // Lower folded newsprint stack
  box(newsGrp, 12.0, 0.36, 14.8, C.paperEdge, 0, 0.18, 0, true).rotation.y = -0.06;
  const newsSheet = new T.Mesh(
    new T.PlaneGeometry(11.6, 14.4),
    new T.MeshStandardMaterial({ map: makePaperTexture("newspaper"), roughness: 0.94 })
  );
  newsSheet.rotation.x = -Math.PI / 2;
  newsSheet.rotation.z = -0.06;
  newsSheet.position.set(0, 0.39, 0);
  newsGrp.add(newsSheet);
  // Brass reading spectacles resting near corner
  const specs = new T.Group();
  specs.position.set(-7.6, 0.22, -2.5);
  specs.rotation.y = 0.42;
  for (const lx of [-1.05, 1.05]) {
    const rimS = new T.Mesh(new T.TorusGeometry(0.75, 0.08, 8, 18), C.brass);
    rimS.rotation.x = Math.PI / 2;
    rimS.position.x = lx;
    specs.add(rimS);
  }
  box(specs, 0.7, 0.09, 0.09, C.brass, 0, 0, -0.1, false);
  newsGrp.add(specs);
  // Small turned brass desk tumbler
  cyl(newsGrp, 0.95, 0.78, 2.2, 16, C.brassDark, 8.2, 1.1, -4.4, true);

  return {
    root,
    setDoc(id) {
      dossierGrp.visible = id === "sc_order";
      ledgerGrp.visible = id === "auditor_report" || id === "registers";
      newsGrp.visible = id === "newspaper";
    },
    update(t) {
      // Gentle breathing of the warm brass desk lamp
      lamp.intensity = 256 + Math.sin(t * 1.15) * 10;
    },
    setVisible(v) {
      root.visible = v;
    },
  };
}
