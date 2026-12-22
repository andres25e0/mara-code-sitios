// Motor volumétrico de iluminación natural (luz de cielo, rebote indirecto, dirección solar y AO 3D).
// Calcula un volumen 3D (Data3DTexture RGBA) a partir de los muros, losas, ventanas, celosías y
// tragaluces reales del proyecto para que:
//   - Los exteriores bajo cielo abierto reciban 100 % de luz ambiental e IBL.
//   - Aleros, pérgolas y pórticos produzcan penumbra arquitectónica real.
//   - Las habitaciones con ventanas y tragaluces reciban luz difusa y rebote cálido proporcional
//     a sus aberturas y a la orientación del sol.
//   - Los cuartos cerrados o alejados de ventanas permanezcan en sombra real (sin luz fantasma).
import * as THREE from 'three';
import { wallPieces, partBoxes } from '../data/model-cut.js';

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
  for (const h of slab.holes || []) if (pointInPoly(x, n, h)) return false;
  return true;
}

// 21 rayos de bóveda celeste (1 cenit + 4 altos a 62° + 8 medios a 28° + 8 de horizonte a 5°)
// El anillo de horizonte captura la luz lateral que entra por ventanales, balcones y pórticos cubiertos.
const SKY_RAYS = (() => {
  const rays = [{ dx: 0, dy: 1, dz: 0, w: 0.14 }];
  const addRing = (elevDeg, count, azOffsetDeg, totalW) => {
    const el = (elevDeg * Math.PI) / 180;
    const cy = Math.sin(el);
    const ch = Math.cos(el);
    const w = totalW / count;
    for (let i = 0; i < count; i++) {
      const a = ((i * 360) / count + azOffsetDeg) * (Math.PI / 180);
      rays.push({ dx: Math.cos(a) * ch, dy: cy, dz: Math.sin(a) * ch, w });
    }
  };
  addRing(62, 4, 45, 0.24);
  addRing(28, 8, 0, 0.34);
  addRing(5, 8, 22.5, 0.28);
  return rays;
})();

const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

/**
 * Construye el campo volumétrico 3D de iluminación natural y oclusión para un proyecto.
 * Devuelve { texture, uniforms, buildingBox, voxelSize, dims, sampleAt, dispose }.
 */
export function buildDaylightVolume(project) {
  const { model } = project;

  // 1. Caja envolvente exacta de la casa (en coordenadas de proyecto: X, N, Z)
  let bx0 = Infinity, bx1 = -Infinity;
  let bn0 = Infinity, bn1 = -Infinity;
  let bz0 = Infinity, bz1 = -Infinity;
  const expand = (x0, x1, n0, n1, z0, z1) => {
    if (x0 < bx0) bx0 = x0;
    if (x1 > bx1) bx1 = x1;
    if (n0 < bn0) bn0 = n0;
    if (n1 > bn1) bn1 = n1;
    if (z0 < bz0) bz0 = z0;
    if (z1 > bz1) bz1 = z1;
  };

  for (const w of model.walls || []) expand(w.rect[0], w.rect[1], w.rect[2], w.rect[3], w.z[0], w.z[1]);
  for (const s of model.slabs || []) {
    for (const [x, n] of s.outline) expand(x, x, n, n, s.z[0], s.z[1]);
  }
  for (const p of model.parts || []) {
    if (p.layer === 'terreno' || p.layer === 'cimentacion' || p.layer === 'mobiliario' || p.layer === 'iluminacion') continue;
    if (p.id.includes('espejo-agua') || p.id.includes('canal-agua')) continue;
    for (const { box } of partBoxes(p)) expand(box[0], box[1], box[2], box[3], box[4], box[5]);
  }

  const buildingBox = { x: [bx0, bx1], n: [bn0, bn1], z: [bz0, bz1] };

  // Margen exterior para transición limpia a 100 % luz exterior
  const padXZ = 2.6;
  const padYLo = 0.6;
  const padYHi = 1.6;
  const minX = bx0 - padXZ;
  const maxX = bx1 + padXZ;
  const minN = bn0 - padXZ;
  const maxN = bn1 + padXZ;
  const minY = bz0 - padYLo;
  const maxY = bz1 + padYHi;

  // En Three.js: x = X, y = Z, z = −N  →  z ∈ [-maxN, -minN]
  const minZ = -maxN;
  const maxZ = -minN;
  const sizeX = maxX - minX;
  const sizeY = maxY - minY;
  const sizeZ = maxZ - minZ;

  // Resolución óptima (~0.34–0.44 m por vóxel: ~45k–70k vóxeles, calcula en ~35–75 ms)
  const maxDim = Math.max(sizeX, sizeZ);
  const voxelSize = clamp(maxDim / 60, 0.32, 0.44);
  const nx = clamp(Math.ceil(sizeX / voxelSize), 34, 64);
  const ny = clamp(Math.ceil(sizeY / voxelSize), 16, 30);
  const nz = clamp(Math.ceil(sizeZ / voxelSize), 34, 64);
  const dx = sizeX / nx;
  const dy = sizeY / ny;
  const dz = sizeZ / nz;
  const total = nx * ny * nz;
  const strideY = nx;
  const strideZ = nx * ny;
  const idxOf = (ix, iy, iz) => ix + iy * strideY + iz * strideZ;

  // 2. Rasterización de ocupación:
  //    0 = aire libre, 1 = sólido opaco, 2 = filtro (celosía/pérgola/cristal esmerilado), 3 = puerta sólida cerrada
  const occ = new Uint8Array(total);

  const fillBox = (x0, x1, n0, n1, z0, z1, val, snapThin = true) => {
    const wz0 = -n1;
    const wz1 = -n0;
    let ix0 = Math.floor((x0 - minX) / dx);
    let ix1 = Math.floor((x1 - minX) / dx);
    let iy0 = Math.floor((z0 - minY) / dy);
    let iy1 = Math.floor((z1 - minY) / dy);
    let iz0 = Math.floor((wz0 - minZ) / dz);
    let iz1 = Math.floor((wz1 - minZ) / dz);

    if (snapThin) {
      if (ix1 < ix0) ix1 = ix0;
      if (iy1 < iy0) iy1 = iy0;
      if (iz1 < iz0) iz1 = iz0;
    }
    ix0 = clamp(ix0, 0, nx - 1);
    ix1 = clamp(ix1, 0, nx - 1);
    iy0 = clamp(iy0, 0, ny - 1);
    iy1 = clamp(iy1, 0, ny - 1);
    iz0 = clamp(iz0, 0, nz - 1);
    iz1 = clamp(iz1, 0, nz - 1);

    for (let iz = iz0; iz <= iz1; iz++) {
      for (let iy = iy0; iy <= iy1; iy++) {
        let off = idxOf(ix0, iy, iz);
        for (let ix = ix0; ix <= ix1; ix++, off++) occ[off] = val;
      }
    }
  };

  // 2a. Losas sólidas (respetando huecos de patios, escaleras y tragaluces)
  for (const s of model.slabs || []) {
    let sx0 = Infinity, sx1 = -Infinity, sn0 = Infinity, sn1 = -Infinity;
    for (const [x, n] of s.outline) {
      if (x < sx0) sx0 = x;
      if (x > sx1) sx1 = x;
      if (n < sn0) sn0 = n;
      if (n > sn1) sn1 = n;
    }
    const ix0 = clamp(Math.floor((sx0 - minX) / dx), 0, nx - 1);
    const ix1 = clamp(Math.floor((sx1 - minX) / dx), 0, nx - 1);
    const iy0 = clamp(Math.floor((s.z[0] - minY) / dy), 0, ny - 1);
    const iy1 = clamp(Math.floor((s.z[1] - minY) / dy), 0, ny - 1);
    const iz0 = clamp(Math.floor((-sn1 - minZ) / dz), 0, nz - 1);
    const iz1 = clamp(Math.floor((-sn0 - minZ) / dz), 0, nz - 1);
    for (let iz = iz0; iz <= iz1; iz++) {
      const n = -(minZ + (iz + 0.5) * dz);
      for (let ix = ix0; ix <= ix1; ix++) {
        const x = minX + (ix + 0.5) * dx;
        if (!pointInSlab(x, n, s)) continue;
        for (let iy = iy0; iy <= iy1; iy++) occ[idxOf(ix, iy, iz)] = 1;
      }
    }
  }

  // 2b. Partes arquitectónicas sólidas; pérgolas y celosías como filtro semitransparente (2)
  for (const p of model.parts || []) {
    if (p.layer === 'terreno' || p.layer === 'cimentacion' || p.layer === 'mobiliario' || p.layer === 'iluminacion') continue;
    if (p.id.includes('barandal') || p.id.includes('tragaluz') || p.id.includes('espejo-agua') || p.id.includes('canal-agua')) continue;
    const isFilter = p.id.includes('pergola') || p.id.includes('celosia') || p.material === 'barro';
    for (const { box, material } of partBoxes(p)) {
      if (material === 'cristal' || material === 'cristalEsmerilado' || material === 'agua') continue;
      fillBox(box[0], box[1], box[2], box[3], box[4], box[5], isFilter ? 2 : 1, !isFilter);
    }
  }

  // 2c. Muros sólidos (con huecos ya recortados por wallPieces)
  for (const w of model.walls || []) {
    for (const b of wallPieces(w)) fillBox(b[0], b[1], b[2], b[3], b[4], b[5], 1, true);
  }

  // 2d. Aberturas: se tallan explícitamente después de los muros para evitar cierres por discretización
  for (const w of model.walls || []) {
    const [wx0, wx1, wn0, wn1] = w.rect;
    const alongX = wx1 - wx0 >= wn1 - wn0;
    const padNormal = Math.max(dx, dz) * 0.55;
    for (const op of w.openings || []) {
      const val = op.kind === 'door' || op.kind === 'pivot' ? 3 : op.glass === 'frosted' ? 2 : 0;
      const inset = 0.04;
      const s0 = Math.min(op.span[0] + inset, (op.span[0] + op.span[1]) / 2);
      const s1 = Math.max(op.span[1] - inset, (op.span[0] + op.span[1]) / 2);
      const z0 = Math.min(op.z[0] + inset, (op.z[0] + op.z[1]) / 2);
      const z1 = Math.max(op.z[1] - inset, (op.z[0] + op.z[1]) / 2);
      if (alongX) fillBox(s0, s1, wn0 - padNormal, wn1 + padNormal, z0, z1, val, false);
      else fillBox(wx0 - padNormal, wx1 + padNormal, s0, s1, z0, z1, val, false);
    }
  }

  // 3. Visibilidad directa de bóveda celeste (21 rayos con anillo de horizonte) + flujo E-O + AO 3D
  const skyVis = new Float32Array(total);
  const flowX = new Float32Array(total);
  const aoGrid = new Float32Array(total);

  const stepDist = Math.min(dx, dy, dz) * 0.9;
  const maxSteps = Math.min(28, Math.ceil(Math.hypot(sizeX, sizeY, sizeZ) / stepDist));
  const invDx = 1 / dx, invDy = 1 / dy, invDz = 1 / dz;
  const raySteps = SKY_RAYS.map((r) => ({
    sx: r.dx * stepDist * invDx,
    sy: r.dy * stepDist * invDy,
    sz: r.dz * stepDist * invDz,
    dx: r.dx,
    w: r.w,
  }));

  for (let iz = 0; iz < nz; iz++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const i = idxOf(ix, iy, iz);
        if (occ[i] === 1) continue;

        let sky = 0;
        let fx = 0;
        const ox = ix + 0.5;
        const oy = iy + 0.5;
        const oz = iz + 0.5;

        for (let r = 0; r < raySteps.length; r++) {
          const ray = raySteps[r];
          let px = ox + ray.sx * 0.7;
          let py = oy + ray.sy * 0.7;
          let pz = oz + ray.sz * 0.7;
          let trans = 1.0;
          let hitFilter = false;
          let escaped = false;

          for (let s = 0; s < maxSteps; s++) {
            if (px < 0 || px >= nx || py < 0 || py >= ny || pz < 0 || pz >= nz) {
              escaped = true;
              break;
            }
            const c = occ[(px | 0) + (py | 0) * strideY + (pz | 0) * strideZ];
            if (c === 1) {
              trans = 0;
              break;
            } else if (c === 2) {
              if (!hitFilter) {
                trans *= 0.62;
                hitFilter = true;
              }
            } else if (c === 3) {
              trans *= 0.1;
              break;
            }
            px += ray.sx;
            py += ray.sy;
            pz += ray.sz;
          }
          // Si el rayo recorrió ~9–11 m libres sin chocar con un muro, también ve luz abierta (patios/horizontes)
          if (escaped || trans > 0) {
            const mult = escaped ? 1.0 : 0.7;
            sky += ray.w * trans * mult;
            fx += ray.w * trans * mult * ray.dx;
          }
        }
        skyVis[i] = clamp(sky, 0, 1);
        flowX[i] = clamp(fx * 2.4, -1, 1);

        // AO local 3D por vecindad 3×3×3 (oscurece suavemente rincones, encuentros muro-losa y plafones)
        let solidN = 0;
        for (let dz0 = -1; dz0 <= 1; dz0++) {
          const jz = iz + dz0;
          if (jz < 0 || jz >= nz) continue;
          for (let dy0 = -1; dy0 <= 1; dy0++) {
            const jy = iy + dy0;
            if (jy < 0 || jy >= ny) continue;
            for (let dx0 = -1; dx0 <= 1; dx0++) {
              if (!dx0 && !dy0 && !dz0) continue;
              const jx = ix + dx0;
              if (jx < 0 || jx >= nx) continue;
              if (occ[idxOf(jx, jy, jz)] === 1) solidN++;
            }
          }
        }
        aoGrid[i] = 1.0 - 0.32 * clamp((solidN - 2) / 14, 0, 1);
      }
    }
  }

  // 4. Transporte de rebote indirecto mediante barridos Gauss-Seidel alternados (bloqueados por muros sólidos)
  // Atenuación física proporcional al tamaño real de cada vóxel (~0.84 por metro en muros claros)
  const attenX = Math.pow(0.84, dx);
  const attenY = Math.pow(0.85, dy);
  const attenZ = Math.pow(0.84, dz);
  const bounce = new Float32Array(skyVis);
  const bFlow = new Float32Array(flowX);

  const relaxCell = (ix, iy, iz) => {
    const i = idxOf(ix, iy, iz);
    const c = occ[i];
    if (c === 1) return;
    const cellMul = c === 3 ? 0.14 : c === 2 ? 0.78 : 1.0;
    let best = bounce[i];
    let bestF = bFlow[i];

    const tryNb = (nb, att, dirX) => {
      if (occ[nb] === 1) return;
      const nbMul = occ[nb] === 3 ? 0.14 : 1.0;
      const cand = bounce[nb] * att * cellMul * nbMul;
      if (cand > best) {
        best = cand;
        bestF = clamp(bFlow[nb] * 0.8 + dirX * 0.35, -1, 1);
      }
    };

    if (ix > 0) tryNb(i - 1, attenX, -1); // luz llegando desde el poniente (−X)
    if (ix < nx - 1) tryNb(i + 1, attenX, 1); // luz llegando desde el oriente (+X)
    if (iy > 0) tryNb(i - strideY, attenY, 0);
    if (iy < ny - 1) tryNb(i + strideY, attenY, 0);
    if (iz > 0) tryNb(i - strideZ, attenZ, 0);
    if (iz < nz - 1) tryNb(i + strideZ, attenZ, 0);

    bounce[i] = best;
    bFlow[i] = bestF;
  };

  for (let pass = 0; pass < 3; pass++) {
    for (let iz = 0; iz < nz; iz++)
      for (let iy = 0; iy < ny; iy++)
        for (let ix = 0; ix < nx; ix++) relaxCell(ix, iy, iz);
    for (let iz = nz - 1; iz >= 0; iz--)
      for (let iy = ny - 1; iy >= 0; iy--)
        for (let ix = nx - 1; ix >= 0; ix--) relaxCell(ix, iy, iz);
  }

  // Suavizado ligero de 3 pasadas respetando muros sólidos (elimina aristas de distancia Manhattan)
  let smoothB = bounce;
  let tmpB = new Float32Array(total);
  for (let s = 0; s < 3; s++) {
    for (let iz = 0; iz < nz; iz++) {
      for (let iy = 0; iy < ny; iy++) {
        for (let ix = 0; ix < nx; ix++) {
          const i = idxOf(ix, iy, iz);
          if (occ[i] === 1) continue;
          let sum = smoothB[i] * 2;
          let w = 2;
          if (ix > 0 && occ[i - 1] !== 1) { sum += smoothB[i - 1]; w++; }
          if (ix < nx - 1 && occ[i + 1] !== 1) { sum += smoothB[i + 1]; w++; }
          if (iy > 0 && occ[i - strideY] !== 1) { sum += smoothB[i - strideY]; w++; }
          if (iy < ny - 1 && occ[i + strideY] !== 1) { sum += smoothB[i + strideY]; w++; }
          if (iz > 0 && occ[i - strideZ] !== 1) { sum += smoothB[i - strideZ]; w++; }
          if (iz < nz - 1 && occ[i + strideZ] !== 1) { sum += smoothB[i + strideZ]; w++; }
          tmpB[i] = Math.max(skyVis[i], sum / w);
        }
      }
    }
    [smoothB, tmpB] = [tmpB, smoothB];
  }

  // 5. Dilatación de respaldo hacia vóxeles sólidos (solo para evitar 0 puro en aristas finas)
  const outSky = new Float32Array(skyVis);
  const outBounce = new Float32Array(smoothB);
  const outFlow = new Float32Array(bFlow);
  const outAo = new Float32Array(aoGrid);

  for (let iz = 0; iz < nz; iz++) {
    for (let iy = 0; iy < ny; iy++) {
      for (let ix = 0; ix < nx; ix++) {
        const i = idxOf(ix, iy, iz);
        if (occ[i] !== 1) continue;
        let sSum = 0, bSum = 0, fSum = 0, aSum = 0, cnt = 0;
        const nbs = [
          ix > 0 ? i - 1 : -1,
          ix < nx - 1 ? i + 1 : -1,
          iy > 0 ? i - strideY : -1,
          iy < ny - 1 ? i + strideY : -1,
          iz > 0 ? i - strideZ : -1,
          iz < nz - 1 ? i + strideZ : -1,
        ];
        for (const nb of nbs) {
          if (nb >= 0 && occ[nb] !== 1) {
            sSum += skyVis[nb];
            bSum += smoothB[nb];
            fSum += bFlow[nb];
            aSum += aoGrid[nb];
            cnt++;
          }
        }
        if (cnt > 0) {
          outSky[i] = sSum / cnt;
          outBounce[i] = bSum / cnt;
          outFlow[i] = fSum / cnt;
          outAo[i] = aSum / cnt;
        } else {
          outAo[i] = 0.72;
        }
      }
    }
  }

  // 6. Empaquetar en Data3DTexture RGBA8 (hardware LinearFilter)
  const data = new Uint8Array(total * 4);
  for (let i = 0; i < total; i++) {
    const o = i * 4;
    data[o] = Math.round(clamp(outSky[i], 0, 1) * 255);
    data[o + 1] = Math.round(clamp(outBounce[i], 0, 1) * 255);
    data[o + 2] = Math.round(clamp(outFlow[i] * 0.5 + 0.5, 0, 1) * 255);
    data[o + 3] = Math.round(clamp(outAo[i], 0, 1) * 255);
  }

  const texture = new THREE.Data3DTexture(data, nx, ny, nz);
  texture.format = THREE.RGBAFormat;
  texture.type = THREE.UnsignedByteType;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.wrapR = THREE.ClampToEdgeWrapping;
  texture.unpackAlignment = 1;
  texture.needsUpdate = true;

  // Desplazamiento a lo largo de la normal para leer siempre el aire del lado visible del muro/losa
  const normalOffset = Math.max(dx, dy, dz) * 1.12;

  const uniforms = {
    uDaylightVol: { value: texture },
    uDaylightMin: { value: new THREE.Vector3(minX, minY, minZ) },
    uDaylightInvSize: { value: new THREE.Vector3(1 / sizeX, 1 / sizeY, 1 / sizeZ) },
    uDaylightOffset: { value: normalOffset },
    uDaylightStrength: { value: 1.0 },
    uSunEast: { value: 0.6 },
    uSunDirect: { value: 1.0 },
    uSunBounceColor: { value: new THREE.Color('#fff2de') },
    uNightInterior: { value: 0.0 },
    uHouseMin: { value: new THREE.Vector3(bx0 + 0.05, bz0 + 0.05, -bn1 + 0.05) },
    uHouseMax: { value: new THREE.Vector3(bx1 - 0.05, bz1 - 0.05, -bn0 - 0.05) },
  };

  function sampleAt(x, n, z) {
    const ix = clamp(Math.floor((x - minX) / dx), 0, nx - 1);
    const iy = clamp(Math.floor((z - minY) / dy), 0, ny - 1);
    const iz = clamp(Math.floor((-n - minZ) / dz), 0, nz - 1);
    const i = idxOf(ix, iy, iz);
    return { occ: occ[i], skyVis: outSky[i], bounce: outBounce[i], flowX: outFlow[i], ao: outAo[i] };
  }

  return {
    texture,
    uniforms,
    buildingBox,
    voxelSize: Math.max(dx, dy, dz),
    dims: [nx, ny, nz],
    sampleAt,
    dispose() {
      texture.dispose();
    },
  };
}

/**
 * Inyecta el sombreador volumétrico de luz natural y sombras de ambiente en un MeshStandardMaterial opaco.
 * Preserva el gancho en userData.attachDaylight para que los clones (selección y mobiliario) hereden el mismo volumen.
 */
export function attachDaylightShader(material, uniforms) {
  if (!material || !material.isMeshStandardMaterial || material.transparent) return material;
  material.userData.attachDaylight = (clone) => attachDaylightShader(clone, uniforms);
  material.customProgramCacheKey = () => 'estudio-rivera-daylight-v2';
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vDaylightPos;
        varying vec3 vDaylightNormal;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vDaylightPos = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
        vDaylightNormal = normalize( mat3( modelMatrix ) * objectNormal );`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        precision highp sampler3D;
        uniform sampler3D uDaylightVol;
        uniform vec3 uDaylightMin;
        uniform vec3 uDaylightInvSize;
        uniform float uDaylightOffset;
        uniform float uDaylightStrength;
        uniform float uSunEast;
        uniform float uSunDirect;
        uniform vec3 uSunBounceColor;
        uniform float uNightInterior;
        uniform vec3 uHouseMin;
        uniform vec3 uHouseMax;
        varying vec3 vDaylightPos;
        varying vec3 vDaylightNormal;`
      )
      .replace(
        '#include <lights_fragment_end>',
        `if ( uDaylightStrength > 0.001 ) {
          vec3 dlNormal = normalize( vDaylightNormal );
          vec3 dlSamplePos = vDaylightPos + dlNormal * uDaylightOffset;
          vec3 dlUvw = ( dlSamplePos - uDaylightMin ) * uDaylightInvSize;
          vec3 dlEdge = min( dlUvw, 1.0 - dlUvw );
          float dlInside = smoothstep( 0.0, 0.06, min( dlEdge.x, min( dlEdge.y, dlEdge.z ) ) );
          vec4 dlTex = texture( uDaylightVol, clamp( dlUvw, 0.001, 0.999 ) );
          float dlSky = mix( 1.0, dlTex.r, dlInside );
          float dlBounce = mix( 1.0, dlTex.g, dlInside );
          float dlDirEW = mix( 0.0, dlTex.b * 2.0 - 1.0, dlInside );
          float dlAo = mix( 1.0, dlTex.a, dlInside );

          // Afinidad direccional con el sol: las fachadas y cuartos hacia el lado soleado reciben mayor rebote cálido
          float dlSunAlign = 0.5 + 0.5 * clamp( dlDirEW * uSunEast + 0.2, -1.0, 1.0 );
          // Curva radiosa perceptual: 0.04 en cuartos herméticos sin ventana, 0.16–0.28 en pasillos/rincones,
          // 0.45–0.65 en estancias con ventanales o tragaluces y 1.00 a cielo abierto.
          float dlRadiosity = pow( max( dlBounce, 0.0 ), 0.64 );
          float dlIndirect = clamp( dlSky * 0.40 + dlRadiosity * ( 0.52 + 0.18 * dlSunAlign * uSunDirect ), 0.038, 1.0 ) * dlAo;
          float dlFactor = mix( 1.0, dlIndirect, uDaylightStrength );

          #if defined( RE_IndirectDiffuse )
            irradiance *= dlFactor;
            iblIrradiance *= dlFactor;
            // Rebote cálido de sol entrando por ventanales, patios y tragaluces
            float dlWarmBounce = dlRadiosity * ( 1.0 - dlSky ) * dlSunAlign * uSunDirect * uDaylightStrength * dlInside;
            irradiance += uSunBounceColor * ( dlWarmBounce * 0.38 * dlAo );

            // Iluminación arquitectónica interior cálida únicamente al anochecer/noche y dentro del volumen habitable
            if ( uNightInterior > 0.001 ) {
              vec3 inH = step( uHouseMin, dlSamplePos ) * step( dlSamplePos, uHouseMax );
              float inHouse = inH.x * inH.y * inH.z;
              float roomMask = smoothstep( 0.45, 0.12, dlSky ) * inHouse;
              irradiance += vec3( 1.0, 0.76, 0.48 ) * ( uNightInterior * roomMask * uDaylightStrength * ( 0.46 + 0.54 * dlAo ) );
            }
          #endif
          #if defined( RE_IndirectSpecular )
            radiance *= dlFactor;
          #endif
        }
        #include <lights_fragment_end>`
      );
  };
  material.needsUpdate = true;
  return material;
}
