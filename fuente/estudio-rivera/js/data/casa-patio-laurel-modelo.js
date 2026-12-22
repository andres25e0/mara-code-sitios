// Casa Patio Laurel · definición del modelo 3D (Cuernavaca, Morelos).
// Coordenadas en metros: X (este 0..20), N (norte 0..24), Z (elevación).
// Distribución arquitectónica coherente en claustro alrededor del patio del laurel:
//   - Sur: Acceso en recodo + Medio baño de visitas discreto al suroeste
//   - Poniente: Estudio-biblioteca tranquilo mirando al laurel + escalera hacia PA
//   - Oriente: Servicio/lavandería + Cocina integral conectada directamente con el Comedor
//   - Norte: Estancia (poniente) y Comedor para 6-8 comensales (oriente, a 2 pasos de la cocina)
import {
  rect, chair, armchair, consoleTable, shelving, pottedPlant, wallArt, wallMirror,
  pendantLinear, pendantDome, floorLamp, tableLamp, wallSconce, collectFixtures,
} from './decor-helpers.js';

function parotaSlats({ x, n, z, along = 'x', count = 10, width = 0.045 }) {
  const boxes = [];
  if (along === 'x') {
    const step = (x[1] - x[0] - width) / Math.max(count - 1, 1);
    for (let i = 0; i < count; i++) {
      const a = x[0] + i * step;
      boxes.push([a, a + width, n[0], n[1], z[0], z[1]]);
    }
  } else {
    const step = (n[1] - n[0] - width) / Math.max(count - 1, 1);
    for (let i = 0; i < count; i++) {
      const a = n[0] + i * step;
      boxes.push([x[0], x[1], a, a + width, z[0], z[1]]);
    }
  }
  return boxes;
}

const PB = 0.18;
const PA = 3.4;
const PAf = 3.42;
const TOP_PB = 3.15;
const TOP_PA = 6.2;

const colonnadeColumns = [
  [5.4, 5.72, 5.6, 5.92, PB, TOP_PB],
  [8.3, 8.62, 5.6, 5.92, PB, TOP_PB],
  [11.38, 11.7, 5.6, 5.92, PB, TOP_PB],
  [14.28, 14.6, 5.6, 5.92, PB, TOP_PB],
  [5.4, 5.72, 15.28, 15.6, PB, TOP_PB],
  [8.3, 8.62, 15.28, 15.6, PB, TOP_PB],
  [11.38, 11.7, 15.28, 15.6, PB, TOP_PB],
  [14.28, 14.6, 15.28, 15.6, PB, TOP_PB],
  [5.4, 5.72, 8.8, 9.12, PB, TOP_PB],
  [5.4, 5.72, 12.05, 12.37, PB, TOP_PB],
  [14.28, 14.6, 8.8, 9.12, PB, TOP_PB],
  [14.28, 14.6, 12.05, 12.37, PB, TOP_PB],
];

const fixtures = collectFixtures([
  pendantLinear({ id: 'pl-luz-comedor', name: 'Lámpara lineal del comedor', level: 'pb', cx: 14.2, cn: 19.2, ceiling: TOP_PB, drop: 1.0, len: 1.9, along: 'x', intensity: 2.8, distance: 8.5 }),
  pendantLinear({ id: 'pl-luz-cocina', name: 'Luminaria lineal de la cocina', level: 'pb', cx: 17.05, cn: 12.6, ceiling: TOP_PB, drop: 0.72, len: 1.8, along: 'n', intensity: 2.6, distance: 7.8 }),
  pendantDome({ id: 'pl-luz-estancia', name: 'Luminaria colgante de la estancia', level: 'pb', cx: 7.8, cn: 18.9, ceiling: TOP_PB, drop: 0.64, intensity: 2.6, distance: 8.5 }),
  floorLamp({ id: 'pl-luz-pie-estancia', name: 'Lámpara de pie · estancia', level: 'pb', cx: 5.05, cn: 20.3, floor: PB, intensity: 2.0, distance: 6.5 }),
  pendantDome({ id: 'pl-luz-estudio', name: 'Luminaria del estudio-biblioteca', level: 'pb', cx: 3.2, cn: 7.4, ceiling: TOP_PB, drop: 0.62, intensity: 2.3, distance: 7.0 }),
  tableLamp({ id: 'pl-luz-acceso', name: 'Lámpara consola de acceso', level: 'pb', cx: 12.8, cn: 2.52, baseZ: PB + 0.78, intensity: 1.6, distance: 5.8 }),
  wallSconce({ id: 'pl-luz-bano-pb', name: 'Aplique medio baño de visitas', level: 'pb', wallAxis: 'x', pos: 2.25, outDir: 1, alongPos: 2.75, z: 2.02, len: 0.22, intensity: 1.5, distance: 5.0 }),
  wallSconce({ id: 'pl-luz-portico', name: 'Arbotante del claustro hacia el laurel', level: 'pb', wallAxis: 'x', pos: 16.6, outDir: -1, alongPos: 10.5, z: 2.38, len: 0.42, intensity: 2.1, distance: 7.5 }),
  pendantDome({ id: 'pl-luz-rec-1', name: 'Luminaria Recámara principal', level: 'pa', cx: 15.2, cn: 19.7, ceiling: TOP_PA, drop: 0.56, intensity: 2.5, distance: 7.8 }),
  tableLamp({ id: 'pl-luz-buro-1', name: 'Lámpara de buró · Recámara principal', level: 'pa', cx: 14.0, cn: 20.86, baseZ: PAf + 0.5, intensity: 1.25, distance: 4.5 }),
  pendantDome({ id: 'pl-luz-rec-2', name: 'Luminaria Recámara 2', level: 'pa', cx: 4.6, cn: 19.7, ceiling: TOP_PA, drop: 0.56, intensity: 2.4, distance: 7.4 }),
  wallSconce({ id: 'pl-luz-bano-pa', name: 'Aplique baño planta alta', level: 'pa', wallAxis: 'x', pos: 21.25, outDir: -1, alongPos: 9.2, z: 5.34, len: 0.24, intensity: 1.8, distance: 6.0 }),
]);

export const casaPatioLaurelModel = {
  layers: [
    { id: 'terreno', name: 'Terreno, patio y laurel' },
    { id: 'cimentacion', name: 'Cimentación' },
    { id: 'estructura', name: 'Losas, pórticos y agua' },
    { id: 'muros', name: 'Muros de estuco a la cal' },
    { id: 'aberturas', name: 'Puertas de parota y cristal' },
    { id: 'mobiliario', name: 'Mobiliario y decoración' },
    { id: 'iluminacion', name: 'Lámparas e iluminación' },
    { id: 'cubierta', name: 'Cubiertas y jardineras' },
  ],

  levelNames: {
    sitio: 'Patio y exterior',
    cimentacion: 'Cimentación',
    pb: 'Planta baja',
    pa: 'Planta alta',
    cubierta: 'Cubierta',
  },

  explode: {
    sitio: 0,
    cimentacion: 0,
    'pb-base': 2.0,
    'pb-env': 3.2,
    'pa-base': 5.2,
    'pa-env': 6.4,
    cubierta: 8.4,
  },
  explodeLabels: [
    { group: 'cimentacion', name: 'Cimentación', z: -0.35, at: [1.0, 5.0] },
    { group: 'pb-base', name: 'Planta baja · claustro', z: 0.5, at: [1.0, 5.0] },
    { group: 'pa-base', name: 'Planta alta · recámaras', z: 3.7, at: [1.0, 17.5] },
    { group: 'cubierta', name: 'Cubierta · +6.55', z: 6.45, at: [1.0, 17.5] },
  ],

  plan: {
    pb: { name: 'Planta baja', floor: PB, cut: PB + 1.25, ceiling: TOP_PB, area: 165, box: { x: [1.0, 19.0], n: [1.5, 22.0] } },
    pa: { name: 'Planta alta', floor: PA, cut: PA + 1.25, ceiling: TOP_PA, area: 100, box: { x: [1.0, 19.0], n: [15.5, 22.0] } },
  },

  walkSpawns: [
    { id: 'acceso', label: 'Acceso sur', pos: [10.0, 3.2, PB], yaw: 0 },
    { id: 'patio', label: 'Patio del laurel', pos: [10.0, 6.8, 0.02], yaw: 0 },
    { id: 'estancia', label: 'Estancia', pos: [7.8, 17.6, PB], yaw: 180 },
    { id: 'planta-alta', label: 'Galería PA', pos: [5.4, 17.35, PAf], yaw: -90 },
  ],

  // Rótulos en zonas 100 % limpias (cero cruces con arcos de puerta, muros o mobiliario)
  rooms: [
    { id: 'patio-laurel', level: 'pb', name: 'Patio del laurel', note: 'recinto +0.00', at: [8.4, 7.6], exterior: true },
    { id: 'canal-agua', level: 'pb', name: 'Canal de agua', at: [12.3, 10.7], exterior: true },
    { id: 'vestibulo-sur', level: 'pb', name: 'Vestíbulo', at: [7.0, 3.35] },
    { id: 'bano-visitas', level: 'pb', name: '½ Baño', at: [3.15, 4.05], rect: [1.75, 4.35, 2.25, 4.5] },
    { id: 'estudio-w', level: 'pb', name: 'Estudio', at: [3.3, 9.2], rect: [1.75, 4.35, 4.65, 10.85] },
    { id: 'escalera-pb', level: 'pb', name: 'Escalera', note: 'sube', at: [2.4, 14.2], along: true },
    { id: 'estancia-n', level: 'pb', name: 'Estancia', at: [7.8, 17.4] },
    { id: 'comedor-n', level: 'pb', name: 'Comedor', at: [14.2, 17.4] },
    { id: 'cocina-e', level: 'pb', name: 'Cocina', at: [16.55, 12.6], rect: [15.65, 18.25, 8.55, 16.6] },
    { id: 'servicio-e', level: 'pb', name: 'Servicio', at: [16.65, 6.2], rect: [15.65, 18.25, 4.6, 8.4] },
    { id: 'galeria-pa', level: 'pa', name: 'Galería', at: [10.0, 17.4] },
    { id: 'recamara-2', level: 'pa', name: 'Recámara 2', at: [5.8, 19.7], rect: [1.75, 7.8, 18.14, 21.25] },
    { id: 'bano-pa', level: 'pa', name: 'Baño', at: [9.8, 19.2], rect: [7.95, 11.6, 18.14, 21.25] },
    { id: 'recamara-1', level: 'pa', name: 'Recámara principal', at: [13.2, 19.5], rect: [11.75, 18.25, 18.14, 21.25] },
  ],

  lights: fixtures.lights,

  walls: [
    // ── Planta baja · muros exteriores en estuco mineral a la cal ──
    {
      id: 'pl-muro-sur', name: 'Fachada sur · acceso discreto', level: 'pb', material: 'cal',
      rect: [1.5, 18.5, 2.0, 2.25], z: [PB, TOP_PB], outside: 's',
      openings: [
        { id: 'pl-vent-bano-pb', name: 'Ventana alta medio baño', kind: 'window', glass: 'frosted', span: [2.25, 3.65], z: [2.05, 2.8] },
        { id: 'pl-vent-sur-w', name: 'Clerestorio sur poniente', kind: 'window', span: [5.4, 8.2], z: [2.15, 2.85], mullions: 1 },
        { id: 'pl-puerta-acceso', name: 'Portón de parota de acceso', kind: 'pivot', span: [9.2, 10.8], z: [PB, 2.85], swing: { hinge: 0, toward: 'n' } },
        { id: 'pl-vent-sur-e', name: 'Clerestorio sur oriente', kind: 'window', span: [11.8, 14.8], z: [2.15, 2.85], mullions: 1 },
      ],
    },
    { id: 'pl-muro-poniente', name: 'Muro poniente perimetral', level: 'pb', material: 'cal', rect: [1.5, 1.75, 2.25, 21.25], z: [PB, TOP_PB], outside: 'w' },
    { id: 'pl-muro-oriente', name: 'Muro oriente perimetral', level: 'pb', material: 'cal', rect: [18.25, 18.5, 2.25, 21.25], z: [PB, TOP_PB], outside: 'e' },
    {
      id: 'pl-muro-norte', name: 'Muro norte perimetral', level: 'pb', material: 'cal',
      rect: [1.5, 18.5, 21.25, 21.5], z: [PB, TOP_PB], outside: 'n',
      openings: [{ id: 'pl-ventana-jardin-n', name: 'Ventanal al jardín posterior', kind: 'slider', span: [12.0, 16.6], z: [PB, 2.95], panels: 2 }],
    },

    // Muros interiores del claustro hacia el patio central
    {
      id: 'pl-patio-sur', name: 'Muro interior galería sur', level: 'pb', material: 'cal',
      rect: [4.55, 15.45, 4.4, 4.6], z: [PB, TOP_PB], outside: 'n',
      openings: [{ id: 'pl-paso-patio', name: 'Paso al patio central', kind: 'opening', span: [8.8, 11.2], z: [PB, 2.95] }],
    },
    // Ala poniente: Estudio y escalera
    {
      id: 'pl-patio-poniente', name: 'Muro galería poniente · estudio y escalera', level: 'pb', material: 'cal',
      rect: [4.35, 4.55, 4.6, 16.6], z: [PB, TOP_PB], outside: 'e',
      openings: [
        { id: 'pl-vent-estudio', name: 'Ventanal del estudio hacia el laurel', kind: 'window', span: [5.0, 7.2], z: [1.0, 2.8], mullions: 1 },
        { id: 'pl-puerta-estudio', name: 'Puerta de parota del estudio', kind: 'pivot', span: [7.6, 8.7], z: [PB, 2.85], swing: { hinge: 0, toward: 'w' } },
        { id: 'pl-paso-escalera', name: 'Acceso a escalera desde el pórtico', kind: 'opening', span: [11.05, 12.15], z: [PB, 2.95] },
        { id: 'pl-vent-escalera', name: 'Ventanal de escalera al patio', kind: 'window', span: [12.8, 15.6], z: [0.6, 2.95], mullions: 2 },
      ],
    },
    // Medio baño de visitas (esquina suroeste, acceso discreto desde vestíbulo)
    { id: 'pl-div-bano-pb-n', name: 'División medio baño · estudio', level: 'pb', material: 'yeso', rect: [1.75, 4.35, 4.5, 4.65], z: [PB, TOP_PB] },
    {
      id: 'pl-div-bano-pb-e', name: 'Muro medio baño de visitas', level: 'pb', material: 'yeso',
      rect: [4.35, 4.5, 2.25, 4.5], z: [PB, TOP_PB],
      openings: [{ id: 'pl-puerta-bano-pb', name: 'Puerta medio baño de visitas', kind: 'door', span: [2.7, 3.55], z: [PB, 2.45], swing: { hinge: 1, toward: 'w' } }],
    },
    // Ala oriente: Servicio/despensa (sur) + Cocina integral (norte, conectada directo al Comedor)
    {
      id: 'pl-patio-oriente', name: 'Muro galería oriente · servicio y cocina', level: 'pb', material: 'cal',
      rect: [15.45, 15.65, 4.6, 16.6], z: [PB, TOP_PB], outside: 'w',
      openings: [
        { id: 'pl-vent-servicio', name: 'Ventana de servicio al patio', kind: 'window', span: [5.0, 6.4], z: [1.15, 2.75] },
        { id: 'pl-puerta-servicio', name: 'Puerta de parota de servicio', kind: 'pivot', span: [6.8, 7.9], z: [PB, 2.85], swing: { hinge: 1, toward: 'e' } },
        { id: 'pl-ventanal-cocina', name: 'Ventanal de la cocina al canal de agua', kind: 'slider', span: [10.4, 14.6], z: [PB, 2.95], panels: 2 },
      ],
    },
    {
      id: 'pl-div-servicio-n', name: 'División servicio · cocina', level: 'pb', material: 'yeso',
      rect: [15.65, 18.25, 8.4, 8.55], z: [PB, TOP_PB],
      openings: [{ id: 'pl-puerta-despensa', name: 'Puerta despensa · cocina', kind: 'door', span: [15.9, 16.8], z: [PB, 2.45], swing: { hinge: 0, toward: 'n' } }],
    },
    { id: 'pl-div-servicio-s', name: 'Muro sur de servicio', level: 'pb', material: 'yeso', rect: [15.65, 18.25, 4.45, 4.6], z: [PB, TOP_PB] },
    {
      id: 'pl-patio-norte', name: 'Fachada interior estancia y comedor hacia el laurel', level: 'pb', material: 'cal',
      rect: [4.55, 15.45, 16.6, 16.8], z: [PB, TOP_PB], outside: 's',
      openings: [
        { id: 'pl-ventanal-estancia', name: 'Ventanal de la estancia al patio', kind: 'slider', span: [5.4, 10.0], z: [PB, 2.95], panels: 2 },
        { id: 'pl-ventanal-comedor', name: 'Ventanal del comedor al patio', kind: 'slider', span: [11.0, 14.8], z: [PB, 2.95], panels: 2 },
      ],
    },
    { id: 'pl-div-estudio-n', name: 'División estudio · hall de escalera', level: 'pb', material: 'yeso', rect: [1.75, 4.35, 10.85, 11.0], z: [PB, TOP_PB] },

    // ── Planta alta · volumen sereno sobre el ala norte + cubo de escalera ──
    { id: 'pl-pa-poniente', name: 'Muro poniente planta alta y cubo escalera', level: 'pa', material: 'cal', rect: [1.5, 1.75, 11.7, 21.5], z: [PA, TOP_PA], outside: 'w' },
    {
      id: 'pl-pa-cubo-este', name: 'Muro cubo de escalera hacia el patio', level: 'pa', material: 'cal',
      rect: [3.05, 3.25, 11.7, 16.6], z: [PA, TOP_PA], outside: 'e',
      openings: [{ id: 'pl-pa-vent-cubo', name: 'Ventanal vertical del cubo de escalera', kind: 'window', span: [12.8, 15.6], z: [3.6, 5.9], mullions: 1 }],
    },
    { id: 'pl-pa-cubo-sur', name: 'Muro sur del cubo de escalera', level: 'pa', material: 'cal', rect: [1.75, 3.05, 11.7, 11.9], z: [PA, TOP_PA], outside: 's' },
    { id: 'pl-pa-oriente', name: 'Muro oriente planta alta', level: 'pa', material: 'cal', rect: [18.25, 18.5, 16.6, 21.5], z: [PA, TOP_PA], outside: 'e' },
    {
      id: 'pl-pa-norte', name: 'Muro norte planta alta', level: 'pa', material: 'cal',
      rect: [1.75, 18.25, 21.25, 21.5], z: [PA, TOP_PA], outside: 'n',
      openings: [
        { id: 'pl-pa-vent-r2', name: 'Ventana Recámara 2', kind: 'window', span: [3.4, 6.2], z: [4.3, 5.9], mullions: 1 },
        { id: 'pl-pa-vent-bano', name: 'Ventana alta del baño PA', kind: 'window', glass: 'frosted', span: [8.9, 10.6], z: [5.0, 5.9] },
        { id: 'pl-pa-vent-r1', name: 'Ventana Recámara principal', kind: 'window', span: [13.6, 16.8], z: [4.3, 5.9], mullions: 2 },
      ],
    },
    {
      id: 'pl-pa-sur', name: 'Fachada galería planta alta sobre el patio', level: 'pa', material: 'cal',
      rect: [3.25, 18.25, 16.6, 16.85], z: [PA, TOP_PA], outside: 's',
      openings: [
        { id: 'pl-pa-vent-gal-1', name: 'Ventanal galería poniente al laurel', kind: 'window', span: [4.4, 8.8], z: [4.1, 5.95], mullions: 2 },
        { id: 'pl-pa-vent-gal-2', name: 'Ventanal galería oriente al patio', kind: 'window', span: [11.2, 16.8], z: [4.1, 5.95], mullions: 3 },
      ],
    },
    {
      id: 'pl-pa-div-galeria', name: 'Muro de la galería superior', level: 'pa', material: 'yeso',
      rect: [1.75, 18.25, 18.0, 18.14], z: [PA, TOP_PA],
      openings: [
        { id: 'pl-pa-puerta-r2', name: 'Puerta Recámara 2', kind: 'door', span: [6.5, 7.4], z: [PA, 5.6], swing: { hinge: 1, toward: 'n' } },
        { id: 'pl-pa-puerta-bano', name: 'Puerta baño planta alta', kind: 'door', span: [9.3, 10.2], z: [PA, 5.6], swing: { hinge: 0, toward: 'n' } },
        { id: 'pl-pa-puerta-r1', name: 'Puerta Recámara principal', kind: 'door', span: [12.1, 13.0], z: [PA, 5.6], swing: { hinge: 0, toward: 'n' } },
      ],
    },
    { id: 'pl-pa-div-1', name: 'División Recámara 2 · baño', level: 'pa', material: 'yeso', rect: [7.8, 7.95, 18.14, 21.25], z: [PA, TOP_PA] },
    { id: 'pl-pa-div-2', name: 'División baño · Recámara principal', level: 'pa', material: 'yeso', rect: [11.6, 11.75, 18.14, 21.25], z: [PA, TOP_PA] },
  ],

  slabs: [
    {
      id: 'pl-losa-pb', name: 'Piso y galerías perimetrales en recinto (+0.18)', level: 'pb', layer: 'estructura', material: 'basalto',
      outline: rect(1.5, 18.5, 2.0, 21.5), holes: [rect(5.6, 14.4, 5.8, 15.4)], z: [-0.08, PB],
    },
    {
      id: 'pl-losa-entrepiso', name: 'Losa de galerías y entrepiso', level: 'pa', layer: 'estructura', material: 'cal',
      outline: rect(1.5, 18.5, 2.0, 21.5), holes: [rect(5.4, 14.6, 5.6, 15.6), rect(1.75, 3.05, 11.9, 16.58)], z: [TOP_PB, PA],
      finish: { material: 'pisoMadera', outline: rect(1.75, 18.25, 16.85, 21.25), z: [PA, PAf] },
    },
    {
      id: 'pl-losa-azotea', name: 'Losa de azotea volumen norte', level: 'cubierta', layer: 'cubierta', material: 'cal',
      outline: [[1.5, 11.7], [3.25, 11.7], [3.25, 16.6], [18.5, 16.6], [18.5, 21.5], [1.5, 21.5]], z: [TOP_PA, 6.4],
      finish: { material: 'impermeabilizante', outline: [[1.75, 11.9], [3.05, 11.9], [3.05, 16.85], [18.25, 16.85], [18.25, 21.25], [1.75, 21.25]], z: [6.4, 6.42] },
    },
    {
      id: 'pl-pretil-azotea', name: 'Pretil de azotea', level: 'cubierta', layer: 'cubierta', material: 'cal',
      outline: [[1.5, 11.7], [3.25, 11.7], [3.25, 16.6], [18.5, 16.6], [18.5, 21.5], [1.5, 21.5]],
      holes: [[[1.75, 11.9], [3.05, 11.9], [3.05, 16.85], [18.25, 16.85], [18.25, 21.25], [1.75, 21.25]]],
      z: [6.4, 6.55],
    },
  ],

  stair: {
    id: 'pl-escalera', name: 'Escalera interior ala poniente', level: 'pb', layer: 'estructura',
    x: [1.85, 2.95], n0: 11.9, z: [PB, PA], risers: 18, going: 0.275, handrailX: [2.88, 2.93],
  },

  foundation: {
    house: { xs: [1.8, 5.55, 14.45, 18.2], ns: [2.3, 5.75, 15.45, 21.2], top: -0.08, size: 0.35, footing: 0.9 },
  },

  parts: [
    { id: 'pl-columnata', name: 'Columnata perimetral del patio', level: 'pb', layer: 'estructura', vertical: true, material: 'cal', boxes: colonnadeColumns },
    {
      id: 'pl-canal-agua', name: 'Canal lineal de agua en basalto', level: 'sitio', layer: 'estructura', explode: 'sitio',
      meshes: [
        {
          material: 'basalto',
          boxes: [
            [11.4, 13.2, 7.2, 14.2, -0.22, -0.04],
            [11.4, 13.2, 7.2, 7.42, -0.04, 0.04],
            [11.4, 13.2, 13.98, 14.2, -0.04, 0.04],
            [11.4, 11.62, 7.42, 13.98, -0.04, 0.04],
            [12.98, 13.2, 7.42, 13.98, -0.04, 0.04],
          ],
        },
        { material: 'agua', boxes: [[11.62, 12.98, 7.42, 13.98, -0.02, 0.02]] },
      ],
    },
    {
      id: 'pl-jardinera-laurel', name: 'Alcorque de grava volcánica del laurel', level: 'sitio', layer: 'terreno', explode: 'sitio', material: 'gravaOscura',
      boxes: [[7.2, 9.8, 9.5, 12.1, -0.04, 0.03]],
    },
    {
      id: 'pl-celosias-parota', name: 'Celosías de madera de parota', level: 'pb', layer: 'aberturas', vertical: true, material: 'parota',
      boxes: [
        ...parotaSlats({ x: [4.55, 4.65], n: [9.1, 10.7], z: [PB, 2.85], along: 'n', count: 12 }),
        ...parotaSlats({ x: [15.35, 15.45], n: [8.4, 10.0], z: [PB, 2.85], along: 'n', count: 12 }),
        ...parotaSlats({ x: [6.2, 8.2], n: [4.6, 4.7], z: [PB, 2.85], along: 'x', count: 15 }),
      ],
    },
    {
      id: 'pl-barandal-escalera', name: 'Barandal de llegada de escalera PA', level: 'pa', layer: 'aberturas', vertical: true,
      meshes: [
        { material: 'cristal', boxes: [[2.98, 3.03, 15.75, 16.58, PAf, PAf + 0.92]] },
        { material: 'perfileria', boxes: [[2.97, 3.04, 15.75, 16.62, PAf + 0.92, PAf + 0.96], [2.97, 3.04, 16.56, 16.62, PAf, PAf + 0.92]] },
      ],
    },
    {
      id: 'pl-pretiles-pb', name: 'Pretiles y jardineras sobre galerías', level: 'pb', layer: 'cubierta', overhead: true, explode: 'pa-base',
      meshes: [
        {
          material: 'cal',
          boxes: [
            [1.5, 18.5, 2.0, 2.22, PA, 3.85],
            [1.5, 1.72, 2.22, 11.7, PA, 3.85],
            [18.28, 18.5, 2.22, 16.6, PA, 3.85],
            [5.4, 14.6, 5.6, 5.82, PA, 3.85],
            [5.4, 5.62, 5.82, 15.6, PA, 3.85],
            [14.38, 14.6, 5.82, 15.6, PA, 3.85],
          ],
        },
        {
          material: 'cubiertaVerde',
          boxes: [
            [1.75, 5.38, 5.82, 11.7, PA, 3.65],
            [3.25, 5.38, 11.7, 15.6, PA, 3.65],
            [14.62, 18.25, 5.82, 15.6, PA, 3.65],
            [1.75, 18.25, 2.22, 5.58, PA, 3.62],
          ],
        },
      ],
    },

    // ── Mobiliario y decoración · Planta baja ──
    // Acceso sur + medio baño de visitas
    { id: 'pl-consola-acceso', name: 'Consola del vestíbulo de acceso', level: 'pb', layer: 'mobiliario', meshes: consoleTable({ x: [11.8, 13.8], n: [2.3, 2.75], floor: PB, h: 0.78, wood: 'parota', topMat: 'basalto' }) },
    {
      id: 'pl-bano-visitas-pb', name: 'Muebles medio baño de visitas', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'ceramica', boxes: [[2.25, 3.25, 2.28, 2.74, PB + 0.72, PB + 0.84], [1.8, 2.38, 3.55, 3.98, PB, PB + 0.42], [1.8, 1.98, 3.52, 4.02, PB + 0.42, PB + 0.78]] },
        ...wallMirror({ wallAxis: 'x', pos: 2.25, outDir: 1, span: [2.35, 3.15], z: [1.18, 1.88] }),
      ],
    },

    // Ala poniente: Estudio y biblioteca mirando al laurel
    { id: 'pl-librero-estudio', name: 'Biblioteca de madera de parota', level: 'pb', layer: 'mobiliario', meshes: shelving({ x: [1.78, 2.2], n: [5.0, 10.4], z: [PB, 2.45], backSide: 'w', bays: 4, shelves: 5, wood: 'parota' }) },
    {
      id: 'pl-estudio-mesa', name: 'Escritorio y silla del estudio', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[2.85, 3.7, 5.2, 7.1, PB + 0.74, PB + 0.79], [2.92, 3.62, 5.3, 5.42, PB, PB + 0.74], [2.92, 3.62, 6.9, 7.02, PB, PB + 0.74]] },
        { material: 'maderaClara', boxes: chair(2.55, 6.15, PB, 'w') },
      ],
    },
    { id: 'pl-sillon-estudio', name: 'Sillón de lectura del estudio', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 3.35, cn: 10.15, floor: PB, facing: 's', w: 0.76, d: 0.76, fabric: 'tela', frame: 'parota' }) },

    // Ala norte poniente: Estancia principal
    { id: 'pl-tapete-estancia', name: 'Tapete de la estancia', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[5.2, 10.1, 17.8, 20.6, PB, PB + 0.02]] },
    {
      id: 'pl-sofa', name: 'Sofá y mesa de la estancia', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'tela', boxes: [[5.5, 9.2, 19.5, 20.35, PB, PB + 0.42], [5.5, 9.2, 20.15, 20.35, PB + 0.42, PB + 0.82], [5.5, 6.35, 18.4, 19.5, PB, PB + 0.42], [5.5, 5.7, 18.4, 19.5, PB + 0.42, PB + 0.82]] },
        { material: 'arteTerracota', boxes: [[6.0, 6.5, 19.92, 20.12, PB + 0.42, PB + 0.72], [8.3, 8.85, 19.92, 20.12, PB + 0.42, PB + 0.72]] },
        { material: 'parota', boxes: [[6.85, 8.6, 18.25, 19.0, PB, PB + 0.36]] },
      ],
    },
    { id: 'pl-sillon-estancia', name: 'Sillón auxiliar de estancia', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 9.7, cn: 18.6, floor: PB, facing: 'w', fabric: 'telaOscura', frame: 'parota' }) },

    // Ala norte oriente: Comedor completo con 6 sillas + trinchador (a 2 pasos directo desde la cocina!)
    {
      id: 'pl-comedor', name: 'Mesa de comedor en parota', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[12.6, 15.8, 18.6, 19.8, PB + 0.74, PB + 0.79], [12.8, 13.0, 18.7, 19.7, PB, PB + 0.74], [15.4, 15.6, 18.7, 19.7, PB, PB + 0.74]] },
        { material: 'terracotaMaceta', boxes: [[14.08, 14.32, 19.08, 19.32, PB + 0.79, PB + 0.96]] },
      ],
    },
    {
      id: 'pl-sillas-comedor', name: 'Sillas del comedor', level: 'pb', layer: 'mobiliario', material: 'maderaClara',
      boxes: [13.2, 14.2, 15.2].flatMap((x) => [...chair(x, 18.28, PB, 's'), ...chair(x, 20.12, PB, 'n')]),
    },
    { id: 'pl-trinchador', name: 'Trinchador del comedor', level: 'pb', layer: 'mobiliario', meshes: consoleTable({ x: [17.65, 18.2], n: [17.8, 20.4], floor: PB, h: 0.82, wood: 'parota', topMat: 'basalto' }) },

    // Ala oriente: Cocina integral conectada directamente al Comedor + Servicio/lavandería al sur
    {
      id: 'pl-cocina', name: 'Cocina integral conectada al comedor', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'laca', boxes: [[17.52, 18.22, 9.0, 15.25, PB, PB + 0.88], [16.95, 17.52, 9.0, 9.65, PB, PB + 0.88]] },
        { material: 'aceroInox', boxes: [[17.5, 18.22, 15.3, 16.25, PB, PB + 2.2]] }, // refrigerador junto al comedor
        { material: 'basalto', boxes: [[17.48, 18.22, 9.0, 15.25, PB + 0.88, PB + 0.93], [16.92, 17.48, 9.0, 9.68, PB + 0.88, PB + 0.93]] },
        { material: 'perfileria', boxes: [[17.6, 18.1, 11.4, 12.2, PB + 0.93, PB + 0.95], [17.6, 18.1, 13.4, 14.2, PB + 0.93, PB + 0.945]] }, // parrilla y tarja
      ],
    },
    {
      id: 'pl-servicio-muebles', name: 'Muebles de lavado y despensa', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'laca', boxes: [[17.52, 18.22, 4.8, 8.2, PB, PB + 0.9]] },
        { material: 'piedra', boxes: [[17.48, 18.22, 4.8, 8.2, PB + 0.9, PB + 0.94]] },
      ],
    },
    {
      id: 'pl-decor-pb', name: 'Cuadros, espejo y plantas PB', level: 'pb', layer: 'mobiliario',
      meshes: [
        ...wallArt({ wallAxis: 'x', pos: 21.25, outDir: -1, span: [6.4, 8.4], z: [1.4, 2.3], canvasMat: 'arteTerracota' }),
        ...wallArt({ wallAxis: 'n', pos: 18.25, outDir: -1, span: [18.3, 19.9], z: [1.4, 2.25], canvasMat: 'arteArena' }),
        ...wallMirror({ wallAxis: 'x', pos: 2.25, outDir: 1, span: [12.1, 13.5], z: [1.2, 2.0] }),
        ...wallMirror({ wallAxis: 'x', pos: 4.4, outDir: -1, span: [6.2, 7.4], z: [PB + 0.08, 2.38] }),
        ...pottedPlant({ cx: 4.55, cn: 20.75, floor: PB, r: 0.22, h: 1.25 }),
        ...pottedPlant({ cx: 11.0, cn: 20.75, floor: PB, r: 0.22, h: 1.15 }),
        ...pottedPlant({ cx: 5.0, cn: 5.05, floor: PB, r: 0.22, h: 1.05 }),
        ...pottedPlant({ cx: 14.95, cn: 5.05, floor: PB, r: 0.22, h: 1.05 }),
      ],
    },

    // ── Mobiliario y decoración · Planta alta ──
    { id: 'pl-tapete-r1', name: 'Tapete Recámara principal', level: 'pa', layer: 'mobiliario', material: 'tapete', boxes: [[14.0, 17.0, 18.7, 21.1, PAf, PAf + 0.02]] },
    {
      id: 'pl-cama-principal', name: 'Cama Recámara principal', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[14.4, 16.6, 19.0, 21.1, PAf, PAf + 0.32], [14.3, 16.7, 20.98, 21.1, PAf, PAf + 1.1], [13.78, 14.24, 20.62, 21.1, PAf, PAf + 0.5], [16.76, 17.22, 20.62, 21.1, PAf, PAf + 0.5]] },
        { material: 'blanco', boxes: [[14.46, 16.54, 19.06, 20.96, PAf + 0.32, PAf + 0.54], [14.62, 15.36, 20.52, 20.92, PAf + 0.54, PAf + 0.64], [15.64, 16.38, 20.52, 20.92, PAf + 0.54, PAf + 0.64]] },
      ],
    },
    { id: 'pl-closet-r1', name: 'Closet Recámara principal', level: 'pa', layer: 'mobiliario', material: 'laca', boxes: [[17.62, 18.22, 18.3, 21.0, PAf, PAf + 2.4]] },
    { id: 'pl-tapete-r2', name: 'Tapete Recámara 2', level: 'pa', layer: 'mobiliario', material: 'tapete', boxes: [[2.5, 5.1, 18.7, 21.1, PAf, PAf + 0.02]] },
    {
      id: 'pl-cama-2', name: 'Cama Recámara 2', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[2.8, 4.8, 19.0, 21.1, PAf, PAf + 0.32], [2.7, 4.9, 20.98, 21.1, PAf, PAf + 1.05], [4.95, 5.4, 20.62, 21.1, PAf, PAf + 0.5]] },
        { material: 'blanco', boxes: [[2.86, 4.74, 19.06, 20.96, PAf + 0.32, PAf + 0.52]] },
      ],
    },
    { id: 'pl-closet-r2', name: 'Closet Recámara 2', level: 'pa', layer: 'mobiliario', material: 'laca', boxes: [[1.78, 2.38, 18.3, 21.0, PAf, PAf + 2.4]] },
    {
      id: 'pl-bano-pa', name: 'Muebles de baño planta alta', level: 'pa', layer: 'mobiliario',
      meshes: [
        {
          material: 'ceramica',
          boxes: [
            [8.2, 10.2, 20.55, 21.2, PAf + 0.74, PAf + 0.85],
            [10.95, 11.55, 19.3, 19.72, PAf, PAf + 0.42],
            [11.35, 11.55, 19.26, 19.76, PAf + 0.42, PAf + 0.78],
            [8.02, 9.1, 19.0, 20.3, PAf, PAf + 0.06],
          ],
        },
        { material: 'cristal', boxes: [[9.1, 9.14, 19.0, 20.3, PAf + 0.06, PAf + 2.05]] },
        ...wallMirror({ wallAxis: 'x', pos: 21.25, outDir: -1, span: [8.3, 10.1], z: [4.42, 5.15] }),
      ],
    },
    {
      id: 'pl-decor-pa', name: 'Banca de galería y decoración PA', level: 'pa', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[14.4, 16.4, 16.92, 17.36, PAf + 0.4, PAf + 0.45], [14.5, 14.6, 16.96, 17.32, PAf, PAf + 0.4], [16.2, 16.3, 16.96, 17.32, PAf, PAf + 0.4]] },
        ...pottedPlant({ cx: 17.65, cn: 17.25, floor: PAf, r: 0.2, h: 1.05 }),
      ],
    },

    // ── Luminarias arquitectónicas ──
    ...fixtures.parts,
  ],
};
