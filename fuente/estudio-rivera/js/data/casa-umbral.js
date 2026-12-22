// Casa Umbral · datos del proyecto ficticio.
// Fuente única para el plano SVG, el terreno 3D y el modelo de la casa.
//
// Sistema de coordenadas del proyecto (metros):
//   X  crece hacia el este   (0 = lindero poniente, 18 = lindero oriente)
//   N  crece hacia el norte  (0 = frente a la calle, 30 = fondo)
//   Z  elevación             (+0.00 = cota de calle)
// Origen en la esquina suroeste del predio.
// En Three.js: x = X, y = Z, z = −N.

import { casaUmbralModel } from './casa-umbral-modelo.js';

export const casaUmbral = {
  id: 'casa-umbral',
  index: '01',
  name: 'Casa Umbral',
  location: 'Jiutepec, Morelos',
  year: '2026',
  category: 'vivienda',
  categoryLabel: 'Vivienda',
  interactive3d: true,
  // posición geográfica para el asoleamiento (horario del centro de México, UTC−6 todo el año)
  geo: { lat: 18.88, lon: -99.18, utcOffset: -6 },
  type: 'Vivienda unifamiliar',
  status: 'Anteproyecto interactivo 3D · Demostración',
  summary:
    'Una base de concreto claro se apoya sobre el terreno que baja hacia el norte; encima, un volumen de madera se desplaza hacia el poniente y libera una franja de cubierta ajardinada. La casa se recorre como un umbral: de la calle al patio, del patio a la estancia y de ahí al jardín.',
  concept: [
    'El terreno desciende 1.50 m de la calle al fondo. En lugar de excavar, la losa de planta baja se mantiene a +0.15 m y descansa sobre apoyos que dejan ver la pendiente natural.',
    'El muro poniente, ciego y de doble altura, protege del sol de la tarde. Los ventanales se abren al norte y al oriente, hacia el jardín y la luz de la mañana.',
  ],
  materials: [
    { name: 'Concreto aparente claro', role: 'Basamento, losas y estructura', swatch: '#d9d4cb' },
    { name: 'Cedro rojo en duela vertical', role: 'Volumen superior y pérgola', swatch: '#b88d63' },
    { name: 'Acero y aluminio negro mate', role: 'Cancelería panorámica y perfiles', swatch: '#2a2927' },
    { name: 'Cubierta vegetal nativa', role: 'Aislamiento térmico sobre PB', swatch: '#8b9c77' },
  ],

  images: {
    render: 'assets/images/casa-umbral-render.webp',
    interior: 'assets/images/casa-umbral-interior.webp',
    hero: 'assets/renders/casa-umbral-portada.webp',
    heroMobile: 'assets/renders/casa-umbral-portada-movil.webp',
    card: 'assets/renders/casa-umbral-tarjeta.webp',
    staticTerrain: 'assets/renders/casa-umbral-terreno.webp',
    staticHouse: 'assets/renders/casa-umbral-casa.webp',
    staticExploded: 'assets/renders/casa-umbral-capas.webp',
  },

  // Predio rectangular, frente y calle al sur, norte arriba en el plano.
  site: {
    width: 18, // X
    depth: 30, // N
    area: 540,
    frontLevel: 0, // cota de calle en N = 0
    backLevel: -1.5, // fondo en N = 30
    baseLevel: -2.8, // base de la maqueta (espesor visible del terreno)
    contours: [0, 5, 10, 15, 20, 25, 30], // N de cada curva; la primera y la última son curvas de borde
    street: {
      name: 'Calle',
      sidewalk: [-2.2, 0], // banqueta (N)
      road: [-9, -2.2], // arroyo vehicular (N)
      roadLevel: -0.15, // guarnición de 15 cm
      extent: [-4, 22], // tramo de calle representado (X)
    },
  },

  levels: {
    street: 0,
    groundFloor: 0.15, // NPT planta baja
    upperFloor: 3.25, // NPT planta alta
    roofTop: 6.35, // nivel superior de cubierta
  },

  footprints: {
    groundFloor: { name: 'Planta baja', x: [4, 14], n: [7, 19], area: 120, level: 0.15 },
    upperFloor: { name: 'Planta alta', x: [4, 12], n: [8, 18], area: 80, level: 3.25 },
  },
  builtArea: 200,

  terrace: {
    name: 'Terraza',
    x: [4, 14],
    n: [19, 23],
    level: 0.15,
    pergola: { x: [4.1, 13.9], n: [19, 22.9] },
    stair: { x: [10.4, 13.4], n: [23, 25.1], risers: 8, going: 0.3, bottomLevel: -1.25 },
  },

  access: {
    walkway: { x: [5.4, 7.0], n: [0, 7] }, // andador de +0.00 a +0.15
    door: { x: [5.6, 6.8], n: 7 },
    gate: { x: [5.4, 7.0] },
  },

  streetWall: { n: [0, 0.2], height: 1.4, segments: [[0, 5.4], [7.0, 18]] },

  zones: [
    { id: 'patio', name: 'Patio de acceso', x: 12.6, n: 5.1 },
    { id: 'jardin', name: 'Jardín', x: 6.8, n: 27.4 },
    { id: 'jardin-lateral', name: 'Jardín lateral', x: 3.85, n: 11.6, vertical: true, near: [2.4, 11.0] },
    { id: 'franja', name: 'Franja lateral libre', x: 16, n: 14.2, vertical: true },
  ],
  freeStrip: { x: [14, 18], n: [7, 19] },

  vegetation: {
    trees: [
      { id: 'arbol-patio', name: 'Árbol del patio de acceso', x: 2.5, n: 3.2, canopy: 2.1, height: 5.2 },
      { id: 'arbol-lateral', name: 'Árbol del jardín lateral', x: 1.9, n: 15.5, canopy: 1.5, height: 4.6 },
      { id: 'arbol-jardin-1', name: 'Árbol del jardín', x: 2.8, n: 26.6, canopy: 2.4, height: 6.0 },
      { id: 'arbol-jardin-2', name: 'Árbol del jardín', x: 16.0, n: 27.6, canopy: 1.9, height: 5.0 },
    ],
    shrubs: [
      // [x, n, radio]
      [8.6, 1.0, 0.45], [9.5, 0.9, 0.38], [10.4, 1.05, 0.42], [12.6, 1.0, 0.4], [13.5, 0.95, 0.36],
      [4.6, 1.2, 0.35], [3.9, 6.2, 0.4], [7.6, 6.0, 0.38], [9.0, 24.2, 0.45], [8.2, 24.6, 0.35],
      [14.6, 24.0, 0.42], [15.3, 23.4, 0.34], [5.2, 29.0, 0.4], [10.5, 29.0, 0.45], [11.4, 28.7, 0.35],
    ],
  },

  // Encuadre del plano: predio, calle y cotas (el norte y la escala gráfica se dibujan aparte, fijos en pantalla)
  plan: {
    bounds: { x: [-3.2, 21.8], n: [-8.6, 33.8] },
  },

  model: casaUmbralModel,
};

/** Nivel del terreno natural en una coordenada N (pendiente uniforme o perfil personalizado). */
export function terrainLevelAt(site, n) {
  if (typeof site.elevationAt === 'function') return site.elevationAt(n);
  const t = Math.min(Math.max(n / site.depth, 0), 1);
  return site.frontLevel + (site.backLevel - site.frontLevel) * t;
}

/** Formato de cota de nivel: +0.15, −0.25, +0.00 */
export function formatLevel(z) {
  const v = Math.round(z * 100) / 100;
  const s = Math.abs(v).toFixed(2);
  return v < 0 ? `−${s}` : `+${s}`;
}

export function formatMeters(v, digits = 2) {
  return v.toFixed(digits);
}
