// Mirador Acapantzingo · definición del modelo 3D (Cuernavaca, Morelos).
// Coordenadas en metros: X (este 0..14), N (norte 0..28), Z (elevación).
// Volumen en acero negro mate y concreto aparente proyectado 5.20 m en voladizo
// sobre la barranca arbolada: acceso iluminado, pasillo central hacia recámara y baño,
// área social completa (estancia + comedor 4 plazas + cocina equipada), taller panorámico y balcón lounge.
import {
  rect, chair, outdoorLounge, consoleTable, shelving, pottedPlant, wallArt, wallMirror,
  pendantLinear, pendantDome, floorLamp, tableLamp, wallSconce, ceilingDownlight, collectFixtures,
} from './decor-helpers.js';

const PB = -0.3;
const PBf = -0.28;
const TOP = 2.85;

const fixtures = collectFixtures([
  pendantLinear({ id: 'ma-luz-taller-w', name: 'Luminaria lineal mesa poniente', level: 'pb', cx: 5.35, cn: 14.8, ceiling: TOP, drop: 0.92, len: 1.55, along: 'x', intensity: 2.5, distance: 7.5 }),
  pendantLinear({ id: 'ma-luz-taller-e', name: 'Luminaria lineal mesa maquetas', level: 'pb', cx: 8.3, cn: 14.8, ceiling: TOP, drop: 0.92, len: 1.35, along: 'x', intensity: 2.4, distance: 7.5 }),
  pendantDome({ id: 'ma-luz-comedor', name: 'Luminaria del comedor', level: 'pb', cx: 8.15, cn: 11.25, ceiling: TOP, drop: 0.85, intensity: 2.5, distance: 7.5 }),
  floorLamp({ id: 'ma-luz-estancia', name: 'Lámpara de pie · estancia', level: 'pb', cx: 3.88, cn: 11.45, floor: PBf, intensity: 2.0, distance: 6.5 }),
  ceilingDownlight({ id: 'ma-luz-cocina', name: 'Luminaria de cocina', level: 'pb', cx: 9.65, cn: 11.3, ceiling: TOP, intensity: 2.1, distance: 6.2 }),
  tableLamp({ id: 'ma-luz-acceso', name: 'Lámpara consola de acceso', level: 'pb', cx: 9.35, cn: 4.52, baseZ: PBf + 0.78, intensity: 1.65, distance: 5.8 }),
  ceilingDownlight({ id: 'ma-luz-pasillo', name: 'Luminaria del pasillo central', level: 'pb', cx: 7.45, cn: 7.8, ceiling: TOP, intensity: 1.85, distance: 5.8 }),
  pendantDome({ id: 'ma-luz-recamara', name: 'Luminaria de la recámara', level: 'pb', cx: 4.95, cn: 8.1, ceiling: TOP, drop: 0.56, intensity: 2.3, distance: 6.8 }),
  tableLamp({ id: 'ma-luz-buro', name: 'Lámpara de buró · recámara', level: 'pb', cx: 5.98, cn: 9.18, baseZ: PBf + 0.48, intensity: 1.25, distance: 4.5 }),
  wallSconce({ id: 'ma-luz-bano', name: 'Aplique sobre espejo del baño', level: 'pb', wallAxis: 'n', pos: 10.45, outDir: -1, alongPos: 7.15, z: 1.85, len: 0.42, intensity: 1.75, distance: 5.6 }),
  ceilingDownlight({ id: 'ma-luz-balcon', name: 'Luminaria exterior del mirador', level: 'pb', cx: 7.0, cn: 18.8, ceiling: TOP, intensity: 2.1, distance: 7.2 }),
]);

export const miradorAcapantzingoModel = {
  layers: [
    { id: 'terreno', name: 'Barranca y arbolado' },
    { id: 'cimentacion', name: 'Núcleos de cimentación' },
    { id: 'estructura', name: 'Acero en voladizo y pisos' },
    { id: 'muros', name: 'Muros de concreto aparente' },
    { id: 'aberturas', name: 'Cristal panorámico y barandal' },
    { id: 'mobiliario', name: 'Taller, vivienda y decoración' },
    { id: 'iluminacion', name: 'Lámparas e iluminación' },
    { id: 'cubierta', name: 'Losa superior en voladizo' },
  ],

  levelNames: {
    sitio: 'Barranca y acceso',
    cimentacion: 'Cimentación profunda',
    pb: 'Nivel taller y vivienda',
    cubierta: 'Cubierta volada',
  },

  explode: {
    sitio: 0,
    cimentacion: 0,
    'pb-base': 2.2,
    'pb-env': 4.2,
    cubierta: 6.4,
  },
  explodeLabels: [
    { group: 'cimentacion', name: 'Núcleos en talud', z: -2.0, at: [2.6, 13.0] },
    { group: 'pb-base', name: 'Chasis acero · −0.30', z: -0.1, at: [2.6, 13.0] },
    { group: 'pb-env', name: 'Muros y mirador', z: 1.4, at: [2.6, 13.0] },
    { group: 'cubierta', name: 'Losa superior · +3.15', z: 3.1, at: [2.6, 13.0] },
  ],

  plan: {
    pb: {
      name: 'Nivel taller y vivienda',
      floor: PB,
      cut: PB + 1.25,
      ceiling: TOP,
      area: 185,
      box: { x: [2.2, 11.8], n: [3.2, 21.8] },
    },
  },

  walkSpawns: [
    { id: 'acceso', label: 'Acceso', pos: [7.45, 5.1, PBf], yaw: 0 },
    { id: 'taller', label: 'Estudio-taller', pos: [6.9, 15.6, PBf], yaw: 0 },
    { id: 'mirador', label: 'Balcón mirador', pos: [7.0, 18.8, PB], yaw: 180 },
    { id: 'recamara', label: 'Recámara', pos: [5.4, 7.0, PBf], yaw: -40 },
  ],

  // Rótulos en zonas 100 % despejadas (cero choques con puertas o muebles)
  rooms: [
    { id: 'acceso-sur', level: 'pb', name: 'Acceso', at: [5.5, 5.15] },
    { id: 'pasillo', level: 'pb', name: 'Pasillo', at: [7.45, 8.2] },
    { id: 'recamara', level: 'pb', name: 'Recámara', at: [4.8, 7.08], rect: [3.55, 6.73, 6.08, 9.54] },
    { id: 'bano', level: 'pb', name: 'Baño', at: [9.28, 7.72], rect: [8.17, 10.45, 6.08, 9.54] },
    { id: 'estancia', level: 'pb', name: 'Estancia', at: [5.1, 12.65] },
    { id: 'comedor-cocina', level: 'pb', name: 'Comedor · cocina', at: [8.2, 12.65] },
    { id: 'taller', level: 'pb', name: 'Estudio-taller', at: [6.8, 16.05] },
    { id: 'mirador', level: 'pb', name: 'Balcón mirador', note: 'voladizo 5.20 m', at: [8.4, 18.8], exterior: true },
  ],

  lights: fixtures.lights,

  walls: [
    {
      id: 'ma-muro-sur', name: 'Fachada sur · acceso desde calle', level: 'pb', material: 'concreto',
      rect: [3.3, 10.7, 4.0, 4.25], z: [PB, TOP], outside: 's',
      openings: [
        { id: 'ma-vent-acceso-w', name: 'Clerestorio poniente del acceso', kind: 'window', span: [4.2, 6.4], z: [1.75, 2.55] },
        { id: 'ma-puerta-acceso', name: 'Puerta pivotante de acceso', kind: 'pivot', span: [6.85, 8.05], z: [PB, 2.5], swing: { hinge: 0, toward: 'n' } },
        { id: 'ma-vent-acceso-e', name: 'Clerestorio oriente del acceso', kind: 'window', span: [8.5, 10.0], z: [1.75, 2.55] },
      ],
    },
    {
      id: 'ma-muro-poniente', name: 'Muro poniente de concreto aparente', level: 'pb', material: 'concreto',
      rect: [3.3, 3.55, 4.25, 13.0], z: [PB, TOP], outside: 'w',
      openings: [
        { id: 'ma-vent-rec', name: 'Ventana de la recámara', kind: 'window', span: [6.6, 8.9], z: [0.4, 2.55], mullions: 1 },
        { id: 'ma-vent-estancia', name: 'Ventanal poniente de la estancia', kind: 'window', span: [9.9, 12.6], z: [PB, 2.75], mullions: 1 },
      ],
    },
    {
      id: 'ma-muro-oriente', name: 'Muro oriente de concreto aparente', level: 'pb', material: 'concreto',
      rect: [10.45, 10.7, 4.25, 16.76], z: [PB, TOP], outside: 'e',
      openings: [
        { id: 'ma-vent-bano', name: 'Ventana alta del baño', kind: 'window', glass: 'frosted', span: [6.7, 8.5], z: [1.5, 2.5] },
        { id: 'ma-vent-cocina', name: 'Ventana de la cocina', kind: 'window', span: [10.4, 12.5], z: [0.65, 2.55], mullions: 1 },
      ],
    },
    {
      id: 'ma-cristal-taller-w', name: 'Ventanal panorámico poniente del taller', level: 'pb', material: 'acero',
      rect: [3.38, 3.52, 13.0, 16.9], z: [PB, TOP], outside: 'w',
      openings: [{ id: 'ma-pano-w', name: 'Cristal panorámico hacia la cañada', kind: 'window', span: [13.08, 16.82], z: [PB, 2.78], mullions: 2 }],
    },
    {
      id: 'ma-cristal-taller-n', name: 'Fachada acristalada hacia el mirador', level: 'pb', material: 'acero',
      rect: [3.52, 10.45, 16.76, 16.9], z: [PB, TOP], outside: 'n',
      openings: [{ id: 'ma-pano-n', name: 'Ventanal corredizo hacia el balcón mirador', kind: 'slider', span: [3.62, 10.35], z: [PB, 2.78], panels: 3 }],
    },
    { id: 'ma-div-rec-sur', name: 'Muro sur de la recámara', level: 'pb', material: 'yeso', rect: [3.55, 6.85, 5.96, 6.08], z: [PB, TOP] },
    { id: 'ma-div-bano-sur', name: 'Muro sur del baño', level: 'pb', material: 'yeso', rect: [8.05, 10.45, 5.96, 6.08], z: [PB, TOP] },
    {
      id: 'ma-div-rec-este', name: 'Muro pasillo · recámara', level: 'pb', material: 'yeso',
      rect: [6.73, 6.85, 6.08, 9.54], z: [PB, TOP],
      openings: [{ id: 'ma-puerta-rec', name: 'Puerta de la recámara', kind: 'door', span: [6.35, 7.25], z: [PB, 2.3], swing: { hinge: 0, toward: 'w' } }],
    },
    {
      id: 'ma-div-bano-oeste', name: 'Muro pasillo · baño', level: 'pb', material: 'yeso',
      rect: [8.05, 8.17, 6.08, 9.54], z: [PB, TOP],
      openings: [{ id: 'ma-puerta-bano', name: 'Puerta del baño', kind: 'door', span: [6.35, 7.25], z: [PB, 2.3], swing: { hinge: 0, toward: 'e' } }],
    },
    { id: 'ma-div-rec-norte', name: 'Muro norte de la recámara', level: 'pb', material: 'yeso', rect: [3.55, 6.85, 9.54, 9.66], z: [PB, TOP] },
    { id: 'ma-div-bano-norte', name: 'Muro norte del baño', level: 'pb', material: 'yeso', rect: [8.05, 10.45, 9.54, 9.66], z: [PB, TOP] },
  ],

  slabs: [
    {
      id: 'ma-losa-piso', name: 'Losa de piso sobre vigas de acero (−0.30)', level: 'pb', layer: 'estructura', material: 'concreto',
      outline: rect(3.3, 10.7, 4.0, 16.9), z: [-0.55, PB],
      finish: { material: 'pisoMadera', outline: rect(3.55, 10.45, 4.25, 16.76), z: [PB, PBf] },
    },
    {
      id: 'ma-balcon-deck', name: 'Balcón mirador en voladizo (5.20 m)', level: 'pb', levelLabel: 'Nivel taller · exterior', layer: 'estructura', material: 'deck',
      outline: rect(3.3, 10.7, 16.9, 20.6), z: [-0.46, PB],
    },
    {
      id: 'ma-losa-cubierta', name: 'Losa superior de concreto aparente en voladizo', level: 'cubierta', layer: 'cubierta', material: 'concreto',
      outline: rect(3.15, 10.85, 3.85, 20.75), z: [TOP, 3.15],
    },
  ],

  foundation: {
    skipTieBeams: true,
    walls: [
      {
        id: 'ma-nucleo-sur', name: 'Muro de cimentación sur (terreno firme)',
        material: 'cimentacion',
        boxes: [
          [3.4, 10.6, 5.8, 6.45, -2.4, -0.55],
          [3.1, 10.9, 5.5, 6.75, -2.85, -2.4],
        ],
      },
      {
        id: 'ma-nucleo-talud', name: 'Núcleo de apoyo principal en hombro de barranca',
        material: 'concreto',
        boxes: [
          [3.6, 10.4, 13.6, 15.1, -4.6, -0.55],
          [3.2, 10.8, 13.2, 15.5, -5.2, -4.6],
        ],
      },
    ],
  },

  parts: [
    {
      id: 'ma-vigas-inferiores', name: 'Vigas IPR de acero estructural en voladizo', level: 'pb', layer: 'estructura', explode: 'pb-base', material: 'acero',
      boxes: [
        [3.15, 3.45, 3.88, 20.75, -0.88, -0.55],
        [10.55, 10.85, 3.88, 20.75, -0.88, -0.55],
        [3.45, 10.55, 20.52, 20.75, -0.88, -0.55],
        [3.45, 10.55, 16.75, 17.0, -0.88, -0.55],
        [3.45, 10.55, 14.2, 14.55, -0.88, -0.55],
        [3.45, 10.55, 3.88, 4.12, -0.88, -0.55],
      ],
    },
    {
      id: 'ma-vigas-superiores', name: 'Marco superior de acero negro mate', level: 'cubierta', layer: 'cubierta', material: 'acero',
      boxes: [
        [3.15, 3.3, 3.85, 20.75, 2.66, 2.85],
        [10.7, 10.85, 3.85, 20.75, 2.66, 2.85],
        [3.3, 10.7, 20.6, 20.75, 2.66, 2.85],
        [3.3, 10.7, 3.85, 4.0, 2.66, 2.85],
      ],
    },
    {
      id: 'ma-barandal-mirador', name: 'Barandal de cristal templado del mirador', level: 'pb', levelLabel: 'Nivel taller · exterior', layer: 'aberturas', vertical: true,
      meshes: [
        {
          material: 'cristal',
          boxes: [
            [3.38, 10.62, 20.48, 20.54, PB, PB + 1.04],
            [3.36, 3.42, 16.9, 20.5, PB, PB + 1.04],
            [10.58, 10.64, 16.9, 20.5, PB, PB + 1.04],
          ],
        },
        {
          material: 'acero',
          boxes: [
            [3.34, 10.66, 20.47, 20.55, PB + 1.04, PB + 1.09],
            [3.34, 3.42, 16.9, 20.55, PB + 1.04, PB + 1.09],
            [10.58, 10.66, 16.9, 20.55, PB + 1.04, PB + 1.09],
            [3.34, 3.42, 20.47, 20.55, PB, PB + 1.04],
            [6.96, 7.04, 20.47, 20.55, PB, PB + 1.04],
            [10.58, 10.66, 20.47, 20.55, PB, PB + 1.04],
            [3.34, 3.42, 18.7, 18.78, PB, PB + 1.04],
            [10.58, 10.66, 18.7, 18.78, PB, PB + 1.04],
          ],
        },
      ],
    },

    // ── Mobiliario · Estudio-taller panorámico y balcón mirador ──
    {
      id: 'ma-librero-taller', name: 'Librero estructural del estudio-taller', level: 'pb', layer: 'mobiliario',
      meshes: shelving({ x: [9.95, 10.42], n: [13.0, 16.4], z: [PBf, 2.45], backSide: 'e', bays: 4, shelves: 5 }),
    },
    {
      id: 'ma-mesa-taller-1', name: 'Mesa de dibujo poniente del taller', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'maderaClara', boxes: [[4.3, 6.4, 14.3, 15.3, PBf + 0.74, PBf + 0.79]] },
        { material: 'acero', boxes: [[4.42, 4.5, 14.4, 15.2, PBf, PBf + 0.74], [6.2, 6.28, 14.4, 15.2, PBf, PBf + 0.74]] },
        { material: 'perfileria', boxes: [...chair(4.95, 13.95, PBf, 's'), ...chair(5.75, 13.95, PBf, 's')] },
      ],
    },
    {
      id: 'ma-mesa-taller-2', name: 'Mesa de maquetas oriente del taller', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'maderaClara', boxes: [[7.4, 9.2, 14.3, 15.3, PBf + 0.74, PBf + 0.79]] },
        { material: 'acero', boxes: [[7.52, 7.6, 14.4, 15.2, PBf, PBf + 0.74], [9.0, 9.08, 14.4, 15.2, PBf, PBf + 0.74]] },
        { material: 'perfileria', boxes: chair(8.3, 13.95, PBf, 's') },
      ],
    },
    {
      id: 'ma-balcon-lounge', name: 'Sala lounge del balcón mirador', level: 'pb', levelLabel: 'Nivel taller · exterior', layer: 'mobiliario',
      meshes: [
        ...outdoorLounge({ cx: 4.7, cn: 18.7, floor: PB, facing: 'n' }),
        ...outdoorLounge({ cx: 6.15, cn: 18.7, floor: PB, facing: 'n' }),
        { material: 'madera', boxes: [[5.22, 5.62, 18.5, 18.9, PB, PB + 0.36]] },
        ...pottedPlant({ cx: 3.78, cn: 20.08, floor: PB, r: 0.21, h: 1.05 }),
        ...pottedPlant({ cx: 10.15, cn: 20.08, floor: PB, r: 0.21, h: 1.0 }),
      ],
    },

    // ── Mobiliario · Vivienda compacta (Estancia + Comedor 4 plazas + Cocina lineal equipada) ──
    {
      id: 'ma-cocina', name: 'Cocina lineal equipada oriente', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'laca', boxes: [[9.8, 10.42, 10.4, 12.6, PBf, PBf + 0.88]] },
        { material: 'aceroInox', boxes: [[9.78, 10.42, 9.7, 10.38, PBf, PBf + 2.15]] }, // refrigerador
        { material: 'basalto', boxes: [[9.75, 10.42, 10.4, 12.6, PBf + 0.88, PBf + 0.93]] },
        { material: 'perfileria', boxes: [[9.88, 10.32, 10.75, 11.4, PBf + 0.93, PBf + 0.95], [9.88, 10.32, 11.75, 12.35, PBf + 0.93, PBf + 0.945]] },
      ],
    },
    {
      id: 'ma-comedor', name: 'Comedor de 4 plazas', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'madera',
          boxes: [
            [7.68, 8.62, 10.55, 11.95, PBf + 0.72, PBf + 0.77],
            [7.78, 7.86, 10.65, 10.73, PBf, PBf + 0.72],
            [8.44, 8.52, 10.65, 10.73, PBf, PBf + 0.72],
            [7.78, 7.86, 11.77, 11.85, PBf, PBf + 0.72],
            [8.44, 8.52, 11.77, 11.85, PBf, PBf + 0.72],
          ],
        },
        { material: 'maderaClara', boxes: [...chair(7.36, 10.95, PBf, 'w'), ...chair(7.36, 11.55, PBf, 'w'), ...chair(8.94, 10.95, PBf, 'e'), ...chair(8.94, 11.55, PBf, 'e')] },
      ],
    },
    { id: 'ma-tapete-estancia', name: 'Tapete de la estancia', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[3.8, 6.5, 9.95, 12.35, PBf, PBf + 0.02]] },
    {
      id: 'ma-sofa', name: 'Estancia compacta', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'tela', boxes: [[4.0, 6.35, 10.15, 11.0, PBf, PBf + 0.42], [4.0, 6.35, 10.15, 10.37, PBf + 0.42, PBf + 0.82]] },
        { material: 'arteAzul', boxes: [[4.2, 4.68, 10.38, 10.58, PBf + 0.42, PBf + 0.72], [5.72, 6.18, 10.38, 10.58, PBf + 0.42, PBf + 0.72]] },
        { material: 'madera', boxes: [[4.55, 5.75, 11.45, 12.05, PBf, PBf + 0.36]] },
      ],
    },

    // Recámara, baño y acceso
    { id: 'ma-tapete-recamara', name: 'Tapete de la recámara', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[3.68, 6.2, 7.35, 9.45, PBf, PBf + 0.02]] },
    {
      id: 'ma-cama', name: 'Cama y buró de la recámara', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'madera', boxes: [[3.75, 5.65, 7.55, 9.42, PBf, PBf + 0.3], [3.7, 5.7, 9.3, 9.42, PBf, PBf + 1.05], [5.76, 6.22, 8.95, 9.42, PBf, PBf + 0.48]] },
        { material: 'blanco', boxes: [[3.81, 5.59, 7.61, 9.28, PBf + 0.3, PBf + 0.52], [3.95, 4.6, 8.88, 9.24, PBf + 0.52, PBf + 0.62], [4.8, 5.45, 8.88, 9.24, PBf + 0.52, PBf + 0.62]] },
      ],
    },
    { id: 'ma-closet-rec', name: 'Closet de la recámara', level: 'pb', layer: 'mobiliario', material: 'laca', boxes: [[3.6, 5.45, 6.1, 6.62, PBf, PBf + 2.35]] },
    { id: 'ma-closet-acceso', name: 'Mueble recibidor y guardado', level: 'pb', layer: 'mobiliario', material: 'madera', boxes: [[3.58, 4.2, 4.3, 5.9, PBf, 2.15]] },
    { id: 'ma-consola-acceso', name: 'Consola de acceso oriente', level: 'pb', layer: 'mobiliario', meshes: consoleTable({ x: [8.6, 10.1], n: [4.3, 4.75], floor: PBf, h: 0.78 }) },
    {
      id: 'ma-bano', name: 'Muebles de baño', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'ceramica',
          boxes: [
            [9.8, 10.42, 6.2, 8.1, PBf + 0.74, PBf + 0.85],
            [8.22, 8.64, 7.65, 8.22, PBf, PBf + 0.42],
            [8.2, 8.38, 7.62, 8.26, PBf + 0.42, PBf + 0.78],
            [8.35, 10.4, 8.48, 9.5, PBf, PBf + 0.06],
          ],
        },
        { material: 'cristal', boxes: [[9.0, 10.4, 8.44, 8.48, PBf + 0.06, PBf + 2.05]] },
        ...wallMirror({ wallAxis: 'n', pos: 10.45, outDir: -1, span: [6.3, 8.0], z: [0.85, 1.65] }),
      ],
    },
    {
      id: 'ma-decor', name: 'Cuadros, espejo y plantas', level: 'pb', layer: 'mobiliario',
      meshes: [
        ...wallArt({ wallAxis: 'x', pos: 9.66, outDir: 1, span: [4.4, 5.95], z: [1.05, 1.9], canvasMat: 'arteAzul' }),
        ...wallArt({ wallAxis: 'x', pos: 9.54, outDir: -1, span: [4.1, 5.3], z: [1.05, 1.85], canvasMat: 'arteArena' }),
        ...wallMirror({ wallAxis: 'x', pos: 4.25, outDir: 1, span: [8.8, 9.9], z: [0.75, 1.6] }),
        ...wallMirror({ wallAxis: 'x', pos: 9.66, outDir: 1, span: [8.15, 9.25], z: [PBf + 0.08, 2.38] }),
        ...pottedPlant({ cx: 3.85, cn: 16.3, floor: PBf, r: 0.2, h: 1.15 }),
        ...pottedPlant({ cx: 9.55, cn: 16.3, floor: PBf, r: 0.2, h: 1.1 }),
        ...pottedPlant({ cx: 10.05, cn: 5.55, floor: PBf, r: 0.2, h: 1.05 }),
      ],
    },

    // ── Luminarias arquitectónicas ──
    ...fixtures.parts,
  ],
};
