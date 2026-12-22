// Construye las piezas de la casa (y las obras exteriores) a partir de project.model.
// Cada pieza es un THREE.Group seleccionable con userData.info = { id, name, level, layer, explode, … }.
import * as THREE from 'three';
import { boxesGeometry, prismAlongX, slabGeometry } from './geometry.js';
import { terrainLevelAt } from '../data/casa-umbral.js';
import { wallPieces, openingBoxes } from '../data/model-cut.js';

export { wallPieces };

export function explodeKeyFor(info) {
  if (info.explode) return info.explode;
  if (info.level === 'sitio') return 'sitio';
  if (info.layer === 'cimentacion' || info.level === 'cimentacion') return 'cimentacion';
  if (info.level === 'cubierta') return 'cubierta';
  const vertical = info.layer === 'muros' || info.layer === 'aberturas' || info.vertical;
  return `${info.level}-${vertical ? 'env' : 'base'}`;
}

export function makeUnit(info, parts, materials) {
  const group = new THREE.Group();
  group.name = info.id;
  for (const p of parts) {
    const material = typeof p.material === 'string' ? materials[p.material] : p.material;
    if (!material) throw new Error(`Material desconocido: ${p.material}`);
    const mesh = new THREE.Mesh(p.geometry, material);
    if (p.role) mesh.userData.role = p.role; // marco, cristal u hoja de un hueco (la vista en planta abre las hojas)
    if (p.mirror) mesh.userData.mirror = p.mirror; // espejo plano reflectante real en 3D
    const transparent = !Array.isArray(material) && material.transparent;
    const isLightEmitter = !Array.isArray(material) && (material === materials.luzCalida || material === materials.pantallaLuz);
    mesh.castShadow = p.castShadow ?? (!transparent && !isLightEmitter);
    mesh.receiveShadow = p.receiveShadow ?? (!transparent && !isLightEmitter);
    if (transparent) mesh.renderOrder = 2;
    mesh.name = `${info.id}:${p.material?.name || p.material}`;
    group.add(mesh);
  }
  group.userData.info = { selectable: true, ...info, explode: explodeKeyFor(info) };
  // cajas en coordenadas del proyecto: permiten saber qué pieza atraviesa el corte de la vista en planta
  const boxes = parts.flatMap((p) => p.boxes || []);
  if (boxes.length) group.userData.boxes = boxes;
  return group;
}

// Marco, cristal u hoja de cada hueco (las cajas se conservan para el corte en planta)
function openingParts(wall, op) {
  return openingBoxes(wall, op).map(({ material, boxes, role }) => ({ geometry: boxesGeometry(boxes), material, boxes, role }));
}

function stairParts(s) {
  const r = (s.z[1] - s.z[0]) / s.risers;
  const g = s.going;
  const profile = [[s.n0, s.z[0]]];
  for (let i = 0; i < s.risers; i++) {
    const n = s.n0 + i * g;
    profile.push([n, s.z[0] + (i + 1) * r]);
    if (i < s.risers - 1) profile.push([n + g, s.z[0] + (i + 1) * r]);
  }
  const nTop = s.n0 + (s.risers - 1) * g;
  const slope = r / g;
  const thickness = 0.36;
  profile.push([nTop, s.z[1] - thickness]);
  profile.push([nTop - (s.z[1] - thickness - s.z[0]) / slope, s.z[0]]);

  const treads = [];
  for (let i = 1; i < s.risers; i++) {
    const a = s.n0 + (i - 1) * g;
    treads.push([s.x[0], s.x[1], a, a + g + 0.01, s.z[0] + i * r, s.z[0] + i * r + 0.025]);
  }

  const hx = s.handrailX;
  const h = 0.9;
  const rail = prismAlongX(
    [
      [s.n0 + 0.1, s.z[0] + r + h],
      [nTop, s.z[1] + h],
      [nTop, s.z[1] + h + 0.04],
      [s.n0 + 0.1, s.z[0] + r + h + 0.04],
    ],
    hx[0],
    hx[1]
  );
  const posts = [];
  const postSteps = [0, Math.floor((s.risers - 1) / 2), s.risers - 2];
  for (const i of postSteps) {
    const n = s.n0 + i * g + g / 2;
    const zt = s.z[0] + (i + 1) * r;
    const railZ = s.z[0] + r + h + ((n - s.n0 - 0.1) / (nTop - s.n0 - 0.1)) * (s.z[1] - s.z[0] - r);
    posts.push([hx[0], hx[1], n - 0.02, n + 0.02, zt, railZ]);
  }

  return [
    { geometry: prismAlongX(profile, s.x[0], s.x[1]), material: 'concreto' },
    { geometry: boxesGeometry(treads), material: 'madera' },
    { geometry: rail, material: 'perfileria' },
    { geometry: boxesGeometry(posts), material: 'perfileria' },
  ];
}

function gardenStairGeometry(project) {
  const ts = project.terrace.stair;
  const top = project.terrace.level;
  const r = (top - ts.bottomLevel) / ts.risers;
  const g = ts.going;
  const bottom = -1.7;
  const profile = [[ts.n[0], bottom], [ts.n[0], top - r]];
  for (let k = 1; k < ts.risers; k++) {
    const n = ts.n[0] + k * g;
    profile.push([n, top - k * r]);
    if (k < ts.risers - 1) profile.push([n, top - (k + 1) * r]);
  }
  profile.push([ts.n[0] + (ts.risers - 1) * g, bottom]);
  return prismAlongX(profile, ts.x[0], ts.x[1]);
}

function foundationUnits(project, add) {
  const { site } = project;
  const f = project.model.foundation;
  const h = (n) => terrainLevelAt(site, n);
  const letters = 'ABCDEFGH';

  const pier = (id, name, x, n, size, footing, top) => {
    const fz1 = h(n) - 0.6;
    const fz0 = h(n) - 0.9;
    add(
      { id, name, level: 'cimentacion', layer: 'cimentacion' },
      [
        { geometry: boxesGeometry([[x - footing / 2, x + footing / 2, n - footing / 2, n + footing / 2, fz0, fz1]]), material: 'cimentacion' },
        { geometry: boxesGeometry([[x - size / 2, x + size / 2, n - size / 2, n + size / 2, fz1, top]]), material: 'concreto' },
      ]
    );
  };

  if (f.house) {
    f.house.xs.forEach((x, i) => {
      f.house.ns.forEach((n, j) => {
        pier(`apoyo-${letters[i]}${j + 1}`, `Apoyo de concreto ${letters[i]}-${j + 1}`, x, n, f.house.size, f.house.footing, f.house.top);
      });
    });
  }
  if (f.terrace) {
    f.terrace.xs.forEach((x, i) => {
      f.terrace.ns.forEach((n, j) => {
        pier(`apoyo-terraza-${i}${j}`, `Apoyo de la terraza T-${i * f.terrace.ns.length + j + 1}`, x, n, f.terrace.size, f.terrace.footing, f.terrace.top);
      });
    });
  }
  if (f.walkway && project.access?.walkway) {
    const w = project.access.walkway;
    const dz = project.levels.groundFloor - project.levels.street;
    const walkwayBottom = (n) => project.levels.street - 0.2 + (dz * (n - w.n[0])) / Math.max(w.n[1] - w.n[0], 0.1);
    f.walkway.ns.forEach((n, j) => {
      pier(`apoyo-andador-${j}`, `Apoyo del andador ${j + 1}`, f.walkway.x, n, f.walkway.size, f.walkway.footing, walkwayBottom(n));
    });
  }
  if (f.walls) {
    for (const fw of f.walls) {
      add({ id: fw.id, name: fw.name, level: 'cimentacion', layer: 'cimentacion' }, [
        { geometry: boxesGeometry(fw.boxes), material: fw.material || 'cimentacion', boxes: fw.boxes },
      ]);
    }
  }

  // Contratrabes de liga (bajo el nivel del terreno)
  if (f.house && !f.skipTieBeams) {
    const ns = f.house.ns;
    const geoms = [];
    const beams = [];
    for (const x of f.house.xs) {
      const a = ns[0];
      const b = ns[ns.length - 1];
      geoms.push(
        prismAlongX(
          [
            [a, h(a) - 0.9],
            [b, h(b) - 0.9],
            [b, h(b) - 0.6],
            [a, h(a) - 0.6],
          ],
          x - 0.15,
          x + 0.15
        )
      );
    }
    for (const n of ns) beams.push([f.house.xs[0], f.house.xs[f.house.xs.length - 1], n - 0.15, n + 0.15, h(n) - 0.9, h(n) - 0.6]);
    add({ id: 'contratrabes', name: 'Contratrabes de liga', level: 'cimentacion', layer: 'cimentacion' }, [
      ...geoms.map((geometry) => ({ geometry, material: 'cimentacion' })),
      { geometry: boxesGeometry(beams), material: 'cimentacion' },
    ]);
  }
}

export function buildHouse(project, materials) {
  const model = project.model;
  const units = [];
  const add = (info, parts) => {
    const unit = makeUnit(info, parts, materials);
    units.push(unit);
    return unit;
  };

  for (const wall of model.walls) {
    const pieces = wallPieces(wall);
    add({ id: wall.id, name: wall.name, level: wall.level, layer: 'muros' }, [{ geometry: boxesGeometry(pieces), material: wall.material, boxes: pieces }]);
    for (const op of wall.openings || []) {
      const parts = openingParts(wall, op);
      if (parts.length) add({ id: op.id, name: op.name, level: wall.level, layer: 'aberturas', openingKind: op.kind }, parts);
    }
  }

  for (const s of model.slabs) {
    const parts = [{ geometry: slabGeometry(s.outline, s.holes, s.z[0], s.z[1]), material: s.material }];
    if (s.finish) parts.push({ geometry: slabGeometry(s.finish.outline, s.finish.holes, s.finish.z[0], s.finish.z[1]), material: s.finish.material });
    add({ id: s.id, name: s.name, level: s.level, levelLabel: s.levelLabel, layer: s.layer, overhead: s.overhead, explode: s.explode }, parts);
  }

  for (const p of model.parts) {
    const meshes = p.meshes || [{ material: p.material, boxes: p.boxes }];
    add(
      { id: p.id, name: p.name, level: p.level, levelLabel: p.levelLabel, layer: p.layer, overhead: p.overhead, explode: p.explode, vertical: p.vertical },
      meshes.map((m) => ({ geometry: boxesGeometry(m.boxes), material: m.material, boxes: m.boxes, mirror: m.mirror }))
    );
  }

  const st = model.stair;
  if (st) add({ id: st.id, name: st.name, level: st.level, layer: st.layer }, stairParts(st));

  if (project.terrace?.stair) {
    add({ id: 'escalinata-jardin', name: 'Escalinata al jardín', level: 'pb', levelLabel: 'Planta baja · exterior', layer: 'estructura' }, [
      { geometry: gardenStairGeometry(project), material: 'concreto' },
    ]);
  }

  if (model.foundation) foundationUnits(project, add);

  // Obras exteriores: andador, barda y puerta peatonal
  if (project.access?.walkway) {
    const w = project.access.walkway;
    const zStart = w.z0 ?? project.levels.street;
    const zEnd = w.z1 ?? project.levels.groundFloor;
    add({ id: 'andador', name: w.name || 'Andador de acceso', level: 'sitio', layer: 'estructura' }, [
      {
        geometry: prismAlongX(
          [
            [w.n[0], zStart - 0.2],
            [w.n[1], zEnd - 0.2],
            [w.n[1], zEnd],
            [w.n[0], zStart],
          ],
          w.x[0],
          w.x[1]
        ),
        material: w.material || 'concreto',
      },
    ]);
  }

  if (project.streetWall) {
    const sw = project.streetWall;
    add({ id: 'barda', name: sw.name || 'Barda de acceso', level: 'sitio', layer: 'muros' }, [
      { geometry: boxesGeometry(sw.segments.map(([a, b]) => [a, b, sw.n[0], sw.n[1], -0.4, sw.height])), material: sw.material || 'concreto' },
    ]);
  }

  if (project.access?.gate && project.streetWall) {
    const sw = project.streetWall;
    const gate = project.access.gate;
    const bars = [];
    for (let x = gate.x[0] + 0.06; x < gate.x[1] - 0.05; x += 0.1) bars.push([x, x + 0.035, 0.08, 0.12, 0.05, sw.height - 0.04]);
    bars.push([gate.x[0] + 0.02, gate.x[1] - 0.02, 0.06, 0.14, 0.04, 0.1]);
    bars.push([gate.x[0] + 0.02, gate.x[1] - 0.02, 0.06, 0.14, sw.height - 0.1, sw.height - 0.04]);
    add({ id: 'puerta-peatonal', name: 'Puerta peatonal', level: 'sitio', layer: 'aberturas' }, [{ geometry: boxesGeometry(bars), material: 'perfileria' }]);
  }

  return units;
}
