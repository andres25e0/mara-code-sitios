// Proyectos adicionales del portafolio de Estudio Rivera, cada uno con su terreno y modelo 3D interactivo.
import { pabellonTepoztecoModel } from './pabellon-tepozteco-modelo.js';
import { casaPatioLaurelModel } from './casa-patio-laurel-modelo.js';
import { miradorAcapantzingoModel } from './mirador-acapantzingo-modelo.js';

export const pabellonTepozteco = {
  id: 'pabellon-tepozteco',
  index: '02',
  name: 'Pabellón Tepozteco',
  location: 'Tepoztlán, Morelos',
  year: '2025',
  category: 'pabellon',
  categoryLabel: 'Pabellón',
  interactive3d: true,
  geo: { lat: 18.985, lon: -99.1, utcOffset: -6 },
  type: 'Pabellón de descanso y residencia',
  status: 'Obra conceptual interactiva 3D · Ejemplo',
  summary:
    'Una plataforma horizontal de concreto pigmentado con tierra volcánica se posa junto a un espejo de agua de basalto y enmarca las peñas del Tepozteco. Celosías de barro artesanal filtran el sol poniente y refrescan la estancia mediante ventilación cruzada.',
  concept: [
    'El programa completo se resuelve en una sola planta elevada +0.45 m sobre el terreno natural, generando un alero perimetral de 2.40 m que protege los ventanales de la lluvia de verano y la radiación solar alta.',
    'El espejo de agua de 18 m al sur funciona como regulador microclimático: la brisa que cruza sobre su superficie entra templada al área social y sale por los ventanales al norte.',
  ],
  images: {
    render: 'assets/images/pabellon-tepozteco.webp',
    card: 'assets/images/pabellon-tepozteco.webp',
    staticTerrain: 'assets/images/pabellon-tepozteco.webp',
    staticHouse: 'assets/images/pabellon-tepozteco.webp',
    staticExploded: 'assets/images/pabellon-tepozteco.webp',
  },
  site: {
    width: 26,
    depth: 34,
    area: 884,
    frontLevel: 0,
    backLevel: 0.6,
    baseLevel: -2.0,
    terrainLabel: 'Terreno natural · sube suavemente +0.60 m hacia las peñas',
    contours: [0, 5.66, 11.33, 17, 22.66, 28.33, 34],
    street: {
      name: 'Camino al valle',
      sidewalk: [-2.0, 0],
      road: [-8.0, -2.0],
      roadLevel: -0.12,
      extent: [-4, 30],
    },
  },
  levels: {
    street: 0,
    groundFloor: 0.45,
    roofTop: 4.1,
  },
  footprints: {
    groundFloor: { name: 'Planta principal', x: [2.2, 23.8], n: [13.4, 25.4], area: 310, level: 0.45 },
  },
  builtArea: 310,
  access: {
    walkway: { x: [11.7, 14.3], n: [0, 9.4], z0: 0, z1: 0.34, material: 'basalto', name: 'Andador y puente de acceso en basalto' },
    door: { x: [12.0, 14.0], n: 14.8 },
  },
  waterFeatures: [{ name: 'Espejo de agua 18 m · basalto', x: [4.0, 22.0], n: [9.6, 13.4], level: 0.1 }],
  zones: [
    { id: 'jardin-agaves', name: 'Jardín xerófilo de agaves', x: 13.0, n: 4.8 },
    { id: 'jardin-tepozteco', name: 'Jardín norte · vistas al cerro', x: 13.0, n: 29.8 },
  ],
  vegetation: {
    trees: [
      { id: 'pt-arbol-1', name: 'Cazahuate poniente', x: 2.6, n: 5.5, canopy: 2.2, height: 5.8 },
      { id: 'pt-arbol-2', name: 'Encino oriente', x: 23.4, n: 7.2, canopy: 2.3, height: 6.4 },
      { id: 'pt-arbol-3', name: 'Árbol del jardín norte', x: 4.2, n: 30.2, canopy: 2.6, height: 6.2 },
      { id: 'pt-arbol-4', name: 'Árbol del jardín oriente', x: 22.4, n: 29.5, canopy: 2.2, height: 5.6 },
    ],
    shrubs: [
      [5.5, 6.2, 0.55], [7.2, 7.0, 0.48], [9.4, 6.4, 0.5], [16.5, 6.8, 0.52], [19.0, 6.0, 0.55],
      [20.8, 7.6, 0.45], [5.8, 8.6, 0.42], [19.8, 8.6, 0.44], [8.5, 28.5, 0.5], [17.5, 28.2, 0.48],
    ],
  },
  plan: {
    bounds: { x: [-3.5, 30.0], n: [-8.0, 38.0] },
  },
  viewDefaults: {
    terreno: { az: 32, el: 30 },
    casa: { az: 26, el: 21 },
  },
  viewDefaultsPortrait: {
    terreno: { az: 18, el: 40 },
    casa: { az: 24, el: 24 },
  },
  modelBounds: { x: [1.0, 25.0], n: [7.5, 28.0], y0: -1.2 },
  program: [
    { area: 'Área social · 125 m²', desc: 'Estancia abierta, comedor para diez personas, cocina integrada y barra hacia el espejo de agua.' },
    { area: 'Zona privada · 115 m²', desc: 'Dos suites independientes con baños privados y celosías de barro para control solar.' },
    { area: 'Exteriores · 70 m²', desc: 'Pórtico perimetral sombreado, espejo de agua de 18 m en basalto y jardín xerófilo de agaves.' },
  ],
  elevationTable: [
    { label: 'Losa de cubierta con alero', value: '+4.10' },
    { label: 'Piso terminado del pabellón', value: '+0.45' },
    { label: 'Espejo de agua en basalto', value: '+0.10' },
    { label: 'Acceso y jardín sur', value: '+0.00' },
  ],
  materials: [
    { name: 'Concreto pigmentado volcánico', role: 'Losa volada y muros de carga', swatch: '#c0a790' },
    { name: 'Celosía de barro artesanal', role: 'Control solar y privacidad', swatch: '#b86848' },
    { name: 'Basalto negro flameado', role: 'Espejo de agua y andadores', swatch: '#45494f' },
    { name: 'Vegetación xerófila regional', role: 'Paisajismo de bajo consumo', swatch: '#6d8768' },
  ],
  bioclimatic: [
    { label: 'Alero perimetral', value: '2.40 m' },
    { label: 'Captación pluvial', value: '35,000 L' },
    { label: 'Orientación principal', value: 'Norte · vistas al cerro' },
  ],
  model: pabellonTepoztecoModel,
};

export const casaPatioLaurel = {
  id: 'casa-patio-laurel',
  index: '03',
  name: 'Casa Patio Laurel',
  location: 'Cuernavaca, Morelos',
  year: '2025',
  category: 'rehabilitacion',
  categoryLabel: 'Rehabilitación',
  interactive3d: true,
  geo: { lat: 18.924, lon: -99.222, utcOffset: -6 },
  type: 'Rehabilitación y ampliación residencial',
  status: 'Obra conceptual interactiva 3D · Ejemplo',
  summary:
    'Intervención silenciosa sobre una casona urbana en Cuernavaca que se abre hacia adentro: cuatro galerías cubiertas rodean un patio de piedra volcánica presidido por un laurel maduro y un canal sereno de agua.',
  concept: [
    'Al eliminar muros añadidos con el paso de las décadas se recuperó el patio central como corazón térmico y social de la vivienda, logrando sombra continua en todos los corredores perimetrales.',
    'La paleta se redujo a tres materiales nobles: aplanado mineral a la cal en tono hueso, piedra de recinto negro en pisos y celosías móviles de madera de parota.',
  ],
  images: {
    render: 'assets/images/casa-patio-laurel.webp',
    card: 'assets/images/casa-patio-laurel.webp',
    staticTerrain: 'assets/images/casa-patio-laurel.webp',
    staticHouse: 'assets/images/casa-patio-laurel.webp',
    staticExploded: 'assets/images/casa-patio-laurel.webp',
  },
  site: {
    width: 20,
    depth: 24,
    area: 480,
    frontLevel: 0,
    backLevel: 0,
    baseLevel: -1.8,
    terrainLabel: 'Predio urbano plano · cota +0.00',
    contours: [0, 6, 12, 18, 24],
    street: {
      name: 'Calle residencial',
      sidewalk: [-2.0, 0],
      road: [-7.8, -2.0],
      roadLevel: -0.14,
      extent: [-4, 24],
    },
  },
  levels: {
    street: 0,
    groundFloor: 0.18,
    upperFloor: 3.4,
    roofTop: 6.55,
  },
  footprints: {
    groundFloor: { name: 'Planta baja', x: [1.5, 18.5], n: [2.0, 21.5], area: 165, level: 0.18 },
    upperFloor: { name: 'Planta alta', x: [1.5, 18.5], n: [16.6, 21.5], area: 100, level: 3.4 },
  },
  builtArea: 265,
  access: {
    walkway: { x: [9.0, 11.0], n: [0, 2.0], z0: 0, z1: 0.18, material: 'basalto', name: 'Acceso principal en recinto' },
    door: { x: [9.2, 10.8], n: 2.0 },
  },
  sitePaving: [
    { id: 'pl-patio-recinto', name: 'Patio central en piedra recinto (+0.00)', rects: [[5.5, 14.5, 5.7, 15.5]], material: 'basalto', planFill: '#dce2ea', offset: 0.015 },
  ],
  waterFeatures: [{ name: 'Canal de agua', x: [11.4, 13.2], n: [7.2, 14.2], level: 0.0 }],
  zones: [
    { id: 'jardin-posterior', name: 'Jardín posterior', x: 10.0, n: 22.8 },
  ],
  vegetation: {
    trees: [
      { id: 'pl-laurel-central', name: 'Laurel maduro del patio central', x: 8.5, n: 10.8, canopy: 2.1, height: 6.8, z0: 0.02 },
      { id: 'pl-arbol-fondo', name: 'Olivo ornamental del jardín posterior', x: 16.8, n: 22.85, canopy: 0.9, height: 4.0 },
    ],
    shrubs: [
      [3.5, 22.6, 0.45], [5.2, 22.7, 0.4], [12.0, 22.6, 0.42], [13.5, 22.7, 0.38],
      [2.8, 0.9, 0.38], [4.0, 1.0, 0.35], [16.0, 0.95, 0.4], [17.2, 1.0, 0.36],
    ],
  },
  plan: {
    bounds: { x: [-3.2, 24.0], n: [-7.8, 28.0] },
  },
  viewDefaults: {
    terreno: { az: 30, el: 34 },
    casa: { az: 30, el: 34 },
  },
  viewDefaultsPortrait: {
    terreno: { az: 16, el: 44 },
    casa: { az: 24, el: 38 },
  },
  modelBounds: { x: [0.8, 19.2], n: [1.0, 22.8], y0: -1.0 },
  program: [
    { area: 'Patio central y pórticos · 130 m²', desc: 'Galerías perimetrales sombreadas, jardinera con laurel maduro y estanque lineal.' },
    { area: 'Planta baja · 165 m²', desc: 'Vestíbulo con medio baño, estudio-biblioteca hacia el laurel, estancia, comedor, cocina conectada al comedor y cuarto de servicio.' },
    { area: 'Planta alta · 100 m²', desc: 'Recámaras mirando hacia la copa del laurel, baño y azotea verde sobre galerías.' },
  ],
  elevationTable: [
    { label: 'Pretil de azotea', value: '+6.55' },
    { label: 'Planta alta · recámaras', value: '+3.40' },
    { label: 'Galerías perimetrales', value: '+0.18' },
    { label: 'Patio de recinto y calle', value: '+0.00' },
  ],
  materials: [
    { name: 'Estuco mineral a la cal', role: 'Muros y pórticos interiores', swatch: '#f1ede4' },
    { name: 'Piedra volcánica recinto', role: 'Pisos del patio y corredores', swatch: '#45494f' },
    { name: 'Madera de parota', role: 'Puertas pivotantes y celosías', swatch: '#8f5a38' },
    { name: 'Laurel y follaje perenne', role: 'Sombra natural al centro', swatch: '#597451' },
  ],
  bioclimatic: [
    { label: 'Reducción térmica patio', value: '−4.5 °C' },
    { label: 'Reutilización estructural', value: '72 % muros existentes' },
    { label: 'Iluminación diurna', value: '100 % espacios habitables' },
  ],
  model: casaPatioLaurelModel,
};

// Perfil realista de barranca para Mirador Acapantzingo: baja bajo la losa desde calle (+0.00) y cae en talud hasta −6.40 m
function barrancaElevation(n) {
  if (n <= 4.0) return -0.65 * Math.min(Math.max(n / 4.0, 0), 1);
  if (n <= 11.5) return -0.65 - 0.35 * ((n - 4.0) / 7.5);
  const t = Math.min(Math.max((n - 11.5) / (28 - 11.5), 0), 1);
  return -1.0 - 5.4 * (t * t * (2.35 - 1.35 * t));
}

export const miradorAcapantzingo = {
  id: 'mirador-acapantzingo',
  index: '04',
  name: 'Mirador Acapantzingo',
  location: 'Cuernavaca, Morelos',
  year: '2024',
  category: 'vivienda',
  categoryLabel: 'Estudio y vivienda',
  interactive3d: true,
  geo: { lat: 18.908, lon: -99.218, utcOffset: -6 },
  type: 'Estudio-taller y residencia en barranca',
  status: 'Obra conceptual interactiva 3D · Ejemplo',
  summary:
    'Un volumen esbelto de concreto y acero negro se proyecta en voladizo sobre la cañada arbolada de Acapantzingo, liberando el suelo de la barranca y convirtiendo el taller en un mirador habitable entre copas de árboles.',
  concept: [
    'La cimentación se concentra en dos núcleos de concreto armado sobre el hombro firme del talud, permitiendo que el taller y el balcón vuelen 5.20 m libres sobre la barranca sin alterar el escurrimiento natural.',
    'La esquina acristalada del taller disuelve el límite entre el interior de trabajo y las copas de los árboles, con protección solar pasiva mediante la losa superior en voladizo.',
  ],
  images: {
    render: 'assets/images/mirador-acapantzingo.webp',
    card: 'assets/images/mirador-acapantzingo.webp',
    staticTerrain: 'assets/images/mirador-acapantzingo.webp',
    staticHouse: 'assets/images/mirador-acapantzingo.webp',
    staticExploded: 'assets/images/mirador-acapantzingo.webp',
  },
  site: {
    width: 14,
    depth: 28,
    area: 392,
    frontLevel: 0,
    backLevel: -6.4,
    baseLevel: -8.2,
    elevationAt: barrancaElevation,
    terrainLabel: 'Talud de barranca · baja hasta −6.40 m al norte',
    contours: [0, 10.5, 14, 17.5, 21, 24.5, 28],
    street: {
      name: 'Privada de la barranca',
      sidewalk: [-2.0, 0],
      road: [-7.5, -2.0],
      roadLevel: -0.12,
      extent: [-3.5, 17.5],
    },
  },
  levels: {
    street: 0,
    groundFloor: -0.3,
    roofTop: 3.15,
  },
  footprints: {
    groundFloor: { name: 'Nivel taller y vivienda', x: [3.3, 10.7], n: [4.0, 16.9], area: 185, level: -0.3 },
  },
  builtArea: 185,
  terrace: {
    name: 'Balcón mirador',
    x: [3.3, 10.7],
    n: [16.9, 20.6],
    level: -0.3,
  },
  access: {
    walkway: { x: [6.75, 8.15], n: [0, 4.0], z0: 0, z1: -0.3, material: 'concreto', name: 'Rampa de acceso desde calle' },
    door: { x: [6.85, 8.05], n: 4.0 },
  },
  zones: [
    { id: 'acceso-firme', name: 'Franja firme de acceso', x: 3.4, n: 2.0 },
    { id: 'barranca-norte', name: 'Barranca arbolada (−6.40 m)', x: 7.0, n: 24.8 },
  ],
  vegetation: {
    trees: [
      { id: 'ma-arbol-1', name: 'Jacaranda poniente de barranca', x: 1.45, n: 22.8, canopy: 1.85, height: 7.4 },
      { id: 'ma-arbol-2', name: 'Ámate del talud poniente', x: 3.2, n: 25.6, canopy: 2.2, height: 7.8 },
      { id: 'ma-arbol-3', name: 'Follaje central de cañada', x: 8.8, n: 25.8, canopy: 2.2, height: 7.6 },
      { id: 'ma-arbol-4', name: 'Fresno oriente de barranca', x: 12.45, n: 23.2, canopy: 1.85, height: 7.4 },
      { id: 'ma-arbol-5', name: 'Árbol del hombro oriente', x: 12.6, n: 11.2, canopy: 1.15, height: 4.5 },
      { id: 'ma-arbol-6', name: 'Árbol del hombro poniente', x: 1.4, n: 8.6, canopy: 1.15, height: 4.2 },
    ],
    shrubs: [
      [2.2, 14.5, 0.55], [11.8, 16.2, 0.55], [4.5, 22.8, 0.6], [6.8, 23.6, 0.65],
      [9.8, 23.2, 0.58], [11.6, 24.8, 0.6], [1.6, 8.2, 0.42], [12.3, 6.5, 0.45],
    ],
  },
  plan: {
    bounds: { x: [-3.2, 18.0], n: [-7.5, 32.0] },
  },
  viewDefaults: {
    terreno: { az: 48, el: 28 },
    casa: { az: 136, el: 18 },
  },
  viewDefaultsPortrait: {
    terreno: { az: 36, el: 34 },
    casa: { az: 134, el: 22 },
  },
  modelBounds: { x: [0.5, 13.5], n: [3.0, 26.5], y0: -6.8 },
  program: [
    { area: 'Estudio-taller y mirador · 75 m²', desc: 'Espacio de trabajo abierto con librero estructural y balcón en voladizo de 5.20 m.' },
    { area: 'Vivienda compacta · 110 m²', desc: 'Acceso iluminado, estancia, comedor para cuatro, cocina lineal equipada, recámara principal y baño en el tramo firme del predio.' },
    { area: 'Barranca preservada · 240 m²', desc: 'Talud arbolado sin intervención bajo el voladizo con captación e infiltración pluvial.' },
  ],
  elevationTable: [
    { label: 'Losa superior en voladizo', value: '+3.15' },
    { label: 'Nivel de calle y acceso', value: '+0.00' },
    { label: 'Piso del taller y mirador', value: '−0.30' },
    { label: 'Fondo arbolado de barranca', value: '−6.40' },
  ],
  materials: [
    { name: 'Acero estructural negro mate', role: 'Vigas IPR en voladizo', swatch: '#24272c' },
    { name: 'Concreto aparente colado', role: 'Losa y núcleos de apoyo', swatch: '#d9d4cb' },
    { name: 'Cristal templado bajo emisivo', role: 'Esquina panorámica y barandal', swatch: '#a3b8bf' },
    { name: 'Deck de madera tropical', role: 'Balcón suspendido', swatch: '#b08661' },
  ],
  bioclimatic: [
    { label: 'Voladizo libre', value: '5.20 m' },
    { label: 'Suelo permeable conservado', value: '82 % del predio' },
    { label: 'Ventilación natural', value: 'Cañada fresca ascendente' },
  ],
  model: miradorAcapantzingoModel,
};
