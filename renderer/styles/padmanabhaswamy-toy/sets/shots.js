// Version 3 — Native Mobile 9:16 Showcase Storyboard (156.42 s, 29 shots).
// ZERO repeated outer angles. Every vault room pulled back to show full room borders,
// stepped pillars, overhead rafters, flagstones & complete doors natively in 1080x1920.

export const DUR = 156.42;

const CW = 107.5;
const CD = 78.5;

export const SHOTS = [
  // ---- Unit 01: Hook (0.00 – 12.19 s) ----
  {
    id: "S01", title: "East street & Dravidian Gopuram",
    start: 0.00, end: 2.80, set: "ext_day", register: "DOCUMENTED",
    cam: { type: "orbit", target: [CW, 37, 0], yaw: 0, elev: -3.5, halfH: 50, push: 0.05, drift: 1.2 },
  },
  {
    id: "S02", title: "West compound & six-vault cutaway",
    start: 2.80, end: 7.30, set: "ext_cutaway", register: "RECONSTRUCTION",
    cam: { type: "orbit", target: [8, -11, -8], yaw: 180, elev: 29, halfH: 122, push: 0.04, drift: 1.4 },
  },
  {
    id: "S03", title: "Vault 6 sealed iron door cutaway",
    start: 7.30, end: 12.19, set: "ext_cutaway", register: "RECONSTRUCTION",
    cam: { type: "orbit", target: [-98, -10, 32], yaw: 180, elev: 24, halfH: 20, push: 0.05, drift: 1.6 },
  },

  // ---- Unit 02: Temple (12.19 – 30.94 s) ----
  {
    id: "S04", title: "South-West fort panorama",
    start: 12.19, end: 17.80, set: "ext_day", register: "DOCUMENTED",
    cam: { type: "orbit", target: [16, 12, -10], yaw: 132, elev: 32, halfH: 118, push: 0.05, drift: 2.8 },
  },
  {
    id: "S05", title: "Sanctum: Anantha Padmanabha (d01)",
    start: 17.80, end: 25.10, set: "sanctum", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [0, 8.7, 17.2], toPos: [0.35, 8.5, 14.8],
      fromLook: [0, 8.8, -5.2], toLook: [0, 8.8, -5.2],
      fov: 42,
    },
  },
  {
    id: "S06", title: "Six chambers plan around sanctum",
    start: 25.10, end: 30.94, set: "ext_plan", register: "RECONSTRUCTION",
    cam: { type: "orbit", target: [0, 4, 0], yaw: 180, elev: 50, halfH: 102, push: 0.04, drift: 2.2 },
  },

  // ---- Unit 03: Court Order (30.94 – 48.00 s) ----
  {
    id: "S07", title: "Pillared Mandapa corridor (i01)",
    start: 30.94, end: 36.80, set: "mandapa", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [0, 6.2, 23.0], toPos: [0, 5.8, 12.0],
      fromLook: [0, 6.4, -26.0], toLook: [0, 6.2, -26.0],
      fov: 48,
    },
  },
  {
    id: "S08", title: "Supreme Court legal dossier (2011)",
    start: 36.80, end: 43.20, set: "doc", docId: "sc_order", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [-1.4, 23.5, 10.2], toPos: [0.4, 21.0, 5.8],
      fromLook: [-0.2, 0.5, 0.8], toLook: [0.1, 0.5, -0.4],
      fov: 50,
    },
  },
  {
    id: "S09", title: "South Nada tiered gateway (i02)",
    start: 43.20, end: 48.00, set: "ext_day", register: "DOCUMENTED",
    cam: { type: "orbit", target: [0, 12, CD], yaw: 90, elev: 6, halfH: 30, push: 0.06, drift: 2.2 },
  },

  // ---- Unit 04: Hidden Room / Chamber A (48.00 – 69.38 s) ----
  {
    id: "S10", title: "Chamber A stone slab lifted (long view)",
    start: 48.00, end: 54.50, set: "vaultA", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [0, 9.2, 27.5], toPos: [0, 8.4, 23.5],
      fromLook: [0, 2.8, -2.5], toLook: [0, 1.6, -2.0],
      fov: 54,
    },
  },
  {
    id: "S11", title: "Descending stairs to lower chamber",
    start: 54.50, end: 59.00, set: "vaultA", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [0, 5.4, 5.4], toPos: [0, -2.4, -1.0],
      fromLook: [0, -9.2, -5.8], toLook: [0, -15.8, -12.8],
      fov: 52,
    },
  },
  {
    id: "S12", title: "Chamber A: 1,000+ chains (full room)",
    start: 59.00, end: 64.20, set: "vaultA", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [-12.0, -10.4, -3.5], toPos: [-12.0, -11.0, -7.2],
      fromLook: [-12.0, -11.4, -24.5], toLook: [-12.0, -11.6, -24.5],
      fov: 54,
    },
  },
  {
    id: "S13", title: "Chamber A: 3 crowns, idol & coins",
    start: 64.20, end: 69.38, set: "vaultA", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [12.0, -10.8, -3.5], toPos: [12.0, -11.8, -7.5],
      fromLook: [12.0, -13.4, -25.8], toLook: [12.0, -13.8, -26.2],
      fov: 54,
    },
  },

  // ---- Unit 05: Other Chambers (69.38 – 82.95 s) ----
  {
    id: "S14", title: "Ritual vessels doorway & steps (full room)",
    start: 69.38, end: 76.20, set: "otherVaults", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [-7.0, 5.4, 19.2], toPos: [-7.0, 4.8, 15.2],
      fromLook: [-7.0, 2.4, -3.5], toLook: [-7.0, 2.2, -3.8],
      fov: 52,
    },
  },
  {
    id: "S15", title: "Chamber C gold pots (full room)",
    start: 76.20, end: 82.95, set: "otherVaults", register: "RECONSTRUCTION",
    cam: {
      type: "dolly",
      fromPos: [9.0, 5.8, 18.2], toPos: [9.0, 5.0, 14.8],
      fromLook: [9.0, 2.8, -4.2], toLook: [9.0, 2.7, -4.5],
      fov: 52,
    },
  },

  // ---- Unit 06: Iron Door / Chamber B (82.95 – 98.31 s) ----
  {
    id: "S16", title: "Chamber B narrow carved door opening",
    start: 82.95, end: 89.20, set: "vaultB", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [0, 5.2, 30.0], toPos: [0, 4.6, 16.5],
      fromLook: [0, 4.2, 11.5], toLook: [0, 3.6, -2.0],
      fov: 52,
    },
  },
  {
    id: "S17", title: "Silver room full circular orbit",
    start: 89.20, end: 93.80, set: "vaultB", register: "DOCUMENTED",
    cam: {
      type: "room_sweep",
      center: [0, 6.2, -2.0],
      camRadius: 9.4,
      lookRadius: 1.5,
      yawStart: 0,
      yawEnd: -360,
      lookY: 2.0,
      fov: 56,
    },
  },
  {
    id: "S18", title: "Narrow forged iron door (full wall)",
    start: 93.80, end: 98.31, set: "vaultB", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [0, 4.6, 3.6], toPos: [0, 4.2, 0.2],
      fromLook: [0, 3.8, -15.5], toLook: [0, 3.7, -15.5],
      fov: 54,
    },
  },

  // ---- Unit 07: Register & Royal Family (98.31 – 120.33 s) ----
  {
    id: "S19", title: "Auditor Vinod Rai ledger book",
    start: 98.31, end: 105.00, set: "doc", docId: "auditor_report", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [-4.6, 19.6, 10.6], toPos: [-3.8, 17.6, 6.2],
      fromLook: [-4.2, 1.0, 0.4], toLook: [-4.2, 1.0, -0.8],
      fov: 50,
    },
  },
  {
    id: "S20", title: "Temple registers (1990–2002)",
    start: 105.00, end: 111.50, set: "doc", docId: "registers", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [4.6, 19.8, 10.8], toPos: [4.0, 17.6, 6.4],
      fromLook: [4.3, 1.0, 0.6], toLook: [4.3, 1.0, -0.6],
      fov: 50,
    },
  },
  {
    id: "S21", title: "Chamber B cutaway: outer 7× vs inner",
    start: 111.50, end: 116.20, set: "vaultBSplit", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [0, 26.0, 28.0], toPos: [0, 23.8, 25.0],
      fromLook: [0, 1.0, -1.8], toLook: [0, 1.2, -2.5],
      fov: 56,
    },
  },
  {
    id: "S22", title: "Two conflicting accounts side by side",
    start: 116.20, end: 120.33, set: "vaultBSplit", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [-3.2, 23.8, 25.0], toPos: [3.2, 23.8, 25.0],
      fromLook: [0, 1.2, -2.5], toLook: [0, 1.2, -2.5],
      fov: 56,
    },
  },

  // ---- Unit 08: Stories & Legends (120.33 – 130.70 s) ----
  {
    id: "S23", title: "3D Serpent Door cavern (artist impression)",
    start: 120.33, end: 125.60, set: "serpentDoor", register: "LEGEND · ARTIST IMPRESSION",
    cam: {
      type: "dolly",
      fromPos: [0, 5.8, 18.0], toPos: [0, 5.8, 14.0],
      fromLook: [0, 5.8, -3.8], toLook: [0, 6.0, -3.8],
      fov: 50,
    },
  },
  {
    id: "S24", title: "Legend: snakes & danger claims",
    start: 125.60, end: 130.70, set: "serpentDoor", register: "LEGEND · ARTIST IMPRESSION",
    cam: {
      type: "dolly",
      fromPos: [-3.8, 6.4, 13.6], toPos: [3.8, 5.8, 12.8],
      fromLook: [0, 6.4, -3.4], toLook: [0, 6.4, -3.4],
      fov: 48,
    },
  },

  // ---- Unit 09: Question (130.70 – 135.37 s) ----
  {
    id: "S25", title: "Padmatheertha tank at dawn (s07)",
    start: 130.70, end: 135.37, set: "ext_dawn", register: "DOCUMENTED",
    cam: { type: "orbit", target: [130, 26, -16], yaw: -32, elev: 9, halfH: 66, push: 0.04, drift: 2.0 },
  },

  // ---- Unit 10: Estimate & Decision (135.37 – 147.91 s) ----
  {
    id: "S26", title: "Newspaper estimate: ₹1 lakh crore",
    start: 135.37, end: 142.10, set: "doc", docId: "newspaper", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [-1.0, 23.2, 10.0], toPos: [0.5, 21.0, 5.8],
      fromLook: [0, 0.4, 0.8], toLook: [0, 0.4, -0.4],
      fov: 50,
    },
  },
  {
    id: "S27", title: "High North-East compound panorama",
    start: 142.10, end: 147.91, set: "ext_day", register: "DOCUMENTED",
    cam: { type: "orbit", target: [64, 18, -16], yaw: -54, elev: 36, halfH: 108, push: 0.05, drift: 2.4 },
  },

  // ---- Unit 11: Close (147.91 – 156.42 s) ----
  {
    id: "S28", title: "Chamber B iron door (slow pull-back)",
    start: 147.91, end: 152.10, set: "vaultB", register: "DOCUMENTED",
    cam: {
      type: "dolly",
      fromPos: [0, 4.4, 2.5], toPos: [0, 5.2, 16.5],
      fromLook: [0, 4.0, -15.5], toLook: [0, 4.0, -15.5],
      fov: 52,
    },
  },
  {
    id: "S29", title: "Temple lit gold over night tank (i05)",
    start: 152.10, end: 156.42, set: "ext_night", register: "DOCUMENTED",
    cam: { type: "orbit", target: [130, 28, -14], yaw: -30, elev: 8, halfH: 68, push: -0.04, drift: 1.6 },
  },
];

export const CAPTIONS = [
  { from: 0.10, to: 2.72, text: "తిరువనంతపురంలో ఒక గుడి ఉంది." },
  { from: 2.85, to: 4.70, text: "నేల కింద ఆరు గదులు." },
  { from: 4.78, to: 6.72, text: "ఐదు తెరిచి లెక్కపెట్టారు." },
  { from: 6.80, to: 10.25, text: "ఆరోది ఎప్పుడూ తెరవలేదు అని జనం చెప్పుకుంటారు." },
  { from: 10.35, to: 12.10, text: "అది నిజమా?" },
  { from: 12.25, to: 15.10, text: "పేరు శ్రీ పద్మనాభస్వామి గుడి." },
  { from: 15.20, to: 17.70, text: "పాత కోట గోడల లోపల, ఊరి మధ్యలో." },
  { from: 17.90, to: 21.30, text: "ఇక్కడ దేవుడు ఆదిశేషుడి మీద పడుకున్న విష్ణువు." },
  { from: 21.40, to: 23.30, text: "విగ్రహం పద్దెనిమిది అడుగులు." },
  { from: 23.40, to: 25.05, text: "మూడు ద్వారాల నుంచి దర్శనం." },
  { from: 25.15, to: 30.80, text: "గర్భగుడి చుట్టూ, దాని లోపలా, నేల కిందా ఆ ఆరు గదులు." },
  { from: 31.05, to: 36.70, text: "2011లో ఈ గుడి నిర్వహణ వివాదం కోర్టుకు వెళ్లింది." },
  { from: 36.90, to: 39.20, text: "సుప్రీంకోర్టు ఒక ఆదేశం ఇచ్చింది." },
  { from: 39.30, to: 43.10, text: "గదులు తెరవండి, లెక్కపెట్టండి, మళ్లీ మూసేయండి." },
  { from: 43.30, to: 47.85, text: "దోచుకోవడానికి కాదు. లెక్క రాసుకోవడానికి." },
  { from: 48.10, to: 50.60, text: "జూన్ 30, 2011." },
  { from: 50.70, to: 54.40, text: "A గదిలో మొదట చూసినప్పుడు దాదాపు ఖాళీ." },
  { from: 54.60, to: 58.90, text: "తర్వాత నేల రాతి పలక ఎత్తారు. కింద మెట్లు, ఇంకో గది." },
  { from: 59.10, to: 64.10, text: "1,000కి పైగా బంగారు గొలుసులు, మూడు కిరీటాలు," },
  { from: 64.30, to: 67.20, text: "బంగారు విగ్రహం, నాణేల సంచులు." },
  { from: 67.30, to: 69.25, text: "ఇది కోర్టు కమిటీ రాసిన లెక్క." },
  { from: 69.50, to: 72.10, text: "మిగిలిన గదుల్లో పెద్ద కథలు లేవు." },
  { from: 72.20, to: 76.10, text: "పూజకు కావాల్సిన పాత్రలు, దీపాలు, కిరీటాలు." },
  { from: 76.30, to: 80.50, text: "C గదిలో బంగారు కుండలు ఉన్నాయని ఒక నివేదిక చెప్పింది." },
  { from: 80.60, to: 82.85, text: "ఆ లెక్క కూడా అధికారికం కాదు." },
  { from: 83.05, to: 86.10, text: "B గది నైరుతి మూల. జూన్ 29న బయటి తలుపు తెరిచారు." },
  { from: 86.20, to: 91.50, text: "లోపల వెండి పాత్రలు." },
  { from: 91.60, to: 95.80, text: "ఆ తర్వాత మందపాటి ఇనుప తలుపు. దాన్ని దాటలేకపోయారు." },
  { from: 95.90, to: 98.20, text: "ఆ నివేదిక అక్కడితో ఆగిపోయింది." },
  { from: 98.40, to: 101.60, text: "కానీ ఈ గది మీద ఒక విషయం బయటకు వచ్చింది." },
  { from: 101.70, to: 104.90, text: "ఆడిటర్ వినోద్ రాయ్ గుడి రిజిస్టర్లు చూసి చెప్పారు." },
  { from: 105.10, to: 111.40, text: "1990 నుంచి 2002 వరకు B బయటి తలుపు కనీసం 7 సార్లు తెరిచారు." },
  { from: 111.60, to: 116.10, text: "రాజకుటుంబం చెప్పేది: బయటి గది మాత్రమే తెరిచాం," },
  { from: 116.30, to: 120.20, text: "లోపలి గది ఎప్పుడూ తెరవలేదు. ఇద్దరూ తమదే నిజమని చెప్తున్నారు." },
  { from: 120.45, to: 123.00, text: "ఈ గది గురించి కథలూ ఉన్నాయి." },
  { from: 123.10, to: 127.80, text: "పాములు కాపలా ఉన్నాయని, తెరిస్తే ప్రమాదం అని కొందరంటారు." },
  { from: 127.90, to: 130.55, text: "అవి నిజమా కాదా అని నేను చెప్పను." },
  { from: 130.80, to: 135.25, text: "మరి నిజం ఏంటి? రెండూ మీ ముందు పెడుతున్నాను. కాలమే చెబుతుంది." },
  { from: 135.50, to: 139.20, text: "మీరు విన్న లక్ష కోట్లు వార్తాపత్రికల అంచనా." },
  { from: 139.30, to: 142.00, text: "అధికారిక విలువ ఇంతవరకూ రాలేదు." },
  { from: 142.20, to: 147.80, text: "ఈ గది తెరవాలా వద్దా అనేది గుడి కమిటీల చేతుల్లో. నిర్ణయం లేదు." },
  { from: 148.05, to: 152.00, text: "B లో ఏముందో నమోదు లేదు. మిగతాది ప్రజలు చెప్పుకునే మాటలు." },
  { from: 152.20, to: 156.25, text: "నిజం తెలిసే రోజు వరకు, ఇంతే." },
];

export function shotAt(t) {
  for (const s of SHOTS) if (t >= s.start && t < s.end) return s;
  return SHOTS[SHOTS.length - 1];
}
