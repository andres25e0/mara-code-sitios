// Recorrido en primera persona estilo videojuego para cualquier proyecto del visor 3D.
// Incluye colisiones sólidas con muros, barandales y TODO el mobiliario, además de
// interacción directa ([E] o clic) con sillones, sofás, sillas, camas, lámparas, espejos y agua.
// Coordenadas del proyecto (metros): X = este, N = norte, Z = elevación.
// En Three.js: x = X, y = Z, z = −N.
import * as THREE from 'three';
import { wallPieces, partBoxes } from '../data/model-cut.js';
import { terrainLevelAt } from '../data/casa-umbral.js';

const deg = THREE.MathUtils.degToRad;
const clamp = (v, lo, hi) => Math.min(Math.max(v, lo), hi);

function pointInPoly(x, n, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], ni = poly[i][1];
    const xj = poly[j][0], nj = poly[j][1];
    if (ni > n !== nj > n && x < ((xj - xi) * (n - ni)) / (nj - ni + 1e-12) + xi) inside = !inside;
  }
  return inside;
}

function pointInSlab(x, n, slab) {
  if (!pointInPoly(x, n, slab.outline)) return false;
  for (const hole of slab.holes || []) if (pointInPoly(x, n, hole)) return false;
  return true;
}

function boundsOfBoxes(boxes) {
  let x0 = Infinity, x1 = -Infinity, n0 = Infinity, n1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  for (const b of boxes) {
    if (b[0] < x0) x0 = b[0];
    if (b[1] > x1) x1 = b[1];
    if (b[2] < n0) n0 = b[2];
    if (b[3] > n1) n1 = b[3];
    if (b[4] < z0) z0 = b[4];
    if (b[5] > z1) z1 = b[5];
  }
  return [x0, x1, n0, n1, z0, z1];
}

/** Genera la lista de objetos interactivos (asientos, camas, lámparas, espejos, agua y muebles) del modelo. */
function buildInteractables(project) {
  const { model } = project;
  const items = [];
  const floorOf = (level) => (level === 'pa' && model.plan?.pa ? model.plan.pa.floor : model.plan?.pb?.floor ?? project.levels.groundFloor);

  for (const p of model.parts || []) {
    const id = p.id;
    const name = p.name || id;
    const floorZ = floorOf(p.level);

    // 1. Espejos reales (dentro de piezas decorativas o muebles de baño)
    const meshes = p.meshes || [{ material: p.material, boxes: p.boxes }];
    meshes.forEach((m, idx) => {
      if (!m.mirror) return;
      const mr = m.mirror;
      const cx = mr.wallAxis === 'x' ? (mr.span[0] + mr.span[1]) / 2 : mr.pos + mr.outDir * 0.06;
      const cn = mr.wallAxis === 'x' ? mr.pos + mr.outDir * 0.06 : (mr.span[0] + mr.span[1]) / 2;
      const cz = (mr.z[0] + mr.z[1]) / 2;
      items.push({
        id: `${id}-espejo-${idx}`,
        type: 'mirror',
        priority: 3,
        name: 'Espejo',
        verb: 'Saludar en el espejo',
        pos: [cx, cn, cz],
        maxDist: 2.8,
        mirror: mr,
      });
    });

    // 2. Luminarias arquitectónicas (encender / apagar individualmente)
    if (p.layer === 'iluminacion') {
      const boxes = partBoxes(p).map((x) => x.box);
      if (!boxes.length) continue;
      const b = boundsOfBoxes(boxes);
      items.push({
        id,
        type: 'lamp',
        priority: 3,
        lightId: `${id}-luz`,
        name,
        verb: `Encender ${name}`,
        pos: [(b[0] + b[1]) / 2, (b[2] + b[3]) / 2, (b[4] + b[5]) / 2],
        maxDist: 3.4,
      });
      continue;
    }

    if (p.layer !== 'mobiliario' || id.includes('tapete')) continue;

    const solidBoxes = partBoxes(p)
      .filter(({ material, box }) => material !== 'cristal' && material !== 'espejo' && !String(material).startsWith('arte') && box[4] < floorZ + 1.15)
      .map((x) => x.box);
    if (!solidBoxes.length) continue;
    const b = boundsOfBoxes(solidBoxes);
    const cx = (b[0] + b[1]) / 2;
    const cn = (b[2] + b[3]) / 2;

    // 3. Camas (recostarse)
    if (id.includes('cama')) {
      items.push({
        id,
        type: 'lie',
        priority: 3,
        name,
        verb: `Descansar en ${name}`,
        pos: [cx, cn, floorZ + 0.55],
        seatPos: [cx, cn, floorZ + 0.54],
        maxDist: 2.8,
      });
      continue;
    }

    // 4. Sofás, sillones, sillas, bancos y salas de terraza/balcón (sentarse)
    if (/(sofa|sillon|sillas|bancos|terraza|balcon-lounge|decor-pa)/.test(id)) {
      // Seleccionar un asiento real individual (no el punto medio vacío entre dos sillones o sillas)
      const seatBoxes = partBoxes(p)
        .filter(({ material, box }) => (
          (material === 'tela' || material === 'telaOscura' || material === 'maderaClara' || material === 'parota')
          && box[5] <= floorZ + 0.85
          && (box[1] - box[0]) >= 0.32
          && (box[3] - box[2]) >= 0.32
        ))
        .map((x) => x.box);
      const picked = seatBoxes.length
        ? seatBoxes.sort((a, b2) => (b2[1] - b2[0]) * (b2[3] - b2[2]) - (a[1] - a[0]) * (a[3] - a[2]))[0]
        : b;
      const sx = (picked[0] + picked[1]) / 2;
      const sn = (picked[2] + picked[3]) / 2;
      const seatZ = id.includes('bancos') ? floorZ + 0.72 : Math.max(floorZ + 0.42, Math.min(picked[5], floorZ + 0.52));
      items.push({
        id,
        type: 'sit',
        priority: 3,
        name,
        verb: `Sentarse en ${name}`,
        pos: [sx, sn, seatZ + 0.25],
        seatPos: [sx, sn, seatZ],
        maxDist: 2.8,
      });
      continue;
    }

    // 5. Mesas de comedor, escritorios, cocinas, libreros, consolas, baños (sentarse en silla o inspeccionar)
    if (/(comedor|escritorio|mesa-taller|cocina|isla|librero|consola|credenza|trinchador|bano|closet|ropero|vestidor)/.test(id)) {
      // Si el comedor o escritorio incluye sillas propias (cajas de asiento ~0.36..0.52 m), permitir sentarse en una silla
      const chairSeats = /(comedor|escritorio|mesa-taller)/.test(id)
        ? partBoxes(p)
          .filter(({ box }) => box[4] >= floorZ + 0.36 && box[5] <= floorZ + 0.54 && (box[1] - box[0]) >= 0.34 && (box[3] - box[2]) >= 0.34 && (box[1] - box[0]) <= 0.65 && (box[3] - box[2]) <= 0.65)
          .map((x) => x.box)
        : [];
      const isSit = chairSeats.length > 0 || /(escritorio|mesa-taller)/.test(id);
      const seatBox = chairSeats[0];
      const seatPos = seatBox
        ? [(seatBox[0] + seatBox[1]) / 2, (seatBox[2] + seatBox[3]) / 2, seatBox[5]]
        : isSit
          ? [cx, cn - 0.55, floorZ + 0.45]
          : undefined;
      items.push({
        id,
        type: isSit ? 'sit' : 'inspect',
        priority: isSit ? 2 : 1,
        name,
        verb: isSit ? `Sentarse en ${name}` : `Inspeccionar ${name}`,
        pos: seatPos ? [seatPos[0], seatPos[1], floorZ + 0.75] : [cx, cn, floorZ + 0.85],
        seatPos,
        maxDist: 2.6,
      });
    }
  }

  // 6. Espejos y canales de agua (generar ondas interactivas)
  for (const [i, wf] of (project.waterFeatures || []).entries()) {
    items.push({
      id: `agua-${i}`,
      type: 'water',
      priority: 2,
      name: wf.name,
      verb: `Tocar ${wf.name.toLowerCase()}`,
      pos: [(wf.x[0] + wf.x[1]) / 2, (wf.n[0] + wf.n[1]) / 2, wf.level ?? 0.1],
      bounds: [wf.x[0], wf.x[1], wf.n[0], wf.n[1]],
      maxDist: 4.5,
    });
  }

  return items;
}

/** Construye los colisionadores sólidos (muros + TODO el mobiliario sólido) y superficies transitables. */
export function buildWalkWorld(project) {
  const { site, model } = project;
  const colliders = [];
  const opaque = []; // muros: lo que queda detrás de ellos no se puede usar
  const floorOf = (level) => (level === 'pa' && model.plan?.pa ? model.plan.pa.floor : model.plan?.pb?.floor ?? project.levels.groundFloor);

  // 1. Muros sólidos (puertas, pivotes, corredizos y vanos abiertos quedan transitables)
  for (const w of model.walls || []) {
    for (const b of wallPieces(w)) {
      colliders.push(b);
      opaque.push(b);
    }
    const [x0, x1, n0, n1] = w.rect;
    const alongX = x1 - x0 >= n1 - n0;
    for (const op of w.openings || []) {
      if (op.kind === 'window') {
        colliders.push(alongX ? [op.span[0], op.span[1], n0, n1, op.z[0], op.z[1]] : [x0, x1, op.span[0], op.span[1], op.z[0], op.z[1]]);
      }
    }
  }

  // 2. Columnas, celosías, barandales y TODO el mobiliario y lámparas de pie sólidos (sin tapetes ni cuadros altos)
  for (const p of model.parts || []) {
    if (p.layer === 'terreno' || p.layer === 'cimentacion' || p.overhead) continue;
    if (p.id.includes('tapete')) continue;

    const isArchBarrier =
      (p.layer === 'estructura' && p.vertical) ||
      p.layer === 'muros' ||
      p.material === 'barro' ||
      p.id.includes('barandal') ||
      p.id.includes('celosia');

    const isSolidFurniture = p.layer === 'mobiliario' || (p.layer === 'iluminacion' && !p.overhead);
    if (!isArchBarrier && !isSolidFurniture) continue;

    const floorZ = floorOf(p.level);
    for (const { box, material } of partBoxes(p)) {
      if (isSolidFurniture) {
        // Solo omitir piezas a ras de piso (< 14 cm, como charolas de regadera), cuadros/espejos en muro y piezas altas
        const minPlan = Math.min(box[1] - box[0], box[3] - box[2]);
        if (box[5] <= floorZ + 0.14) continue;
        if (material === 'espejo' || String(material).startsWith('arte')) continue;
        if (minPlan < 0.055 && box[4] > floorZ + 0.65) continue; // marcos de cuadros/espejos en muro
        if (box[4] > floorZ + 1.35) continue; // luminarias o repisas por encima de la cabeza
      }
      colliders.push(box);
    }
  }

  // 3. Cuerpos de agua (impiden caminar por encima del agua; el puente de basalto sigue siendo transitable)
  for (const p of model.parts || []) {
    if (p.id !== 'pt-espejo-agua' && p.id !== 'pl-canal-agua') continue;
    for (const { box, material } of partBoxes(p)) {
      if (material !== 'agua') continue;
      colliders.push([box[0], box[1], box[2], box[3], box[4] - 0.1, box[5] + 0.9]);
    }
  }

  // 4. Barda de calle (el claro de la puerta peatonal queda libre)
  if (project.streetWall) {
    const sw = project.streetWall;
    for (const [a, b] of sw.segments) colliders.push([a, b, sw.n[0], sw.n[1], -0.4, sw.height]);
  }

  // 5. Superficies de piso transitables (losas de PB, PA, terrazas, balcones)
  const floorSlabs = (model.slabs || [])
    .filter((s) => s.layer === 'estructura')
    .map((s) => ({
      outline: s.outline,
      holes: s.holes || [],
      top: s.finish ? s.finish.z[1] : s.z[1],
    }));

  const bridges = [];
  if (project.access?.walkway) {
    const w = project.access.walkway;
    const z0 = w.z0 ?? project.levels.street;
    const z1 = w.z1 ?? project.levels.groundFloor;
    bridges.push({
      x: w.x,
      n: w.n,
      heightAt: (n) => z0 + clamp((n - w.n[0]) / Math.max(w.n[1] - w.n[0], 0.1), 0, 1) * (z1 - z0),
    });
  }
  for (const p of model.parts || []) {
    if (p.id === 'pt-espejo-agua') {
      bridges.push({ x: [11.6, 14.4], n: [9.3, 13.6], heightAt: () => 0.34 });
      bridges.push({ x: [2.1, 4.1], n: [11.3, 13.6], heightAt: () => 0.28 });
      bridges.push({ x: [21.9, 23.9], n: [11.3, 13.6], heightAt: () => 0.28 });
    }
  }

  const stairs = [];
  if (model.stair) {
    const s = model.stair;
    const nEnd = s.n0 + (s.risers - 1) * s.going;
    stairs.push({
      x: [s.x[0] - 0.18, s.x[1] + 0.18],
      n: [s.n0 - 0.35, nEnd + 0.35],
      heightAt: (n) => s.z[0] + clamp((n - s.n0) / Math.max(nEnd - s.n0, 0.1), 0, 1) * (s.z[1] - s.z[0]),
    });
  }
  if (project.terrace?.stair) {
    const ts = project.terrace.stair;
    const top = project.terrace.level;
    const bot = ts.bottomLevel;
    stairs.push({
      x: [ts.x[0] - 0.15, ts.x[1] + 0.15],
      n: [ts.n[0] - 0.3, ts.n[1] + 0.3],
      heightAt: (n) => top + clamp((n - ts.n[0]) / Math.max(ts.n[1] - ts.n[0], 0.1), 0, 1) * (bot - top),
    });
  }

  const worldBounds = {
    xMin: -2.0,
    xMax: site.width + 2.0,
    nMin: site.street ? site.street.sidewalk[0] - 0.5 : -2.5,
    nMax: site.depth + 1.2,
  };

  function floorHeightAt(x, n, curFootY) {
    const maxStep = 0.68;
    for (const st of stairs) {
      if (x >= st.x[0] && x <= st.x[1] && n >= st.n[0] && n <= st.n[1]) {
        const y = st.heightAt(n);
        if (Math.abs(y - curFootY) <= 0.95) return y;
      }
    }
    let best = -Infinity;
    for (const sl of floorSlabs) {
      if (sl.top <= curFootY + maxStep && pointInSlab(x, n, sl)) {
        if (sl.top > best) best = sl.top;
      }
    }
    for (const br of bridges) {
      if (x >= br.x[0] && x <= br.x[1] && n >= br.n[0] && n <= br.n[1]) {
        const y = br.heightAt(n);
        if (y <= curFootY + maxStep && y > best) best = y;
      }
    }
    if (best > -Infinity) return best;
    return n < 0 ? site.frontLevel : terrainLevelAt(site, n);
  }

  // Resolución cilindro-AABB con deslizamiento suave: radio 0.22 m y banda vertical desde 0.12 m (mesas bajas y camas)
  function resolveCollisions(pos, footY, radius = 0.22) {
    let x = clamp(pos.x, worldBounds.xMin, worldBounds.xMax);
    let n = clamp(pos.n, worldBounds.nMin, worldBounds.nMax);
    const zLow = footY + 0.12;
    const zHigh = footY + 1.68;

    for (let iter = 0; iter < 4; iter++) {
      let moved = false;
      for (const b of colliders) {
        if (b[5] <= zLow || b[4] >= zHigh) continue;
        const cx = clamp(x, b[0], b[1]);
        const cn = clamp(n, b[2], b[3]);
        const dx = x - cx;
        const dn = n - cn;
        const d2 = dx * dx + dn * dn;
        if (d2 >= radius * radius) continue;
        if (d2 > 1e-8) {
          const d = Math.sqrt(d2);
          const push = radius - d + 0.002;
          x += (dx / d) * push;
          n += (dn / d) * push;
        } else {
          const dl = x - b[0];
          const dr = b[1] - x;
          const ds = n - b[2];
          const dnorth = b[3] - n;
          const m = Math.min(dl, dr, ds, dnorth);
          if (m === dl) x = b[0] - radius;
          else if (m === dr) x = b[1] + radius;
          else if (m === ds) n = b[2] - radius;
          else n = b[3] + radius;
        }
        moved = true;
      }
      if (!moved) break;
    }
    return { x: clamp(x, worldBounds.xMin, worldBounds.xMax), n: clamp(n, worldBounds.nMin, worldBounds.nMax) };
  }

  const indoorSlabs = (model.slabs || []).filter((s) => s.layer === 'estructura' && !s.id.includes('terraza') && !s.id.includes('balcon'));
  function roomAt(x, n, footY) {
    const isPA = model.plan?.pa && footY >= model.plan.pa.floor - 0.7;
    const level = isPA ? 'pa' : 'pb';
    const levelRooms = (model.rooms || []).filter((r) => r.level === level);
    for (const r of levelRooms) {
      if (r.rect && x >= r.rect[0] && x <= r.rect[1] && n >= r.rect[2] && n <= r.rect[3]) {
        return { name: r.name, level: model.levelNames[level] || level, z: footY };
      }
    }
    const inIndoorSlab = indoorSlabs.some((sl) => sl.level === level && pointInSlab(x, n, sl));
    let best = null;
    let bestD = inIndoorSlab ? 7.5 : 3.8;
    for (const r of levelRooms) {
      if (r.rect || r.along) continue;
      if (inIndoorSlab && r.exterior) continue;
      if (!inIndoorSlab && !r.exterior) continue;
      const d = Math.hypot(x - r.at[0], n - r.at[1]);
      if (d < bestD) {
        bestD = d;
        best = r;
      }
    }
    if (best) return { name: best.name, level: best.exterior ? 'Exterior' : model.levelNames[level] || level, z: footY };
    return { name: n < 0 ? 'Calle y banqueta' : 'Acceso y jardín', level: 'Exterior', z: footY };
  }

  const defaultSpawns = model.walkSpawns || [
    {
      id: 'acceso',
      label: 'Acceso',
      pos: [
        (project.footprints.groundFloor.x[0] + project.footprints.groundFloor.x[1]) / 2,
        Math.max(1.5, project.footprints.groundFloor.n[0] - 2.0),
        project.levels.groundFloor,
      ],
      yaw: 0,
    },
  ];

  const interactables = buildInteractables(project);

  /** ¿Hay un muro entre los dos puntos (x, norte, altura)? El último tramo no cuenta: los apliques van sobre el muro. */
  function wallBetween(a, b) {
    for (const w of opaque) {
      let t0 = 0;
      let t1 = 0.93;
      for (let i = 0; i < 3 && t0 <= t1; i++) {
        const d = b[i] - a[i];
        const lo = w[i * 2] - a[i];
        const hi = w[i * 2 + 1] - a[i];
        if (Math.abs(d) < 1e-6) {
          if (lo > 0 || hi < 0) t1 = -1;
        } else {
          t0 = Math.max(t0, Math.min(lo / d, hi / d));
          t1 = Math.min(t1, Math.max(lo / d, hi / d));
        }
      }
      if (t0 <= t1) return true;
    }
    return false;
  }

  return { colliders, floorHeightAt, resolveCollisions, roomAt, wallBetween, spawns: defaultSpawns, interactables };
}

/** Controlador interactivo en 1ª persona (WASD, flechas, ratón, Pointer Lock, muebles interactivos y avatar). */
export function createWalkController({ project, canvas, camera, reducedMotion, onStatus, onFrame, onAvatar, onInteract, isLampOn = () => true }) {
  const world = buildWalkWorld(project);
  const state = {
    active: false,
    locked: false,
    x: world.spawns[0].pos[0],
    n: world.spawns[0].pos[1],
    footY: world.spawns[0].pos[2],
    eyeY: 1.62,
    yaw: deg(world.spawns[0].yaw || 0),
    pitch: -0.04,
    crouch: false,
    seated: null, // { item, standPos: { x, n, footY } }
    bobPhase: 0,
    spawnId: world.spawns[0].id,
    roomText: '',
    target: null,
    toast: '',
    toastUntil: 0,
  };

  const keys = new Set();
  const virtual = { forward: 0, right: 0, turn: 0, run: false };
  let drag = null;
  let raf = 0;
  let lastTs = 0;
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');

  function showToast(msg, ms = 2600) {
    state.toast = msg;
    state.toastUntil = performance.now() + ms;
    wake();
    emitStatus(true);
  }

  function findInteractTarget() {
    if (state.seated) {
      return {
        id: state.seated.item.id,
        type: 'stand',
        verb: `Levantarse de ${state.seated.item.name}`,
        name: state.seated.item.name,
      };
    }
    const eyeZ = state.footY + state.eyeY;
    const fx = -Math.sin(state.yaw) * Math.cos(state.pitch);
    const fn = Math.cos(state.yaw) * Math.cos(state.pitch);
    const fz = Math.sin(state.pitch);

    let best = null;
    let bestScore = -Infinity;

    for (const item of world.interactables) {
      let tx = item.pos[0];
      let tn = item.pos[1];
      let tz = item.pos[2];
      // Para cuerpos de agua grandes, medir distancia al punto más cercano del espejo/canal
      if (item.bounds) {
        tx = clamp(state.x, item.bounds[0], item.bounds[1]);
        tn = clamp(state.n, item.bounds[2], item.bounds[3]);
      }
      const dx = tx - state.x;
      const dn = tn - state.n;
      const dz = tz - eyeZ;
      const dist = Math.hypot(dx, dn, dz);
      if (dist > (item.maxDist || 2.8) || Math.abs(dz) > 2.0) continue;
      const dot = dist > 0.05 ? (dx * fx + dn * fn + dz * fz) / dist : 1;
      if (dot < 0.56) continue;
      // Para espejos, asegurar que estamos frente al lado reflectante
      if (item.mirror) {
        const mr = item.mirror;
        const side = mr.wallAxis === 'x' ? (state.n - mr.pos) * mr.outDir : (state.x - mr.pos) * mr.outDir;
        if (side < 0.05) continue;
      }
      const score = dot * 2.2 - dist * 0.45 + (item.priority || 1) * 0.35;
      if (score > bestScore && !world.wallBetween([state.x, state.n, eyeZ], [tx, tn, tz])) {
        bestScore = score;
        best = { ...item, hitPos: [tx, tn, tz] };
      }
    }
    return best;
  }

  function standUp() {
    if (!state.seated) return;
    const sp = state.seated.standPos;
    state.seated = null;
    state.x = sp.x;
    state.n = sp.n;
    state.footY = sp.footY;
    wake();
    state.target = findInteractTarget();
    emitStatus(true);
  }

  function interact() {
    if (!state.active) return false;
    if (state.seated) {
      standUp();
      return true;
    }
    const target = state.target || findInteractTarget();
    if (!target) return false;

    if (target.type === 'sit' || target.type === 'lie') {
      state.seated = { item: target, standPos: { x: state.x, n: state.n, footY: state.footY } };
      state.crouch = false;
      // Colocar suavemente en el asiento mirando hacia afuera (hacia donde vino el jugador)
      const awayYaw = Math.atan2(-(state.x - target.seatPos[0]), state.n - target.seatPos[1]);
      state.x = target.seatPos[0];
      state.n = target.seatPos[1];
      state.yaw = awayYaw;
      state.pitch = -0.04;
      showToast(target.type === 'lie' ? `Descansando en ${target.name} · WASD o E para levantarte` : `Sentado en ${target.name} · WASD o E para levantarte`, 3200);
      return true;
    }

    if (target.type === 'lamp') {
      const res = onInteract?.(target);
      const isOn = res?.on ?? true;
      showToast(`${target.name} · ${isOn ? 'encendida' : 'apagada'}`);
      return true;
    }

    if (target.type === 'mirror') {
      onInteract?.(target);
      showToast('¡Hola! Tu avatar te saluda en el espejo');
      return true;
    }

    if (target.type === 'water') {
      onInteract?.(target);
      showToast(`Ondas en ${target.name.toLowerCase()}`);
      return true;
    }

    onInteract?.(target);
    showToast(target.name);
    return true;
  }

  function syncCamera(dt = 0.016, moving = false) {
    const bob = reducedMotion() || state.seated ? 0 : Math.sin(state.bobPhase) * 0.022;
    camera.position.set(state.x, state.footY + state.eyeY + bob, -state.n);
    euler.set(state.pitch, state.yaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(euler);
    const posture = state.seated ? state.seated.item.type : state.crouch ? 'crouch' : 'stand';
    return onAvatar?.({
      x: state.x,
      n: state.n,
      footY: state.footY,
      yaw: state.yaw,
      pitch: state.pitch,
      moving: moving && !state.seated,
      bobPhase: state.bobPhase,
      posture,
      dt,
    });
  }

  // Se dibuja solo cuando algo cambia: quieto, el recorrido no gasta batería
  let settled = false;
  function wake() {
    settled = false;
  }

  let lastStatusKey = '';
  function emitStatus(force = false) {
    const now = performance.now();
    const toast = now < state.toastUntil ? state.toast : '';
    const info = world.roomAt(state.x, state.n, state.footY);
    const zFmt = info.z < 0 ? `−${Math.abs(info.z).toFixed(2)}` : `+${info.z.toFixed(2)}`;
    const roomText = state.seated ? `${state.seated.item.name} · ${zFmt} m` : `${info.name} · ${zFmt} m`;
    const target = state.target;
    const key = `${roomText}|${target?.id || ''}|${target?.type || ''}|${target?.type === 'lamp' && isLampOn(target.id)}|${toast}|${state.locked}|${state.spawnId}|${!!state.seated}`;
    if (!force && key === lastStatusKey) return;
    lastStatusKey = key;
    state.roomText = roomText;
    onStatus?.({
      active: state.active,
      locked: state.locked,
      room: info.name,
      level: info.level,
      roomText,
      spawnId: state.spawnId,
      spawns: world.spawns,
      crouch: state.crouch,
      seated: !!state.seated,
      interact: target
        ? { id: target.id, type: target.type, verb: target.type === 'lamp' && isLampOn(target.id) ? `Apagar ${target.name}` : target.verb, name: target.name }
        : null,
      toast,
    });
  }

  function teleport(spawnId) {
    const sp = world.spawns.find((s) => s.id === spawnId) || world.spawns[0];
    state.seated = null;
    state.spawnId = sp.id;
    const fy = world.floorHeightAt(sp.pos[0], sp.pos[1], sp.pos[2]);
    const clean = world.resolveCollisions({ x: sp.pos[0], n: sp.pos[1] }, fy);
    state.x = clean.x;
    state.n = clean.n;
    state.footY = world.floorHeightAt(clean.x, clean.n, fy);
    state.yaw = deg(sp.yaw || 0);
    state.pitch = -0.04;
    state.crouch = false;
    state.eyeY = 1.62;
    state.bobPhase = 0;
    wake();
    state.target = findInteractTarget();
    syncCamera(0.016, false);
    emitStatus(true);
    onFrame?.();
  }

  function step(ts) {
    if (!state.active) {
      raf = 0;
      return;
    }
    const dt = lastTs ? Math.min((ts - lastTs) / 1000, 0.05) : 0.016;
    lastTs = ts;

    // Giro con teclado (Q / flechas izq-der cuando no hay Pointer Lock; E se reserva para interactuar)
    let turn = virtual.turn;
    if (keys.has('KeyQ') || (!state.locked && keys.has('ArrowLeft'))) turn += 1;
    if (!state.locked && keys.has('ArrowRight')) turn -= 1;
    if (turn !== 0) state.yaw += turn * 1.95 * dt;

    let fwd = virtual.forward;
    let str = virtual.right;
    if (keys.has('KeyW') || keys.has('ArrowUp')) fwd += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) fwd -= 1;
    if (keys.has('KeyD') || (state.locked && keys.has('ArrowRight'))) str += 1;
    if (keys.has('KeyA') || (state.locked && keys.has('ArrowLeft'))) str -= 1;

    const mag = Math.hypot(fwd, str);
    let moved = false;

    // Si estaba sentado o recostado, cualquier tecla de movimiento levanta al jugador con suavidad
    if (state.seated && mag > 0.05) standUp();

    if (!state.seated && mag > 0.01) {
      const sprinting = keys.has('ShiftLeft') || keys.has('ShiftRight');
      // con la palanca táctil la velocidad depende de cuánto se empuja
      const speed = (state.crouch ? 1.5 : sprinting ? 4.4 : virtual.run ? 3.5 : 2.55) * Math.min(mag, 1);
      const f = fwd / mag;
      const s = str / mag;
      const fx = -Math.sin(state.yaw);
      const fn = Math.cos(state.yaw);
      const rx = Math.cos(state.yaw);
      const rn = Math.sin(state.yaw);
      const next = world.resolveCollisions({ x: state.x + (fx * f + rx * s) * speed * dt, n: state.n + (fn * f + rn * s) * speed * dt }, state.footY);
      if (Math.hypot(next.x - state.x, next.n - state.n) > 1e-4) moved = true;
      state.x = next.x;
      state.n = next.n;
      state.bobPhase += dt * (sprinting ? 12.5 : 8.5) * Math.min(mag, 1);
    }

    let easing = false;
    if (!state.seated) {
      const targetFloor = world.floorHeightAt(state.x, state.n, state.footY);
      const gap = targetFloor - state.footY;
      if (Math.abs(gap) < 0.0006) state.footY = targetFloor;
      else {
        state.footY += gap * Math.min(1, dt * 15);
        easing = true;
      }
    }
    const targetEye = state.seated
      ? state.seated.item.type === 'lie'
        ? 0.96
        : Math.max(1.06, state.seated.item.seatPos[2] - state.footY + 0.68)
      : state.crouch
        ? 1.12
        : 1.62;
    const eyeGap = targetEye - state.eyeY;
    if (Math.abs(eyeGap) < 0.0006) state.eyeY = targetEye;
    else {
      state.eyeY += eyeGap * Math.min(1, dt * 12);
      easing = true;
    }

    const busy = moved || easing || turn !== 0;
    if (busy || !settled) {
      state.target = findInteractTarget();
      const waving = syncCamera(dt, moved);
      emitStatus(false);
      onFrame?.();
      settled = !busy && !waving;
    }
    if (state.toast && ts >= state.toastUntil) {
      state.toast = '';
      emitStatus(true);
    }
    raf = requestAnimationFrame(step);
  }

  function toggleCrouch() {
    if (!state.active) return;
    if (state.seated) standUp();
    else {
      state.crouch = !state.crouch;
      emitStatus(true);
    }
    wake();
  }

  const onKeyDown = (e) => {
    if (!state.active) return;
    if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyQ', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
    } else if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
      keys.add(e.code);
    } else if ((e.code === 'KeyE' || e.code === 'KeyF') && !e.repeat) {
      e.preventDefault();
      interact();
    } else if (e.code === 'KeyC' && !e.repeat) {
      toggleCrouch();
    } else if (e.code === 'KeyR' && !e.repeat) {
      teleport(world.spawns[0].id);
    } else if (e.key >= '1' && e.key <= '4') {
      const sp = world.spawns[Number(e.key) - 1];
      if (sp) teleport(sp.id);
    }
  };
  const onKeyUp = (e) => keys.delete(e.code);
  const onBlur = () => {
    keys.clear();
    virtual.forward = 0;
    virtual.right = 0;
    virtual.turn = 0;
    virtual.run = false;
  };

  const onMouseMove = (e) => {
    if (!state.active || !state.locked) return;
    const sens = 0.0022;
    state.yaw -= e.movementX * sens;
    state.pitch = clamp(state.pitch - e.movementY * sens, -1.35, 1.35);
    state.target = findInteractTarget();
    syncCamera(0.016, false);
    emitStatus(false);
    onFrame?.();
  };

  const onPointerLockChange = () => {
    state.locked = document.pointerLockElement === canvas;
    emitStatus(true);
  };

  const onPointerDown = (e) => {
    // un segundo dedo no interrumpe al que ya está mirando
    if (!state.active || e.button !== 0 || drag) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), moved: false };
    canvas.setPointerCapture?.(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!state.active || !drag || drag.id !== e.pointerId || state.locked) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) > (e.pointerType === 'touch' ? 9 : 3)) drag.moved = true;
    drag.x = e.clientX;
    drag.y = e.clientY;
    const sens = e.pointerType === 'touch' ? 0.0055 : 0.0038;
    state.yaw -= dx * sens;
    state.pitch = clamp(state.pitch - dy * sens, -1.35, 1.35);
    state.target = findInteractTarget();
    syncCamera(0.016, false);
    emitStatus(false);
    onFrame?.();
  };
  const onPointerUp = (e) => {
    if (!state.active || !drag || drag.id !== e.pointerId) return;
    const wasClick = !drag.moved && e.pointerType === 'mouse' && !state.locked;
    const wasTap = !drag.moved && e.type === 'pointerup' && e.pointerType !== 'mouse' && performance.now() - drag.t < 320;
    drag = null;
    // un toque usa lo que está enfrente (sillas, lámparas, espejos); sentado, solo el botón levanta
    if (wasTap && !state.seated && state.target) interact();
    if (wasClick && canvas.requestPointerLock) {
      try {
        const res = canvas.requestPointerLock();
        if (res && typeof res.catch === 'function') res.catch(() => {});
      } catch {
        /* Pointer Lock no disponible */
      }
    }
  };

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', onBlur);
  document.addEventListener('mousemove', onMouseMove);
  document.addEventListener('pointerlockchange', onPointerLockChange);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  return {
    get active() {
      return state.active;
    },
    get locked() {
      return state.locked;
    },
    spawns: world.spawns,
    enter(spawnId) {
      state.active = true;
      keys.clear();
      drag = null;
      teleport(spawnId || world.spawns[0].id);
      lastTs = 0;
      if (!raf) raf = requestAnimationFrame(step);
    },
    exit() {
      if (!state.active) return;
      state.active = false;
      state.seated = null;
      state.target = null;
      state.toast = '';
      keys.clear();
      virtual.forward = 0;
      virtual.right = 0;
      virtual.turn = 0;
      virtual.run = false;
      drag = null;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      if (document.pointerLockElement === canvas) document.exitPointerLock?.();
      state.locked = false;
      onStatus?.({ active: false, locked: false, spawns: world.spawns });
    },
    teleport,
    interact,
    toggleCrouch,
    /** Aviso breve sobre la escena (por ejemplo, cómo usar los controles táctiles). */
    notify: showToast,
    setVirtual(input) {
      Object.assign(virtual, input);
    },
    dispose() {
      this.exit();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('pointerlockchange', onPointerLockChange);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('pointercancel', onPointerUp);
    },
  };
}
