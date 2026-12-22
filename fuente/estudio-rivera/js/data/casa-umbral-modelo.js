// Casa Umbral · definición del modelo 3D.
// Coordenadas del proyecto en metros: X (este), N (norte), Z (elevación).
// Caja: [x0, x1, n0, n1, z0, z1]. Rectángulo en planta: [x0, x1, n0, n1].
import {
  rect, slats, chair, armchair, outdoorLounge, consoleTable, shelving,
  pottedPlant, wallArt, wallMirror,
  pendantLinear, pendantDome, floorLamp, tableLamp, wallSconce, collectFixtures,
} from './decor-helpers.js';

const PB = 0.15; // NPT planta baja
const PA = 3.25; // NPT planta alta
const PAf = 3.27; // NPT planta alta con piso de madera

const fixtures = collectFixtures([
  pendantLinear({ id: 'luz-comedor', name: 'Lámpara lineal del comedor', level: 'pb', cx: 11.2, cn: 15.6, ceiling: 3.0, drop: 0.96, len: 1.7, along: 'n', intensity: 2.8, distance: 8.5 }),
  pendantLinear({ id: 'luz-isla', name: 'Lámpara lineal sobre isla de cocina', level: 'pb', cx: 11.6, cn: 10.05, ceiling: 3.0, drop: 0.96, len: 1.5, along: 'x', intensity: 2.5, distance: 7.5 }),
  pendantDome({ id: 'luz-estancia', name: 'Luminaria colgante de la estancia', level: 'pb', cx: 7.1, cn: 16.0, ceiling: 3.0, drop: 0.58, intensity: 2.6, distance: 8.5 }),
  floorLamp({ id: 'luz-pie-estancia', name: 'Lámpara de pie de la estancia', level: 'pb', cx: 5.15, cn: 14.75, floor: PB, intensity: 2.0, distance: 6.5 }),
  tableLamp({ id: 'luz-consola', name: 'Lámpara de mesa del vestíbulo', level: 'pb', cx: 8.4, cn: 9.93, baseZ: PB + 0.78, intensity: 1.6, distance: 5.8 }),
  wallSconce({ id: 'luz-bano-pb', name: 'Aplique del baño de visitas', level: 'pb', wallAxis: 'x', pos: 7.2, outDir: 1, alongPos: 7.95, z: 2.02, len: 0.22, intensity: 1.5, distance: 5.2 }),
  wallSconce({ id: 'luz-terraza', name: 'Arbotante exterior de terraza', level: 'pb', wallAxis: 'x', pos: 19.0, outDir: 1, alongPos: 6.4, z: 2.28, len: 0.42, intensity: 2.0, distance: 7.0 }),
  pendantDome({ id: 'luz-rec-principal', name: 'Luminaria de la recámara principal', level: 'pa', cx: 9.2, cn: 15.6, ceiling: 5.85, drop: 0.52, intensity: 2.5, distance: 7.8 }),
  tableLamp({ id: 'luz-buro-1', name: 'Lámpara de buró poniente', level: 'pa', cx: 7.84, cn: 13.84, baseZ: 3.75, intensity: 1.25, distance: 4.5 }),
  tableLamp({ id: 'luz-buro-2', name: 'Lámpara de buró oriente', level: 'pa', cx: 10.56, cn: 13.84, baseZ: 3.75, intensity: 1.25, distance: 4.5 }),
  pendantDome({ id: 'luz-rec-2', name: 'Luminaria de la segunda recámara', level: 'pa', cx: 9.2, cn: 9.55, ceiling: 5.85, drop: 0.52, intensity: 2.3, distance: 7.2 }),
  tableLamp({ id: 'luz-estudio-pa', name: 'Lámpara del escritorio de estudio', level: 'pa', cx: 4.85, cn: 17.48, baseZ: 4.0, intensity: 1.5, distance: 5.4 }),
  wallSconce({ id: 'luz-bano-pa', name: 'Aplique sobre espejo del baño PA', level: 'pa', wallAxis: 'x', pos: 11.0, outDir: 1, alongPos: 7.8, z: 5.36, len: 0.24, intensity: 1.7, distance: 5.8 }),
]);

export const casaUmbralModel = {
  layers: [
    { id: 'terreno', name: 'Terreno y vegetación' },
    { id: 'cimentacion', name: 'Cimentación y apoyos' },
    { id: 'estructura', name: 'Estructura y losas' },
    { id: 'muros', name: 'Muros y divisiones' },
    { id: 'aberturas', name: 'Puertas y ventanas' },
    { id: 'mobiliario', name: 'Mobiliario y decoración' },
    { id: 'iluminacion', name: 'Lámparas e iluminación' },
    { id: 'cubierta', name: 'Cubierta' },
  ],

  levelNames: {
    sitio: 'Exterior',
    cimentacion: 'Cimentación',
    pb: 'Planta baja',
    pa: 'Planta alta',
    cubierta: 'Cubierta',
  },

  explode: {
    sitio: 0,
    cimentacion: 0,
    'pb-base': 2.0,
    'pb-env': 3.0,
    'pa-base': 5.0,
    'pa-env': 6.0,
    cubierta: 8.0,
  },
  explodeLabels: [
    { group: 'cimentacion', name: 'Cimentación', z: -0.4 },
    { group: 'pb-base', name: 'Planta baja', z: 0.45 },
    { group: 'pa-base', name: 'Planta alta', z: 3.55 },
    { group: 'cubierta', name: 'Cubierta', z: 6.5 },
  ],

  plan: {
    pb: { name: 'Planta baja', floor: PB, cut: PB + 1.2, ceiling: 3.0, area: 120, box: { x: [3.2, 14.8], n: [6.0, 23.6] } },
    pa: { name: 'Planta alta', floor: PA, cut: PA + 1.2, ceiling: 5.85, area: 80, box: { x: [3.2, 12.8], n: [7.2, 18.8] } },
  },

  walkSpawns: [
    { id: 'acceso', label: 'Acceso', pos: [6.2, 5.2, 0.12], yaw: 0 },
    { id: 'estancia', label: 'Estancia', pos: [8.6, 15.8, PB], yaw: 20 },
    { id: 'terraza', label: 'Terraza', pos: [9.0, 21.0, PB], yaw: 180 },
    { id: 'planta-alta', label: 'Planta alta', pos: [5.9, 14.4, PAf], yaw: -65 },
  ],

  // Rótulos en zonas 100 % libres de muros, arcos de puerta y mobiliario
  rooms: [
    { id: 'vestibulo', level: 'pb', name: 'Vestíbulo', at: [6.3, 11.4] },
    { id: 'bano-visitas', level: 'pb', name: 'Baño', at: [8.42, 9.25], rect: [7.4, 9.48, 7.2, 9.6] },
    { id: 'escalera-pb', level: 'pb', name: 'Escalera', note: 'sube', at: [4.7, 12.6], along: true },
    { id: 'cocina', level: 'pb', name: 'Cocina', at: [11.65, 8.7] },
    { id: 'estancia', level: 'pb', name: 'Estancia', at: [7.1, 17.7] },
    { id: 'comedor', level: 'pb', name: 'Comedor', at: [11.2, 17.7] },
    { id: 'terraza', level: 'pb', name: 'Terraza', note: 'con pérgola', at: [9.0, 21.0], exterior: true },
    { id: 'recamara-2', level: 'pa', name: 'Recámara 2', at: [8.3, 9.8], rect: [6.62, 11.8, 8.2, 10.88] },
    { id: 'bano-pa', level: 'pa', name: 'Baño', at: [7.65, 12.5], rect: [6.62, 10.0, 11.0, 13.5] },
    { id: 'vestidor', level: 'pa', name: 'Vestidor', at: [11.32, 12.25], rect: [10.12, 11.8, 11.0, 13.5] },
    { id: 'recamara-principal', level: 'pa', name: 'Recámara principal', at: [9.0, 16.65], rect: [6.62, 11.8, 13.62, 17.8] },
    { id: 'galeria', level: 'pa', name: 'Galería', at: [5.9, 12.6] },
    { id: 'estudio', level: 'pa', name: 'Estudio', at: [5.5, 15.6] },
    { id: 'hueco-escalera', level: 'pa', name: 'Escalera', note: 'baja', at: [4.75, 10.0] },
  ],

  lights: fixtures.lights,

  walls: [
    { id: 'pb-muro-poniente', name: 'Muro poniente', level: 'pb', material: 'concreto', rect: [4.0, 4.2, 7.0, 19.0], z: [PB, 3.0], outside: 'w' },
    {
      id: 'pb-muro-sur', name: 'Muro sur · fachada de acceso', level: 'pb', material: 'concreto', rect: [4.2, 14.0, 7.0, 7.2], z: [PB, 3.0], outside: 's',
      openings: [
        { id: 'pb-puerta-acceso', name: 'Puerta de acceso pivotante', kind: 'pivot', span: [5.6, 6.8], z: [PB, 2.75], swing: { hinge: 0, toward: 'n' } },
        { id: 'pb-ventana-bano', name: 'Ventana del baño de visitas', kind: 'window', glass: 'frosted', span: [7.8, 9.0], z: [1.95, 2.65] },
        { id: 'pb-ventana-cocina-sur', name: 'Ventana corrida de la cocina', kind: 'window', span: [10.2, 13.3], z: [1.15, 2.45], mullions: 2 },
      ],
    },
    {
      id: 'pb-muro-oriente', name: 'Muro oriente', level: 'pb', material: 'concreto', rect: [13.8, 14.0, 7.2, 18.8], z: [PB, 3.0], outside: 'e',
      openings: [
        { id: 'pb-ventana-cocina-oriente', name: 'Ventana oriente de la cocina', kind: 'window', span: [8.4, 10.8], z: [1.15, 2.45], mullions: 1 },
        { id: 'pb-ventanal-comedor', name: 'Ventanal del comedor', kind: 'slider', span: [13.4, 18.4], z: [PB, 2.95], panels: 2 },
      ],
    },
    {
      id: 'pb-muro-norte', name: 'Fachada norte', level: 'pb', material: 'concreto', rect: [4.2, 14.0, 18.8, 19.0], z: [PB, 3.0], outside: 'n',
      openings: [
        { id: 'pb-ventanal-norte', name: 'Ventanal norte hacia la terraza', kind: 'slider', span: [4.6, 13.4], z: [PB, 3.0], panels: 4 },
      ],
    },
    {
      id: 'pb-div-bano-poniente', name: 'División del baño de visitas', level: 'pb', material: 'yeso', rect: [7.28, 7.4, 7.2, 9.72], z: [PB, 3.0],
      openings: [{ id: 'pb-puerta-bano', name: 'Puerta del baño de visitas', kind: 'door', span: [8.1, 8.9], z: [PB, 2.25], swing: { hinge: 1, toward: 'e' } }],
    },
    { id: 'pb-div-bano-norte', name: 'División del baño de visitas', level: 'pb', material: 'yeso', rect: [7.4, 9.6, 9.6, 9.72], z: [PB, 3.0] },
    { id: 'pb-div-bano-oriente', name: 'División baño · cocina', level: 'pb', material: 'yeso', rect: [9.48, 9.6, 7.2, 9.6], z: [PB, 3.0] },

    { id: 'pa-muro-poniente', name: 'Muro poniente de doble altura', level: 'pa', material: 'concreto', rect: [4.0, 4.2, 8.0, 18.0], z: [PA, 5.85], outside: 'w' },
    {
      id: 'pa-muro-sur', name: 'Muro sur forrado de madera', level: 'pa', material: 'madera', rect: [4.2, 12.0, 8.0, 8.2], z: [PA, 5.85], outside: 's',
      openings: [
        { id: 'pa-ventana-escalera', name: 'Ventana vertical de la escalera', kind: 'window', span: [4.5, 5.1], z: [3.55, 5.65] },
        { id: 'pa-ventana-recamara-2', name: 'Ventana de la segunda recámara', kind: 'window', frame: 'projecting', span: [7.2, 11.2], z: [4.05, 5.65], mullions: 1 },
      ],
    },
    {
      id: 'pa-muro-oriente', name: 'Muro oriente forrado de madera', level: 'pa', material: 'madera', rect: [11.8, 12.0, 8.2, 17.8], z: [PA, 5.85], outside: 'e',
      openings: [
        { id: 'pa-ventana-recamara-2-oriente', name: 'Ventana oriente de la segunda recámara', kind: 'window', span: [8.9, 10.3], z: [4.05, 5.65] },
        { id: 'pa-ventana-vestidor', name: 'Ventana alta del vestidor', kind: 'window', span: [11.6, 12.9], z: [4.75, 5.55] },
        { id: 'pa-ventana-recamara-oriente', name: 'Ventana oriente de la recámara principal', kind: 'window', span: [14.4, 17.0], z: [3.95, 5.65], mullions: 1 },
      ],
    },
    {
      id: 'pa-muro-norte', name: 'Muro norte forrado de madera', level: 'pa', material: 'madera', rect: [4.2, 12.0, 17.8, 18.0], z: [PA, 5.85], outside: 'n',
      openings: [
        { id: 'pa-ventana-estudio', name: 'Ventana de la zona de estudio', kind: 'window', span: [4.6, 6.3], z: [4.05, 5.65] },
        { id: 'pa-ventanal-recamara', name: 'Ventanal de la recámara principal', kind: 'slider', frame: 'projecting', span: [7.0, 11.4], z: [PA, 5.65], panels: 2 },
      ],
    },
    {
      id: 'pa-div-galeria', name: 'Muro de la galería', level: 'pa', material: 'yeso', rect: [6.5, 6.62, 8.2, 17.8], z: [PA, 5.85],
      openings: [
        { id: 'pa-puerta-recamara-2', name: 'Puerta de la segunda recámara', kind: 'door', span: [8.4, 9.3], z: [PA, 5.35], swing: { hinge: 1, toward: 'e' } },
        { id: 'pa-puerta-bano', name: 'Puerta del baño', kind: 'door', span: [11.8, 12.6], z: [PA, 5.35], swing: { hinge: 1, toward: 'e' } },
        { id: 'pa-puerta-recamara', name: 'Puerta de la recámara principal', kind: 'door', span: [14.4, 15.3], z: [PA, 5.35], swing: { hinge: 0, toward: 'e' } },
      ],
    },
    { id: 'pa-div-recamara-2', name: 'División recámara · baño', level: 'pa', material: 'yeso', rect: [6.62, 11.8, 10.88, 11.0], z: [PA, 5.85] },
    {
      id: 'pa-div-recamara', name: 'División baño · recámara principal', level: 'pa', material: 'yeso', rect: [6.62, 11.8, 13.5, 13.62], z: [PA, 5.85],
      openings: [{ id: 'pa-paso-vestidor', name: 'Paso al vestidor', kind: 'opening', span: [10.9, 11.7], z: [PA, 5.35] }],
    },
    { id: 'pa-div-vestidor', name: 'División baño · vestidor', level: 'pa', material: 'yeso', rect: [10.0, 10.12, 11.0, 13.5], z: [PA, 5.85] },
  ],

  slabs: [
    { id: 'losa-pb', name: 'Losa de planta baja', level: 'pb', layer: 'estructura', material: 'concreto', outline: rect(4, 14, 7, 19), z: [-0.15, PB] },
    {
      id: 'losa-entrepiso', name: 'Losa de entrepiso con hueco de escalera', level: 'pa', layer: 'estructura', material: 'concreto',
      outline: rect(4, 14, 7, 19), holes: [rect(4.2, 5.3, 9.0, 13.76)], z: [3.0, PA],
      finish: { material: 'pisoMadera', outline: rect(4.2, 11.8, 8.2, 17.8), holes: [rect(4.2, 5.3, 9.0, 13.76)], z: [PA, PAf] },
    },
    { id: 'terraza', name: 'Terraza de madera', level: 'pb', levelLabel: 'Planta baja · exterior', layer: 'estructura', material: 'deck', outline: rect(4, 14, 19, 23), z: [-0.05, PB] },
    {
      id: 'losa-azotea', name: 'Losa de azotea', level: 'cubierta', layer: 'cubierta', material: 'concreto',
      outline: rect(4, 12, 8, 18), holes: [rect(7.4, 9.0, 11.6, 12.9)], z: [5.85, 6.1],
      finish: { material: 'impermeabilizante', outline: rect(4.2, 11.8, 8.2, 17.8), holes: [rect(7.4, 9.0, 11.6, 12.9)], z: [6.1, 6.12] },
    },
    { id: 'pretil-azotea', name: 'Pretil de azotea', level: 'cubierta', layer: 'cubierta', material: 'concreto', outline: rect(4, 12, 8, 18), holes: [rect(4.2, 11.8, 8.2, 17.8)], z: [6.1, 6.35] },
  ],

  stair: {
    id: 'escalera', name: 'Escalera de concreto y madera', level: 'pb', layer: 'estructura',
    x: [4.2, 5.2], n0: 9.0, z: [PB, PA], risers: 18, going: 0.28, handrailX: [5.13, 5.17],
  },

  foundation: {
    house: { xs: [4.6, 9.0, 13.4], ns: [7.6, 11.4, 15.2, 18.4], top: -0.15, size: 0.35, footing: 1.0 },
    terrace: { xs: [4.6, 9.0, 13.4], ns: [20.6, 22.6], top: -0.05, size: 0.3, footing: 0.8 },
    walkway: { x: 6.2, ns: [3.8, 6.5], size: 0.25, footing: 0.6 },
  },

  parts: [
    // Estructura
    { id: 'columna-c1', name: 'Columna metálica C-1', level: 'pb', layer: 'estructura', vertical: true, material: 'perfileria', boxes: [[11.82, 11.98, 12.92, 13.08, PB, 2.65]] },
    { id: 'columna-c2', name: 'Columna metálica C-2', level: 'pb', layer: 'estructura', vertical: true, material: 'perfileria', boxes: [[6.74, 6.86, 18.6, 18.72, PB, 3.0]] },
    { id: 'columna-c3', name: 'Columna metálica C-3', level: 'pb', layer: 'estructura', vertical: true, material: 'perfileria', boxes: [[11.14, 11.26, 18.6, 18.72, PB, 3.0]] },
    { id: 'trabe-transferencia', name: 'Trabe de transferencia', level: 'pb', layer: 'estructura', overhead: true, explode: 'pa-base', material: 'concreto', boxes: [[11.8, 12.0, 7.2, 18.8, 2.65, 3.0]] },

    // Cubiertas PB y tragaluz
    {
      id: 'pretil-pb', name: 'Pretil de cubierta de planta baja', level: 'pb', layer: 'cubierta', overhead: true, explode: 'pa-base', material: 'concreto',
      boxes: [
        [4.0, 14.0, 7.0, 7.15, PA, 3.55],
        [4.0, 14.0, 18.85, 19.0, PA, 3.55],
        [13.85, 14.0, 7.15, 18.85, PA, 3.55],
        [4.0, 4.15, 7.15, 8.0, PA, 3.55],
        [4.0, 4.15, 18.0, 18.85, PA, 3.55],
      ],
    },
    { id: 'cubierta-ajardinada', name: 'Cubierta ajardinada', level: 'pb', layer: 'cubierta', overhead: true, explode: 'pa-base', material: 'cubiertaVerde', boxes: [[12.0, 13.85, 7.15, 18.85, PA, 3.4]] },
    { id: 'azotea-grava', name: 'Azotea de grava de planta baja', level: 'pb', layer: 'cubierta', overhead: true, explode: 'pa-base', material: 'grava', boxes: [[4.15, 12.0, 7.15, 8.0, PA, 3.3], [4.15, 12.0, 18.0, 18.85, PA, 3.3]] },
    {
      id: 'tragaluz', name: 'Tragaluz del baño', level: 'cubierta', layer: 'cubierta',
      meshes: [
        { material: 'perfileria', boxes: [[7.35, 9.05, 11.55, 11.6, 6.1, 6.32], [7.35, 9.05, 12.9, 12.95, 6.1, 6.32], [7.35, 7.4, 11.6, 12.9, 6.1, 6.32], [9.0, 9.05, 11.6, 12.9, 6.1, 6.32]] },
        { material: 'cristal', boxes: [[7.4, 9.0, 11.6, 12.9, 6.28, 6.31]] },
      ],
    },

    // Pérgola y barandales
    {
      id: 'pergola', name: 'Pérgola de la terraza', level: 'pb', levelLabel: 'Planta baja · exterior', layer: 'cubierta', overhead: true, explode: 'pb-env',
      meshes: [
        {
          material: 'perfileria',
          boxes: [
            [4.1, 4.2, 22.8, 22.9, PB, 2.85], [8.95, 9.05, 22.8, 22.9, PB, 2.85], [13.8, 13.9, 22.8, 22.9, PB, 2.85],
            [4.1, 13.9, 22.8, 22.9, 2.7, 2.85], [4.1, 4.2, 19.0, 22.8, 2.7, 2.85], [13.8, 13.9, 19.0, 22.8, 2.7, 2.85], [4.2, 13.8, 19.0, 19.1, 2.7, 2.85],
          ],
        },
        { material: 'madera', boxes: slats({ x: [4.2, 13.8], n: [19.18, 22.78], count: 16, width: 0.06, z: [2.85, 2.95] }) },
      ],
    },
    {
      id: 'barandal-terraza', name: 'Barandal de cristal templado de la terraza', level: 'pb', levelLabel: 'Planta baja · exterior', layer: 'aberturas', vertical: true,
      meshes: [
        {
          material: 'cristal',
          boxes: [
            [4.02, 4.06, 19.04, 22.92, PB, PB + 0.92],
            [13.94, 13.98, 19.04, 22.92, PB, PB + 0.92],
            [4.06, 10.36, 22.92, 22.96, PB, PB + 0.92],
            [13.44, 13.94, 22.92, 22.96, PB, PB + 0.92],
          ],
        },
        {
          material: 'perfileria',
          boxes: [
            [4.01, 4.07, 19.02, 22.97, PB + 0.92, PB + 0.96],
            [13.93, 13.99, 19.02, 22.97, PB + 0.92, PB + 0.96],
            [4.01, 10.4, 22.91, 22.97, PB + 0.92, PB + 0.96],
            [13.4, 13.99, 22.91, 22.97, PB + 0.92, PB + 0.96],
            [4.01, 4.07, 20.95, 21.01, PB, PB + 0.92],
            [13.93, 13.99, 20.95, 21.01, PB, PB + 0.92],
            [7.15, 7.21, 22.91, 22.97, PB, PB + 0.92],
            [10.34, 10.4, 22.91, 22.97, PB, PB + 0.92],
            [13.4, 13.46, 22.91, 22.97, PB, PB + 0.92],
          ],
        },
      ],
    },
    {
      id: 'barandal-escalera', name: 'Barandal de cristal de la escalera', level: 'pa', layer: 'muros', vertical: true,
      meshes: [
        { material: 'cristal', boxes: [[5.28, 5.32, 9.02, 13.76, PAf, 4.15], [4.2, 5.28, 8.98, 9.02, PAf, 4.15]] },
        { material: 'perfileria', boxes: [[5.27, 5.33, 8.97, 13.76, 4.15, 4.19], [4.2, 5.27, 8.97, 9.03, 4.15, 4.19]] },
      ],
    },

    // ── Mobiliario y decoración · Planta baja ──
    { id: 'tapete-estancia', name: 'Tapete de la estancia', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[5.2, 9.0, 14.2, 17.2, PB, 0.165]] },
    {
      id: 'sofa', name: 'Sofá de la estancia', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'tela', boxes: [[5.6, 8.6, 14.5, 15.4, 0.165, 0.57], [5.6, 8.6, 14.5, 14.72, 0.57, 0.95], [5.6, 5.78, 14.72, 15.4, 0.57, 0.76], [8.42, 8.6, 14.72, 15.4, 0.57, 0.76]] },
        { material: 'arteTerracota', boxes: [[5.86, 6.32, 14.74, 14.94, 0.57, 0.88], [7.88, 8.34, 14.74, 14.94, 0.57, 0.88]] },
      ],
    },
    {
      id: 'mesa-centro', name: 'Mesa de centro con libros', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'maderaClara', boxes: [[6.5, 7.7, 15.95, 16.65, 0.165, 0.5]] },
        { material: 'ceramica', boxes: [[7.15, 7.45, 16.15, 16.45, 0.5, 0.62]] },
      ],
    },
    { id: 'sillon', name: 'Sillón de lectura', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 5.22, cn: 16.3, floor: 0.165, facing: 'e', w: 0.74, d: 0.78 }) },
    { id: 'librero', name: 'Librero de la estancia', level: 'pb', layer: 'mobiliario', meshes: shelving({ x: [4.2, 4.56], n: [14.2, 18.0], z: [PB, 2.35], backSide: 'w', bays: 3, shelves: 5 }) },
    { id: 'consola-vestibulo', name: 'Consola de vestíbulo', level: 'pb', layer: 'mobiliario', meshes: consoleTable({ x: [7.55, 9.25], n: [9.75, 10.12], floor: PB, h: 0.78 }) },
    {
      id: 'decor-pb', name: 'Cuadros, espejo y plantas PB', level: 'pb', layer: 'mobiliario',
      meshes: [
        ...wallArt({ wallAxis: 'x', pos: 9.72, outDir: 1, span: [7.75, 9.05], z: [1.35, 2.2], canvasMat: 'arteTerracota' }),
        ...wallMirror({ wallAxis: 'n', pos: 4.2, outDir: 1, span: [7.35, 8.45], z: [PB + 0.08, 2.35] }),
        ...wallMirror({ wallAxis: 'x', pos: 7.2, outDir: 1, span: [7.55, 8.35], z: [1.15, 1.88] }),
        ...pottedPlant({ cx: 4.55, cn: 18.35, floor: PB, r: 0.2, h: 1.2 }),
        ...pottedPlant({ cx: 13.42, cn: 11.75, floor: PB, r: 0.2, h: 1.15 }),
      ],
    },
    {
      id: 'mesa-comedor', name: 'Mesa del comedor', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'madera',
          boxes: [
            [10.7, 11.7, 14.4, 16.8, 0.86, 0.9],
            [10.78, 10.84, 14.48, 14.54, PB, 0.86], [11.56, 11.62, 14.48, 14.54, PB, 0.86],
            [10.78, 10.84, 16.66, 16.72, PB, 0.86], [11.56, 11.62, 16.66, 16.72, PB, 0.86],
          ],
        },
        { material: 'terracotaMaceta', boxes: [[11.08, 11.32, 15.48, 15.72, 0.9, 1.06]] },
      ],
    },
    {
      id: 'sillas-comedor', name: 'Sillas del comedor', level: 'pb', layer: 'mobiliario', material: 'maderaClara',
      boxes: [14.85, 15.6, 16.35].flatMap((n) => [...chair(10.36, n, PB, 'w'), ...chair(12.04, n, PB, 'e')]),
    },
    {
      id: 'cocina', name: 'Cocina integral equipada', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'laca', boxes: [[10.2, 13.8, 7.2, 7.82, PB, 1.0], [13.18, 13.8, 7.82, 11.2, PB, 1.0], [9.6, 10.2, 8.15, 9.48, PB, 2.35]] },
        { material: 'aceroInox', boxes: [[9.6, 10.22, 7.22, 8.12, PB, 2.25]] }, // refrigerador
        { material: 'piedra', boxes: [[10.2, 13.8, 7.2, 7.86, 1.0, 1.04], [13.14, 13.8, 7.86, 11.2, 1.0, 1.04]] },
        { material: 'perfileria', boxes: [[11.3, 12.2, 7.32, 7.78, 1.04, 1.06], [13.26, 13.7, 9.0, 9.75, 1.04, 1.055]] }, // parrilla y tarja
      ],
    },
    {
      id: 'isla-cocina', name: 'Isla de cocina', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'madera', boxes: [[10.75, 12.25, 9.65, 10.45, PB, 1.0]] },
        { material: 'piedra', boxes: [[10.7, 12.3, 9.6, 10.5, 1.0, 1.04]] },
      ],
    },
    {
      id: 'bancos-isla', name: 'Bancos de la isla', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'perfileria', boxes: [10.95, 11.5, 12.05].flatMap((x) => [[x - 0.025, x + 0.025, 10.82, 10.87, PB, 0.78], [x - 0.14, x + 0.14, 10.7, 10.98, PB, 0.17]]) },
        { material: 'maderaClara', boxes: [10.95, 11.5, 12.05].map((x) => [x - 0.17, x + 0.17, 10.68, 11.0, 0.78, 0.82]) },
      ],
    },
    {
      id: 'bano-visitas', name: 'Muebles del baño de visitas', level: 'pb', layer: 'mobiliario', material: 'ceramica',
      boxes: [[7.5, 8.4, 7.2, 7.68, 0.85, 0.95], [8.88, 9.46, 8.5, 8.92, PB, 0.55], [9.3, 9.46, 8.45, 8.97, 0.55, 0.9]],
    },
    // Mobiliario exterior de terraza (deja libre X 10..13.9 hacia la escalinata)
    {
      id: 'mobiliario-terraza', name: 'Sala exterior de terraza', level: 'pb', levelLabel: 'Planta baja · exterior', layer: 'mobiliario',
      meshes: [
        ...outdoorLounge({ cx: 5.5, cn: 20.4, floor: PB, facing: 'n' }),
        ...outdoorLounge({ cx: 7.4, cn: 20.4, floor: PB, facing: 'n' }),
        { material: 'madera', boxes: [[5.95, 6.95, 21.3, 21.95, PB, PB + 0.36]] },
        ...pottedPlant({ cx: 4.55, cn: 22.35, floor: PB, r: 0.22, h: 1.05 }),
        ...pottedPlant({ cx: 9.55, cn: 22.35, floor: PB, r: 0.22, h: 1.0 }),
      ],
    },

    // ── Mobiliario y decoración · Planta alta ──
    { id: 'tapete-recamara', name: 'Tapete de la recámara principal', level: 'pa', layer: 'mobiliario', material: 'tapete', boxes: [[7.4, 11.0, 14.6, 17.0, PAf, 3.285]] },
    {
      id: 'cama-principal', name: 'Cama de la recámara principal', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'madera', boxes: [[8.2, 10.2, 13.62, 15.72, PAf, 3.55], [8.1, 10.3, 13.62, 13.74, PAf, 4.35]] },
        { material: 'blanco', boxes: [[8.25, 10.15, 13.74, 15.68, 3.55, 3.76], [8.4, 9.1, 13.8, 14.2, 3.76, 3.86], [9.3, 10.0, 13.8, 14.2, 3.76, 3.86]] },
        { material: 'telaOscura', boxes: [[8.24, 10.16, 14.95, 15.5, 3.76, 3.785]] },
      ],
    },
    { id: 'buros', name: 'Burós', level: 'pa', layer: 'mobiliario', material: 'madera', boxes: [[7.62, 8.06, 13.62, 14.06, PAf, 3.75], [10.34, 10.78, 13.62, 14.06, PAf, 3.75]] },
    { id: 'sillon-lectura', name: 'Sillón de lectura', level: 'pa', layer: 'mobiliario', meshes: armchair({ cx: 10.95, cn: 17.0, floor: PAf, facing: 's', w: 0.78, d: 0.78 }) },
    { id: 'tapete-recamara-2', name: 'Tapete segunda recámara', level: 'pa', layer: 'mobiliario', material: 'tapete', boxes: [[9.2, 11.5, 8.85, 10.75, PAf, 3.285]] },
    {
      id: 'cama-recamara-2', name: 'Cama de la segunda recámara', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'madera', boxes: [[9.9, 11.3, 9.0, 10.88, PAf, 3.55], [9.85, 11.35, 10.76, 10.88, PAf, 4.2], [9.38, 9.8, 10.42, 10.86, PAf, 3.75]] },
        { material: 'blanco', boxes: [[9.95, 11.25, 9.04, 10.76, 3.55, 3.74], [10.1, 11.1, 10.36, 10.72, 3.74, 3.84]] },
      ],
    },
    { id: 'escritorio-recamara-2', name: 'Escritorio de la segunda recámara', level: 'pa', layer: 'mobiliario', material: 'madera', boxes: [[7.6, 9.0, 8.2, 8.75, 3.97, 4.0], [7.6, 7.64, 8.2, 8.75, PAf, 3.97], [8.96, 9.0, 8.2, 8.75, PAf, 3.97]] },
    { id: 'ropero', name: 'Ropero de la segunda recámara', level: 'pa', layer: 'mobiliario', material: 'laca', boxes: [[6.62, 7.22, 9.5, 10.88, PAf, 5.45]] },
    {
      id: 'escritorio-estudio', name: 'Escritorio de la zona de estudio', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'madera', boxes: [[4.5, 6.3, 17.2, 17.8, 3.97, 4.0], [4.5, 4.54, 17.2, 17.8, PAf, 3.97], [6.26, 6.3, 17.2, 17.8, PAf, 3.97]] },
        { material: 'perfileria', boxes: [[5.2, 5.65, 16.55, 17.0, 3.7, 3.75], [5.2, 5.65, 16.5, 16.55, 3.75, 4.2], [5.4, 5.45, 16.75, 16.8, PAf, 3.7]] },
      ],
    },
    { id: 'librero-estudio', name: 'Librero de la zona de estudio', level: 'pa', layer: 'mobiliario', meshes: shelving({ x: [4.2, 4.52], n: [15.2, 17.05], z: [PAf, 5.35], backSide: 'w', bays: 2, shelves: 6 }) },
    {
      id: 'bano-pa', name: 'Muebles del baño', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'ceramica', boxes: [[7.0, 8.6, 11.0, 11.5, 4.05, 4.15], [9.42, 10.0, 11.6, 12.02, PAf, 3.67], [9.84, 10.0, 11.55, 12.07, 3.67, 4.02], [8.7, 10.0, 12.4, 13.5, PAf, 3.3]] },
        { material: 'cristal', boxes: [[8.7, 9.5, 12.38, 12.42, 3.3, 5.25]] },
        ...wallMirror({ wallAxis: 'x', pos: 11.0, outDir: 1, span: [7.0, 8.6], z: [4.32, 5.18] }),
      ],
    },
    { id: 'vestidor', name: 'Closet del vestidor', level: 'pa', layer: 'mobiliario', material: 'laca', boxes: [[10.12, 10.72, 11.0, 13.4, PAf, 5.45]] },
    {
      id: 'decor-pa', name: 'Cuadros y plantas PA', level: 'pa', layer: 'mobiliario',
      meshes: [
        ...wallArt({ wallAxis: 'n', pos: 6.62, outDir: 1, span: [15.6, 17.0], z: [4.55, 5.3], canvasMat: 'arteAzul' }),
        ...wallArt({ wallAxis: 'n', pos: 4.2, outDir: 1, span: [11.8, 13.4], z: [4.5, 5.25], canvasMat: 'arteArena' }),
        ...pottedPlant({ cx: 11.35, cn: 14.1, floor: PAf, r: 0.19, h: 1.05 }),
      ],
    },

    // ── Luminarias arquitectónicas ──
    ...fixtures.parts,
  ],
};
