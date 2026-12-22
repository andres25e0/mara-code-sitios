// Materiales simplificados: concreto claro, madera natural, cristal y perfilería negra.
// Las texturas se generan en tiempo de ejecución (sin archivos externos) y son deterministas.
import * as THREE from 'three';

export const ACCENT = new THREE.Color('#0b57d0');

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Ruido de valor periódico (la textura se repite sin costuras)
function tileableNoise(size, seed, octaves) {
  const rand = mulberry32(seed);
  const out = new Float32Array(size * size);
  let total = 0;
  for (const [cells, amp] of octaves) {
    total += amp;
    const grid = Array.from({ length: cells * cells }, () => rand());
    for (let y = 0; y < size; y++) {
      const gy = (y / size) * cells;
      const y0 = Math.floor(gy);
      const fy = gy - y0;
      const sy = fy * fy * (3 - 2 * fy);
      const y1 = (y0 + 1) % cells;
      for (let x = 0; x < size; x++) {
        const gx = (x / size) * cells;
        const x0 = Math.floor(gx);
        const fx = gx - x0;
        const sx = fx * fx * (3 - 2 * fx);
        const x1 = (x0 + 1) % cells;
        const a = grid[y0 * cells + x0];
        const b = grid[y0 * cells + x1];
        const c = grid[y1 * cells + x0];
        const d = grid[y1 * cells + x1];
        out[y * size + x] += amp * ((a * (1 - sx) + b * sx) * (1 - sy) + (c * (1 - sx) + d * sx) * sy);
      }
    }
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

function canvasTexture(size, paint) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  paint(ctx, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.generateMipmaps = true;
  return tex;
}

function noiseTexture(seed, lo, hi, octaves, repeat) {
  const size = 256;
  const tex = canvasTexture(size, (ctx) => {
    const n = tileableNoise(size, seed, octaves);
    const img = ctx.createImageData(size, size);
    for (let i = 0; i < n.length; i++) {
      const v = Math.round(255 * (lo + (hi - lo) * n[i]));
      img.data[i * 4] = v;
      img.data[i * 4 + 1] = v;
      img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
  });
  tex.repeat.set(repeat, repeat);
  return tex;
}

// Tablas verticales de madera; un mosaico equivale a 1 m con 10 tablas
function woodTexture(seed) {
  const size = 512;
  return canvasTexture(size, (ctx) => {
    const rand = mulberry32(seed);
    const boards = 10;
    const bw = size / boards;
    const grain = tileableNoise(size, seed + 7, [[4, 0.5], [64, 0.3], [128, 0.2]]);
    const img = ctx.createImageData(size, size);
    const tones = Array.from({ length: boards }, () => 0.9 + rand() * 0.1);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const b = Math.floor(x / bw);
        const local = x - b * bw;
        // las vetas se estiran en vertical
        const g = grain[((y >> 3) % size) * size + x];
        let v = tones[b] * (0.93 + 0.07 * g);
        if (local < 2 || local > bw - 2) v *= 0.62; // junta entre tablas
        const c = Math.round(255 * Math.min(v, 1));
        const i = (y * size + x) * 4;
        img.data[i] = c;
        img.data[i + 1] = c;
        img.data[i + 2] = c;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
  });
}

function waterNormalTexture(seed) {
  const size = 256;
  const h = tileableNoise(size, seed, [[4, 0.42], [12, 0.32], [28, 0.18], [56, 0.08]]);
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const strength = 3.8;
  for (let y = 0; y < size; y++) {
    const ym = (y - 1 + size) % size;
    const yp = (y + 1) % size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size;
      const xp = (x + 1) % size;
      const dx = (h[y * size + xp] - h[y * size + xm]) * strength;
      const dy = (h[yp * size + x] - h[ym * size + x]) * strength;
      const inv = 1 / Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      img.data[i] = Math.round((-dx * inv * 0.5 + 0.5) * 255);
      img.data[i + 1] = Math.round((-dy * inv * 0.5 + 0.5) * 255);
      img.data[i + 2] = Math.round((inv * 0.5 + 0.5) * 255);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.generateMipmaps = true;
  return tex;
}

export function createMaterials(renderer) {
  const aniso = Math.min(renderer?.capabilities?.getMaxAnisotropy?.() || 1, 8);

  const fine = noiseTexture(11, 0.88, 1.0, [[8, 0.45], [32, 0.3], [128, 0.25]], 0.5);
  const soft = noiseTexture(23, 0.9, 1.0, [[4, 0.5], [16, 0.3], [64, 0.2]], 1 / 6);
  const waterNormal = waterNormalTexture(77);
  waterNormal.repeat.set(0.45, 0.45);
  const wood = woodTexture(5);
  const woodFloor = wood.clone();
  woodFloor.center.set(0.5, 0.5);
  woodFloor.rotation = Math.PI / 2;
  woodFloor.repeat.set(0.7, 0.7);
  woodFloor.needsUpdate = true;
  for (const t of [fine, soft, wood, woodFloor, waterNormal]) t.anisotropy = aniso;

  const std = (params) =>
    new THREE.MeshStandardMaterial({
      // DoubleSide en el mapa de sombras evita fugas de sol en muros delgados (12 cm) y encuentros muro-losa
      shadowSide: params.transparent ? THREE.FrontSide : THREE.DoubleSide,
      ...params,
    });
  const overlay = (color, extra = {}) =>
    new THREE.MeshBasicMaterial({
      color,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
      ...extra,
    });

  const m = {
    concreto: std({ name: 'Concreto claro', color: '#d9d4cb', roughness: 0.92, map: fine }),
    cimentacion: std({ name: 'Concreto de cimentación', color: '#c6c0b5', roughness: 0.95, map: fine }),
    yeso: std({ name: 'Aplanado blanco', color: '#eeeae3', roughness: 0.95 }),
    madera: std({ name: 'Madera natural', color: '#b88d63', roughness: 0.78, map: wood }),
    deck: std({ name: 'Deck de madera', color: '#b08661', roughness: 0.82, map: woodFloor }),
    pisoMadera: std({ name: 'Piso de madera', color: '#c6a07a', roughness: 0.72, map: woodFloor }),
    maderaClara: std({ name: 'Madera clara', color: '#cbae88', roughness: 0.7 }),
    perfileria: std({ name: 'Perfilería negra', color: '#2a2927', roughness: 0.42, metalness: 0.35 }),
    cristal: std({
      name: 'Cristal',
      color: '#a3b8bf',
      roughness: 0.05,
      metalness: 0.15,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      envMapIntensity: 1.4,
    }),
    cristalEsmerilado: std({ name: 'Cristal esmerilado', color: '#e3e8e7', roughness: 0.4, transparent: true, opacity: 0.72, depthWrite: false }),
    tela: std({ name: 'Tela de lino', color: '#d6cdbf', roughness: 1 }),
    telaOscura: std({ name: 'Tela gris cálido', color: '#9f907e', roughness: 1 }),
    blanco: std({ name: 'Blanco', color: '#f2efe9', roughness: 0.9 }),
    laca: std({ name: 'Laca blanca', color: '#e9e5dd', roughness: 0.5 }),
    piedra: std({ name: 'Piedra', color: '#7b766f', roughness: 0.45 }),
    ceramica: std({ name: 'Cerámica', color: '#f4f2ee', roughness: 0.25 }),
    tapete: std({ name: 'Tapete', color: '#ccbea9', roughness: 1 }),
    impermeabilizante: std({ name: 'Impermeabilizante', color: '#e2ddd3', roughness: 0.95 }),
    grava: std({ name: 'Grava', color: '#d6d0c4', roughness: 1, map: fine }),
    cubiertaVerde: std({ name: 'Cubierta ajardinada', color: '#9aa886', roughness: 1, map: fine }),
    terreno: std({ name: 'Terreno natural', color: '#ccc9b9', roughness: 1, map: soft }),
    terrenoCorte: std({ name: 'Corte del terreno', color: '#b6aa97', roughness: 1, map: fine }),
    banqueta: std({ name: 'Banqueta', color: '#d4cfc6', roughness: 0.95, map: fine }),
    calle: std({ name: 'Calle', color: '#7b7771', roughness: 0.95, map: fine }),
    lineaCalle: std({ name: 'Señalamiento', color: '#ece8e0', roughness: 0.9 }),
    follaje: std({ name: 'Follaje', color: '#98a787', roughness: 1, flatShading: true }),
    follajeOscuro: std({ name: 'Follaje', color: '#849477', roughness: 1, flatShading: true }),
    tronco: std({ name: 'Tronco', color: '#6d6053', roughness: 1 }),
    grava2: std({ name: 'Grava', color: '#dcd6ca', roughness: 1, map: fine }),

    // Materiales arquitectónicos adicionales (Pabellón Tepozteco, Casa Patio Laurel, Mirador Acapantzingo)
    concretoVolcanico: std({ name: 'Concreto pigmentado volcánico', color: '#c0a790', roughness: 0.9, map: fine }),
    barro: std({ name: 'Celosía de barro artesanal', color: '#b86848', roughness: 0.86, map: fine }),
    basalto: std({ name: 'Piedra volcánica basalto', color: '#45494f', roughness: 0.68, map: fine }),
    agua: (() => {
      const waterUniforms = {
        uWaterTime: { value: 0 },
        uWaterNormal2: { value: waterNormal },
        uRippleOrigin: { value: new THREE.Vector2(0, 0) },
        uRippleAge: { value: 99 },
      };
      const wMat = new THREE.MeshPhysicalMaterial({
        name: 'Espejo de agua',
        color: '#205166',
        roughness: 0.055,
        metalness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        normalMap: waterNormal,
        normalScale: new THREE.Vector2(0.32, 0.32),
        transparent: true,
        opacity: 0.86,
        depthWrite: false,
        envMapIntensity: 2.35,
      });
      wMat.userData.waterUniforms = waterUniforms;
      wMat.customProgramCacheKey = () => 'estudio-rivera-water-v1';
      wMat.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, waterUniforms);
        shader.vertexShader = shader.vertexShader
          .replace('#include <common>', `#include <common>\nvarying vec3 vWaterWorld;`)
          .replace('#include <begin_vertex>', `#include <begin_vertex>\nvWaterWorld = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;`);
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform float uWaterTime;
            uniform sampler2D uWaterNormal2;
            uniform vec2 uRippleOrigin;
            uniform float uRippleAge;
            varying vec3 vWaterWorld;`
          )
          .replace(
            '#include <normal_fragment_maps>',
            `#ifdef USE_NORMALMAP_OBJECTSPACE
              normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
              normal = normalize( normalMatrix * normal );
            #elif defined( USE_NORMALMAP_TANGENTSPACE )
              vec2 wUv1 = vWaterWorld.xz * 0.38 + vec2( uWaterTime * 0.036, uWaterTime * 0.022 );
              vec2 wUv2 = vWaterWorld.xz * 0.64 + vec2( -uWaterTime * 0.028, uWaterTime * 0.041 );
              vec3 n1 = texture2D( normalMap, wUv1 ).xyz * 2.0 - 1.0;
              vec3 n2 = texture2D( uWaterNormal2, wUv2 ).xyz * 2.0 - 1.0;
              vec3 mapN = normalize( vec3( ( n1.xy + n2.xy ) * 0.55, 1.0 ) );
              // Onda concéntrica interactiva cuando el usuario toca el espejo o canal de agua
              if ( uRippleAge < 4.5 ) {
                vec2 dVec = vWaterWorld.xz - uRippleOrigin;
                float dist = length( dVec );
                float waveR = uRippleAge * 1.45;
                float env = exp( -abs( dist - waveR ) * 2.4 ) * exp( -uRippleAge * 0.72 );
                float slope = cos( ( dist - waveR ) * 16.0 ) * env * 0.55;
                vec2 dir = dist > 0.001 ? dVec / dist : vec2( 0.0 );
                mapN.xy += dir * slope;
                mapN = normalize( mapN );
              }
              mapN.xy *= normalScale;
              normal = normalize( tbn * mapN );
            #endif`
          )
          .replace(
            '#include <opaque_fragment>',
            `// Reflexión Fresnel realista del cielo y profundidad azul verdosa sobre piedra volcánica
            float wNdotV = saturate( dot( normalize( normal ), normalize( vViewPosition ) ) );
            float wFresnel = pow( 1.0 - wNdotV, 3.2 );
            float wCaustic = 0.5 + 0.5 * sin( vWaterWorld.x * 3.1 + uWaterTime * 1.3 ) * cos( vWaterWorld.z * 2.7 - uWaterTime * 1.1 );
            outgoingLight = mix( outgoingLight * ( 0.92 + 0.14 * wCaustic ), outgoingLight + vec3( 0.16, 0.24, 0.30 ), wFresnel * 0.65 );
            diffuseColor.a = clamp( mix( 0.76, 0.96, wFresnel ), 0.72, 0.96 );
            #include <opaque_fragment>`
          );
      };
      return wMat;
    })(),
    cal: std({ name: 'Estuco mineral a la cal', color: '#f1ede4', roughness: 0.94, map: fine }),
    parota: std({ name: 'Madera de parota', color: '#8f5a38', roughness: 0.72, map: wood }),
    acero: std({ name: 'Acero estructural negro', color: '#24272c', roughness: 0.36, metalness: 0.55 }),
    gravaOscura: std({ name: 'Grava volcánica oscura', color: '#50545a', roughness: 1, map: fine }),

    // Decoración interior, espejos y luminarias emisivas
    laton: std({ name: 'Latón cepillado', color: '#c4a263', roughness: 0.32, metalness: 0.74 }),
    aceroInox: std({ name: 'Acero cepillado', color: '#b7bcc2', roughness: 0.32, metalness: 0.72 }),
    terracotaMaceta: std({ name: 'Barro terracota', color: '#b36b4c', roughness: 0.88, map: fine }),
    espejo: std({ name: 'Espejo arquitectónico', color: '#d5dfe6', roughness: 0.05, metalness: 0.9, envMapIntensity: 1.9 }),
    arteArena: std({ name: 'Lienzo mineral arena', color: '#ded4c2', roughness: 0.95, map: fine }),
    arteTerracota: std({ name: 'Lienzo terracota', color: '#c07a5c', roughness: 0.92, map: fine }),
    arteAzul: std({ name: 'Lienzo azul pizarra', color: '#5b728c', roughness: 0.92, map: fine }),
    luzCalida: new THREE.MeshStandardMaterial({
      name: 'Difusor luminaria cálida',
      color: '#fff6e4',
      emissive: new THREE.Color('#ffcb7d'),
      emissiveIntensity: 1.85,
      roughness: 0.3,
      metalness: 0.0,
    }),
    pantallaLuz: new THREE.MeshStandardMaterial({
      name: 'Pantalla textil cálida',
      color: '#f5ece0',
      emissive: new THREE.Color('#ffbe66'),
      emissiveIntensity: 0.78,
      roughness: 0.85,
      metalness: 0.0,
    }),

    // Superposiciones de lectura estilo Google Earth / CAD
    curva: overlay('#5f6368'),
    curvaBorde: overlay('#0b57d0'),
    huellaRelleno: overlay('#1a73e8', { transparent: true, opacity: 0.14, depthWrite: false }),
    huellaLinea: overlay('#0b57d0'),
    cota: overlay('#1f1f1f'),
    norte: new THREE.MeshBasicMaterial({ color: '#1f1f1f' }),
    sombra: new THREE.ShadowMaterial({ color: '#1e293b', opacity: 0.16 }),
  };

  return m;
}

const highlightCache = new WeakMap();
/** Variante resaltada (terracota) de un material, compartida entre piezas. */
export function highlightOf(material) {
  let h = highlightCache.get(material);
  if (!h) {
    h = material.clone();
    // clone() copia los planos de corte: se comparte la lista original para seguir el corte de la vista en planta
    h.clippingPlanes = material.clippingPlanes;
    h.shadowSide = material.shadowSide;
    material.userData?.attachDaylight?.(h);
    if (h.color) h.color = material.color.clone().lerp(ACCENT, material.transparent ? 0.55 : 0.42);
    if ('emissive' in h) {
      h.emissive = ACCENT.clone();
      h.emissiveIntensity = 0.18;
    }
    if (material.transparent) h.opacity = Math.min(0.6, material.opacity + 0.22);
    highlightCache.set(material, h);
  }
  return h;
}
