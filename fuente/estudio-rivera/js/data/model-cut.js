// Geometría de la casa en planta, sin Three.js: la comparten el plano SVG y el visor 3D.
// Caja: [x0, x1, n0, n1, z0, z1] en coordenadas del proyecto (metros).

/** Divide un muro en piezas sólidas alrededor de sus huecos. */
export function wallPieces(wall) {
  const [x0, x1, n0, n1] = wall.rect;
  const [z0, z1] = wall.z;
  const alongX = x1 - x0 >= n1 - n0;
  const [a0, a1] = alongX ? [x0, x1] : [n0, n1];
  const openings = [...(wall.openings || [])].sort((p, q) => p.span[0] - q.span[0]);
  const segs = [];
  let cursor = a0;
  for (const op of openings) {
    if (op.span[0] > cursor) segs.push([cursor, op.span[0], z0, z1]);
    if (op.z[0] > z0) segs.push([op.span[0], op.span[1], z0, op.z[0]]);
    if (op.z[1] < z1) segs.push([op.span[0], op.span[1], op.z[1], z1]);
    cursor = op.span[1];
  }
  if (cursor < a1) segs.push([cursor, a1, z0, z1]);
  return segs.map(([s0, s1, zz0, zz1]) => (alongX ? [s0, s1, n0, n1, zz0, zz1] : [x0, x1, s0, s1, zz0, zz1]));
}

/** Marco, cristal u hoja de un hueco: [{ material, boxes, role }] (role: frame, glass, leaf o handle). */
export function openingBoxes(wall, op) {
  const [x0, x1, n0, n1] = wall.rect;
  const alongX = x1 - x0 >= n1 - n0;
  const [t0, t1] = alongX ? [n0, n1] : [x0, x1];
  const tm = (t0 + t1) / 2;
  const B = (s0, s1, a, b, z0, z1) => (alongX ? [s0, s1, a, b, z0, z1] : [a, b, s0, s1, z0, z1]);
  const [s0, s1] = op.span;
  const [z0, z1] = op.z;
  const outward = { s: -1, w: -1, n: 1, e: 1 }[wall.outside] || 1;
  const face = outward < 0 ? t0 : t1;
  const parts = [];

  if (op.kind === 'window' || op.kind === 'slider') {
    const fw = op.kind === 'slider' ? 0.06 : 0.05;
    const fd = [tm - 0.045, tm + 0.045];
    const frame = [
      B(s0, s0 + fw, fd[0], fd[1], z0, z1),
      B(s1 - fw, s1, fd[0], fd[1], z0, z1),
      B(s0, s1, fd[0], fd[1], z1 - fw, z1),
      B(s0, s1, fd[0], fd[1], z0, z0 + fw),
    ];
    const panels = op.kind === 'slider' ? op.panels || 2 : (op.mullions || 0) + 1;
    const pw = (s1 - s0) / panels;
    for (let i = 1; i < panels; i++) {
      const s = s0 + i * pw;
      frame.push(B(s - fw / 2, s + fw / 2, fd[0], fd[1], z0, z1));
    }
    const glass = [];
    for (let i = 0; i < panels; i++) {
      const a = s0 + i * pw + (i === 0 ? fw : fw / 2);
      const b = s0 + (i + 1) * pw - (i === panels - 1 ? fw : fw / 2);
      const off = op.kind === 'slider' ? (i % 2 ? 0.018 : -0.018) : 0;
      glass.push(B(a, b, tm - 0.008 + off, tm + 0.008 + off, z0 + fw, z1 - fw));
    }
    if (op.frame === 'projecting') {
      const c = 0.07;
      const depth = 0.34;
      const pr = outward > 0 ? [face, face + depth] : [face - depth, face];
      frame.push(B(s0 - c, s1 + c, pr[0], pr[1], z1, z1 + c));
      frame.push(B(s0 - c, s0, pr[0], pr[1], z0, z1));
      frame.push(B(s1, s1 + c, pr[0], pr[1], z0, z1));
      if (z0 > wall.z[0] + 0.01) frame.push(B(s0 - c, s1 + c, pr[0], pr[1], z0 - c, z0));
    }
    parts.push({ material: 'perfileria', boxes: frame, role: 'frame' });
    parts.push({ material: op.glass === 'frosted' ? 'cristalEsmerilado' : 'cristal', boxes: glass, role: 'glass' });
  } else if (op.kind === 'door') {
    const fw = 0.04;
    const fd = [t0 - 0.01, t1 + 0.01];
    parts.push({ material: 'maderaClara', boxes: [B(s0, s0 + fw, fd[0], fd[1], z0, z1), B(s1 - fw, s1, fd[0], fd[1], z0, z1), B(s0, s1, fd[0], fd[1], z1 - fw, z1)], role: 'frame' });
    parts.push({ material: 'laca', boxes: [B(s0 + fw, s1 - fw, tm - 0.02, tm + 0.02, z0 + 0.01, z1 - fw)], role: 'leaf' });
  } else if (op.kind === 'pivot') {
    const fw = 0.06;
    const fd = [tm - 0.05, tm + 0.05];
    parts.push({ material: 'perfileria', boxes: [B(s0, s0 + fw, fd[0], fd[1], z0, z1), B(s1 - fw, s1, fd[0], fd[1], z0, z1), B(s0, s1, fd[0], fd[1], z1 - fw, z1)], role: 'frame' });
    parts.push({ material: 'madera', boxes: [B(s0 + fw, s1 - fw, tm - 0.035, tm + 0.035, z0 + 0.01, z1 - fw)], role: 'leaf' });
    const h = s1 - fw - 0.16;
    const hp = outward > 0 ? [tm + 0.035, tm + 0.1] : [tm - 0.1, tm - 0.035];
    parts.push({ material: 'perfileria', boxes: [B(h - 0.025, h + 0.025, hp[0], hp[1], z0 + 0.55, z0 + 1.95)], role: 'leaf' });
  }
  return parts;
}

/** Área interior de un recinto con rectángulo (m², un decimal); null si es un espacio abierto. */
export function roomArea(room) {
  if (!room.rect) return null;
  const [x0, x1, n0, n1] = room.rect;
  return (Math.round((x1 - x0) * (n1 - n0) * 10) / 10).toFixed(1);
}

/** Cajas de una pieza compuesta, con su material. */
export function partBoxes(p) {
  return (p.meshes || [{ material: p.material, boxes: p.boxes }]).flatMap((m) => m.boxes.map((box) => ({ box, material: m.material })));
}

// ¿La caja b cubre en planta a la caja a?
const covers = (b, a) => b[0] <= a[0] + 1e-6 && b[1] >= a[1] - 1e-6 && b[2] <= a[2] + 1e-6 && b[3] >= a[3] - 1e-6;

/**
 * Huella de un mueble vista desde arriba: rectángulos [x0, x1, n0, n1] ordenados de abajo hacia arriba.
 * Se descartan cajas por encima del plano de corte (cuadros altos, espejos, alacenas superiores)
 * y cajas ocultas bajo otra más alta (patas bajo una cubierta, repisas, etc.).
 */
export function furnitureFootprint(p, cutZ = Infinity) {
  const boxes = partBoxes(p).filter(({ box, material }) => material !== 'cristal' && material !== 'luzCalida' && box[4] < cutZ - 0.05);
  const visible = boxes.filter(({ box }, i) => !boxes.some(({ box: other }, j) => j !== i && other[5] > box[5] + 1e-6 && covers(other, box)));
  return visible.sort((a, b) => a.box[5] - b.box[5]).map(({ box, material }) => ({ rect: box.slice(0, 4), top: box[5], material }));
}

/** Arco de giro de una puerta en planta: bisagra, hoja abierta y arco (polilínea). */
export function doorSwing(wall, op) {
  if (!op.swing) return null;
  const [x0, x1, n0, n1] = wall.rect;
  const alongX = x1 - x0 >= n1 - n0;
  const width = op.span[1] - op.span[0];
  const hingeS = op.span[op.swing.hinge ? 1 : 0];
  const freeS = op.span[op.swing.hinge ? 0 : 1];
  // la puerta abre hacia el lado indicado: su hoja queda perpendicular al muro, desde la cara de ese lado
  const sign = op.swing.toward === 'n' || op.swing.toward === 'e' ? 1 : -1;
  const face = alongX ? (sign > 0 ? n1 : n0) : sign > 0 ? x1 : x0;
  const P = (s, t) => (alongX ? [s, t] : [t, s]); // (a lo largo del muro, a través) → [x, n]
  const hinge = P(hingeS, face);
  const leafEnd = P(hingeS, face + sign * width);
  // arco de la hoja: del extremo libre (puerta cerrada) a la hoja abierta
  const arc = [];
  const along = Math.sign(freeS - hingeS);
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * (Math.PI / 2);
    arc.push(P(hingeS + Math.cos(a) * along * width, face + Math.sin(a) * sign * width));
  }
  return { hinge, leafEnd, arc, width };
}

/**
 * Corte horizontal de una planta a la altura z (en metros):
 * muros y columnas cortados, huecos, muebles y escalera.
 */
export function planCut(model, level, z) {
  const walls = model.walls.filter((w) => w.level === level);
  const poche = [];
  for (const w of walls) for (const b of wallPieces(w)) if (b[4] < z && b[5] > z) poche.push(b.slice(0, 4));
  for (const p of model.parts) {
    if (p.level !== level || p.layer !== 'estructura' || !p.vertical) continue;
    for (const { box } of partBoxes(p)) if (box[4] < z && box[5] > z) poche.push(box.slice(0, 4));
  }

  const openings = [];
  for (const w of walls) {
    const [x0, x1, n0, n1] = w.rect;
    const alongX = x1 - x0 >= n1 - n0;
    for (const op of w.openings || []) {
      const cut = op.z[0] < z && op.z[1] > z;
      const rect = alongX ? [op.span[0], op.span[1], n0, n1] : [x0, x1, op.span[0], op.span[1]];
      openings.push({ id: op.id, name: op.name, kind: op.kind, cut, alongX, rect, panels: op.panels, swing: doorSwing(w, op) });
    }
  }

  const furniture = model.parts
    .filter((p) => p.level === level && p.layer === 'mobiliario' && !p.planHide)
    .map((p) => ({ id: p.id, name: p.name, rects: furnitureFootprint(p, z) }))
    .filter((f) => f.rects.length > 0);

  let stair = null;
  const s = model.stair;
  if (s && s.level === level) {
    const r = (s.z[1] - s.z[0]) / s.risers;
    const treads = [];
    for (let i = 0; i < s.risers; i++) treads.push({ n: s.n0 + i * s.going, below: s.z[0] + (i + 1) * r < z });
    const cutN = s.n0 + ((z - s.z[0]) / r) * s.going;
    stair = { x: s.x, n: [s.n0, s.n0 + (s.risers - 1) * s.going], treads, cutN };
  }

  return { poche, openings, furniture, stair };
}
