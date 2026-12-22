// Geometría a partir de coordenadas del proyecto.
// Proyecto (X este, N norte, Z elevación) → Three.js (x = X, y = Z, z = −N).
// Las coordenadas UV están en metros para que las texturas mantengan su escala real.
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

class QuadBuilder {
  constructor() {
    this.position = [];
    this.normal = [];
    this.uv = [];
  }

  // a, b, c, d en sentido antihorario visto desde el exterior
  quad(a, b, c, d, uvs) {
    const ab = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
    const ac = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let nx = ab[1] * ac[2] - ab[2] * ac[1];
    let ny = ab[2] * ac[0] - ab[0] * ac[2];
    let nz = ab[0] * ac[1] - ab[1] * ac[0];
    const len = Math.hypot(nx, ny, nz) || 1;
    nx /= len;
    ny /= len;
    nz /= len;
    for (const [p, t] of [[a, uvs[0]], [b, uvs[1]], [c, uvs[2]], [a, uvs[0]], [c, uvs[2]], [d, uvs[3]]]) {
      this.position.push(p[0], p[1], p[2]);
      this.normal.push(nx, ny, nz);
      this.uv.push(t[0], t[1]);
    }
  }

  get count() {
    return this.position.length / 3;
  }

  build() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.position, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.normal, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(this.uv, 2));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

function addBox(q, x0, x1, n0, n1, z0, z1) {
  const zA = -n1; // cara norte
  const zB = -n0; // cara sur
  const y0 = z0;
  const y1 = z1;
  // este (+x)
  q.quad([x1, y0, zB], [x1, y0, zA], [x1, y1, zA], [x1, y1, zB], [[n0, y0], [n1, y0], [n1, y1], [n0, y1]]);
  // poniente (−x)
  q.quad([x0, y0, zA], [x0, y0, zB], [x0, y1, zB], [x0, y1, zA], [[-n1, y0], [-n0, y0], [-n0, y1], [-n1, y1]]);
  // sur (+z)
  q.quad([x0, y0, zB], [x1, y0, zB], [x1, y1, zB], [x0, y1, zB], [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
  // norte (−z)
  q.quad([x1, y0, zA], [x0, y0, zA], [x0, y1, zA], [x1, y1, zA], [[-x1, y0], [-x0, y0], [-x0, y1], [-x1, y1]]);
  // superior (+y)
  q.quad([x0, y1, zB], [x1, y1, zB], [x1, y1, zA], [x0, y1, zA], [[x0, n0], [x1, n0], [x1, n1], [x0, n1]]);
  // inferior (−y)
  q.quad([x1, y0, zB], [x0, y0, zB], [x0, y0, zA], [x1, y0, zA], [[-x1, n0], [-x0, n0], [-x0, n1], [-x1, n1]]);
}

/** Una geometría con varias cajas [x0, x1, n0, n1, z0, z1]. */
export function boxesGeometry(boxes) {
  const q = new QuadBuilder();
  for (const b of boxes) {
    const [x0, x1, n0, n1, z0, z1] = b;
    if (x1 - x0 <= 1e-6 || n1 - n0 <= 1e-6 || z1 - z0 <= 1e-6) continue;
    addBox(q, x0, x1, n0, n1, z0, z1);
  }
  return q.build();
}

/** Prisma: perfil en el plano (N, Z) extruido a lo largo de X. */
export function prismAlongX(profile, x0, x1) {
  const shape = new THREE.Shape(profile.map(([n, z]) => new THREE.Vector2(n, z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: x1 - x0, bevelEnabled: false, steps: 1 });
  g.rotateY(Math.PI / 2); // (u, v, w) → (w, v, −u)
  g.translate(x0, 0, 0);
  return g;
}

/** Prisma: perfil en el plano (X, Z) extruido a lo largo de N. */
export function prismAlongN(profile, n0, n1) {
  const shape = new THREE.Shape(profile.map(([x, z]) => new THREE.Vector2(x, z)));
  const g = new THREE.ExtrudeGeometry(shape, { depth: n1 - n0, bevelEnabled: false, steps: 1 });
  g.translate(0, 0, -n1);
  return g;
}

/** Losa horizontal con contorno y huecos en planta [[x, n], …]. */
export function slabGeometry(outline, holes = [], z0, z1) {
  const shape = new THREE.Shape(outline.map(([x, n]) => new THREE.Vector2(x, n)));
  for (const h of holes) shape.holes.push(new THREE.Path(h.map(([x, n]) => new THREE.Vector2(x, n))));
  const g = new THREE.ExtrudeGeometry(shape, { depth: z1 - z0, bevelEnabled: false, steps: 1 });
  g.rotateX(-Math.PI / 2); // (u, v, w) → (u, w, −v)
  g.translate(0, z0, 0);
  return g;
}

/**
 * Bloque de terreno con la cara superior inclinada o curva (perfil a lo largo de N) y fondo plano.
 * Grupo 0: superficie; grupo 1: cortes laterales y fondo.
 */
export function plateGeometry(x0, x1, n0, n1, levelAt, base) {
  const steps = Math.max(1, Math.min(32, Math.ceil(Math.abs(n1 - n0) / 1.25)));
  const q = new QuadBuilder();
  for (let i = 0; i < steps; i++) {
    const na = n0 + ((n1 - n0) * i) / steps;
    const nb = n0 + ((n1 - n0) * (i + 1)) / steps;
    const ha = levelAt(na);
    const hb = levelAt(nb);
    q.quad([x0, ha, -na], [x1, ha, -na], [x1, hb, -nb], [x0, hb, -nb], [[x0, na], [x1, na], [x1, nb], [x0, nb]]);
  }
  const topCount = q.count;
  const h0 = levelAt(n0);
  const h1 = levelAt(n1);
  // sur y norte
  q.quad([x0, base, -n0], [x1, base, -n0], [x1, h0, -n0], [x0, h0, -n0], [[x0, base], [x1, base], [x1, h0], [x0, h0]]);
  q.quad([x1, base, -n1], [x0, base, -n1], [x0, h1, -n1], [x1, h1, -n1], [[-x1, base], [-x0, base], [-x0, h1], [-x1, h1]]);
  // cortes laterales este y poniente siguiendo el perfil real
  for (let i = 0; i < steps; i++) {
    const na = n0 + ((n1 - n0) * i) / steps;
    const nb = n0 + ((n1 - n0) * (i + 1)) / steps;
    const ha = levelAt(na);
    const hb = levelAt(nb);
    q.quad([x1, base, -na], [x1, base, -nb], [x1, hb, -nb], [x1, ha, -na], [[na, base], [nb, base], [nb, hb], [na, ha]]);
    q.quad([x0, base, -nb], [x0, base, -na], [x0, ha, -na], [x0, hb, -nb], [[-nb, base], [-na, base], [-na, ha], [-nb, hb]]);
  }
  // fondo plano
  q.quad([x1, base, -n0], [x0, base, -n0], [x0, base, -n1], [x1, base, -n1], [[-x1, n0], [-x0, n0], [-x0, n1], [-x1, n1]]);
  const g = q.build();
  g.addGroup(0, topCount, 0);
  g.addGroup(topCount, q.count - topCount, 1);
  return g;
}

/** Rectángulos apoyados sobre el terreno (solo cara superior), siguiendo la curvatura en N. */
export function drapedRects(rects, levelAt, offset = 0.012) {
  const q = new QuadBuilder();
  for (const [x0, x1, n0, n1] of rects) {
    const steps = Math.max(1, Math.min(24, Math.ceil(Math.abs(n1 - n0) / 1.5)));
    for (let i = 0; i < steps; i++) {
      const na = n0 + ((n1 - n0) * i) / steps;
      const nb = n0 + ((n1 - n0) * (i + 1)) / steps;
      const ha = levelAt(na) + offset;
      const hb = levelAt(nb) + offset;
      q.quad([x0, ha, -na], [x1, ha, -na], [x1, hb, -nb], [x0, hb, -nb], [[x0, na], [x1, na], [x1, nb], [x0, nb]]);
    }
  }
  return q.build();
}

/** Une varias geometrías no indexadas en una sola. */
export function mergeAll(geometries) {
  const list = geometries.filter(Boolean).map((g) => {
    const ng = g.index ? g.toNonIndexed() : g;
    ng.clearGroups();
    for (const name of Object.keys(ng.attributes)) {
      if (!['position', 'normal', 'uv'].includes(name)) ng.deleteAttribute(name);
    }
    return ng;
  });
  if (list.length === 1) return list[0];
  const merged = mergeGeometries(list, false);
  merged.computeBoundingBox();
  merged.computeBoundingSphere();
  return merged;
}
