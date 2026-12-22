// Terreno, calle, vegetación y superposiciones de lectura (curvas, huella y cotas).
import * as THREE from 'three';
import { boxesGeometry, plateGeometry, drapedRects, prismAlongX, mergeAll } from './geometry.js';
import { makeUnit } from './build-house.js';
import { terrainLevelAt, formatLevel } from '../data/casa-umbral.js';

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function dashes(from, to, dash, gap) {
  const out = [];
  for (let a = from; a < to - 1e-6; a += dash + gap) out.push([a, Math.min(a + dash, to)]);
  return out;
}

export function buildSite(project, materials) {
  const { site } = project;
  const h = (n) => terrainLevelAt(site, n);
  const base = site.baseLevel;
  const st = site.street;

  // ── Piezas fijas del sitio (siempre presentes en «Terreno 3D») ──
  const slopeDiff = site.frontLevel - site.backLevel;
  const terrainName =
    site.terrainLabel ||
    (Math.abs(slopeDiff) < 0.01
      ? 'Terreno natural plano · nivel +0.00'
      : `Terreno natural · ${slopeDiff > 0 ? 'baja' : 'sube'} ${Math.abs(slopeDiff).toFixed(2)} m al norte`);
  const terrain = makeUnit(
    { id: 'terreno', name: terrainName, level: 'sitio', layer: 'terreno', siteBase: true },
    [{ geometry: plateGeometry(0, site.width, 0, site.depth, h, base), material: [materials.terreno, materials.terrenoCorte], castShadow: false }],
    materials
  );

  const roadMid = (st.road[0] + st.road[1]) / 2;
  const centerLine = dashes(st.extent[0] + 0.4, st.extent[1] - 0.4, 1.6, 1.2).map(([a, b]) => [a, b, roadMid - 0.06, roadMid + 0.06, st.roadLevel, st.roadLevel + 0.006]);
  const street = makeUnit(
    { id: 'calle', name: 'Calle y banqueta · nivel +0.00', level: 'sitio', layer: 'terreno', siteBase: true },
    [
      { geometry: plateGeometry(st.extent[0], st.extent[1], st.sidewalk[0], st.sidewalk[1], () => site.frontLevel, base), material: [materials.banqueta, materials.terrenoCorte], castShadow: false },
      { geometry: plateGeometry(st.extent[0], st.extent[1], st.road[0], st.road[1], () => st.roadLevel, base), material: [materials.calle, materials.terrenoCorte], castShadow: false },
      { geometry: boxesGeometry(centerLine), material: 'lineaCalle', castShadow: false },
    ],
    materials
  );

  // ── Paisaje (aparece con la casa) ──
  const landscape = [];
  if (project.freeStrip) {
    const fs = project.freeStrip;
    landscape.push(
      makeUnit(
        { id: 'franja-libre', name: 'Franja lateral libre (grava)', level: 'sitio', layer: 'terreno' },
        [{ geometry: drapedRects([[fs.x[0], fs.x[1], fs.n[0], fs.n[1]]], h, 0.015), material: 'grava2', castShadow: false }],
        materials
      )
    );
  }

  for (const pv of project.sitePaving || []) {
    landscape.push(
      makeUnit(
        { id: pv.id, name: pv.name, level: 'sitio', layer: pv.layer || 'terreno' },
        [{ geometry: drapedRects(pv.rects, h, pv.offset ?? 0.016), material: pv.material || 'basalto', castShadow: false }],
        materials
      )
    );
  }

  // Cilindro orientado de A a B para conectar ramas estructurales entre el tronco y cada lóbulo de copa
  function limbGeometry(ax, ay, az, bx, by, bz, rStart, rEnd, segs = 6) {
    const a = new THREE.Vector3(ax, ay, az);
    const b = new THREE.Vector3(bx, by, bz);
    const dir = b.clone().sub(a);
    const len = dir.length();
    const g = new THREE.CylinderGeometry(rEnd, rStart, len, segs);
    g.translate(0, len / 2, 0);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize()));
    g.translate(ax, ay, az);
    return g;
  }

  const rand = mulberry32(42);
  for (const t of project.vegetation?.trees || []) {
    const g0 = t.z0 ?? h(t.n);
    const embed = 0.5; // empotra la base en terreno inclinado para evitar troncos flotando en taludes
    const mainR = t.canopy * 0.86;
    const mainRy = mainR * 0.72;
    const crownY = g0 + Math.max(t.height - mainRy, mainRy + 1.15);
    const crownBottom = crownY - mainRy;

    // El tronco sube hasta penetrar en el corazón de la copa (cero huecos aunque el árbol sea alto y esbelto)
    const trunkBase = g0 - embed;
    const trunkTop = crownY + mainRy * 0.18;
    const trunkH = trunkTop - trunkBase;
    const rBase = Math.min(Math.max(t.canopy * 0.082, 0.1), 0.22);
    const rTop = rBase * 0.44;
    const woodParts = [];
    const trunk = new THREE.CylinderGeometry(rTop, rBase, trunkH, 8);
    trunk.translate(t.x, trunkBase + trunkH / 2, -t.n);
    woodParts.push(trunk);

    const blobs = [];
    // Copa principal y 3 lóbulos secundarios contenidos estrictamente dentro del radio nominal t.canopy
    // para coincidir con el plano SVG, sin invadir muros ni flotar separados del tronco.
    const main = new THREE.IcosahedronGeometry(mainR, 1);
    main.scale(1, 0.72, 1);
    main.translate(t.x, crownY, -t.n);
    blobs.push(main);

    const baseAngle = rand() * Math.PI * 2;
    for (let i = 0; i < 3; i++) {
      const r = t.canopy * (0.45 + rand() * 0.09);
      const a = baseAngle + i * ((Math.PI * 2) / 3) + (rand() - 0.5) * 0.45;
      const maxOff = Math.max(0.08, t.canopy - r - 0.04);
      const offset = Math.min(t.canopy * 0.35, maxOff);
      const lx = t.x + Math.cos(a) * offset;
      const lz = -t.n + Math.sin(a) * offset;
      const ly = crownY - mainRy * (0.14 + rand() * 0.24);
      const b = new THREE.IcosahedronGeometry(r, 1);
      b.scale(1, 0.74, 1);
      b.translate(lx, ly, lz);
      blobs.push(b);

      // Rama estructural desde la parte alta del tronco hacia el interior de cada lóbulo de follaje
      const forkY = Math.min(crownY - 0.15, Math.max(g0 + 0.9, crownBottom - 0.42 + i * 0.1));
      woodParts.push(limbGeometry(t.x, forkY, -t.n, lx, ly, lz, rTop * 0.85, rTop * 0.36, 6));
    }
    landscape.push(
      makeUnit(
        { id: t.id, name: t.name, level: 'sitio', layer: 'terreno' },
        [
          { geometry: mergeAll(woodParts), material: 'tronco' },
          { geometry: mergeAll(blobs), material: 'follaje' },
        ],
        materials
      )
    );
  }

  if (project.vegetation?.shrubs?.length) {
    const shrubs = project.vegetation.shrubs.map(([x, n, r], i) => {
      const g = new THREE.IcosahedronGeometry(r, 1);
      g.scale(1, 0.7, 1);
      g.rotateY(i * 0.7);
      g.translate(x, h(n) + r * 0.34, -n);
      return g;
    });
    landscape.push(
      makeUnit({ id: 'arbustos', name: 'Arbustos y cubresuelos', level: 'sitio', layer: 'terreno' }, [{ geometry: mergeAll(shrubs), material: 'follajeOscuro' }], materials)
    );
  }

  // ── Superposiciones del terreno ──
  const labels = [];
  const overlays = {
    curvas: new THREE.Group(),
    huella: new THREE.Group(),
    cotas: new THREE.Group(),
  };
  for (const [name, g] of Object.entries(overlays)) g.name = `overlay-${name}`;

  // Curvas de nivel
  const interior = [];
  const border = [];
  site.contours.forEach((n, i) => {
    const edge = i === 0 || i === site.contours.length - 1;
    if (edge) {
      const band = i === 0 ? [0, 0.16] : [site.depth - 0.16, site.depth];
      for (const [a, b] of dashes(0, site.width, 0.8, 0.4)) border.push([a, b, band[0], band[1]]);
    } else {
      interior.push([0, site.width, n - 0.045, n + 0.045]);
    }
    const z = h(n);
    labels.push({
      overlay: 'curvas',
      text: formatLevel(z),
      extra: edge ? ' · curva de borde' : '', // se oculta en visores estrechos
      className: edge ? 'label3d--accent' : '',
      // todas en columna junto al lindero oriente; las de borde se distinguen por color y texto
      position: new THREE.Vector3(site.width + 0.35, z + (edge ? 0.05 : 0), -n),
      align: 'left',
    });
  });
  overlays.curvas.add(new THREE.Mesh(drapedRects(interior, h, 0.02), materials.curva));
  overlays.curvas.add(new THREE.Mesh(drapedRects(border, h, 0.025), materials.curvaBorde));

  // Huella de la casa sobre el terreno
  const pb = project.footprints.groundFloor;
  const pa = project.footprints.upperFloor;
  const w = 0.12;
  overlays.huella.add(new THREE.Mesh(drapedRects([[pb.x[0], pb.x[1], pb.n[0], pb.n[1]]], h, 0.018), materials.huellaRelleno));
  overlays.huella.add(
    new THREE.Mesh(
      drapedRects(
        [
          [pb.x[0], pb.x[1], pb.n[0], pb.n[0] + w],
          [pb.x[0], pb.x[1], pb.n[1] - w, pb.n[1]],
          [pb.x[0], pb.x[0] + w, pb.n[0], pb.n[1]],
          [pb.x[1] - w, pb.x[1], pb.n[0], pb.n[1]],
        ],
        h,
        0.03
      ),
      materials.huellaLinea
    )
  );
  if (pa) {
    const paDash = [];
    const wd = 0.06;
    for (const [a, b] of dashes(pa.x[0], pa.x[1], 0.5, 0.3)) paDash.push([a, b, pa.n[0], pa.n[0] + wd], [a, b, pa.n[1] - wd, pa.n[1]]);
    for (const [a, b] of dashes(pa.n[0], pa.n[1], 0.5, 0.3)) paDash.push([pa.x[0], pa.x[0] + wd, a, b], [pa.x[1] - wd, pa.x[1], a, b]);
    overlays.huella.add(new THREE.Mesh(drapedRects(paDash, h, 0.03), materials.huellaLinea));
    labels.push({ overlay: 'huella', text: `Planta alta ${pa.area} m² (proyección)`, className: '', position: new THREE.Vector3((pa.x[0] + pa.x[1]) / 2, h(pa.n[1] - 1.2) + 0.05, -(pa.n[1] - 1.2)) });
  }
  if (project.terrace) {
    const tr = project.terrace;
    const trDash = [];
    for (const [a, b] of dashes(tr.x[0], tr.x[1], 0.35, 0.25)) trDash.push([a, b, tr.n[1] - 0.05, tr.n[1]]);
    for (const [a, b] of dashes(tr.n[0], tr.n[1], 0.35, 0.25)) trDash.push([tr.x[0], tr.x[0] + 0.05, a, b], [tr.x[1] - 0.05, tr.x[1], a, b]);
    overlays.huella.add(new THREE.Mesh(drapedRects(trDash, h, 0.03), materials.huellaLinea));
    const tn = tr.n[0] + (tr.n[1] - tr.n[0]) * 0.8;
    labels.push({ overlay: 'huella', text: tr.name, className: '', position: new THREE.Vector3((tr.x[0] + tr.x[1]) / 2, h(tn) + 0.05, -tn) });
  }
  const cn = (pb.n[0] + pb.n[1]) / 2;
  labels.push({ overlay: 'huella', text: `Huella ${pb.name?.toLowerCase() || 'planta baja'} · ${pb.area} m²`, className: 'label3d--accent', position: new THREE.Vector3((pb.x[0] + pb.x[1]) / 2, h(cn) + 0.05, -cn) });

  // Cotas generales y desnivel
  const W = site.width;
  const D = site.depth;
  const dy = 0.006;
  const cotaBoxes = [
    [0, W, 1.12, 1.17, site.frontLevel + dy, site.frontLevel + dy + 0.012],
    [-0.025, 0.025, 0.0, 1.5, site.frontLevel + dy, site.frontLevel + dy + 0.012],
    [W - 0.025, W + 0.025, 0.0, 1.5, site.frontLevel + dy, site.frontLevel + dy + 0.012],
    [-0.03, 0.03, 0.95, 1.35, site.frontLevel + dy, site.frontLevel + dy + 0.02],
    [W - 0.03, W + 0.03, 0.95, 1.35, site.frontLevel + dy, site.frontLevel + dy + 0.02],
  ].map(([x0, x1, a, b, z0, z1]) => [x0, x1, -b, -a, z0, z1]);
  const xr = -0.9;
  const absDiff = Math.abs(site.frontLevel - site.backLevel);
  if (absDiff > 0.02) {
    for (const [a, b] of dashes(0, D, 0.6, 0.4)) cotaBoxes.push([xr - 0.025, xr + 0.025, a, b, site.frontLevel - 0.02, site.frontLevel + 0.02]);
    cotaBoxes.push([xr - 0.04, xr + 0.04, D - 0.04, D + 0.04, Math.min(site.backLevel, site.frontLevel), Math.max(site.backLevel, site.frontLevel)]);
  }
  cotaBoxes.push([xr - 0.25, 0, -0.02, 0.02, site.frontLevel - 0.02, site.frontLevel + 0.02]);
  cotaBoxes.push([xr - 0.25, 0, D - 0.02, D + 0.02, site.backLevel - 0.02, site.backLevel + 0.02]);
  overlays.cotas.add(new THREE.Mesh(boxesGeometry(cotaBoxes), materials.cota));
  // línea del perfil del terreno junto al lindero poniente (sigue pendientes curvas o uniformes)
  overlays.cotas.add(new THREE.Mesh(drapedRects([[xr - 0.03, xr + 0.03, 0, D]], h, 0.02), materials.cota));
  labels.push({ overlay: 'cotas', text: `${W.toFixed(2)} m`, className: 'label3d--strong', position: new THREE.Vector3(W / 2, site.frontLevel + 0.05, 1.45) });
  labels.push({ overlay: 'cotas', text: `${D.toFixed(2)} m`, className: 'label3d--strong', position: new THREE.Vector3(xr - 0.3, h(D / 2) + 0.05, -D / 2), align: 'right' });
  labels.push({
    overlay: 'cotas',
    text: absDiff > 0.02 ? `Desnivel ${absDiff.toFixed(2)} m` : 'Predio plano · +0.00',
    className: 'label3d--accent',
    position: new THREE.Vector3(xr - 0.3, (site.frontLevel + site.backLevel) / 2, -D),
    align: 'right',
  });

  // ── Elementos fijos de lectura: mesa, norte y calle ──
  const fixed = new THREE.Group();
  fixed.name = 'site-fixed';
  const table = new THREE.Mesh(new THREE.PlaneGeometry(260, 260), materials.sombra);
  table.rotation.x = -Math.PI / 2;
  table.position.set(site.width / 2, base - 0.002, -site.depth / 2);
  table.receiveShadow = true;
  table.userData.isTable = true;
  fixed.add(table);

  const north = new THREE.Shape([new THREE.Vector2(0, 1.7), new THREE.Vector2(0.85, -0.95), new THREE.Vector2(0, -0.45), new THREE.Vector2(-0.85, -0.95)]);
  const northGeo = new THREE.ShapeGeometry(north);
  northGeo.rotateX(-Math.PI / 2);
  const northPos = new THREE.Vector3(site.width + 4.6, base + 0.004, -(site.depth - 2.5));
  northGeo.translate(northPos.x, northPos.y, northPos.z);
  const ring = new THREE.RingGeometry(1.95, 2.05, 48);
  ring.rotateX(-Math.PI / 2);
  ring.translate(northPos.x, northPos.y, northPos.z);
  const northArrow = new THREE.Group();
  northArrow.name = 'flecha-norte';
  northArrow.add(new THREE.Mesh(northGeo, materials.norte), new THREE.Mesh(ring, materials.norte));
  fixed.add(northArrow);
  labels.push({ always: true, text: 'N', className: 'label3d--north', position: new THREE.Vector3(northPos.x, northPos.y + 0.02, northPos.z - 2.6) });
  labels.push({ always: true, text: st.name, className: 'label3d--street', position: new THREE.Vector3(site.width / 2, st.roadLevel + 0.02, -roadMid) });

  return { terrain, street, landscape, overlays, fixed, northArrow, labels };
}
