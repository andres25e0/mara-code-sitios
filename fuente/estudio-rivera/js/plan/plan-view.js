// Plano del terreno en SVG, generado con las coordenadas del proyecto.
// 1 m = 10 unidades SVG. x = X·10, y = −N·10 (el norte queda arriba).
// Al acercarse aparece la planta baja de la casa (muros cortados a 1.20 m, huecos, muebles y espacios),
// generada con el mismo modelo que el visor 3D.
import { terrainLevelAt, formatLevel } from '../data/casa-umbral.js';
import { planCut, roomArea } from '../data/model-cut.js';
import { prefersReducedMotion } from '../core/dom.js';

const U = 10;
const sx = (x) => +(x * U).toFixed(2);
const sy = (n) => +(-n * U).toFixed(2);
const P = (x, n) => `${sx(x)},${sy(n)}`;
const fmt = (v) => v.toFixed(2);

// Píxeles por metro a partir de los cuales cambia el nivel de detalle
const FAR_PPM = 12.4; // por debajo se ocultan los rótulos secundarios
const NEAR_PPM = 23; // desde aquí se dibuja el interior de la planta baja

const COLORS = {
  ink: '#1f1f1f',
  line: '#8a94a3',
  contour: '#6e7b8b',
  accent: '#0b57d0',
  green: '#e5f0e8',
  greenFar: '#d7e8dc',
  greenLine: '#9abaa4',
  tree: '#cde3d3',
  treeLine: '#78a586',
  gravel: '#edf1f7',
  sidewalk: '#e7ecf3',
  road: '#bbc4d1',
  deck: '#f2e8dc',
  floor: '#ffffff',
  poche: '#252d3a',
  furniture: '#f3f6fb',
  rug: '#e8eff9',
};

function line(x1, n1, x2, n2, cls = '', attrs = '') {
  return `<line class="ns ${cls}" x1="${sx(x1)}" y1="${sy(n1)}" x2="${sx(x2)}" y2="${sy(n2)}" ${attrs}/>`;
}
function rectEl(x0, x1, n0, n1, attrs = '') {
  return `<rect x="${sx(x0)}" y="${sy(n1)}" width="${sx(x1 - x0)}" height="${sx(n1 - n0)}" ${attrs}/>`;
}
// Rectángulo como subtrayecto: permite unir muchos en un solo <path>
function rectPath([x0, x1, n0, n1]) {
  return `M${P(x0, n0)}H${sx(x1)}V${sy(n1)}H${sx(x0)}Z`;
}
function polyline(points) {
  return points.map(([x, n], i) => `${i ? 'L' : 'M'}${P(x, n)}`).join('');
}
function text(x, n, content, attrs = '') {
  return `<text x="${sx(x)}" y="${sy(n)}" ${attrs}>${content}</text>`;
}
const escText = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Cota (línea de dimensión) horizontal o vertical con marcas a 45°
function dimH(n, xs, labelOffset = 0.35) {
  let d = `M${P(xs[0], n)}H${sx(xs[xs.length - 1])}`;
  for (const x of xs) d += `M${P(x - 0.28, n - 0.28)}L${P(x + 0.28, n + 0.28)}`;
  let out = `<path class="ns" d="${d}" stroke="${COLORS.ink}" stroke-width="1.1" fill="none"/>`;
  for (let i = 0; i < xs.length - 1; i++) {
    const mid = (xs[i] + xs[i + 1]) / 2;
    out += text(mid, n + labelOffset, fmt(xs[i + 1] - xs[i]), 'text-anchor="middle" class="t-strong t-sm"');
  }
  return out;
}
function dimV(x, ns, labelOffset = -0.35) {
  let d = `M${P(x, ns[0])}V${sy(ns[ns.length - 1])}`;
  for (const n of ns) d += `M${P(x - 0.28, n - 0.28)}L${P(x + 0.28, n + 0.28)}`;
  let out = `<path class="ns" d="${d}" stroke="${COLORS.ink}" stroke-width="1.1" fill="none"/>`;
  for (let i = 0; i < ns.length - 1; i++) {
    const mid = (ns[i] + ns[i + 1]) / 2;
    out += `<text transform="translate(${sx(x + labelOffset)} ${sy(mid)}) rotate(-90)" text-anchor="middle" class="t-strong t-sm">${fmt(ns[i + 1] - ns[i])}</text>`;
  }
  return out;
}

function levelMark(x, n, label, cls = '') {
  // símbolo de cota de nivel: círculo con cuadrantes
  const r = 0.32;
  return `<g class="level-mark ${cls}">
    <circle cx="${sx(x)}" cy="${sy(n)}" r="${sx(r)}" fill="#ffffff" stroke="${COLORS.ink}" class="ns" stroke-width="1"/>
    <path d="M${sx(x)},${sy(n)} v${-sx(r)} a${sx(r)},${sx(r)} 0 0 1 ${sx(r)},${sx(r)} z M${sx(x)},${sy(n)} v${sx(r)} a${sx(r)},${sx(r)} 0 0 1 ${-sx(r)},${-sx(r)} z" fill="${COLORS.ink}"/>
    ${text(x + 0.55, n, label, 'dy="0.36em" class="t-strong t-sm"')}
  </g>`;
}

/** Superficie de un recinto a partir de su rectángulo interior, con un decimal. */
export { roomArea };

// Planta baja de la casa, cortada a 1.20 m sobre el piso: se ve solo con suficiente acercamiento
function groundFloorPlan(project) {
  const { model } = project;
  const info = model.plan.pb;
  const cut = planCut(model, 'pb', info.cut);
  const pb = project.footprints.groundFloor;
  const ink = `stroke="${COLORS.ink}"`;
  let g = '';

  // piso interior (si la losa de PB tiene patio interior, se recorta con fill-rule="evenodd")
  const pbSlab = (model.slabs || []).find((s) => s.level === 'pb' && s.layer === 'estructura' && !s.id.includes('terraza') && !s.id.includes('balcon'));
  if (pbSlab?.holes?.length) {
    const polyPath = (pts) => pts.map(([x, n], i) => `${i ? 'L' : 'M'}${P(x, n)}`).join('') + 'Z';
    const d = polyPath(pbSlab.outline) + pbSlab.holes.map(polyPath).join('');
    g += `<path d="${d}" fill="${COLORS.floor}" fill-rule="evenodd"/>`;
  } else {
    g += rectEl(pb.x[0], pb.x[1], pb.n[0], pb.n[1], `fill="${COLORS.floor}"`);
  }

  // muebles: tapetes primero, después el resto; cada mueble es un solo trazo
  const isRug = (id) => id.includes('tapete');
  const furniture = [...cut.furniture].sort((a, b) => (isRug(b.id) ? 1 : 0) - (isRug(a.id) ? 1 : 0));
  for (const f of furniture) {
    const rug = isRug(f.id);
    const d = f.rects.map((r) => rectPath(r.rect)).join('');
    g += rug
      ? `<path class="ns" d="${d}" fill="${COLORS.rug}" stroke="#b8c7dc" stroke-width="0.8" stroke-dasharray="3 2"/>`
      : `<path class="ns" d="${d}" fill="${COLORS.furniture}" stroke="#7b8798" stroke-width="0.8"><title>${escText(f.name)}</title></path>`;
  }

  // escalera: huellas bajo el corte (continuas) y sobre él (discontinuas), línea de corte y sentido de subida
  const st = cut.stair;
  if (st) {
    g += rectEl(st.x[0], st.x[1], st.n[0], st.n[1], `fill="#eef2f8" stroke="${COLORS.line}" class="ns" stroke-width="0.8"`);
    let below = '';
    let above = '';
    for (const t of st.treads.slice(1)) {
      const seg = `M${P(st.x[0], t.n)}H${sx(st.x[1])}`;
      if (t.below) below += seg;
      else above += seg;
    }
    g += `<path class="ns" d="${below}" stroke="#5f6b7a" stroke-width="0.8" fill="none"/>`;
    g += `<path class="ns" d="${above}" stroke="#9aa5b4" stroke-width="0.8" stroke-dasharray="2 2" fill="none"/>`;
    const c = st.cutN;
    const xm = st.x[0] + 0.27;
    g += `<path class="ns" d="M${P(st.x[0], c - 0.2)}L${P(xm - 0.08, c - 0.04)}L${P(xm + 0.08, c + 0.1)}L${P(xm - 0.04, c + 0.02)}L${P(st.x[1], c + 0.24)}" stroke="${COLORS.ink}" stroke-width="1.1" fill="none"/>`;
    g += `<path class="ns" d="M${P(xm, st.n[0] + 0.12)}V${sy(c - 0.34)}" ${ink} stroke-width="1" fill="none"/>`;
    g += `<path d="M${P(xm - 0.13, c - 0.5)}L${P(xm, c - 0.2)}L${P(xm + 0.13, c - 0.5)}Z" fill="${COLORS.ink}"/>`;
    g += `<circle cx="${sx(xm)}" cy="${sy(st.n[0] + 0.12)}" r="0.7" fill="${COLORS.ink}"/>`;
  }

  // huecos cortados: ventanas con su cristal y puertas con el giro de la hoja
  for (const o of cut.openings) {
    if (!o.cut) continue;
    const [x0, x1, n0, n1] = o.rect;
    if (o.kind === 'window' || o.kind === 'slider') {
      g += rectEl(x0, x1, n0, n1, `fill="#fbfaf7"`);
      const thin = `stroke="#4b4741" stroke-width="0.8"`;
      if (o.alongX) {
        const m = (n0 + n1) / 2;
        let d = `M${P(x0, n0)}H${sx(x1)}M${P(x0, n1)}H${sx(x1)}`;
        d += o.kind === 'slider' ? `M${P(x0, m - 0.025)}H${sx(x1)}M${P(x0, m + 0.025)}H${sx(x1)}` : `M${P(x0, m)}H${sx(x1)}`;
        g += `<path class="ns" d="${d}" ${thin} fill="none"><title>${escText(o.name)}</title></path>`;
      } else {
        const m = (x0 + x1) / 2;
        let d = `M${P(x0, n0)}V${sy(n1)}M${P(x1, n0)}V${sy(n1)}`;
        d += o.kind === 'slider' ? `M${P(m - 0.025, n0)}V${sy(n1)}M${P(m + 0.025, n0)}V${sy(n1)}` : `M${P(m, n0)}V${sy(n1)}`;
        g += `<path class="ns" d="${d}" ${thin} fill="none"><title>${escText(o.name)}</title></path>`;
      }
    } else if (o.kind === 'door' || o.kind === 'pivot') {
      g += rectEl(x0, x1, n0, n1, `fill="${COLORS.floor}"`);
      if (o.swing) {
        g += `<path class="ns" d="${polyline(o.swing.arc)}" stroke="#6f6a61" stroke-width="0.8" fill="none"/>`;
        g += `<path class="ns" d="${polyline([o.swing.hinge, o.swing.leafEnd])}" ${ink} stroke-width="1.6" fill="none"><title>${escText(o.name)}</title></path>`;
      }
    }
  }

  // muros y columnas cortados: un solo relleno oscuro (sin costuras entre piezas)
  g += `<path d="${cut.poche.map(rectPath).join('')}" fill="${COLORS.poche}"/>`;

  // barandales perimetrales de planta baja (terrazas y balcones con desnivel > 0.60 m)
  const rails = (model.parts || []).filter((p) => p.level === 'pb' && p.id.includes('barandal'));
  if (rails.length) {
    let rd = '';
    for (const r of rails) {
      for (const m of r.meshes || [{ material: r.material, boxes: r.boxes }]) {
        if (m.material === 'cristal') continue;
        for (const bx of m.boxes) rd += rectPath(bx.slice(0, 4));
      }
    }
    if (rd) g += `<path d="${rd}" fill="#4b5563"/>`;
  }

  // espacios
  for (const r of model.rooms) {
    if (r.level !== 'pb' || r.exterior) continue;
    if (r.along && st) {
      // rótulo a lo largo de la escalera, colocado sobre el tramo alto para no chocar con el corte en zigzag
      const tx = st.x[1] - 0.32;
      const tn = st.cutN + (st.n[1] - st.cutN) * 0.54;
      g += `<text transform="translate(${sx(tx)} ${sy(tn)}) rotate(-90)" text-anchor="middle" dy="0.35em" class="t-room-sub t-room-along">${escText(r.name)} · ${escText(r.note || '')}</text>`;
      continue;
    }
    const area = roomArea(r);
    const sub = area ? `${area} m²` : r.note || '';
    g += text(r.at[0], r.at[1], escText(r.name), `text-anchor="middle" dy="-0.15em" class="t-room"`);
    if (sub) g += text(r.at[0], r.at[1], escText(sub), `text-anchor="middle" dy="1.05em" class="t-room-sub"`);
  }
  return g;
}

export function buildPlanSvg(project) {
  const { site, footprints, terrace, access, streetWall, vegetation, freeStrip, zones } = project;
  const W = site.width;
  const D = site.depth;
  const b = project.plan.bounds;
  const vb = { x: sx(b.x[0]), y: sy(b.n[1]), w: sx(b.x[1] - b.x[0]), h: sx(b.n[1] - b.n[0]) };
  const st = site.street;
  const pb = footprints.groundFloor;
  const pa = footprints.upperFloor;
  const streetX = [b.x[0] - 40, b.x[1] + 40];

  // ── Calle, banqueta y predio ──
  let base = '';
  base += rectEl(streetX[0], streetX[1], st.road[0], st.road[1], `fill="${COLORS.road}"`);
  base += rectEl(streetX[0], streetX[1], st.sidewalk[0], st.sidewalk[1], `fill="${COLORS.sidewalk}"`);
  base += line(streetX[0], st.sidewalk[0], streetX[1], st.sidewalk[0], '', `stroke="${COLORS.line}" stroke-width="1"`);
  const roadMid = (st.road[0] + st.road[1]) / 2;
  base += line(streetX[0], roadMid, streetX[1], roadMid, '', 'stroke="#ffffff" stroke-width="1.5" stroke-dasharray="10 8"');
  base += text(W / 2, roadMid - 1.6, st.name, 'text-anchor="middle" class="t-onroad t-caps t-xl"');
  base += text(W / 2, roadMid + 1.35, 'Frente al sur · nivel de calle +0.00', 'text-anchor="middle" class="t-sm t-muted"');

  // Zona verde: el tono baja con el terreno (más claro en la calle, más oscuro al fondo)
  base += rectEl(0, W, 0, D, `fill="url(#g-slope)"`);
  // Pavimentos exteriores (ej. patio central de piedra)
  for (const pv of project.sitePaving || []) {
    for (const [x0, x1, n0, n1] of pv.rects) {
      base += rectEl(x0, x1, n0, n1, `fill="${pv.planFill || '#e4e8ef'}" stroke="${COLORS.line}" class="ns" stroke-width="1"`);
    }
  }
  // Espejos y canales de agua (rotación vertical cuando el canal es angosto y largo)
  for (const wf of project.waterFeatures || []) {
    base += rectEl(wf.x[0], wf.x[1], wf.n[0], wf.n[1], `fill="#cde0fc" stroke="${COLORS.accent}" class="ns" stroke-width="1.2"`);
    const wcx = (wf.x[0] + wf.x[1]) / 2;
    const wcn = (wf.n[0] + wf.n[1]) / 2;
    const vertical = wf.n[1] - wf.n[0] > (wf.x[1] - wf.x[0]) * 1.4;
    if (vertical) {
      base += `<text transform="translate(${sx(wcx)} ${sy(wcn)}) rotate(-90)" text-anchor="middle" dy="0.35em" class="t-sm t-accent">${escText(wf.name)}</text>`;
    } else {
      base += text(wcx, wcn, escText(wf.name), 'text-anchor="middle" dy="0.35em" class="t-sm t-accent"');
    }
  }
  // Franja lateral libre (grava)
  if (freeStrip) {
    base += rectEl(freeStrip.x[0], freeStrip.x[1], freeStrip.n[0], freeStrip.n[1], `fill="url(#p-gravel)" stroke="${COLORS.line}" stroke-dasharray="5 4" class="ns" stroke-width="1"`);
  }
  // Andador de acceso
  if (access?.walkway) {
    base += rectEl(access.walkway.x[0], access.walkway.x[1], access.walkway.n[0], access.walkway.n[1], `fill="#eaeff6" stroke="${COLORS.line}" class="ns" stroke-width="1"`);
  }
  // Terraza y escalinata
  if (terrace) {
    base += rectEl(terrace.x[0], terrace.x[1], terrace.n[0], terrace.n[1], `fill="url(#p-deck)" stroke="${COLORS.line}" class="ns" stroke-width="1"`);
    if (terrace.pergola) {
      base += rectEl(terrace.pergola.x[0], terrace.pergola.x[1], terrace.pergola.n[0], terrace.pergola.n[1], `fill="none" stroke="#647080" stroke-dasharray="2 3" class="ns" stroke-width="1"`);
    }
    if (terrace.stair) {
      const ts = terrace.stair;
      base += rectEl(ts.x[0], ts.x[1], ts.n[0], ts.n[1], `fill="#eaeff6" stroke="${COLORS.line}" class="ns" stroke-width="1"`);
      let risers = '';
      for (let k = 1; k < ts.risers - 1; k++) risers += `M${P(ts.x[0], ts.n[0] + k * ts.going)}H${sx(ts.x[1])}`;
      base += `<path class="ns" d="${risers}" stroke="${COLORS.line}" stroke-width="0.8" fill="none"/>`;
      const stairMid = (ts.x[0] + ts.x[1]) / 2;
      base += line(stairMid, ts.n[0] + 0.2, stairMid, ts.n[1] - 0.25, '', `stroke="${COLORS.ink}" stroke-width="1"`);
      base += `<path d="M${P(stairMid - 0.22, ts.n[1] - 0.55)} L${P(stairMid, ts.n[1] - 0.15)} L${P(stairMid + 0.22, ts.n[1] - 0.55)}" fill="none" stroke="${COLORS.ink}" class="ns" stroke-width="1"/>`;
      base += text(ts.x[0] - 0.3, (ts.n[0] + ts.n[1]) / 2, 'baja al jardín', 'dy="0.35em" text-anchor="end" class="t-sm t-muted lod"');
    }
  }
  // Barda y puerta peatonal
  if (streetWall) {
    base += `<path d="${streetWall.segments.map(([x0, x1]) => rectPath([x0, x1, streetWall.n[0], streetWall.n[1]])).join('')}" fill="#848f9e"/>`;
  }
  // Vegetación
  for (const t of vegetation?.trees || []) {
    base += `<circle cx="${sx(t.x)}" cy="${sy(t.n)}" r="${sx(t.canopy)}" fill="${COLORS.tree}" fill-opacity="0.88" stroke="${COLORS.treeLine}" class="ns" stroke-width="1"/>`;
    base += `<circle cx="${sx(t.x)}" cy="${sy(t.n)}" r="${sx(0.12)}" fill="${COLORS.treeLine}"/>`;
  }
  for (const [x, n, r] of vegetation?.shrubs || []) {
    base += `<circle cx="${sx(x)}" cy="${sy(n)}" r="${sx(r)}" fill="#c2decb" stroke="${COLORS.treeLine}" class="ns" stroke-width="0.8"/>`;
  }

  // ── Retícula de coordenadas (dos trazos: cada metro y cada 5 m) ──
  let minor = '';
  let major = '';
  for (let x = 1; x < W; x++) (x % 5 === 0 ? (major += `M${P(x, 0)}V${sy(D)}`) : (minor += `M${P(x, 0)}V${sy(D)}`));
  for (let n = 1; n < D; n++) (n % 5 === 0 ? (major += `M${P(0, n)}H${sx(W)}`) : (minor += `M${P(0, n)}H${sx(W)}`));
  let grid = `<path class="ns" d="${minor}" stroke="#1e1d1b" stroke-opacity="0.07" stroke-width="1" fill="none"/>`;
  grid += `<path class="ns" d="${major}" stroke="#1e1d1b" stroke-opacity="0.16" stroke-width="1" fill="none"/>`;
  let ticks = '';
  const xTicks = [];
  for (let x = 0; x < W; x += 5) xTicks.push(x);
  if (xTicks[xTicks.length - 1] !== W) xTicks.push(W);
  for (const x of xTicks) {
    ticks += `M${P(x, 0)}V${sy(-0.35)}`;
    grid += text(x, -0.95, String(x), 'text-anchor="middle" class="t-sm t-muted"');
  }
  grid += text(W + 0.9, -0.95, 'X (m) →', 'class="t-sm t-muted"');
  const nTicks = [];
  for (let n = 0; n < D; n += 5) nTicks.push(n);
  if (nTicks[nTicks.length - 1] !== D) nTicks.push(D);
  for (const n of nTicks) {
    ticks += `M${P(0, n)}H${sx(-0.35)}`;
    if (n > 0) grid += text(-0.6, n, String(n), 'dy="0.36em" text-anchor="end" class="t-sm t-muted"');
  }
  grid += `<path class="ns" d="${ticks}" stroke="${COLORS.ink}" stroke-width="1" fill="none"/>`;
  grid += text(-0.6, D + 1.1, 'N (m) ↑', 'text-anchor="end" class="t-sm t-muted"');

  // ── Curvas de nivel ──
  let contours = '';
  site.contours.forEach((n, i) => {
    const edge = i === 0 || i === site.contours.length - 1;
    const z = terrainLevelAt(site, n);
    if (edge) {
      contours += line(0, n, W, n, '', `stroke="${COLORS.accent}" stroke-width="2.4" stroke-dasharray="9 5"`);
      const above = i === 0;
      contours += above
        ? text(W - 0.4, n + 0.55, `${formatLevel(z)} · curva de borde`, 'text-anchor="end" class="t-accent t-sm"')
        : text(0.4, n - 0.55, `${formatLevel(z)} · curva de borde`, 'dy="0.75em" class="t-accent t-sm"');
    } else {
      contours += line(0, n, W, n, '', `stroke="${COLORS.contour}" stroke-width="1.2"`);
      contours += text(0.4, n + 0.3, formatLevel(z), 'class="t-muted t-sm"');
    }
  });
  // Indicador de pendiente (solo si hay desnivel)
  const diff = site.frontLevel - site.backLevel;
  if (Math.abs(diff) > 0.05) {
    const pct = Math.round((Math.abs(diff) / D) * 100);
    const sxArrow = W - 1.8;
    const nA = D * 0.72;
    const nB = Math.min(D - 2.2, nA + 4.8);
    contours += '<g class="lod">';
    contours += line(sxArrow, nA, sxArrow, nB, '', `stroke="${COLORS.contour}" stroke-width="1.2"`);
    contours += `<path d="M${P(sxArrow - 0.3, nB - 0.65)} L${P(sxArrow, nB)} L${P(sxArrow + 0.3, nB - 0.65)}" fill="none" stroke="${COLORS.contour}" class="ns" stroke-width="1.2"/>`;
    contours += `<text transform="translate(${sx(sxArrow + 0.65)} ${sy((nA + nB) / 2)}) rotate(-90)" text-anchor="middle" class="t-sm t-muted">${diff > 0 ? 'baja' : 'sube'} ${pct || 2} % al norte</text>`;
    contours += '</g>';
  }

  // ── Huella de la casa ──
  let footprint = '<g class="far-only">';
  footprint += rectEl(pb.x[0], pb.x[1], pb.n[0], pb.n[1], `fill="url(#p-hatch)" stroke="${COLORS.accent}" class="ns" stroke-width="2.4"`);
  const cx = (pb.x[0] + pb.x[1]) / 2;
  const cn = (pb.n[0] + pb.n[1]) / 2;
  footprint += text(cx, cn + 1.8, escText(project.name), 'text-anchor="middle" class="t-accent t-caps t-sm"');
  footprint += text(cx, cn + 1.8, `PB ${pb.area} m² · ${formatLevel(pb.level)}`, 'dy="1.45em" text-anchor="middle" class="t-strong t-sm"');
  if (pa) {
    footprint += text(cx, cn + 1.8, `PA ${pa.area} m² · ${formatLevel(pa.level)}`, 'dy="2.75em" text-anchor="middle" class="t-sm lod"');
    footprint += text(cx, cn + 1.8, `Cubierta ${formatLevel(project.levels.roofTop)}`, 'dy="4.05em" text-anchor="middle" class="t-sm t-muted lod"');
    footprint += text(pa.x[1] - 0.25, pa.n[0] + 0.35, 'proyección PA', 'text-anchor="end" class="t-sm t-accent lod"');
  } else {
    footprint += text(cx, cn + 1.8, `Cubierta ${formatLevel(project.levels.roofTop)}`, 'dy="2.75em" text-anchor="middle" class="t-sm t-muted lod"');
  }
  if (access?.door) {
    const door = access.door;
    footprint += line(door.x[0], door.n, door.x[1], door.n, '', 'stroke="#ffffff" stroke-width="3"');
  }
  footprint += '</g>';
  footprint += `<g class="near">${groundFloorPlan(project)}</g>`;
  if (pa) {
    footprint += rectEl(pa.x[0], pa.x[1], pa.n[0], pa.n[1], `fill="none" stroke="${COLORS.accent}" class="ns pa-projection" stroke-width="1.3" stroke-dasharray="7 4"`);
  }

  // ── Acceso peatonal ──
  let accessLayer = '';
  if (access?.walkway) {
    const ax = (access.walkway.x[0] + access.walkway.x[1]) / 2;
    const endN = Math.max(access.walkway.n[1] - 0.6, 1.5);
    accessLayer += line(ax, -3.6, ax, endN, '', `stroke="${COLORS.accent}" stroke-width="2"`);
    accessLayer += `<path d="M${P(ax - 0.45, endN - 0.35)} L${P(ax, endN + 0.65)} L${P(ax + 0.45, endN - 0.35)} Z" fill="${COLORS.accent}"/>`;
    accessLayer += `<circle cx="${sx(ax)}" cy="${sy(-3.6)}" r="${sx(0.22)}" fill="${COLORS.accent}"/>`;
    accessLayer += text(ax + 1.0, Math.min(2.7, endN * 0.6), 'Acceso peatonal', 'class="t-accent t-sm"');
    accessLayer += text(ax + 1.0, Math.min(2.7, endN * 0.6), `andador ${formatLevel(site.frontLevel)} → ${formatLevel(project.levels.groundFloor)}`, 'dy="1.3em" class="t-sm t-muted lod"');
  }

  // ── Etiquetas de zonas ──
  let zoneLabels = '';
  for (const z of zones || []) {
    if (z.vertical) {
      const label = (x, n, cls) => `<text transform="translate(${sx(x)} ${sy(n)}) rotate(-90)" text-anchor="middle" class="t-sm t-muted t-caps ${cls}">${z.name}</text>`;
      if (z.near) zoneLabels += label(z.x, z.n, 'lod far-only') + label(z.near[0], z.near[1], 'near');
      else zoneLabels += label(z.x, z.n, 'lod');
    } else {
      zoneLabels += text(z.x, z.n, z.name, 'text-anchor="middle" class="t-sm t-muted t-caps"');
    }
  }
  if (terrace) {
    const tcx = (terrace.x[0] + terrace.x[1]) / 2;
    const tcn = (terrace.n[0] + terrace.n[1]) / 2;
    zoneLabels += text(tcx, tcn + 0.2, `${escText(terrace.name)} ${formatLevel(terrace.level)}`, 'text-anchor="middle" class="t-sm t-strong"');
    if (terrace.pergola) zoneLabels += text(tcx, tcn + 0.2, 'con pérgola', 'dy="1.3em" text-anchor="middle" class="t-sm t-muted lod"');
  }
  if (freeStrip) {
    const fy = freeStrip.n[0] + 1.3;
    zoneLabels += '<g class="lod">';
    let fd = `M${P(freeStrip.x[0], fy)}H${sx(freeStrip.x[1])}`;
    for (const x of freeStrip.x) fd += `M${P(x - 0.2, fy - 0.2)}L${P(x + 0.2, fy + 0.2)}`;
    zoneLabels += `<path class="ns" d="${fd}" stroke="${COLORS.ink}" stroke-width="1.1" fill="none"/>`;
    zoneLabels += text((freeStrip.x[0] + freeStrip.x[1]) / 2, fy + 0.35, fmt(freeStrip.x[1] - freeStrip.x[0]), 'text-anchor="middle" class="t-sm"');
    zoneLabels += '</g>';
  }

  // ── Cotas ──
  let ext = '';
  ext += `M${P(0, D + 0.3)}V${sy(D + 3.1)}M${P(W, D + 0.3)}V${sy(D + 3.1)}`;
  ext += `M${P(W + 0.3, 0)}H${sx(W + 3.1)}M${P(W + 0.3, D)}H${sx(W + 3.1)}`;
  let extLight = '';
  for (const x of [pb.x[0], pb.x[1]]) extLight += `M${P(x, pb.n[1] + 0.2)}V${sy(D + 1.85)}`;
  const nMarks = [pb.n[0], pb.n[1]];
  if (terrace && terrace.n[1] > pb.n[1]) nMarks.push(terrace.n[1]);
  for (const n of nMarks) extLight += `M${P(pb.x[1] + 0.2, n)}H${sx(W + 1.85)}`;
  let dims = `<path class="ns" d="${ext}" stroke="${COLORS.ink}" stroke-opacity="0.5" stroke-width="0.8" fill="none"/>`;
  dims += `<path class="ns" d="${extLight}" stroke="${COLORS.ink}" stroke-opacity="0.25" stroke-width="0.8" stroke-dasharray="3 3" fill="none"/>`;
  const xSpan = [0, pb.x[0], pb.x[1], W].filter((v, idx, arr) => idx === 0 || v > arr[idx - 1] + 0.1);
  const nSpan = [0, ...nMarks, D].filter((v, idx, arr) => idx === 0 || v > arr[idx - 1] + 0.1);
  dims += dimH(D + 1.55, xSpan);
  dims += dimH(D + 2.85, [0, W]);
  dims += dimV(W + 1.55, nSpan);
  dims += dimV(W + 2.85, [0, D]);
  dims += levelMark(1.2, -1.3, `${formatLevel(site.frontLevel)} calle`);
  dims += levelMark(Math.min(W - 4.5, W * 0.7), D - 1.4, `${formatLevel(site.backLevel)} fondo`);
  if (terrace) dims += levelMark(Math.min(terrace.x[1] - 1.5, W - 2.5), (terrace.n[0] + terrace.n[1]) / 2, formatLevel(terrace.level), 'lod');

  // Lindero y origen de coordenadas
  const boundary = `${rectEl(0, W, 0, D, `fill="none" stroke="${COLORS.ink}" class="ns" stroke-width="2.2"`)}
    <circle cx="0" cy="0" r="${sx(0.18)}" fill="${COLORS.ink}"/>
    ${text(-0.45, -0.55, 'origen 0,0', 'dy="0.7em" text-anchor="end" class="t-sm t-strong lod"')}`;

  return `
<svg class="plan-svg" xmlns="http://www.w3.org/2000/svg" viewBox="${vb.x} ${vb.y} ${vb.w} ${vb.h}" preserveAspectRatio="xMidYMid meet" role="img" aria-labelledby="plan-title plan-desc">
  <title id="plan-title">Plano del terreno de ${project.name}</title>
  <desc id="plan-desc">Predio de ${W} por ${D} metros, ${site.area} m², con la calle al sur y el norte hacia arriba. Niveles de terreno de ${formatLevel(site.frontLevel)} en la calle a ${formatLevel(site.backLevel)} al fondo. Al acercarse se muestra la planta arquitectónica interior con muros cortados, aberturas y mobiliario.</desc>
  <defs>
    <linearGradient id="g-slope" gradientUnits="userSpaceOnUse" x1="0" y1="${sy(0)}" x2="0" y2="${sy(D)}">
      <stop offset="0" stop-color="${COLORS.green}"/>
      <stop offset="1" stop-color="${COLORS.greenFar}"/>
    </linearGradient>
    <pattern id="p-hatch" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)">
      <rect width="6" height="6" fill="#dce8fd" fill-opacity="0.72"/>
      <line x1="0" y1="0" x2="0" y2="6" stroke="${COLORS.accent}" stroke-opacity="0.45" stroke-width="0.7"/>
    </pattern>
    <pattern id="p-deck" patternUnits="userSpaceOnUse" width="10" height="1.6">
      <rect width="10" height="1.6" fill="${COLORS.deck}"/>
      <line x1="0" y1="0.2" x2="10" y2="0.2" stroke="#b9936b" stroke-opacity="0.55" stroke-width="0.35"/>
    </pattern>
    <pattern id="p-gravel" patternUnits="userSpaceOnUse" width="3" height="3">
      <rect width="3" height="3" fill="${COLORS.gravel}"/>
      <circle cx="0.8" cy="0.9" r="0.35" fill="#b7c1cf"/>
      <circle cx="2.2" cy="2.3" r="0.3" fill="#c6cfdc"/>
    </pattern>
  </defs>
  <g class="plan-world">
    <g data-layer="base">${base}</g>
    <g data-layer="reticula">${grid}</g>
    <g data-layer="base">${boundary}</g>
    <g data-layer="curvas">${contours}</g>
    <g data-layer="huella">${footprint}</g>
    <g data-layer="base">${accessLayer}${zoneLabels}</g>
    <g data-layer="cotas">${dims}</g>
  </g>
</svg>`;
}

// Longitud «redonda» de la escala gráfica para el acercamiento actual
const SCALE_STEPS = [0.5, 1, 2, 5, 10, 20, 50];
export function scaleFor(pxPerMeter, maxPx = 120) {
  let best = SCALE_STEPS[0];
  for (const s of SCALE_STEPS) if (s * pxPerMeter <= maxPx) best = s;
  return { meters: best, px: best * pxPerMeter };
}

/**
 * Monta el plano interactivo dentro de `stage`.
 * Devuelve una API para capas, zoom y restablecimiento.
 */
export function createPlanView(stage, project, { onZoomChange, onPointer, onDetail, obstacles } = {}) {
  stage.insertAdjacentHTML('afterbegin', buildPlanSvg(project));
  const svg = stage.querySelector('svg.plan-svg');
  const world = svg.querySelector('.plan-world');

  const b = project.plan.bounds;
  const content = { x: sx(b.x[0]), y: sy(b.n[1]), w: sx(b.x[1] - b.x[0]), h: sx(b.n[1] - b.n[0]) };
  const view = { k: 1, cx: content.x + content.w / 2, cy: content.y + content.h / 2 };
  let size = { w: 0, h: 0 };
  let kFit = 1;
  let touched = false;
  let tween = null;

  const fontPx = () => (size.w < 520 ? 12.5 : 12);
  const minK = () => kFit * 0.75;
  const maxK = () => kFit * 14;

  function clampView() {
    view.k = Math.min(Math.max(view.k, minK()), maxK());
    view.cx = Math.min(Math.max(view.cx, content.x), content.x + content.w);
    view.cy = Math.min(Math.max(view.cy, content.y), content.y + content.h);
  }

  // Lo que depende del acercamiento (tamaño de letra, nivel de detalle) solo se toca cuando cambia
  let applied = { k: 0, font: 0, far: null, near: null };
  function apply() {
    if (!size.w || !size.h) return;
    clampView();
    const w = size.w / view.k;
    const h = size.h / view.k;
    svg.setAttribute('viewBox', `${(view.cx - w / 2).toFixed(3)} ${(view.cy - h / 2).toFixed(3)} ${w.toFixed(3)} ${h.toFixed(3)}`);
    const font = fontPx();
    if (view.k === applied.k && font === applied.font) return;
    applied.k = view.k;
    applied.font = font;
    world.style.fontSize = `${(font / view.k).toFixed(4)}px`;
    const ppm = view.k * U;
    const far = ppm < FAR_PPM;
    const near = ppm >= NEAR_PPM;
    if (far !== applied.far) svg.classList.toggle('is-far', (applied.far = far));
    if (near !== applied.near) {
      svg.classList.toggle('is-near', (applied.near = near));
      onDetail?.(near);
    }
    onZoomChange?.(view.k / kFit, ppm);
  }

  // Los gestos pueden llegar varias veces por cuadro: se aplican una sola vez por cuadro
  let frame = 0;
  function schedule() {
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      apply();
    });
  }

  // Los controles flotantes que caerían sobre el plano encuadrado le quitan espacio:
  // los de abajo, una franja inferior; los de arriba (botones de esquina), un margen lateral
  let pad = { top: 0, right: 0, bottom: 0, left: 0 };
  function computeFit() {
    const fit = (w, h) => Math.min(w / content.w, h / content.h) * 0.96;
    pad = { top: 0, right: 0, bottom: 0, left: 0 };
    kFit = fit(size.w, size.h);
    if (!obstacles) return;
    const sr = stage.getBoundingClientRect();
    const cw = content.w * kFit;
    const ch = content.h * kFit;
    const box = { l: (size.w - cw) / 2, r: (size.w + cw) / 2, t: (size.h - ch) / 2, b: (size.h + ch) / 2 };
    for (const el of obstacles()) {
      const r = el?.getBoundingClientRect();
      if (!r?.width || !r.height) continue;
      const o = { l: r.left - sr.left, r: r.right - sr.left, t: r.top - sr.top, b: r.bottom - sr.top };
      if (o.r <= box.l || o.l >= box.r || o.b <= box.t || o.t >= box.b) continue;
      if (o.t > size.h / 2) pad.bottom = Math.max(pad.bottom, size.h - o.t + 6);
      else if (o.l > size.w / 2) pad.right = Math.max(pad.right, size.w - o.l + 6);
      else pad.left = Math.max(pad.left, o.r + 6);
    }
    // nunca menos de dos tercios del escenario
    const w = Math.max(size.w - pad.left - pad.right, size.w * 0.66);
    const h = Math.max(size.h - pad.top - pad.bottom, size.h * 0.66);
    kFit = fit(w, h);
  }

  // el centro del plano cae en el centro del espacio libre
  function fitTarget() {
    return {
      k: kFit,
      cx: content.x + content.w / 2 - (pad.left - pad.right) / 2 / kFit,
      cy: content.y + content.h / 2 - (pad.top - pad.bottom) / 2 / kFit,
    };
  }

  function animateTo(target, duration = 320) {
    cancelAnimationFrame(tween?.raf);
    if (prefersReducedMotion() || duration === 0) {
      Object.assign(view, target);
      apply();
      return;
    }
    const from = { ...view };
    const start = performance.now();
    tween = {};
    const step = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const e = 1 - Math.pow(1 - t, 3);
      // interpolación logarítmica del zoom para un movimiento uniforme
      view.k = Math.exp(Math.log(from.k) + (Math.log(target.k) - Math.log(from.k)) * e);
      view.cx = from.cx + (target.cx - from.cx) * e;
      view.cy = from.cy + (target.cy - from.cy) * e;
      apply();
      if (t < 1) tween.raf = requestAnimationFrame(step);
    };
    tween.raf = requestAnimationFrame(step);
  }

  function screenToWorld(mx, my) {
    return { x: view.cx + (mx - size.w / 2) / view.k, y: view.cy + (my - size.h / 2) / view.k };
  }

  function zoomAt(mx, my, factor, animate = false) {
    const p = screenToWorld(mx, my);
    const k = Math.min(Math.max(view.k * factor, minK()), maxK());
    const target = { k, cx: p.x - (mx - size.w / 2) / k, cy: p.y - (my - size.h / 2) / k };
    touched = true;
    if (animate) animateTo(target, 260);
    else {
      Object.assign(view, target);
      schedule();
    }
  }

  function localPoint(e) {
    const r = svg.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  // Coordenadas del proyecto bajo el puntero (X, N en metros)
  function report(p) {
    if (!onPointer) return;
    if (!p) return onPointer(null);
    const wpt = screenToWorld(p.x, p.y);
    onPointer({ x: wpt.x / U, n: -wpt.y / U });
  }

  // ── Gestos ──
  const pointers = new Map();
  let pinch = null;

  svg.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    svg.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, localPoint(e));
    cancelAnimationFrame(tween?.raf);
    if (pointers.size === 2) {
      const [a, c] = [...pointers.values()];
      const mid = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
      pinch = { d: Math.hypot(a.x - c.x, a.y - c.y), k: view.k, p: screenToWorld(mid.x, mid.y) };
    }
    svg.classList.add('is-panning');
  });

  svg.addEventListener('pointermove', (e) => {
    const cur = localPoint(e);
    if (e.pointerType === 'mouse') report(cur);
    if (!pointers.has(e.pointerId)) return;
    const prev = pointers.get(e.pointerId);
    pointers.set(e.pointerId, cur);
    touched = true;
    if (pointers.size >= 2 && pinch) {
      const [a, c] = [...pointers.values()];
      const d = Math.hypot(a.x - c.x, a.y - c.y);
      const mid = { x: (a.x + c.x) / 2, y: (a.y + c.y) / 2 };
      const k = Math.min(Math.max(pinch.k * (d / Math.max(pinch.d, 1)), minK()), maxK());
      view.k = k;
      view.cx = pinch.p.x - (mid.x - size.w / 2) / k;
      view.cy = pinch.p.y - (mid.y - size.h / 2) / k;
      schedule();
    } else if (pointers.size === 1) {
      view.cx -= (cur.x - prev.x) / view.k;
      view.cy -= (cur.y - prev.y) / view.k;
      schedule();
    }
  });
  svg.addEventListener('pointerleave', (e) => {
    if (e.pointerType === 'mouse' && !pointers.size) report(null);
  });

  const release = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinch = null;
    if (pointers.size === 0) svg.classList.remove('is-panning');
  };
  svg.addEventListener('pointerup', release);
  svg.addEventListener('pointercancel', release);

  svg.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 0.05 : e.deltaMode === 2 ? 1 : 0.0016;
      const p = localPoint(e);
      zoomAt(p.x, p.y, Math.exp(-e.deltaY * unit * (e.ctrlKey ? 2.2 : 1)));
      report(p);
    },
    { passive: false }
  );

  svg.addEventListener('dblclick', (e) => {
    const p = localPoint(e);
    zoomAt(p.x, p.y, 2, true);
  });

  // Teclado sobre el área del plano
  stage.addEventListener('keydown', (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const stepPx = 60;
    let handled = true;
    switch (e.key) {
      case 'ArrowLeft':
        view.cx -= stepPx / view.k;
        break;
      case 'ArrowRight':
        view.cx += stepPx / view.k;
        break;
      case 'ArrowUp':
        view.cy -= stepPx / view.k;
        break;
      case 'ArrowDown':
        view.cy += stepPx / view.k;
        break;
      case '+':
      case '=':
        zoomAt(size.w / 2, size.h / 2, 1.4, true);
        return e.preventDefault();
      case '-':
      case '_':
        zoomAt(size.w / 2, size.h / 2, 1 / 1.4, true);
        return e.preventDefault();
      case '0':
        api.reset();
        return e.preventDefault();
      default:
        handled = false;
    }
    if (handled) {
      touched = true;
      e.preventDefault();
      schedule();
    }
  });

  const ro = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    const ratio = size.w ? view.k / kFit : 1;
    size = { w: width, h: height };
    computeFit();
    if (!touched) Object.assign(view, fitTarget());
    else view.k = kFit * ratio;
    applied.k = 0; // el ajuste cambia la escala de referencia
    apply();
  });
  ro.observe(stage);

  const api = {
    svg,
    setLayer(name, visible) {
      for (const g of svg.querySelectorAll(`[data-layer="${name}"]`)) g.classList.toggle('is-off', !visible);
    },
    zoomBy(factor) {
      zoomAt(size.w / 2, size.h / 2, factor, true);
    },
    /** Acerca el plano hasta ver la planta baja completa con su interior. */
    focusHouse() {
      const fp = project.footprints.groundFloor;
      const nTop = Math.max(fp.n[1], project.terrace ? project.terrace.n[1] : fp.n[1]);
      const box = { x: [fp.x[0] - 1.5, fp.x[1] + 1.5], n: [fp.n[0] - 1.5, nTop + 0.8] };
      const k = Math.max(Math.min(size.w / sx(box.x[1] - box.x[0]), size.h / sx(box.n[1] - box.n[0])) * 0.94, (NEAR_PPM + 0.5) / U);
      touched = true;
      animateTo({ k: Math.min(k, maxK()), cx: sx((box.x[0] + box.x[1]) / 2), cy: sy((box.n[0] + box.n[1]) / 2) }, 420);
    },
    reset() {
      touched = false;
      animateTo(fitTarget());
    },
    get zoom() {
      return view.k / kFit;
    },
    get pxPerMeter() {
      return view.k * U;
    },
  };
  return api;
}

export const planLegend = [
  { label: 'Lindero del predio', svg: `<line x1="2" y1="7" x2="28" y2="7" stroke="${COLORS.ink}" stroke-width="2.2"/>` },
  { label: 'Curva de nivel cada 0.25 m', svg: `<line x1="2" y1="7" x2="28" y2="7" stroke="${COLORS.contour}" stroke-width="1.2"/>` },
  { label: 'Curva de borde (frente / fondo)', svg: `<line x1="2" y1="7" x2="28" y2="7" stroke="${COLORS.accent}" stroke-width="2.4" stroke-dasharray="6 3"/>` },
  { label: 'Huella de planta baja', svg: `<rect x="3" y="2" width="24" height="10" fill="#dce8fd" stroke="${COLORS.accent}" stroke-width="2"/><path d="M8 12 16 2M14 12 22 2M20 12 26 4.5M3 9.5 8 3" stroke="${COLORS.accent}" stroke-opacity=".45" stroke-width=".8"/>` },
  { label: 'Muros cortados a 1.20 m (al acercar)', svg: `<rect x="3" y="2" width="24" height="10" fill="${COLORS.floor}" stroke="#cfd6e0" stroke-width=".8"/><path d="M3 2h24v3H6v7H3z" fill="${COLORS.poche}"/><path d="M14 5v7" stroke="#647080" stroke-width=".8"/>` },
  { label: 'Proyección de planta alta', svg: `<rect x="3" y="2" width="24" height="10" fill="none" stroke="${COLORS.accent}" stroke-width="1.3" stroke-dasharray="4 2.5"/>` },
  { label: 'Terraza de madera', svg: `<rect x="3" y="2" width="24" height="10" fill="${COLORS.deck}" stroke="${COLORS.line}"/><path d="M3 5h24M3 8h24M3 11h24" stroke="#b9936b" stroke-opacity=".6" stroke-width=".6"/>` },
  { label: 'Zona verde', svg: `<rect x="3" y="2" width="24" height="10" fill="${COLORS.green}" stroke="${COLORS.greenLine}"/><circle cx="21" cy="7" r="4" fill="${COLORS.tree}" stroke="${COLORS.treeLine}"/>` },
  { label: 'Franja lateral libre', svg: `<rect x="3" y="2" width="24" height="10" fill="${COLORS.gravel}" stroke="${COLORS.line}" stroke-dasharray="3 2"/><circle cx="9" cy="6" r="1" fill="#b9b1a4"/><circle cx="17" cy="9" r="1" fill="#b9b1a4"/>` },
  { label: 'Acceso peatonal', svg: `<line x1="3" y1="7" x2="22" y2="7" stroke="${COLORS.accent}" stroke-width="2"/><path d="M21 3.5 28 7l-7 3.5z" fill="${COLORS.accent}"/>` },
  { label: 'Calle y banqueta', svg: `<rect x="3" y="2" width="24" height="5" fill="${COLORS.sidewalk}" stroke="${COLORS.line}" stroke-width=".8"/><rect x="3" y="7" width="24" height="5" fill="${COLORS.road}"/>` },
];
