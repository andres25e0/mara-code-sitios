// Pabellón Tepozteco · definición del modelo 3D (Tepoztlán, Morelos).
// Coordenadas en metros: X (este 0..26), N (norte 0..34), Z (elevación).
// Planta única elevada (+0.45) con alero perimetral en concreto volcánico,
// celosías caladas de barro artesanal, espejo de agua de 18 m y distribución social franca:
// Estancia al poniente, Comedor al oriente-sur y Cocina integral con barra al oriente-norte bajo tragaluz.
import {
  rect, chair, armchair, consoleTable, pottedPlant, wallArt, wallMirror,
  pendantLinear, pendantDome, floorLamp, tableLamp, wallSconce, ceilingDownlight, collectFixtures,
} from './decor-helpers.js';

function celosiaAlongX({ x0, x1, n0, n1, z0, z1, cols = 10, rows = 8, t = 0.065 }) {
  const boxes = [];
  for (let i = 0; i <= cols; i++) {
    const x = x0 + ((x1 - x0 - t) * i) / cols;
    boxes.push([x, x + t, n0, n1, z0, z1]);
  }
  for (let j = 0; j <= rows; j++) {
    const z = z0 + ((z1 - z0 - t) * j) / rows;
    boxes.push([x0, x1, n0, n1, z, z + t]);
  }
  return boxes;
}

function celosiaAlongN({ x0, x1, n0, n1, z0, z1, cols = 8, rows = 8, t = 0.065 }) {
  const boxes = [];
  for (let i = 0; i <= cols; i++) {
    const n = n0 + ((n1 - n0 - t) * i) / cols;
    boxes.push([x0, x1, n, n + t, z0, z1]);
  }
  for (let j = 0; j <= rows; j++) {
    const z = z0 + ((z1 - z0 - t) * j) / rows;
    boxes.push([x0, x1, n0, n1, z, z + t]);
  }
  return boxes;
}

const PB = 0.45;
const PBf = 0.47;
const TOP = 3.55;

const fixtures = collectFixtures([
  pendantLinear({ id: 'pt-luz-comedor', name: 'Lámpara lineal del comedor', level: 'pb', cx: 15.0, cn: 17.3, ceiling: TOP, drop: 1.08, len: 1.8, along: 'n', intensity: 2.8, distance: 8.5 }),
  pendantLinear({ id: 'pt-luz-cocina', name: 'Lámpara lineal sobre barra de cocina', level: 'pb', cx: 14.8, cn: 22.1, ceiling: TOP, drop: 1.05, len: 1.7, along: 'n', intensity: 2.7, distance: 8.0 }),
  pendantDome({ id: 'pt-luz-estancia', name: 'Luminaria colgante de la estancia', level: 'pb', cx: 11.0, cn: 17.2, ceiling: TOP, drop: 0.72, intensity: 2.6, distance: 8.5 }),
  floorLamp({ id: 'pt-luz-pie-estancia', name: 'Lámpara de pie · área social', level: 'pb', cx: 9.48, cn: 18.85, floor: PBf, intensity: 2.1, distance: 6.8 }),
  floorLamp({ id: 'pt-luz-lounge-n', name: 'Lámpara de pie · rincón vistas al cerro', level: 'pb', cx: 11.85, cn: 22.4, floor: PBf, intensity: 2.0, distance: 6.5 }),
  ceilingDownlight({ id: 'pt-luz-portico', name: 'Luminaria del pórtico sur', level: 'pb', cx: 13.0, cn: 14.1, ceiling: TOP, intensity: 2.1, distance: 7.5 }),
  pendantDome({ id: 'pt-luz-suite-w', name: 'Luminaria Suite Poniente', level: 'pb', cx: 5.5, cn: 17.5, ceiling: TOP, drop: 0.65, intensity: 2.5, distance: 7.8 }),
  tableLamp({ id: 'pt-luz-buro-w', name: 'Lámpara de buró · Suite Poniente', level: 'pb', cx: 6.84, cn: 16.45, baseZ: PBf + 0.5, intensity: 1.35, distance: 5.0 }),
  wallSconce({ id: 'pt-luz-bano-w', name: 'Aplique baño poniente', level: 'pb', wallAxis: 'x', pos: 23.95, outDir: -1, alongPos: 5.1, z: 2.74, len: 0.26, intensity: 1.9, distance: 6.2 }),
  pendantDome({ id: 'pt-luz-suite-e', name: 'Luminaria Suite Oriente', level: 'pb', cx: 20.5, cn: 17.5, ceiling: TOP, drop: 0.65, intensity: 2.5, distance: 7.8 }),
  tableLamp({ id: 'pt-luz-buro-e', name: 'Lámpara de buró · Suite Oriente', level: 'pb', cx: 19.16, cn: 16.45, baseZ: PBf + 0.5, intensity: 1.35, distance: 5.0 }),
  wallSconce({ id: 'pt-luz-bano-e', name: 'Aplique baño oriente', level: 'pb', wallAxis: 'x', pos: 23.95, outDir: -1, alongPos: 20.9, z: 2.74, len: 0.26, intensity: 1.9, distance: 6.2 }),
]);

export const pabellonTepoztecoModel = {
  layers: [
    { id: 'terreno', name: 'Terreno y paisaje' },
    { id: 'cimentacion', name: 'Cimentación y apoyos' },
    { id: 'estructura', name: 'Plataforma y espejo de agua' },
    { id: 'muros', name: 'Muros y celosías de barro' },
    { id: 'aberturas', name: 'Ventanales y puertas' },
    { id: 'mobiliario', name: 'Mobiliario y decoración' },
    { id: 'iluminacion', name: 'Lámparas e iluminación' },
    { id: 'cubierta', name: 'Cubierta volada' },
  ],

  levelNames: {
    sitio: 'Exterior',
    cimentacion: 'Cimentación',
    pb: 'Planta principal',
    cubierta: 'Cubierta volada',
  },

  explode: {
    sitio: 0,
    cimentacion: 0,
    'pb-base': 2.0,
    'pb-env': 3.8,
    cubierta: 6.2,
  },
  explodeLabels: [
    { group: 'cimentacion', name: 'Cimentación', z: -0.2, at: [2.0, 15.0] },
    { group: 'pb-base', name: 'Plataforma · +0.45', z: 0.7, at: [2.0, 15.0] },
    { group: 'pb-env', name: 'Muros y celosías', z: 2.2, at: [2.0, 15.0] },
    { group: 'cubierta', name: 'Cubierta volada · +4.10', z: 3.9, at: [2.0, 15.0] },
  ],

  plan: {
    pb: {
      name: 'Planta principal',
      floor: PB,
      cut: PB + 1.25,
      ceiling: TOP,
      area: 310,
      box: { x: [1.5, 24.5], n: [9.0, 26.2] },
    },
  },

  walkSpawns: [
    { id: 'acceso', label: 'Puente acceso', pos: [13.0, 11.4, 0.34], yaw: 0 },
    { id: 'estancia', label: 'Estancia', pos: [12.9, 17.5, PBf], yaw: 15 },
    { id: 'suite', label: 'Suite poniente', pos: [7.6, 19.4, PBf], yaw: -115 },
    { id: 'jardin', label: 'Jardín norte', pos: [13.0, 27.5, 0.48], yaw: 180 },
  ],

  // Rótulos en zonas despejadas sin sobreponerse a muebles ni puertas
  rooms: [
    { id: 'espejo-agua', level: 'pb', name: 'Espejo de agua', note: 'basalto +0.10', at: [7.8, 11.4], exterior: true },
    { id: 'portico-sur', level: 'pb', name: 'Pórtico sur', at: [13.0, 14.1], exterior: true },
    { id: 'estancia', level: 'pb', name: 'Estancia', at: [11.2, 19.6] },
    { id: 'comedor', level: 'pb', name: 'Comedor', at: [15.0, 19.6] },
    { id: 'cocina', level: 'pb', name: 'Cocina abierta', at: [12.8, 22.1] },
    { id: 'suite-poniente', level: 'pb', name: 'Suite poniente', at: [5.5, 19.25], rect: [3.65, 8.8, 15.02, 20.6] },
    { id: 'bano-poniente', level: 'pb', name: 'Baño', at: [6.4, 22.1], rect: [3.65, 8.8, 20.75, 23.95] },
    { id: 'suite-oriente', level: 'pb', name: 'Suite oriente', at: [20.5, 19.25], rect: [17.2, 22.35, 15.02, 20.6] },
    { id: 'bano-oriente', level: 'pb', name: 'Baño', at: [19.6, 22.1], rect: [17.2, 22.35, 20.75, 23.95] },
  ],

  lights: fixtures.lights,

  walls: [
    {
      id: 'pt-muro-poniente', name: 'Muro poniente de concreto volcánico', level: 'pb', material: 'concretoVolcanico',
      rect: [3.4, 3.65, 14.8, 24.2], z: [PB, TOP], outside: 'w',
      openings: [
        { id: 'pt-vent-suite-w', name: 'Ventanal de Suite Poniente', kind: 'window', span: [15.6, 18.8], z: [PB, 3.2], mullions: 1 },
        { id: 'pt-vent-bano-w', name: 'Ventana alta baño poniente', kind: 'window', glass: 'frosted', span: [21.1, 23.5], z: [2.1, 3.1] },
      ],
    },
    {
      id: 'pt-muro-oriente', name: 'Muro oriente de concreto volcánico', level: 'pb', material: 'concretoVolcanico',
      rect: [22.35, 22.6, 14.8, 24.2], z: [PB, TOP], outside: 'e',
      openings: [
        { id: 'pt-vent-suite-e', name: 'Ventanal de Suite Oriente', kind: 'window', span: [15.6, 18.8], z: [PB, 3.2], mullions: 1 },
        { id: 'pt-vent-bano-e', name: 'Ventana alta baño oriente', kind: 'window', glass: 'frosted', span: [21.1, 23.5], z: [2.1, 3.1] },
      ],
    },
    {
      id: 'pt-muro-sur', name: 'Fachada sur hacia el espejo de agua', level: 'pb', material: 'concretoVolcanico',
      rect: [3.65, 22.35, 14.8, 15.02], z: [PB, TOP], outside: 's',
      openings: [
        { id: 'pt-vent-sur-w', name: 'Ventanal tras celosía poniente', kind: 'window', span: [4.2, 8.2], z: [PB, 3.35], mullions: 2 },
        { id: 'pt-ventanal-central-sur', name: 'Ventanal panorámico al espejo de agua', kind: 'slider', span: [9.2, 16.8], z: [PB, 3.45], panels: 4 },
        { id: 'pt-vent-sur-e', name: 'Ventanal tras celosía oriente', kind: 'window', span: [17.8, 21.8], z: [PB, 3.35], mullions: 2 },
      ],
    },
    {
      id: 'pt-muro-norte', name: 'Fachada norte hacia los riscos', level: 'pb', material: 'concretoVolcanico',
      rect: [3.65, 22.35, 23.95, 24.2], z: [PB, TOP], outside: 'n',
      openings: [
        { id: 'pt-ventanal-norte', name: 'Ventanal norte hacia el Tepozteco', kind: 'slider', span: [9.2, 16.8], z: [PB, 3.45], panels: 4 },
      ],
    },
    {
      id: 'pt-div-poniente', name: 'Muro divisor Suite Poniente', level: 'pb', material: 'concretoVolcanico',
      rect: [8.8, 9.0, 15.02, 23.95], z: [PB, TOP],
      openings: [{ id: 'pt-puerta-suite-w', name: 'Puerta Suite Poniente', kind: 'pivot', span: [19.2, 20.25], z: [PB, 2.85], swing: { hinge: 1, toward: 'w' } }],
    },
    {
      id: 'pt-div-oriente', name: 'Muro divisor Suite Oriente', level: 'pb', material: 'concretoVolcanico',
      rect: [17.0, 17.2, 15.02, 23.95], z: [PB, TOP],
      openings: [{ id: 'pt-puerta-suite-e', name: 'Puerta Suite Oriente', kind: 'pivot', span: [19.2, 20.25], z: [PB, 2.85], swing: { hinge: 1, toward: 'e' } }],
    },
    {
      id: 'pt-div-bano-w', name: 'División baño poniente', level: 'pb', material: 'yeso',
      rect: [3.65, 8.8, 20.6, 20.75], z: [PB, TOP],
      openings: [{ id: 'pt-puerta-bano-w', name: 'Puerta baño poniente', kind: 'door', span: [7.4, 8.3], z: [PB, 2.65], swing: { hinge: 1, toward: 'n' } }],
    },
    {
      id: 'pt-div-bano-e', name: 'División baño oriente', level: 'pb', material: 'yeso',
      rect: [17.2, 22.35, 20.6, 20.75], z: [PB, TOP],
      openings: [{ id: 'pt-puerta-bano-e', name: 'Puerta baño oriente', kind: 'door', span: [17.7, 18.6], z: [PB, 2.65], swing: { hinge: 0, toward: 'n' } }],
    },
  ],

  slabs: [
    {
      id: 'pt-plataforma', name: 'Plataforma elevada de concreto volcánico', level: 'pb', layer: 'estructura', material: 'concretoVolcanico',
      outline: rect(2.2, 23.8, 13.4, 25.4), z: [0.16, PB],
      finish: { material: 'pisoMadera', outline: rect(3.65, 22.35, 15.02, 23.95), z: [PB, PBf] },
    },
    {
      id: 'pt-losa-cubierta', name: 'Cubierta volada de concreto volcánico', level: 'cubierta', layer: 'cubierta', material: 'concretoVolcanico',
      outline: rect(1.4, 24.6, 12.2, 26.4), holes: [rect(11.8, 14.2, 20.0, 21.4)], z: [TOP, 3.88],
      finish: { material: 'grava', outline: rect(1.75, 24.25, 12.55, 26.05), holes: [rect(11.8, 14.2, 20.0, 21.4)], z: [3.88, 3.92] },
    },
    {
      id: 'pt-pretil-cubierta', name: 'Pretil perimetral en voladizo', level: 'cubierta', layer: 'cubierta', material: 'concretoVolcanico',
      outline: rect(1.4, 24.6, 12.2, 26.4), holes: [rect(1.75, 24.25, 12.55, 26.05)], z: [3.88, 4.1],
    },
  ],

  foundation: {
    house: { xs: [3.6, 8.9, 13.0, 17.1, 22.4], ns: [14.8, 19.5, 24.1], top: 0.16, size: 0.4, footing: 1.1 },
  },

  parts: [
    {
      id: 'pt-espejo-agua', name: 'Espejo de agua de 18 m y puente en basalto', level: 'sitio', layer: 'estructura', explode: 'sitio',
      meshes: [
        {
          material: 'basalto',
          boxes: [
            [4.0, 22.0, 9.6, 13.4, -0.25, 0.04],
            [4.0, 22.0, 9.6, 9.95, 0.04, 0.24],
            [4.0, 22.0, 13.05, 13.4, 0.04, 0.24],
            [4.0, 4.35, 9.95, 13.05, 0.04, 0.24],
            [21.65, 22.0, 9.95, 13.05, 0.04, 0.24],
            [11.7, 14.3, 9.4, 13.4, 0.04, 0.34],
            [2.2, 4.0, 11.4, 13.4, -0.1, 0.28],
            [22.0, 23.8, 11.4, 13.4, -0.1, 0.28],
          ],
        },
        {
          material: 'agua',
          boxes: [
            [4.35, 11.7, 9.95, 13.05, 0.14, 0.19],
            [14.3, 21.65, 9.95, 13.05, 0.14, 0.19],
          ],
        },
      ],
    },
    {
      id: 'pt-celosia-sur-poniente', name: 'Celosía de barro · fachada sur poniente', level: 'pb', layer: 'muros', vertical: true, material: 'barro',
      boxes: celosiaAlongX({ x0: 3.3, x1: 8.6, n0: 14.48, n1: 14.72, z0: PB, z1: TOP, cols: 12, rows: 7 }),
    },
    {
      id: 'pt-celosia-sur-oriente', name: 'Celosía de barro · fachada sur oriente', level: 'pb', layer: 'muros', vertical: true, material: 'barro',
      boxes: celosiaAlongX({ x0: 17.4, x1: 22.7, n0: 14.48, n1: 14.72, z0: PB, z1: TOP, cols: 12, rows: 7 }),
    },
    {
      id: 'pt-celosia-poniente', name: 'Celosía de barro · esquina poniente', level: 'pb', layer: 'muros', vertical: true, material: 'barro',
      boxes: celosiaAlongN({ x0: 3.12, x1: 3.36, n0: 14.74, n1: 18.6, z0: PB, z1: TOP, cols: 9, rows: 7 }),
    },
    {
      id: 'pt-celosia-oriente', name: 'Celosía de barro · esquina oriente', level: 'pb', layer: 'muros', vertical: true, material: 'barro',
      boxes: celosiaAlongN({ x0: 22.64, x1: 22.88, n0: 14.74, n1: 18.6, z0: PB, z1: TOP, cols: 9, rows: 7 }),
    },
    {
      id: 'pt-tragaluz', name: 'Tragaluz de la estancia', level: 'cubierta', layer: 'cubierta',
      meshes: [
        { material: 'perfileria', boxes: [[11.75, 14.25, 19.95, 20.02, 3.88, 4.12], [11.75, 14.25, 21.38, 21.45, 3.88, 4.12], [11.75, 11.82, 20.02, 21.38, 3.88, 4.12], [14.18, 14.25, 20.02, 21.38, 3.88, 4.12]] },
        { material: 'cristal', boxes: [[11.82, 14.18, 20.02, 21.38, 4.06, 4.1]] },
      ],
    },

    // ── Mobiliario · Área social (Estancia poniente, Comedor oriente-sur, Cocina integral oriente-norte) ──
    { id: 'pt-tapete', name: 'Tapete de la estancia', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[9.4, 12.55, 15.8, 18.55, PBf, PBf + 0.02]] },
    {
      id: 'pt-sofa', name: 'Sofá modular de la estancia', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'tela',
          boxes: [
            [9.65, 12.35, 17.5, 18.35, PBf, PBf + 0.42],
            [9.65, 12.35, 18.15, 18.35, PBf + 0.42, PBf + 0.82],
            [9.65, 10.45, 16.25, 17.5, PBf, PBf + 0.42],
            [9.65, 9.85, 16.25, 17.5, PBf + 0.42, PBf + 0.82],
          ],
        },
        { material: 'arteTerracota', boxes: [[9.9, 10.12, 16.55, 17.15, PBf + 0.42, PBf + 0.72], [11.55, 12.1, 17.92, 18.12, PBf + 0.42, PBf + 0.72]] },
      ],
    },
    { id: 'pt-mesa-centro', name: 'Mesa baja de basalto', level: 'pb', layer: 'mobiliario', material: 'basalto', boxes: [[10.85, 12.15, 16.3, 17.1, PBf, PBf + 0.34]] },
    // Rincón de lectura mirando al Tepozteco (poniente-norte, despejando la vista panorámica central)
    { id: 'pt-credenza-w', name: 'Credenza de madera', level: 'pb', layer: 'mobiliario', meshes: consoleTable({ x: [9.04, 9.54], n: [20.9, 23.0], floor: PBf, h: 0.76, wood: 'parota', topMat: 'basalto' }) },
    { id: 'pt-sillon-norte', name: 'Sillón lounge hacia el cerro', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 10.95, cn: 22.0, floor: PBf, facing: 'n', fabric: 'telaOscura', frame: 'parota' }) },

    // Comedor (oriente-sur, 2 pasos directo desde la cocina)
    {
      id: 'pt-comedor', name: 'Mesa de comedor', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'parota',
          boxes: [
            [14.1, 15.9, 16.1, 18.5, PBf + 0.72, PBf + 0.77],
            [14.25, 14.4, 16.25, 16.4, PBf, PBf + 0.72],
            [15.6, 15.75, 16.25, 16.4, PBf, PBf + 0.72],
            [14.25, 14.4, 18.2, 18.35, PBf, PBf + 0.72],
            [15.6, 15.75, 18.2, 18.35, PBf, PBf + 0.72],
          ],
        },
        { material: 'terracotaMaceta', boxes: [[14.88, 15.12, 17.18, 17.42, PBf + 0.77, PBf + 0.94]] },
      ],
    },
    {
      id: 'pt-sillas', name: 'Sillas del comedor', level: 'pb', layer: 'mobiliario', material: 'maderaClara',
      boxes: [16.55, 17.3, 18.05].flatMap((n) => [...chair(13.78, n, PBf, 'w'), ...chair(16.22, n, PBf, 'e')]),
    },

    // Cocina integral funcional (muro oriente-norte con refrigerador + tarja + barra isla paralela con bancos)
    {
      id: 'pt-cocina', name: 'Cocina integral y barra en basalto', level: 'pb', layer: 'mobiliario',
      meshes: [
        // Barra posterior contra muro oriente (X 16.32..16.98, N 20.6..23.85) + torre de refrigerador
        { material: 'parota', boxes: [[16.32, 16.98, 21.55, 23.85, PBf, PBf + 0.88]] },
        { material: 'aceroInox', boxes: [[16.3, 16.98, 20.6, 21.5, PBf, PBf + 2.2]] },
        { material: 'basalto', boxes: [[16.28, 16.98, 21.55, 23.85, PBf + 0.88, PBf + 0.93]] },
        // Isla paralela despejando por completo la vista central al Tepozteco
        { material: 'parota', boxes: [[14.35, 15.25, 20.9, 23.3, PBf, PBf + 0.88]] },
        { material: 'basalto', boxes: [[14.3, 15.3, 20.85, 23.35, PBf + 0.88, PBf + 0.93]] },
        { material: 'perfileria', boxes: [[14.55, 15.05, 21.7, 22.5, PBf + 0.93, PBf + 0.95], [16.45, 16.85, 22.3, 23.05, PBf + 0.93, PBf + 0.945]] },
      ],
    },
    {
      id: 'pt-bancos-barra', name: 'Bancos de la barra de cocina', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'perfileria', boxes: [21.4, 22.1, 22.8].flatMap((n) => [[13.92, 13.97, n - 0.025, n + 0.025, PBf, PBf + 0.68], [13.8, 14.08, n - 0.14, n + 0.14, PBf, PBf + 0.03]]) },
        { material: 'maderaClara', boxes: [21.4, 22.1, 22.8].map((n) => [13.78, 14.12, n - 0.17, n + 0.17, PBf + 0.68, PBf + 0.72]) },
      ],
    },

    // Decoración general del área social y pórtico
    {
      id: 'pt-decor-social', name: 'Arte mural y plantas del pabellón', level: 'pb', layer: 'mobiliario',
      meshes: [
        ...wallArt({ wallAxis: 'n', pos: 9.0, outDir: 1, span: [21.1, 22.8], z: [1.55, 2.45], canvasMat: 'arteTerracota' }),
        ...wallMirror({ wallAxis: 'n', pos: 17.0, outDir: -1, span: [18.35, 19.12], z: [PBf + 0.08, 2.55] }),
        ...pottedPlant({ cx: 9.35, cn: 15.4, floor: PBf, r: 0.22, h: 1.25 }),
        ...pottedPlant({ cx: 9.35, cn: 23.45, floor: PBf, r: 0.22, h: 1.2 }),
        ...pottedPlant({ cx: 16.6, cn: 15.4, floor: PBf, r: 0.22, h: 1.15 }),
        ...pottedPlant({ cx: 9.2, cn: 24.85, floor: PB, r: 0.25, h: 1.1 }),
        ...pottedPlant({ cx: 16.8, cn: 24.85, floor: PB, r: 0.25, h: 1.1 }),
      ],
    },

    // ── Mobiliario · Suite Poniente y su baño ──
    { id: 'pt-tapete-w', name: 'Tapete Suite Poniente', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[4.0, 6.9, 15.9, 18.8, PBf, PBf + 0.02]] },
    {
      id: 'pt-cama-w', name: 'Cama king · Suite Poniente', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[4.4, 6.5, 16.2, 18.4, PBf, PBf + 0.3], [4.3, 6.6, 16.2, 16.34, PBf, PBf + 1.12], [3.84, 4.28, 16.2, 16.68, PBf, PBf + 0.5], [6.62, 7.06, 16.2, 16.68, PBf, PBf + 0.5]] },
        { material: 'blanco', boxes: [[4.46, 6.44, 16.36, 18.34, PBf + 0.3, PBf + 0.52], [4.62, 5.36, 16.42, 16.82, PBf + 0.52, PBf + 0.62], [5.54, 6.28, 16.42, 16.82, PBf + 0.52, PBf + 0.62]] },
        { material: 'telaOscura', boxes: [[4.45, 6.45, 17.65, 18.3, PBf + 0.52, PBf + 0.55]] },
      ],
    },
    { id: 'pt-closet-w', name: 'Closet Suite Poniente', level: 'pb', layer: 'mobiliario', material: 'parota', boxes: [[3.8, 6.4, 20.0, 20.58, PBf, PBf + 2.4]] },
    { id: 'pt-sillon-w', name: 'Sillón Suite Poniente', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 7.85, cn: 17.2, floor: PBf, facing: 'w', fabric: 'tela', frame: 'parota' }) },
    {
      id: 'pt-bano-w', name: 'Muebles baño poniente', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'ceramica',
          boxes: [
            [3.9, 6.3, 23.2, 23.9, PBf + 0.72, PBf + 0.84],
            [3.75, 5.1, 21.1, 22.5, PBf, PBf + 0.44],
            [6.7, 7.12, 23.3, 23.9, PBf, PBf + 0.42],
            [6.66, 7.16, 23.72, 23.9, PBf + 0.42, PBf + 0.78],
          ],
        },
        { material: 'cristal', boxes: [[5.1, 5.14, 21.1, 22.5, PBf, PBf + 2.05]] },
        ...wallMirror({ wallAxis: 'x', pos: 23.95, outDir: -1, span: [4.0, 6.2], z: [1.55, 2.52] }),
      ],
    },

    // ── Mobiliario · Suite Oriente y su baño ──
    { id: 'pt-tapete-e', name: 'Tapete Suite Oriente', level: 'pb', layer: 'mobiliario', material: 'tapete', boxes: [[19.1, 22.0, 15.9, 18.8, PBf, PBf + 0.02]] },
    {
      id: 'pt-cama-e', name: 'Cama king · Suite Oriente', level: 'pb', layer: 'mobiliario',
      meshes: [
        { material: 'parota', boxes: [[19.5, 21.6, 16.2, 18.4, PBf, PBf + 0.3], [19.4, 21.7, 16.2, 16.34, PBf, PBf + 1.12], [18.94, 19.38, 16.2, 16.68, PBf, PBf + 0.5], [21.72, 22.16, 16.2, 16.68, PBf, PBf + 0.5]] },
        { material: 'blanco', boxes: [[19.56, 21.54, 16.36, 18.34, PBf + 0.3, PBf + 0.52], [19.72, 20.46, 16.42, 16.82, PBf + 0.52, PBf + 0.62], [20.64, 21.38, 16.42, 16.82, PBf + 0.52, PBf + 0.62]] },
        { material: 'telaOscura', boxes: [[19.55, 21.55, 17.65, 18.3, PBf + 0.52, PBf + 0.55]] },
      ],
    },
    { id: 'pt-closet-e', name: 'Closet Suite Oriente', level: 'pb', layer: 'mobiliario', material: 'parota', boxes: [[19.6, 22.2, 20.0, 20.58, PBf, PBf + 2.4]] },
    { id: 'pt-sillon-e', name: 'Sillón Suite Oriente', level: 'pb', layer: 'mobiliario', meshes: armchair({ cx: 18.15, cn: 17.2, floor: PBf, facing: 'e', fabric: 'tela', frame: 'parota' }) },
    {
      id: 'pt-bano-e', name: 'Muebles baño oriente', level: 'pb', layer: 'mobiliario',
      meshes: [
        {
          material: 'ceramica',
          boxes: [
            [19.7, 22.1, 23.2, 23.9, PBf + 0.72, PBf + 0.84],
            [20.9, 22.25, 21.1, 22.5, PBf, PBf + 0.44],
            [18.88, 19.3, 23.3, 23.9, PBf, PBf + 0.42],
            [18.84, 19.34, 23.72, 23.9, PBf + 0.42, PBf + 0.78],
          ],
        },
        { material: 'cristal', boxes: [[20.86, 20.9, 21.1, 22.5, PBf, PBf + 2.05]] },
        ...wallMirror({ wallAxis: 'x', pos: 23.95, outDir: -1, span: [19.8, 22.0], z: [1.55, 2.52] }),
      ],
    },

    // ── Luminarias arquitectónicas ──
    ...fixtures.parts,
  ],
};
