// Visor 3D de Casa Umbral: terreno y casa en una sola escena, con una cámara por vista.
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { createMaterials, highlightOf, ACCENT } from './materials.js';
import { buildDaylightVolume, attachDaylightShader } from './lighting.js';
import { createPlayerAvatar } from './avatar.js';
import { buildHouse } from './build-house.js';
import { buildSite } from './build-site.js';
import { sunPosition, DEFAULT_SUN, SUN_RANGE, SEASONS } from '../data/sun.js';
import { doorSwing, roomArea } from '../data/model-cut.js';
import { createWalkController } from './walk.js';

const deg = THREE.MathUtils.degToRad;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t) => Math.min(Math.max(t, 0), 1);
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Dirección desde el objetivo hacia la cámara: azimut 0° = sur, 90° = oriente
function direction(azDeg, elDeg) {
  const az = deg(azDeg);
  const el = deg(elDeg);
  return new THREE.Vector3(Math.cos(el) * Math.sin(az), Math.sin(el), Math.cos(el) * Math.cos(az));
}

const VIEW_DEFAULTS = {
  terreno: { az: 34, el: 30 },
  casa: { az: 132, el: 24 },
};
// En visores verticales (móvil) el predio, largo de sur a norte, se lee mejor más de frente y desde más arriba
const VIEW_DEFAULTS_PORTRAIT = {
  terreno: { az: 16, el: 42 },
  casa: { az: 132, el: 26 },
};

export function createViewer(container, project, options = {}) {
  const {
    labelsLayer = null,
    compassNeedle = null,
    reducedMotion = () => false,
    storage = null,
    transparent = false,
    preserveDrawingBuffer = false,
    pixelRatioCap = window.matchMedia('(pointer: coarse)').matches ? 1.5 : 2,
    shadowMapSize = null,
    clearColor = '#f0f4f9',
    pixelRatio = null, // fijo (generador de imágenes); si falta se limita según el dispositivo
    onSelect = () => {},
    onState = () => {},
    onSun = () => {},
    onPlan = () => {},
    onWalk = () => {},
  } = options;

  const model = project.model;

  // ── Renderizador ──
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: transparent, preserveDrawingBuffer, stencil: true, powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // el mapa de sombras solo se recalcula cuando cambia la luz o el modelo, no al mover la cámara
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(transparent ? '#000000' : clearColor, transparent ? 0 : 1);
  const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const maxTex = renderer.capabilities?.maxTextureSize || 2048;
  const effectiveShadowSize = shadowMapSize ?? (isCoarsePointer ? 1024 : Math.min(4096, maxTex));
  const canvas = renderer.domElement;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', `Modelo 3D de ${project.name}`);
  container.prepend(canvas);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new RoomEnvironment();
  scene.environment = pmrem.fromScene(envScene, 0.04).texture;
  scene.environmentIntensity = 0.38;
  envScene.dispose?.();
  pmrem.dispose();

  // ── Luz natural: sol, cielo y motor volumétrico 3D de oclusión interior ──
  const center = new THREE.Vector3(project.site.width / 2, 0, -project.site.depth / 2);
  const siteShadowSpan = Math.max(26, Math.ceil(Math.hypot(project.site.width, project.site.depth) * 0.72));
  const daylight = buildDaylightVolume(project);
  const bb = daylight.buildingBox;
  const houseShadowCenter = new THREE.Vector3((bb.x[0] + bb.x[1]) / 2, (bb.z[0] + bb.z[1]) / 2, -(bb.n[0] + bb.n[1]) / 2);
  const houseShadowSpan = Math.max(12, Math.ceil(Math.hypot(bb.x[1] - bb.x[0], bb.n[1] - bb.n[0], bb.z[1] - bb.z[0]) * 0.56 + 2.4));
  let activeShadowCenter = null;
  let activeShadowSpan = 0;
  let activeSunDist = Math.max(55, siteShadowSpan * 1.85);
  const _sunDir = new THREE.Vector3(0.55, 0.72, 0.42).normalize();

  const hemi = new THREE.HemisphereLight('#f5f7fc', '#ada494', 0.96);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight('#fff5e6', 3.25);
  sun.position.copy(center).add(new THREE.Vector3(26, 34, 20));
  sun.target.position.copy(center);
  sun.castShadow = true;
  sun.shadow.mapSize.set(effectiveShadowSize, effectiveShadowSize);
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.012;
  sun.shadow.radius = 2.0;
  scene.add(sun, sun.target);

  function configureShadowFrustum(tightHouse) {
    const targetCenter = tightHouse ? houseShadowCenter : center;
    const targetSpan = tightHouse ? houseShadowSpan : siteShadowSpan;
    if (activeShadowCenter === targetCenter && activeShadowSpan === targetSpan) return false;
    activeShadowCenter = targetCenter;
    activeShadowSpan = targetSpan;
    activeSunDist = Math.max(46, targetSpan * 2.2);
    const sc = sun.shadow.camera;
    sc.left = -targetSpan;
    sc.right = targetSpan;
    sc.top = targetSpan;
    sc.bottom = -targetSpan;
    sc.near = Math.max(8, activeSunDist - targetSpan * 1.5);
    sc.far = activeSunDist + targetSpan * 1.8;
    sc.updateProjectionMatrix();
    sun.target.position.copy(activeShadowCenter);
    sun.target.updateMatrixWorld();
    return true;
  }
  configureShadowFrustum(false);

  // ── Escena ──
  const materials = createMaterials(renderer);

  // Corte horizontal de la vista en planta: un plano común a los materiales de la casa y del sitio.
  // Con la constante en CUT_OFF no recorta nada; así los sombreadores se compilan una sola vez.
  renderer.localClippingEnabled = true;
  const CUT_OFF = 1000;
  const cutPlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), CUT_OFF);
  // los muebles se recortan a la altura del techo de su planta: desde arriba se ven completos
  const furniturePlane = new THREE.Plane(new THREE.Vector3(0, -1, 0), CUT_OFF);
  const cutPlanes = [cutPlane];
  const NO_CUT = new Set(['curva', 'curvaBorde', 'huellaRelleno', 'huellaLinea', 'cota', 'norte', 'sombra']);
  const NO_DAYLIGHT = new Set(['luzCalida', 'pantallaLuz']);
  for (const [name, m] of Object.entries(materials)) {
    if (NO_CUT.has(name)) continue;
    m.clippingPlanes = cutPlanes;
    m.clipShadows = true;
    if (!NO_DAYLIGHT.has(name)) attachDaylightShader(m, daylight.uniforms);
  }
  const site = buildSite(project, materials);
  const houseUnits = buildHouse(project, materials);

  const siteRoot = new THREE.Group();
  siteRoot.name = 'sitio';
  siteRoot.add(site.fixed, site.terrain, site.street);
  const overlayRoot = new THREE.Group();
  overlayRoot.name = 'superposiciones';
  for (const g of Object.values(site.overlays)) overlayRoot.add(g);
  const projectRoot = new THREE.Group();
  projectRoot.name = 'proyecto';

  const explodeGroups = {};
  for (const key of Object.keys(model.explode)) {
    const g = new THREE.Group();
    g.name = `separar:${key}`;
    explodeGroups[key] = g;
    projectRoot.add(g);
  }
  const units = [...houseUnits, ...site.landscape];
  for (const u of units) (explodeGroups[u.userData.info.explode] || explodeGroups.sitio).add(u);
  const allUnits = [site.terrain, site.street, ...units];

  // Avatar en primera persona ("monito" con cuerpo y carita feliz, capa 1 = visible solo en espejos reales)
  const avatar = createPlayerAvatar();
  scene.add(avatar.group);

  // Espejos reflectantes planos reales (Reflector) montados sobre cada wallMirror del proyecto
  const mirrors = [];
  let inMirrorRender = false;
  const _mirrorPos = new THREE.Vector3();
  const _projScreenMatrix = new THREE.Matrix4();
  const _frustum = new THREE.Frustum();
  const _mirrorSphere = new THREE.Sphere();
  const mirrorSamples = (window.devicePixelRatio || 1) >= 2 ? 0 : 2;
  for (const u of houseUnits) {
    const mirrorMeshes = [];
    u.traverse((o) => {
      if (o.isMesh && o.userData.mirror) mirrorMeshes.push(o);
    });
    for (const o of mirrorMeshes) {
      const mr = o.userData.mirror;
      const w = mr.span[1] - mr.span[0];
      const h = mr.z[1] - mr.z[0];
      if (w <= 0.05 || h <= 0.05) continue;
      const ref = new Reflector(new THREE.PlaneGeometry(w, h), {
        clipBias: 0.003,
        textureWidth: 512,
        textureHeight: 512,
        color: 0xcfd6dc,
        multisample: mirrorSamples,
      });
      ref.userData.mirrorRadius = Math.hypot(w, h) * 0.55;
      const cy = (mr.z[0] + mr.z[1]) / 2;
      if (mr.wallAxis === 'x') {
        const cx = (mr.span[0] + mr.span[1]) / 2;
        const cn = mr.pos + mr.outDir * 0.042;
        ref.position.set(cx, cy, -cn);
        ref.rotation.y = mr.outDir > 0 ? Math.PI : 0;
      } else {
        const cx = mr.pos + mr.outDir * 0.042;
        const cn = (mr.span[0] + mr.span[1]) / 2;
        ref.position.set(cx, cy, -cn);
        ref.rotation.y = mr.outDir > 0 ? Math.PI / 2 : -Math.PI / 2;
      }
      ref.raycast = () => {};
      const origBefore = ref.onBeforeRender;
      ref.onBeforeRender = function (r, sc, cam, geo, mat, grp) {
        if (inMirrorRender) return;
        const rc = ref.getReflectionCamera(cam);
        rc.layers.enable(1); // habilita el monito con carita feliz dentro del espejo
        inMirrorRender = true;
        try {
          origBefore.call(this, r, sc, cam, geo, mat, grp);
        } finally {
          inMirrorRender = false;
        }
      };
      u.add(ref);
      mirrors.push(ref);
    }
  }

  // Fuentes puntuales de luz reales emitidas por cada luminaria arquitectónica del proyecto
  const lampLights = [];
  const lampUnits = new Map();
  const lampOverrides = new Map();
  for (const u of houseUnits) {
    if (u.userData.info.layer !== 'iluminacion') continue;
    const emissives = [];
    u.traverse((o) => {
      if (!o.isMesh) return;
      if (o.material === materials.luzCalida || o.material === materials.pantallaLuz) {
        const kind = o.material === materials.luzCalida ? 'bulb' : 'shade';
        const mat = o.material.clone();
        mat.clippingPlanes = o.material.clippingPlanes;
        o.material = mat;
        emissives.push({ mat, kind });
      }
    });
    lampUnits.set(u.userData.info.id, emissives);
  }
  for (const spec of model.lights || []) {
    const pt = new THREE.PointLight(spec.color || '#ffd296', 0, spec.distance || 7.5, spec.decay || 1.6);
    pt.position.set(spec.pos[0], spec.pos[2], -spec.pos[1]);
    pt.castShadow = false;
    const groupKey = spec.explode || `${spec.level}-env`;
    (explodeGroups[groupKey] || explodeGroups[`${spec.level}-base`] || projectRoot).add(pt);
    const unitId = spec.id.replace(/-luz$/, '');
    lampLights.push({ light: pt, base: spec.intensity || 2.2, level: spec.level, id: spec.id, unitId });
  }

  const hasWater = !!(project.waterFeatures?.length);
  const waterUniforms = materials.agua?.userData?.waterUniforms || null;

  scene.add(siteRoot, overlayRoot, projectRoot);

  const pickables = [];
  for (const u of allUnits) {
    u.traverse((o) => {
      if (o.isMesh && !o.isReflector) {
        o.userData.unit = u;
        pickables.push(o);
      }
    });
  }

  // Muebles con copias de sus materiales (comparten texturas) que usan su propio plano de corte
  const furnitureMaterials = new Map();
  function furnitureMaterial(m) {
    let f = furnitureMaterials.get(m);
    if (!f) {
      f = m.clone();
      f.clippingPlanes = [furniturePlane];
      f.shadowSide = m.shadowSide;
      m.userData?.attachDaylight?.(f);
      furnitureMaterials.set(m, f);
    }
    return f;
  }
  const leafMeshes = []; // hojas de puertas: en planta y en recorrido 1ª persona se abren
  const walkOpenMeshes = []; // cristales de ventanales corredizos y puerta peatonal: se abren al recorrer a pie
  for (const u of houseUnits) {
    const info = u.userData.info;
    u.traverse((o) => {
      if (!o.isMesh || o.isReflector) return;
      if (info.layer === 'mobiliario') o.material = furnitureMaterial(o.material);
      if (o.userData.role === 'leaf') leafMeshes.push(o);
      if ((info.openingKind === 'slider' && o.userData.role === 'glass') || info.id === 'puerta-peatonal') walkOpenMeshes.push(o);
    });
  }
  const treeIds = new Set((project.vegetation?.trees || []).map((t) => t.id));

  // ── Cámara y controles ──
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 600);
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !reducedMotion();
  controls.dampingFactor = 0.09;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minDistance = 4;
  controls.maxDistance = 170;
  controls.maxPolarAngle = deg(86);
  controls.rotateSpeed = 0.85;
  controls.zoomSpeed = 1.1;

  const stopInertia = () => {
    controls._sphericalDelta?.set(0, 0, 0);
    controls._panOffset?.set(0, 0, 0);
    if ('_scale' in controls) controls._scale = 1;
  };

  // ── Estado ──
  const state = {
    mode: 'terreno',
    overlays: { curvas: true, huella: true, cotas: true },
    layers: Object.fromEntries(model.layers.map((l) => [l.id, true])),
    floor: 'casa',
    explode: 0,
    lampsOn: true,
    selected: null,
    sun: { ...DEFAULT_SUN }, // fecha y hora del asoleamiento en la casa
  };
  // Vista en planta: activa, planta mostrada y si está en transición
  const plan = { active: false, level: null, busy: false, saved: null };
  const planLevelOf = (info) => {
    if (!info) return null;
    if (info.level === 'pb') return model.plan?.pb ? 'pb' : null;
    if (info.level === 'pa') return model.plan?.pa ? 'pa' : null;
    if (info.level === 'cubierta') return model.plan?.pa ? 'pa' : model.plan?.pb ? 'pb' : null;
    return null;
  };
  const cameras = { terreno: null, casa: null };
  let size = { w: 1, h: 1 };
  let active = true;
  let houseGrow = 1;
  // visor vertical (móvil): otro encuadre por omisión y sin flecha de norte 3D (la brújula del visor lo indica)
  const isPortrait = () => size.w / size.h < 0.9;
  let firstShow = true;

  const storeKey = (m) => `er:camara:${project.id}:${m}`;
  function loadCamera(m) {
    try {
      const raw = storage?.getItem(storeKey(m));
      if (!raw) return null;
      const v = JSON.parse(raw);
      if (!Array.isArray(v.p) || !Array.isArray(v.t)) return null;
      return { position: new THREE.Vector3(...v.p), target: new THREE.Vector3(...v.t) };
    } catch {
      return null;
    }
  }
  function saveCamera(m, cam) {
    try {
      storage?.setItem(storeKey(m), JSON.stringify({ p: cam.position.toArray().map((v) => +v.toFixed(3)), t: cam.target.toArray().map((v) => +v.toFixed(3)) }));
    } catch {
      /* almacenamiento no disponible */
    }
  }
  cameras.terreno = loadCamera('terreno');
  cameras.casa = loadCamera('casa');

  // Estado del modelo durante la sesión (capas, planta, separación y superposiciones)
  const stateKey = `er:estado:${project.id}`;
  function loadState() {
    try {
      const v = JSON.parse(storage?.getItem(stateKey) || 'null');
      if (!v) return;
      for (const k of Object.keys(state.overlays)) if (typeof v.overlays?.[k] === 'boolean') state.overlays[k] = v.overlays[k];
      for (const k of Object.keys(state.layers)) if (typeof v.layers?.[k] === 'boolean') state.layers[k] = v.layers[k];
      if (['casa', 'pb', 'pa'].includes(v.floor)) state.floor = v.floor;
      if (Number.isFinite(v.explode)) state.explode = Math.min(Math.max(v.explode, 0), 1);
      if (typeof v.lampsOn === 'boolean') state.lampsOn = v.lampsOn;
      if (SEASONS.some((x) => x.id === v.sun?.season)) state.sun.season = v.sun.season;
      if (Number.isFinite(v.sun?.minutes)) state.sun.minutes = Math.min(Math.max(v.sun.minutes, SUN_RANGE.start), SUN_RANGE.end);
    } catch {
      /* estado no disponible */
    }
  }
  function saveState() {
    try {
      // la vista en planta es pasajera: se guarda la planta y la separación que había antes de entrar
      const base = plan.active && plan.saved ? plan.saved : state;
      storage?.setItem(stateKey, JSON.stringify({ overlays: state.overlays, layers: state.layers, floor: base.floor, explode: +base.explode.toFixed(3), lampsOn: state.lampsOn, sun: { season: state.sun.season, minutes: Math.round(state.sun.minutes) } }));
    } catch {
      /* almacenamiento no disponible */
    }
  }
  loadState();
  const currentCamera = () => ({ position: camera.position.clone(), target: controls.target.clone() });

  // ── Etiquetas HTML proyectadas ──
  const labelItems = [];
  const v3 = new THREE.Vector3();
  function addLabel({ text, extra = '', position, className = '', align = 'center', visible, group = null }) {
    if (!labelsLayer) return null;
    const el = document.createElement('div');
    el.className = `label3d ${className}`.trim();
    el.textContent = text;
    if (extra) {
      const span = document.createElement('span');
      span.className = 'label3d__extra';
      span.textContent = extra;
      el.appendChild(span);
    }
    el.setAttribute('aria-hidden', 'true');
    labelsLayer.appendChild(el);
    const item = { el, position, align, visible, group, shown: null };
    labelItems.push(item);
    return item;
  }
  for (const l of site.labels) {
    let visible = () => state.mode === 'terreno' && state.overlays[l.overlay];
    // la calle se rotula también en la casa, salvo en recorrido 1ª persona o con capas separadas
    if (l.always && l.className.includes('north')) visible = () => state.mode === 'terreno' && !isPortrait();
    else if (l.always) visible = l.className.includes('street') ? () => state.mode === 'terreno' || (state.layers.terreno && state.explode <= 0.06 && !walkCtrl?.active) : () => state.mode === 'terreno';
    addLabel({ ...l, visible });
  }
  for (const l of model.explodeLabels) {
    const levelVisible = () => {
      if (l.group === 'cubierta') return state.floor === 'casa' && state.layers.cubierta;
      if (l.group === 'pa-base') return state.floor !== 'pb';
      return true;
    };
    addLabel({
      text: l.name,
      className: 'label3d--level',
      position: new THREE.Vector3(
        l.at ? l.at[0] : project.footprints.groundFloor.x[0] - 0.6,
        l.z,
        -(l.at ? l.at[1] : project.footprints.groundFloor.n[0] + 2)
      ),
      align: 'right',
      group: explodeGroups[l.group],
      visible: () => state.mode === 'casa' && state.explode > 0.06 && houseGrow > 0.98 && levelVisible(),
    });
  }

  // Rótulos de los espacios: solo en la vista en planta de su nivel
  for (const r of model.rooms || []) {
    const lv = model.plan?.[r.level];
    if (!lv) continue;
    const area = roomArea(r);
    addLabel({
      text: r.name,
      extra: area ? `${area} m²` : r.note || '',
      className: `label3d--room${r.exterior ? ' label3d--room-ext' : ''}`,
      position: new THREE.Vector3(r.at[0], lv.floor + 0.05, -r.at[1]),
      visible: () => plan.active && !plan.busy && plan.level === r.level,
    });
  }

  function updateLabels() {
    if (!labelItems.length) return;
    for (const item of labelItems) {
      let show = item.visible();
      if (show) {
        v3.copy(item.position);
        if (item.group) v3.y += item.group.position.y;
        v3.project(camera);
        if (v3.z < -1 || v3.z > 1) show = false;
        else {
          const x = (v3.x * 0.5 + 0.5) * size.w;
          const y = (-v3.y * 0.5 + 0.5) * size.h;
          const tx = item.align === 'left' ? '0' : item.align === 'right' ? '-100%' : '-50%';
          item.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${tx}, -50%)`;
        }
      }
      if (show !== item.shown) {
        item.el.style.display = show ? '' : 'none';
        item.shown = show;
      }
    }
  }

  const _right = new THREE.Vector3();
  const _up = new THREE.Vector3();
  function updateCompass() {
    if (!compassNeedle) return;
    camera.updateMatrixWorld();
    const e = camera.matrixWorld.elements;
    _right.set(e[0], e[1], e[2]);
    _up.set(e[4], e[5], e[6]);
    // componente en pantalla del norte (−z del mundo)
    const angle = Math.atan2(-_right.z, -_up.z);
    compassNeedle.style.transform = `rotate(${THREE.MathUtils.radToDeg(angle).toFixed(1)}deg)`;
  }

  // ── Visibilidad ──
  function isOverheadHidden(info) {
    if (state.floor === 'pb') return info.level === 'pa' || info.level === 'cubierta' || (info.level === 'pb' && info.overhead);
    if (state.floor === 'pa') return info.level === 'cubierta' || (info.level === 'pa' && info.overhead);
    return false;
  }

  // Sincroniza la intensidad del volumen 3D de luz interior y el ajuste fino de la cámara de sombras:
  // en «Casa completa» ensamblada la oclusión interior es 100 % física; al separar capas, cortar en planta
  // o apagar muros/cubierta se atenúa para mantener legible la maqueta abierta.
  function syncDaylight() {
    const assembled =
      state.mode === 'casa' &&
      state.floor === 'casa' &&
      !plan.active &&
      state.layers.cubierta &&
      state.layers.muros;
    const growF = smoothstep(0.82, 0.99, houseGrow);
    const explodeF = 1 - smoothstep(0.0, 0.16, state.explode);
    daylight.uniforms.uDaylightStrength.value = assembled ? growF * explodeF : 0;

    const tightHouse = state.mode === 'casa' && state.explode < 0.05;
    if (configureShadowFrustum(tightHouse)) {
      sun.position.copy(activeShadowCenter).addScaledVector(_sunDir, activeSunDist);
      shadowsDirty = true;
    }
    syncLamps();
  }

  // Controla la emisión real de las luminarias interiores (PointLights + difusores emisivos individuales)
  let lastSunElev = 30;
  function isLampOn(unitId) {
    if (state.mode !== 'casa' || state.layers.iluminacion === false || plan.active || houseGrow <= 0.5) return false;
    return lampOverrides.has(unitId) ? lampOverrides.get(unitId) : state.lampsOn;
  }
  function syncLamps() {
    const dusk = smoothstep(16, -4, lastSunElev);
    const night = smoothstep(3.0, -5.0, lastSunElev);
    const growMul = smoothstep(0.5, 0.98, houseGrow);
    const baseMul = (0.58 + 0.92 * dusk) * growMul;
    let activeCount = 0;

    for (const item of lampLights) {
      const levelOk = state.floor === 'casa' || state.floor === item.level;
      const on = levelOk && isLampOn(item.unitId);
      if (on) activeCount++;
      item.light.intensity = on ? item.base * baseMul : 0;
    }
    for (const [unitId, emissives] of lampUnits) {
      const on = isLampOn(unitId);
      for (const { mat, kind } of emissives) {
        mat.emissiveIntensity = kind === 'bulb' ? (on ? 1.7 + 1.45 * dusk : 0.06) : on ? 0.68 + 0.82 * dusk : 0.0;
      }
    }
    const ratio = lampLights.length ? activeCount / lampLights.length : state.lampsOn ? 1 : 0;
    daylight.uniforms.uNightInterior.value = night * 0.24 * ratio;
  }

  // La casa «crece» desde la base de la maqueta: escala vertical anclada en el nivel inferior del terreno
  function setGrow(v) {
    houseGrow = v;
    const s = Math.max(v, 0.0001);
    projectRoot.scale.y = s;
    projectRoot.position.y = project.site.baseLevel * (1 - s);
    projectRoot.visible = v > 0.001;
    syncDaylight();
  }

  function applyVisibility() {
    const inHouse = state.mode === 'casa';
    projectRoot.visible = houseGrow > 0.001;
    for (const [name, group] of Object.entries(site.overlays)) group.visible = !inHouse && state.overlays[name];
    site.northArrow.visible = !inHouse && !isPortrait(); // en la casa y en móvil, la brújula del visor indica el norte
    for (const u of allUnits) {
      const info = u.userData.info;
      if (info.siteBase) {
        u.visible = !inHouse || state.layers.terreno;
        continue;
      }
      u.visible = state.layers[info.layer] && !isOverheadHidden(info);
      // en planta los árboles taparían la casa
      if (plan.active && treeIds.has(info.id)) u.visible = false;
    }
    const flat = plan.active && !plan.busy;
    const walking = walkCtrl?.active;
    for (const m of leafMeshes) m.visible = !flat && !walking;
    for (const m of walkOpenMeshes) m.visible = !walking;
    for (const r of mirrors) r.visible = !plan.active && state.mode === 'casa';
    avatar.group.visible = !!walking;
    syncDaylight();
    syncPlanSymbols();
    capsDirty = true;
    if (state.selected && !isShown(state.selected)) select(null);
    invalidate();
  }

  function isShown(obj) {
    for (let o = obj; o; o = o.parent) if (!o.visible) return false;
    return true;
  }

  // ── Selección ──
  const outlineMaterial = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.95, depthTest: false, clippingPlanes: cutPlanes });
  const outlineFurniture = new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.95, depthTest: false, clippingPlanes: [furniturePlane] });
  function setHighlight(unit, on) {
    const meshes = [];
    unit.traverse((o) => {
      if (o.isMesh && !o.isReflector) meshes.push(o);
    });
    for (const mesh of meshes) {
      if (on) {
        mesh.userData.baseMaterial = mesh.material;
        mesh.material = Array.isArray(mesh.material) ? mesh.material.map(highlightOf) : highlightOf(mesh.material);
        if (!unit.userData.info.siteBase) {
          const edges = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, 28), unit.userData.info.layer === 'mobiliario' ? outlineFurniture : outlineMaterial);
          edges.renderOrder = 10;
          edges.raycast = () => {};
          edges.userData.isOutline = true;
          mesh.add(edges);
        }
      } else {
        if (mesh.userData.baseMaterial) mesh.material = mesh.userData.baseMaterial;
        delete mesh.userData.baseMaterial;
        for (const child of [...mesh.children]) {
          if (child.userData.isOutline) {
            mesh.remove(child);
            child.geometry.dispose();
          }
        }
      }
    }
  }

  function infoOf(unit) {
    if (!unit) return null;
    const i = unit.userData.info;
    const layer = model.layers.find((l) => l.id === i.layer);
    return {
      id: i.id,
      name: i.name,
      level: i.levelLabel || model.levelNames[i.level] || i.level,
      layer: layer ? layer.name : i.layer,
      planLevel: model.plan?.[planLevelOf(i)] ? planLevelOf(i) : null,
    };
  }

  function select(unit) {
    if (state.selected === unit) return;
    if (state.selected) setHighlight(state.selected, false);
    state.selected = unit || null;
    if (state.selected) setHighlight(state.selected, true);
    capSelectionDirty = true;
    onSelect(infoOf(state.selected));
    invalidate();
  }

  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  function pickAt(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    raycaster.setFromCamera(ndc, camera);
    const candidates = pickables.filter((m) => isShown(m));
    if (cutPlane.constant < CUT_OFF) {
      // 1) muros, huecos y columnas atravesados por el corte (desde arriba solo se ve su sección)
      _level.constant = -cutPlane.constant;
      if (raycaster.ray.intersectPlane(_level, _cutHit)) {
        const x = _cutHit.x;
        const n = -_cutHit.z;
        for (const u of capUnits) {
          if (!isShown(u)) continue;
          const dz = explodeGroups[u.userData.info.explode]?.position.y || 0;
          const z = _cutHit.y - dz;
          if (u.userData.boxes.some((b) => x >= b[0] && x <= b[1] && n >= b[2] && n <= b[3] && z > b[4] && z < b[5])) return u;
        }
      }
      // 2) el primer impacto que no quede recortado
      for (const h of raycaster.intersectObjects(candidates, false)) {
        const m = Array.isArray(h.object.material) ? h.object.material[h.face?.materialIndex ?? 0] : h.object.material;
        if (m?.clippingPlanes?.some((pl) => pl.distanceToPoint(h.point) < 0)) continue;
        return h.object.userData.unit;
      }
      return null;
    }
    const hits = raycaster.intersectObjects(candidates, false);
    return hits.length ? hits[0].object.userData.unit : null;
  }
  const _level = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const _cutHit = new THREE.Vector3();

  // Distingue un clic o toque de un arrastre para girar
  const pointers = new Set();
  let down = null;
  canvas.addEventListener('pointerdown', (e) => {
    pointers.add(e.pointerId);
    if (pointers.size === 1) down = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), button: e.button, multi: false };
    else if (down) down.multi = true;
  });
  let lastTap = null;
  const endPointer = (e, cancelled) => {
    pointers.delete(e.pointerId);
    if (!cancelled && down && e.pointerId === down.id && !down.multi && down.button === 0 && state.mode === 'casa' && !plan.busy && !walkCtrl.active) {
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const tolerance = e.pointerType === 'touch' ? 10 : 5;
      const now = performance.now();
      if (moved <= tolerance && now - down.t < 650) {
        const unit = pickAt(e.clientX, e.clientY);
        const double = !!unit && !!lastTap && lastTap.unit === unit && now - lastTap.t < 380 && Math.hypot(e.clientX - lastTap.x, e.clientY - lastTap.y) < 20;
        lastTap = double ? null : { t: now, x: e.clientX, y: e.clientY, unit };
        select(unit);
        if (double && !plan.active) {
          const level = planLevelOf(unit.userData.info);
          if (level) enterPlan(level);
        }
      }
    }
    if (pointers.size === 0) down = null;
  };
  canvas.addEventListener('pointerup', (e) => endPointer(e, false));
  canvas.addEventListener('pointercancel', (e) => endPointer(e, true));

  // ── Encuadres ──
  function bounds() {
    const s = project.site;
    if (state.mode === 'terreno') {
      const topZ = Math.max(0.6, s.frontLevel, s.backLevel) + 0.6;
      return new THREE.Box3(new THREE.Vector3(-3.5, s.baseLevel, -s.depth - 1), new THREE.Vector3(s.width + (isPortrait() ? 3 : 5), topZ, 3));
    }
    const top = Math.max(project.levels.roofTop + (model.explode.cubierta || 0) * state.explode + 0.4, project.levels.roofTop + 0.4);
    if (project.modelBounds) {
      const mb = project.modelBounds;
      return new THREE.Box3(new THREE.Vector3(mb.x[0], mb.y0, -mb.n[1]), new THREE.Vector3(mb.x[1], top, -mb.n[0]));
    }
    const pb = project.footprints.groundFloor;
    const tr = project.terrace;
    const x0 = Math.max(0, pb.x[0] - 2.5);
    const x1 = Math.min(s.width, pb.x[1] + 2.5);
    const n0 = Math.max(0, pb.n[0] - 4);
    const n1 = Math.min(s.depth, Math.max(pb.n[1], tr ? tr.n[1] : pb.n[1]) + 3.5);
    const y0 = Math.min(s.frontLevel, s.backLevel, -1.6);
    return new THREE.Box3(new THREE.Vector3(x0, y0, -n1), new THREE.Vector3(x1, top, -n0));
  }

  function fitView(dir, box = bounds(), margin = 1.04) {
    const target = box.getCenter(new THREE.Vector3());
    if (state.mode === 'casa') target.y = Math.min(target.y, project.levels.groundFloor + 1.1 + (model.explode.cubierta || 0) * state.explode * 0.45);
    const tanV = Math.tan(deg(camera.fov) / 2);
    const tanH = tanV * camera.aspect;
    const forward = dir.clone().negate();
    const right = new THREE.Vector3().crossVectors(forward, camera.up);
    if (right.lengthSq() < 1e-8) right.set(1, 0, 0);
    right.normalize();
    const up = new THREE.Vector3().crossVectors(right, forward).normalize();
    let d = 0;
    const c = new THREE.Vector3();
    for (let i = 0; i < 8; i++) {
      c.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).sub(target);
      const depth = c.dot(dir);
      d = Math.max(d, depth + Math.abs(c.dot(right)) / tanH, depth + Math.abs(c.dot(up)) / tanV);
    }
    d *= margin;
    return { position: target.clone().addScaledVector(dir, d), target };
  }

  function presetCamera(name) {
    if (name === 'top') return fitView(new THREE.Vector3(0, 1, 0.0006).normalize(), bounds(), 1.03);
    if (name === 'iso') return fitView(direction(45, 35.264));
    const defaults = isPortrait()
      ? { ...VIEW_DEFAULTS_PORTRAIT, ...project.viewDefaultsPortrait }
      : { ...VIEW_DEFAULTS, ...project.viewDefaults };
    const d = defaults[state.mode];
    return fitView(direction(d.az, d.el));
  }

  // ── Animaciones ──
  let cameraTween = null;
  const tweens = new Set();

  function tweenCamera(to, duration = 900) {
    stopInertia();
    if (reducedMotion() || duration <= 0) {
      cameraTween = null;
      camera.position.copy(to.position);
      controls.target.copy(to.target);
      controls.update();
      persistCamera();
      invalidate();
      return;
    }
    const fromT = controls.target.clone();
    const fromS = new THREE.Spherical().setFromVector3(camera.position.clone().sub(fromT));
    const toS = new THREE.Spherical().setFromVector3(to.position.clone().sub(to.target));
    let dTheta = toS.theta - fromS.theta;
    while (dTheta > Math.PI) dTheta -= Math.PI * 2;
    while (dTheta < -Math.PI) dTheta += Math.PI * 2;
    cameraTween = {
      start: performance.now(),
      duration,
      fromT,
      toT: to.target.clone(),
      fromS,
      toS,
      dTheta,
      to: { position: to.position.clone(), target: to.target.clone() },
    };
    invalidate();
  }

  function stepCameraTween(now) {
    const tw = cameraTween;
    if (!tw) return false;
    const t = Math.min(Math.max((now - tw.start) / tw.duration, 0), 1);
    const e = easeInOut(t);
    const target = new THREE.Vector3().lerpVectors(tw.fromT, tw.toT, e);
    const s = new THREE.Spherical(
      Math.exp(Math.log(tw.fromS.radius) + (Math.log(tw.toS.radius) - Math.log(tw.fromS.radius)) * e),
      tw.fromS.phi + (tw.toS.phi - tw.fromS.phi) * e,
      tw.fromS.theta + tw.dTheta * e
    );
    camera.position.setFromSpherical(s).add(target);
    controls.target.copy(target);
    camera.lookAt(target);
    if (t >= 1) {
      cameraTween = null;
      controls.update();
      persistCamera();
      return false;
    }
    return true;
  }

  function animate(duration, update, done) {
    if (reducedMotion() || duration <= 0) {
      update(1);
      done?.();
      invalidate();
      return;
    }
    const tw = { start: performance.now(), duration, update, done };
    tweens.add(tw);
    invalidate();
    return tw;
  }

  controls.addEventListener('start', () => {
    cameraTween = null;
  });

  // Guarda la cámara de la vista actual (si hay una transición en curso, su destino)
  function persistCamera() {
    if (plan.active || walkCtrl.active) return; // la cámara cenital o de recorrido 1ª persona no sobrescribe la órbita
    const cam = cameraTween ? cameraTween.to : currentCamera();
    cameras[state.mode] = { position: cam.position.clone(), target: cam.target.clone() };
    saveCamera(state.mode, cameras[state.mode]);
  }

  // ── Bucle de render bajo demanda ──
  let frame = 0;
  let cameraDirty = false;
  // Las sombras dependen de la luz y del modelo, no de la cámara: girar o acercar no las recalcula
  let shadowsDirty = true;
  function invalidate(shadows = true) {
    if (shadows) shadowsDirty = true;
    if (!active || frame) return;
    frame = requestAnimationFrame(render);
  }
  controls.addEventListener('change', () => {
    cameraDirty = true;
    invalidate(false);
  });

  // ── Sol: posición real en el sitio para la fecha y la hora elegidas ──
  const geo = project.geo || { lat: 18.88, lon: -99.18, utcOffset: -6 };
  const SUN_COLOR = { high: new THREE.Color('#fff7eb'), low: new THREE.Color('#ffb26b') };
  const SKY = { day: new THREE.Color('#f4f8ff'), dusk: new THREE.Color('#edd1b4'), night: new THREE.Color('#4c5c78') };
  const GROUND = { day: new THREE.Color('#b6b2a6'), night: new THREE.Color('#252a34') };
  const BACKGROUND = { day: new THREE.Color(clearColor), dusk: new THREE.Color('#e3ddd8'), night: new THREE.Color('#1e2636') };
  const WINDOW_GLOW = new THREE.Color('#ffc477');
  const _bg = new THREE.Color();

  function applySun(spec) {
    const p = sunPosition(geo, spec.season, spec.minutes);
    const e = p.elevation;
    lastSunElev = e;
    const sky = smoothstep(-9, 5, e); // crepúsculo → cielo claro (luz difusa)
    const high = smoothstep(5, 32, e); // sol bajo → pleno día
    const direct = smoothstep(0.6, 5.0, e); // corte físico sobre el horizonte: nunca entra sol desde abajo del piso
    const warm = 1 - high; // tono cálido con el sol bajo
    _sunDir.set(p.east, Math.max(p.up, 0.045), -p.north).normalize();
    sun.position.copy(activeShadowCenter).addScaledVector(_sunDir, activeSunDist);
    sun.target.position.copy(activeShadowCenter);
    sun.color.copy(SUN_COLOR.high).lerp(SUN_COLOR.low, warm);
    // la luz sigue proyectando sombras de noche (con intensidad cero): cambiar castShadow recompilaría los materiales
    sun.intensity = 3.25 * direct * (0.68 + 0.32 * high);
    hemi.intensity = 0.16 + 0.44 * sky + 0.36 * high;
    hemi.color.copy(SKY.night).lerp(SKY.dusk, sky).lerp(SKY.day, high);
    hemi.groundColor.copy(GROUND.night).lerp(GROUND.day, sky);
    scene.environmentIntensity = 0.08 + 0.12 * sky + 0.14 * high;
    if (!transparent) {
      _bg.copy(BACKGROUND.night).lerp(BACKGROUND.dusk, sky).lerp(BACKGROUND.day, high);
      renderer.setClearColor(_bg, 1);
    }
    // Actualiza uniformes del motor volumétrico 3D y lámparas interiores
    const night = smoothstep(2.5, -5.0, e);
    daylight.uniforms.uSunEast.value = p.east;
    daylight.uniforms.uSunDirect.value = direct;
    daylight.uniforms.uSunBounceColor.value.copy(sun.color);
    syncDaylight();
    // de noche las ventanas reflejan la calidez interior cuando hay lámparas encendidas
    const walking = !!walkCtrl?.active;
    const glowFactor = state.lampsOn && state.layers.iluminacion !== false ? 1 : 0.15;
    for (const m of [materials.cristal, materials.cristalEsmerilado]) {
      m.emissive.copy(WINDOW_GLOW);
      m.emissiveIntensity = (walking ? 0.25 : 1.25) * night * glowFactor;
    }
    materials.cristal.opacity = walking ? 0.22 : 0.24 + 0.38 * night;
    for (const [src, copy] of furnitureMaterials) {
      if (src !== materials.cristal && src !== materials.cristalEsmerilado) continue;
      copy.emissive.copy(src.emissive);
      copy.emissiveIntensity = src.emissiveIntensity;
      copy.opacity = src.opacity;
    }
    // la sombra sobre la mesa depende de que haya sol directo (ShadowMaterial no lee la intensidad de la luz)
    materials.sombra.opacity = 0.2 * direct;
    invalidate();
  }

  // Recorrido del día: animación continua o, con movimiento reducido, un paso por hora
  let sunPlay = null;
  let sunTimer = 0;
  const SUN_SPEED = (SUN_RANGE.end - SUN_RANGE.start) / 24000; // el día completo en unos 24 s
  const sunPlaying = () => !!(sunPlay || sunTimer);
  function emitSun() {
    const p = sunPosition(geo, state.sun.season, state.sun.minutes);
    onSun({ season: state.sun.season, minutes: state.sun.minutes, playing: sunPlaying(), elevation: p.elevation, azimuth: p.azimuth });
  }
  function stepSun(now) {
    if (!sunPlay) return false;
    const dt = Math.min(Math.max(now - sunPlay.last, 0), 250);
    sunPlay.last = now;
    state.sun.minutes = Math.min(state.sun.minutes + dt * SUN_SPEED, SUN_RANGE.end);
    if (state.sun.minutes >= SUN_RANGE.end) {
      sunPlay = null;
      saveState();
    }
    applySun(state.sun);
    emitSun();
    return !!sunPlay;
  }
  function playSun(on) {
    const was = sunPlaying();
    clearInterval(sunTimer);
    sunTimer = 0;
    sunPlay = null;
    if (!on || state.mode !== 'casa') {
      if (was) {
        saveState();
        emitSun();
      }
      return;
    }
    // al llegar al final, vuelve a empezar desde el alba
    if (state.sun.minutes >= SUN_RANGE.end - 1) state.sun.minutes = SUN_RANGE.start;
    if (reducedMotion()) {
      sunTimer = setInterval(() => {
        const next = Math.floor(state.sun.minutes / 60 + 1) * 60;
        if (next > SUN_RANGE.end) {
          playSun(false);
          return;
        }
        state.sun.minutes = next;
        applySun(state.sun);
        emitSun();
      }, 1100);
    } else sunPlay = { last: performance.now() };
    applySun(state.sun);
    emitSun();
  }

  let lastRenderTime = 0;
  let inViewport = true;

  // Si el equipo no alcanza a dibujar con soltura, baja la nitidez por pasos en lugar de trabarse
  let quality = 1;
  let rippleTimer = 0;
  let walkFrame = false;
  let chained = false; // el cuadro anterior pidió este (animación continua)
  const pace = { frames: 0, time: 0 };
  let walked = 0; // cuadros seguidos en los que se caminó o se miró
  function watchPace(now) {
    const gap = lastRenderTime ? (now - lastRenderTime) / 1000 : 0;
    if (pixelRatio || quality <= 0.6 || !gap || gap > 0.3 || !(chained || walked > 1)) return;
    pace.frames += 1;
    pace.time += gap;
    if (pace.frames < 40 && !(pace.frames >= 8 && pace.time > 0.6)) return;
    const mean = pace.time / pace.frames;
    pace.frames = 0;
    pace.time = 0;
    if (mean > 0.036) {
      quality = Math.max(0.6, quality - 0.2);
      resize(size.w, size.h);
    }
  }
  const onVisibilityChange = () => {
    if (document.hidden) {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      lastRenderTime = 0;
    } else if (active && inViewport) {
      invalidate(false);
    }
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  function render(now = performance.now()) {
    frame = 0;
    if (!active || document.hidden) return;
    watchPace(now);
    walked = walkFrame ? walked + 1 : 0;
    walkFrame = false;
    const dt = lastRenderTime ? Math.min((now - lastRenderTime) / 1000, 0.08) : 0.016;
    lastRenderTime = now;
    let busy = stepCameraTween(now);
    let ripples = false;
    if (tweens.size) shadowsDirty = true;
    busy = stepSun(now) || busy;
    if (waterUniforms && state.mode === 'casa' && !plan.active && inViewport && !reducedMotion()) {
      waterUniforms.uWaterTime.value += dt;
      if (waterUniforms.uRippleAge.value < 5) waterUniforms.uRippleAge.value += dt;
      ripples = hasWater;
    }
    if (avatar.waving) busy = true;
    for (const tw of [...tweens]) {
      const t = Math.min(Math.max((now - tw.start) / tw.duration, 0), 1);
      tw.update(t);
      if (t >= 1) {
        tweens.delete(tw);
        tw.done?.();
      } else busy = true;
    }
    const moved = cameraTween || plan.busy || walkCtrl.active ? false : controls.update();
    if (plan.active && !plan.busy) fitDepthRange(camera.position.distanceTo(controls.target));
    if (shadowsDirty) {
      renderer.shadowMap.needsUpdate = true;
      shadowsDirty = false;
    }
    const mirrorsAllowed = !plan.active && state.mode === 'casa' && houseGrow >= 0.92;
    if (mirrors.length) {
      if (mirrorsAllowed) {
        camera.updateMatrixWorld();
        _projScreenMatrix.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
        _frustum.setFromProjectionMatrix(_projScreenMatrix);
      }
      // cada espejo dibuja la casa otra vez: en celulares solo refleja de cerca
      const maxMirrorDist = isCoarsePointer ? 6.5 : walkCtrl.active ? 18 : 13;
      for (const ref of mirrors) {
        if (!mirrorsAllowed) {
          ref.visible = false;
        } else {
          ref.getWorldPosition(_mirrorPos);
          _mirrorSphere.set(_mirrorPos, ref.userData.mirrorRadius || 1.5);
          ref.visible = camera.position.distanceTo(_mirrorPos) <= maxMirrorDist && _frustum.intersectsSphere(_mirrorSphere);
        }
      }
    }
    renderer.render(scene, camera);
    if (cutPlane.constant < CUT_OFF) renderCaps();
    updateLabels();
    updateCompass();
    if (ripples && !isCoarsePointer) busy = true;
    chained = !!(busy || moved || cameraTween);
    // en celulares el agua se mueve a 15 cuadros por segundo cuando nada más cambia: cuida la batería
    if (!chained && ripples && !rippleTimer) {
      rippleTimer = window.setTimeout(() => {
        rippleTimer = 0;
        invalidate(false);
      }, 66);
    }
    if (chained) invalidate(false);
    else if (cameraDirty) {
      // la cámara se detuvo (incluida la inercia): se guarda para la sesión
      cameraDirty = false;
      persistCamera();
    }
  }

  // ── Vista en planta ──
  // La cámara sube hasta quedar cenital, el plano de corte baja hasta 1.20 m sobre el piso y el campo
  // visual se cierra (35° → 4°) mientras la cámara se aleja: el modelo se aplana casi como un plano.
  const BASE_FOV = 35;
  const PLAN_FOV = 4;
  const TOP_PHI = 0.0006; // casi cenital, con el norte arriba en pantalla
  let planTween = null;
  const modelTopAt = (explode) => project.levels.roofTop + (model.explode.cubierta || 0) * explode + 0.25;

  function setCut(y, ceiling = -Infinity) {
    cutPlane.constant = y;
    furniturePlane.constant = y >= CUT_OFF ? CUT_OFF : Math.max(y, ceiling);
    invalidate();
  }

  // Encuadre de una planta: centro del área de la planta y distancia equivalente con 35° de campo visual
  function planFit(level) {
    const p = model.plan[level];
    const target = new THREE.Vector3((p.box.x[0] + p.box.x[1]) / 2, p.floor, -(p.box.n[0] + p.box.n[1]) / 2);
    const margin = 1.16;
    const h = Math.max((p.box.n[1] - p.box.n[0]) * margin, ((p.box.x[1] - p.box.x[0]) * margin) / camera.aspect);
    return { target, radius: h / (2 * Math.tan(deg(BASE_FOV) / 2)) };
  }

  // Ajusta los planos cercano y lejano a la distancia: con el campo visual cerrado la cámara está lejos
  function fitDepthRange(r) {
    const near = Math.max(0.1, r - 60);
    const far = Math.max(600, r + 90);
    if (Math.abs(camera.near - near) > 0.5 || Math.abs(camera.far - far) > 0.5) {
      camera.near = near;
      camera.far = far;
      camera.updateProjectionMatrix();
    }
  }

  // Coloca la cámara con un radio expresado para 35°: al cerrar el campo visual se aleja en proporción
  const _sph = new THREE.Spherical();
  function placeCamera(target, radius35, phi, theta, fov) {
    const r = radius35 * (Math.tan(deg(BASE_FOV) / 2) / Math.tan(deg(fov) / 2));
    _sph.set(r, phi, theta);
    camera.position.setFromSpherical(_sph).add(target);
    controls.target.copy(target);
    camera.fov = fov;
    camera.near = Math.max(0.1, r - 60);
    camera.far = Math.max(600, r + 90);
    camera.updateProjectionMatrix();
    camera.lookAt(target);
  }
  const radius35 = () => camera.position.distanceTo(controls.target) * (Math.tan(deg(camera.fov) / 2) / Math.tan(deg(BASE_FOV) / 2));
  const shortAngle = (a) => {
    while (a > Math.PI) a -= Math.PI * 2;
    while (a < -Math.PI) a += Math.PI * 2;
    return a;
  };
  const logLerp = (a, b, t) => Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * t);

  // En planta: arrastrar desplaza (no gira) y el acercamiento cubre de ~3 m a ~60 m de alto visible
  const controlDefaults = { left: controls.mouseButtons.LEFT, one: controls.touches.ONE, min: controls.minDistance, max: controls.maxDistance };
  function planControls(on) {
    controls.enableRotate = !on;
    controls.mouseButtons.LEFT = on ? THREE.MOUSE.PAN : controlDefaults.left;
    controls.touches.ONE = on ? THREE.TOUCH.PAN : controlDefaults.one;
    controls.minDistance = on ? 40 : controlDefaults.min;
    controls.maxDistance = on ? 900 : controlDefaults.max;
  }

  function emitPlan() {
    const lv = plan.level ? model.plan[plan.level] : null;
    onPlan({
      active: plan.active,
      busy: plan.busy,
      level: plan.level,
      name: lv?.name ?? null,
      floor: lv?.floor ?? null,
      cutHeight: lv ? lv.cut - lv.floor : null,
      area: lv?.area ?? null,
      // lo mismo que dicen los rótulos, para quien no los ve
      rooms: (model.rooms || []).filter((r) => r.level === plan.level).map((r) => {
        const area = roomArea(r);
        return area ? `${r.name}, ${area} m²` : r.note ? `${r.name}, ${r.note}` : r.name;
      }),
    });
  }

  // Símbolos de planta sobre el piso: puertas abiertas con su arco y cristales de las ventanas cortadas
  const symbolMaterial = new THREE.LineBasicMaterial({ color: '#252d3a' });
  const symbolLight = new THREE.LineBasicMaterial({ color: '#7e8896' }); // lo que queda sobre el corte
  const planSymbols = {};
  for (const level of Object.keys(model.plan || {})) {
    const lv = model.plan[level];
    const pts = [];
    const light = [];
    const seg = (a, b, y, list = pts) => list.push(a[0], y, -a[1], b[0], y, -b[1]);
    const yFloor = lv.floor + 0.035;
    const yCut = lv.cut - 0.02;
    for (const w of model.walls) {
      if (w.level !== level) continue;
      const [x0, x1, n0, n1] = w.rect;
      const alongX = x1 - x0 >= n1 - n0;
      const mid = alongX ? (n0 + n1) / 2 : (x0 + x1) / 2;
      const P = (s) => (alongX ? [s, mid] : [mid, s]);
      for (const op of w.openings || []) {
        const sw = doorSwing(w, op);
        if (sw) {
          seg(sw.hinge, sw.leafEnd, yFloor);
          for (let i = 1; i < sw.arc.length; i++) seg(sw.arc[i - 1], sw.arc[i], yFloor);
        } else if ((op.kind === 'window' || op.kind === 'slider') && op.z[0] < lv.cut && op.z[1] > lv.cut) {
          seg(P(op.span[0]), P(op.span[1]), yCut);
        }
      }
    }
    // escalera: los peldaños sobre el corte se dibujan en tono claro, con la línea de corte y la flecha de subida
    const st = model.stair;
    if (st?.level === level) {
      const r = (st.z[1] - st.z[0]) / st.risers;
      const nEnd = st.n0 + (st.risers - 1) * st.going;
      const cutN = st.n0 + ((lv.cut - st.z[0]) / r) * st.going;
      const y = lv.floor + 0.035;
      const [xa, xb] = st.x;
      for (let i = 1; i < st.risers; i++) {
        const n = st.n0 + i * st.going;
        if (n > cutN) seg([xa, n], [xb, n], y, light);
      }
      seg([xa, cutN], [xa, nEnd], y, light);
      seg([xb, cutN], [xb, nEnd], y, light);
      seg([xa, nEnd], [xb, nEnd], y, light);
      // corte en zigzag, como en el plano
      const zz = [[xa, cutN - 0.12], [xa + (xb - xa) * 0.42, cutN - 0.12], [xa + (xb - xa) * 0.5, cutN + 0.08], [xa + (xb - xa) * 0.58, cutN - 0.12], [xb, cutN - 0.12]];
      for (let i = 1; i < zz.length; i++) seg(zz[i - 1], zz[i], lv.cut - 0.02);
      // línea de huella con flecha hacia arriba de la escalera
      const xm = xa + 0.27;
      seg([xm, st.n0 + 0.1], [xm, nEnd - 0.15], y, light);
      seg([xm, nEnd - 0.15], [xm - 0.12, nEnd - 0.4], y, light);
      seg([xm, nEnd - 0.15], [xm + 0.12, nEnd - 0.4], y, light);
    }
    const lines = new THREE.Group();
    lines.name = `simbolos:${level}`;
    lines.visible = false;
    for (const [list, material] of [[pts, symbolMaterial], [light, symbolLight]]) {
      if (!list.length) continue;
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(list, 3));
      const ls = new THREE.LineSegments(g, material);
      ls.raycast = () => {};
      lines.add(ls);
    }
    planSymbols[level] = lines;
    scene.add(lines);
  }
  function syncPlanSymbols() {
    const flat = plan.active && !plan.busy;
    for (const [level, lines] of Object.entries(planSymbols)) lines.visible = flat && plan.level === level;
  }

  // ── Tapas del corte (búfer de esténcil) ──
  // Cada sólido cortado deja un conteo distinto de cero (caras traseras menos delanteras) dentro de su
  // sección; un plano oscuro a la altura del corte se pinta solo ahí: muros y columnas se ven macizos.
  const capScene = new THREE.Scene();
  const capRoot = new THREE.Group();
  capScene.add(capRoot);
  const capGroups = {};
  for (const key of Object.keys(explodeGroups)) {
    capGroups[key] = new THREE.Group();
    capRoot.add(capGroups[key]);
  }
  const stencilBase = { depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, clippingPlanes: cutPlanes };
  const stencilBack = new THREE.MeshBasicMaterial({ ...stencilBase, side: THREE.BackSide, stencilFail: THREE.IncrementWrapStencilOp, stencilZFail: THREE.IncrementWrapStencilOp, stencilZPass: THREE.IncrementWrapStencilOp });
  const stencilFront = new THREE.MeshBasicMaterial({ ...stencilBase, side: THREE.FrontSide, stencilFail: THREE.DecrementWrapStencilOp, stencilZFail: THREE.DecrementWrapStencilOp, stencilZPass: THREE.DecrementWrapStencilOp });
  const capOps = { stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp };
  const capGeometry = new THREE.PlaneGeometry(140, 140).rotateX(-Math.PI / 2);
  const capPlane = new THREE.Mesh(capGeometry, new THREE.MeshBasicMaterial({ color: '#252d3a', ...capOps }));
  const capPlaneSelected = new THREE.Mesh(capGeometry, new THREE.MeshBasicMaterial({ color: ACCENT, ...capOps }));
  capPlane.renderOrder = 2;
  capPlaneSelected.renderOrder = 4; // la pieza seleccionada se rellena después con el color de acento
  for (const m of [capPlane, capPlaneSelected]) {
    m.position.copy(center);
    m.frustumCulled = false;
    capScene.add(m);
  }
  const capUnits = houseUnits.filter((u) => {
    const i = u.userData.info;
    return u.userData.boxes && (i.layer === 'muros' || i.layer === 'aberturas' || (i.layer === 'estructura' && i.vertical));
  });
  const capUnitSet = new Set(capUnits);
  let capsDirty = true;
  let capSelectionDirty = true;
  let capSelectionMeshes = [];

  function mergePositions(geometries) {
    let length = 0;
    const arrays = geometries.map((g) => {
      const a = (g.index ? g.toNonIndexed() : g).getAttribute('position').array;
      length += a.length;
      return a;
    });
    const out = new Float32Array(length);
    let o = 0;
    for (const a of arrays) {
      out.set(a, o);
      o += a.length;
    }
    const merged = new THREE.BufferGeometry();
    merged.setAttribute('position', new THREE.BufferAttribute(out, 3));
    return merged;
  }
  // geometrías que se tapan: lo opaco de muros, marcos y columnas (sin cristales ni hojas de puertas)
  function capGeometriesOf(unit) {
    const list = [];
    for (const mesh of unit.children) {
      if (!mesh.isMesh || !mesh.visible) continue;
      const role = mesh.userData.role;
      const mat = mesh.userData.baseMaterial || mesh.material;
      if (role === 'glass' || role === 'leaf' || mat.transparent) continue;
      list.push(mesh.geometry);
    }
    return list;
  }
  function stencilPair(geometry, order) {
    return [stencilBack, stencilFront].map((material) => {
      const m = new THREE.Mesh(geometry, material);
      m.renderOrder = order;
      m.frustumCulled = false;
      return m;
    });
  }
  function clearCapSelection() {
    for (const m of capSelectionMeshes) {
      m.parent?.remove(m);
      m.geometry.dispose();
    }
    capSelectionMeshes = [];
  }
  function rebuildCaps() {
    capsDirty = false;
    clearCapSelection();
    for (const g of Object.values(capGroups)) {
      for (const child of [...g.children]) {
        g.remove(child);
        child.geometry.dispose();
      }
    }
    const lists = {};
    for (const u of capUnits) {
      if (!isShown(u)) continue;
      (lists[u.userData.info.explode] ||= []).push(...capGeometriesOf(u));
    }
    for (const [key, list] of Object.entries(lists)) {
      if (list.length && capGroups[key]) capGroups[key].add(...stencilPair(mergePositions(list), 1));
    }
    capSelectionDirty = true;
  }
  function rebuildCapSelection() {
    capSelectionDirty = false;
    clearCapSelection();
    const u = state.selected;
    if (u && capUnitSet.has(u) && isShown(u)) {
      const list = capGeometriesOf(u);
      if (list.length) {
        capSelectionMeshes = stencilPair(mergePositions(list), 3);
        capGroups[u.userData.info.explode]?.add(...capSelectionMeshes);
      }
    }
    capPlaneSelected.visible = capSelectionMeshes.length > 0;
  }
  function renderCaps() {
    if (capsDirty) rebuildCaps();
    if (capSelectionDirty) rebuildCapSelection();
    capRoot.position.copy(projectRoot.position);
    capRoot.scale.copy(projectRoot.scale);
    capRoot.visible = projectRoot.visible;
    for (const [key, g] of Object.entries(capGroups)) g.position.y = explodeGroups[key].position.y;
    capPlane.position.y = cutPlane.constant;
    capPlaneSelected.position.y = cutPlane.constant;
    const autoClear = renderer.autoClear;
    renderer.autoClear = false;
    renderer.render(capScene, camera);
    renderer.autoClear = autoClear;
  }

  // ── Transiciones ──
  function enterPlan(level, { animate: anim = true } = {}) {
    if (!model.plan?.[level] || state.mode !== 'casa' || houseGrow < 0.98) return false;
    if (plan.active) {
      if (!plan.busy && plan.level !== level) setPlanLevel(level, { animate: anim });
      return true;
    }
    cameraTween = null;
    stopInertia();
    const lv = model.plan[level];
    plan.saved = { floor: state.floor, explode: state.explode, camera: currentCamera() };
    plan.active = true;
    plan.busy = true;
    plan.level = level;
    controls.enabled = false;
    applyVisibility();
    emitPlan();
    const fit = planFit(level);
    const fromT = controls.target.clone();
    const fromS = new THREE.Spherical().setFromVector3(camera.position.clone().sub(fromT));
    const fromR = radius35();
    const dTheta = shortAngle(0 - fromS.theta);
    const fromExplode = state.explode;
    const fromCut = modelTopAt(fromExplode);
    const target = new THREE.Vector3();
    planTween = animate(
      anim ? 2100 : 0,
      (t) => {
        const a = easeInOut(clamp01(t / 0.6)); // la cámara sube hasta quedar cenital
        const c = easeInOut(clamp01((t - 0.06) / 0.62)); // el corte baja desde la cubierta
        const x = easeInOut(clamp01(t / 0.45)); // las capas separadas se juntan
        const f = easeInOut(clamp01((t - 0.56) / 0.44)); // el campo visual se cierra: se aplana
        setExplode(fromExplode * (1 - x), { adjustCamera: false });
        setCut(fromCut + (lv.cut - fromCut) * c, lv.ceiling);
        target.lerpVectors(fromT, fit.target, a);
        placeCamera(target, logLerp(fromR, fit.radius, a), fromS.phi + (TOP_PHI - fromS.phi) * a, fromS.theta + dTheta * a, BASE_FOV + (PLAN_FOV - BASE_FOV) * f);
      },
      () => {
        planTween = null;
        plan.busy = false;
        state.floor = level;
        planControls(true);
        controls.enabled = true;
        applyVisibility();
        emitState();
        emitPlan();
      }
    );
    return true;
  }

  function setPlanLevel(level, { animate: anim = true } = {}) {
    if (!plan.active || plan.busy || plan.level === level || !model.plan?.[level]) return;
    const from = model.plan[plan.level];
    const to = model.plan[level];
    cameraTween = null;
    stopInertia();
    plan.busy = true;
    plan.level = level;
    controls.enabled = false;
    // al subir, la planta alta aparece ya cortada mientras el plano asciende
    if (to.floor > from.floor) state.floor = level;
    applyVisibility();
    emitPlan();
    const fromT = controls.target.clone();
    const fromR = radius35();
    const fov = camera.fov;
    const fit = planFit(level);
    const fromCut = cutPlane.constant;
    const target = new THREE.Vector3();
    planTween = animate(
      anim ? 1200 : 0,
      (t) => {
        const e = easeInOut(t);
        setCut(fromCut + (to.cut - fromCut) * e, to.ceiling);
        target.lerpVectors(fromT, fit.target, e);
        placeCamera(target, logLerp(fromR, fit.radius, e), TOP_PHI, 0, fov);
      },
      () => {
        planTween = null;
        plan.busy = false;
        state.floor = level;
        controls.enabled = true;
        applyVisibility();
        emitState();
        emitPlan();
      }
    );
  }

  function exitPlan({ animate: anim = true } = {}) {
    if (!plan.active) return;
    if (planTween) tweens.delete(planTween);
    planTween = null;
    cameraTween = null;
    stopInertia();
    const saved = plan.saved || { floor: 'casa', explode: 0, camera: null };
    const lv = model.plan[plan.level];
    plan.busy = true;
    controls.enabled = false;
    planControls(false);
    // la casa vuelve completa pero recortada: el plano sube y la reconstruye de abajo hacia arriba
    state.floor = saved.floor;
    applyVisibility();
    emitPlan();
    const toCam = saved.camera || { position: camera.position.clone(), target: controls.target.clone() };
    const toS = new THREE.Spherical().setFromVector3(toCam.position.clone().sub(toCam.target));
    const fromT = controls.target.clone();
    const fromR = radius35();
    const fromFov = camera.fov;
    const fromCut = cutPlane.constant;
    const toCut = modelTopAt(saved.explode);
    const fromExplode = state.explode;
    const dTheta = shortAngle(toS.theta);
    const target = new THREE.Vector3();
    planTween = animate(
      anim ? 1800 : 0,
      (t) => {
        const f = easeInOut(clamp01(t / 0.38)); // el campo visual se abre: vuelve la perspectiva
        const a = easeInOut(clamp01((t - 0.3) / 0.7)); // la cámara regresa a su vista
        const c = easeInOut(clamp01((t - 0.22) / 0.62)); // el corte sube
        const x = easeInOut(clamp01((t - 0.45) / 0.55)); // las capas recuperan su separación
        setCut(fromCut + (toCut - fromCut) * c, lv.ceiling);
        setExplode(fromExplode + (saved.explode - fromExplode) * x, { adjustCamera: false });
        target.lerpVectors(fromT, toCam.target, a);
        placeCamera(target, logLerp(fromR, toS.radius, a), TOP_PHI + (toS.phi - TOP_PHI) * a, dTheta * a, fromFov + (BASE_FOV - fromFov) * f);
      },
      () => {
        planTween = null;
        setCut(CUT_OFF);
        plan.active = false;
        plan.busy = false;
        plan.level = null;
        plan.saved = null;
        camera.fov = BASE_FOV;
        camera.near = 0.1;
        camera.far = 600;
        camera.updateProjectionMatrix();
        controls.enabled = true;
        controls.update();
        applyVisibility();
        persistCamera();
        emitState();
        emitPlan();
      }
    );
  }
  // ── Recorrido en primera persona estilo videojuego ──
  let walkSaved = null;
  const walkCtrl = createWalkController({
    project,
    canvas,
    camera,
    reducedMotion,
    onStatus: (w) => onWalk(w),
    onFrame: () => {
      walkFrame = true;
      invalidate(false);
    },
    onAvatar: (pose) => {
      avatar.update(pose);
      return avatar.waving;
    },
    isLampOn: (id) => isLampOn(id),
    onInteract: (target) => {
      if (target.type === 'lamp') {
        const next = !isLampOn(target.id);
        lampOverrides.set(target.id, next);
        syncLamps();
        invalidate(false);
        return { on: next };
      }
      if (target.type === 'mirror') {
        avatar.triggerWave();
        invalidate(false);
      }
      if (target.type === 'water' && waterUniforms && target.hitPos) {
        waterUniforms.uRippleOrigin.value.set(target.hitPos[0], -target.hitPos[1]);
        waterUniforms.uRippleAge.value = 0;
        invalidate(false);
      }
      return null;
    },
  });

  // En vertical (celular) el campo visual se abre para no sentir que se mira por un tubo
  function walkFov() {
    const aspect = size.w / size.h;
    if (aspect >= 1.2) return 64;
    const wide = (2 * Math.atan(Math.tan(deg(27)) / aspect) * 180) / Math.PI;
    return Math.min(84, Math.max(64, wide));
  }

  function enterWalk(spawnId) {
    if (state.mode !== 'casa' || houseGrow < 0.98) return false;
    if (walkCtrl.active) {
      if (spawnId) walkCtrl.teleport(spawnId);
      return true;
    }
    if (plan.active) exitPlan({ animate: false });
    cameraTween = null;
    stopInertia();
    select(null);
    walkSaved = {
      floor: state.floor,
      explode: state.explode,
      layers: { ...state.layers },
      camera: currentCamera(),
    };
    state.floor = 'casa';
    for (const id of Object.keys(state.layers)) state.layers[id] = true;
    setExplode(0, { adjustCamera: false });
    controls.enabled = false;
    camera.fov = walkFov();
    camera.near = 0.08;
    camera.far = 400;
    camera.updateProjectionMatrix();
    walkCtrl.enter(spawnId);
    applySun(state.sun);
    applyVisibility();
    emitState();
    return true;
  }

  function exitWalk() {
    if (!walkCtrl.active) return;
    walkCtrl.exit();
    camera.fov = BASE_FOV;
    camera.near = 0.1;
    camera.far = 600;
    camera.updateProjectionMatrix();
    if (walkSaved) {
      state.floor = walkSaved.floor;
      Object.assign(state.layers, walkSaved.layers);
      setExplode(walkSaved.explode, { adjustCamera: false });
      camera.position.copy(walkSaved.camera.position);
      controls.target.copy(walkSaved.camera.target);
      walkSaved = null;
    }
    controls.enabled = true;
    controls.update();
    applySun(state.sun);
    applyVisibility();
    emitState();
  }

  // ── Tamaño y resolución ──
  function resize(w, h) {
    if (!w || !h) return;
    size = { w, h };
    let dpr = Math.min(window.devicePixelRatio || 1, pixelRatioCap);
    const budget = 3.4e6; // píxeles máximos por cuadro
    if (w * h * dpr * dpr > budget) dpr = Math.max(1, Math.sqrt(budget / (w * h)));
    if (pixelRatio) dpr = pixelRatio;
    else dpr = Math.max(0.75, dpr * quality);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    if (walkCtrl.active) camera.fov = walkFov();
    camera.updateProjectionMatrix();
    applyVisibility();
    invalidate();
  }
  const ro = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    resize(Math.round(width), Math.round(height));
  });
  ro.observe(container);
  resize(container.clientWidth, container.clientHeight);
  for (const [key, g] of Object.entries(explodeGroups)) g.position.y = (model.explode[key] || 0) * state.explode;
  applySun(DEFAULT_SUN);

  // ── API pública ──
  function emitState() {
    saveState();
    onState({
      mode: state.mode,
      overlays: { ...state.overlays },
      layers: { ...state.layers },
      floor: state.floor,
      explode: state.explode,
      lampsOn: state.lampsOn,
    });
  }

  function setExplode(t, { adjustCamera = true } = {}) {
    t = Math.min(Math.max(t, 0), 1);
    const prev = state.explode;
    state.explode = t;
    for (const [key, g] of Object.entries(explodeGroups)) g.position.y = (model.explode[key] || 0) * t;
    syncDaylight();
    if (adjustCamera && state.mode === 'casa' && !cameraTween && t !== prev) {
      // conserva el encuadre relativo mientras el modelo crece en altura
      const dir = camera.position.clone().sub(controls.target).normalize();
      const a = fitAt(prev, dir);
      const b = fitAt(t, dir);
      const dist = camera.position.distanceTo(controls.target) * (b.distance / a.distance);
      controls.target.add(b.target.sub(a.target));
      camera.position.copy(controls.target).addScaledVector(dir, dist);
      controls.update();
    }
    invalidate();
  }

  function fitAt(t, dir) {
    const saved = state.explode;
    state.explode = t;
    const f = fitView(dir);
    state.explode = saved;
    return { target: f.target, distance: f.position.distanceTo(f.target) };
  }

  let growTween = null;
  function growHouse(show, { duration = show ? 1000 : 450, onDone } = {}) {
    if (growTween) tweens.delete(growTween);
    growTween = null;
    const from = houseGrow;
    const to = show ? 1 : 0;
    if (from === to) {
      onDone?.();
      return;
    }
    growTween = animate(duration, (t) => setGrow(from + (to - from) * (show ? easeOut(t) : easeInOut(t))), () => {
      growTween = null;
      onDone?.();
    });
  }

  const api = {
    scene,
    camera,
    controls,
    renderer,
    canvas,
    state,
    explodeGroups,
    units: allUnits,

    /** Compila los sombreadores de todas las piezas antes de mostrarlas. */
    async warmup() {
      const hidden = [];
      scene.traverse((o) => {
        if (!o.visible) {
          hidden.push(o);
          o.visible = true;
        }
      });
      try {
        if (renderer.compileAsync) await renderer.compileAsync(scene, camera);
        else renderer.compile(scene, camera);
      } catch {
        /* la compilación se hará en el primer cuadro */
      } finally {
        for (const o of hidden) o.visible = false;
      }
    },

    setMode(mode, { animate: anim = true } = {}) {
      if (mode !== 'terreno' && mode !== 'casa') return;
      if (state.mode === mode && !firstShow) return;
      if (walkCtrl.active) exitWalk();
      if (plan.active) exitPlan({ animate: false });
      if (!firstShow) persistCamera();
      state.mode = mode;
      // el asoleamiento elegido se ve en la casa; el terreno conserva la luz de referencia
      if (mode !== 'casa') playSun(false);
      applySun(mode === 'casa' ? state.sun : DEFAULT_SUN);

      if (firstShow) {
        firstShow = false;
        setGrow(mode === 'casa' ? 1 : 0);
        applyVisibility();
        const stored = cameras[mode];
        if (stored) {
          camera.position.copy(stored.position);
          controls.target.copy(stored.target);
          controls.update();
        } else {
          // primera visita: parte de la vista en planta (como el plano) y baja a la vista en ángulo
          const top = presetCamera('top');
          camera.position.copy(top.position);
          controls.target.copy(top.target);
          controls.update();
          if (mode === 'casa') {
            setGrow(0);
            growHouse(true, { duration: anim ? 1200 : 0 });
          }
          tweenCamera(presetCamera('default'), anim ? 1500 : 0);
        }
        emitState();
        invalidate();
        return;
      }

      if (mode === 'casa') {
        applyVisibility();
        growHouse(true, { duration: anim ? 1000 : 0 });
      } else {
        select(null);
        applyVisibility();
        growHouse(false, { duration: anim ? 450 : 0 });
      }
      tweenCamera(cameras[mode] || presetCamera('default'), anim ? 1100 : 0);
      emitState();
    },

    setOverlay(name, visible) {
      state.overlays[name] = !!visible;
      applyVisibility();
      emitState();
    },

    setLayer(id, visible) {
      state.layers[id] = !!visible;
      applyVisibility();
      emitState();
    },

    setLamps(on) {
      state.lampsOn = !!on;
      lampOverrides.clear();
      if (state.mode === 'casa') applySun(state.sun);
      else syncLamps();
      emitState();
      invalidate(false);
    },

    showAllLayers() {
      for (const id of Object.keys(state.layers)) state.layers[id] = true;
      applyVisibility();
      emitState();
    },

    setFloor(floor) {
      if (!['casa', 'pb', 'pa'].includes(floor)) return;
      if (plan.active) {
        // en planta, elegir otra planta la muestra en planta; «casa completa» vuelve al 3D
        if (plan.busy) emitState();
        else if (floor === 'casa') exitPlan();
        else setPlanLevel(floor);
        return;
      }
      state.floor = floor;
      applyVisibility();
      emitState();
    },

    setExplode(t, opts) {
      if (plan.active) return; // en planta la casa está ensamblada
      setExplode(t, opts);
      emitState();
    },

    cameraPreset(name, { animate: anim = true } = {}) {
      if (plan.active) {
        api.fitPlan();
        return;
      }
      tweenCamera(presetCamera(name), anim ? 850 : 0);
    },

    zoom(factor) {
      const target = controls.target.clone();
      const offset = camera.position.clone().sub(target).multiplyScalar(factor);
      const len = Math.min(Math.max(offset.length(), controls.minDistance), controls.maxDistance);
      offset.setLength(len);
      tweenCamera({ position: target.clone().add(offset), target }, 320);
    },

    rotate(degrees) {
      if (plan.active) return;
      const target = controls.target.clone();
      const offset = camera.position.clone().sub(target);
      offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), deg(degrees));
      tweenCamera({ position: target.clone().add(offset), target }, 450);
    },

    tilt(degrees) {
      if (plan.active) return;
      const target = controls.target.clone();
      const s = new THREE.Spherical().setFromVector3(camera.position.clone().sub(target));
      s.phi = Math.min(Math.max(s.phi - deg(degrees), 0.001), controls.maxPolarAngle);
      tweenCamera({ position: new THREE.Vector3().setFromSpherical(s).add(target), target }, 300);
    },

    resetModel() {
      if (walkCtrl.active) exitWalk();
      if (plan.active) exitPlan({ animate: false });
      select(null);
      for (const id of Object.keys(state.layers)) state.layers[id] = true;
      state.floor = 'casa';
      applyVisibility();
      // encuadre inicial calculado con el modelo ensamblado
      const from = state.explode;
      state.explode = 0;
      const initial = presetCamera('default');
      state.explode = from;
      tweenCamera(initial, 900);
      animate(
        700,
        (t) => {
          setExplode(from * (1 - easeInOut(t)), { adjustCamera: false });
          emitState();
        },
        () => {
          setExplode(0, { adjustCamera: false });
          emitState();
        }
      );
      emitState();
    },

    hasSelection() {
      return !!state.selected;
    },

    clearSelection() {
      select(null);
    },

    setReducedMotion(reduced) {
      controls.enableDamping = !reduced;
    },

    setInViewport(visible) {
      const next = !!visible;
      if (inViewport === next) return;
      inViewport = next;
      if (next && active && !document.hidden) invalidate(false);
    },

    setActive(on) {
      if (active === on) return;
      active = on;
      if (on) {
        lastRenderTime = 0;
        invalidate();
      } else {
        playSun(false);
        if (walkCtrl.active) exitWalk();
        if (plan.active) exitPlan({ animate: false });
        if (!firstShow) persistCamera();
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
      }
    },

    // Para el generador de imágenes: encuadre exacto y render inmediato
    setView({ az, el, target, distance, fov }) {
      cameraTween = null;
      if (fov) {
        camera.fov = fov;
        camera.updateProjectionMatrix();
      }
      const t = new THREE.Vector3(...target);
      camera.position.copy(t).addScaledVector(direction(az, el), distance);
      controls.target.copy(t);
      controls.update();
    },
    setLabelsVisible(on) {
      if (labelsLayer) labelsLayer.style.display = on ? '' : 'none';
    },
    /** Fecha (época) y hora de reloj del asoleamiento de la casa. */
    setSun({ season, minutes } = {}) {
      if (SEASONS.some((x) => x.id === season)) state.sun.season = season;
      if (Number.isFinite(minutes)) state.sun.minutes = Math.min(Math.max(minutes, SUN_RANGE.start), SUN_RANGE.end);
      if (state.mode === 'casa') applySun(state.sun);
      saveState();
      emitSun();
    },
    playSun(on = true) {
      playSun(on);
    },
    get sun() {
      return { ...state.sun, playing: sunPlaying() };
    },

    /** Vista en planta del nivel indicado ('pb' o 'pa'): la casa se corta y la cámara queda cenital. */
    enterPlan(level, opts) {
      return enterPlan(level, opts);
    },
    exitPlan(opts) {
      exitPlan(opts);
    },
    setPlanLevel(level, opts) {
      setPlanLevel(level, opts);
    },
    get plan() {
      return { active: plan.active, busy: plan.busy, level: plan.level };
    },
    /** Vuelve a encuadrar la planta mostrada. */
    fitPlan() {
      if (!plan.active || plan.busy) return;
      const fit = planFit(plan.level);
      const r = fit.radius * (Math.tan(deg(BASE_FOV) / 2) / Math.tan(deg(camera.fov) / 2));
      tweenCamera({ position: fit.target.clone().add(new THREE.Vector3(0, r * Math.cos(TOP_PHI), r * Math.sin(TOP_PHI))), target: fit.target }, 500);
    },
    /** Desplaza la planta (fracciones del alto visible): derecha = oriente, arriba = norte. */
    pan(dx, dy) {
      if (!plan.active || plan.busy) return;
      const h = 2 * camera.position.distanceTo(controls.target) * Math.tan(deg(camera.fov) / 2);
      const offset = new THREE.Vector3(dx * h, 0, -dy * h);
      tweenCamera({ position: camera.position.clone().add(offset), target: controls.target.clone().add(offset) }, 260);
    },

    /** Recorrido en primera persona estilo videojuego (WASD + ratón + colisiones). */
    enterWalk(spawnId) {
      return enterWalk(spawnId);
    },
    exitWalk() {
      exitWalk();
    },
    walkTeleport(spawnId) {
      if (walkCtrl.active) walkCtrl.teleport(spawnId);
    },
    walkInteract() {
      if (walkCtrl.active) return walkCtrl.interact();
      return false;
    },
    walkCrouch() {
      walkCtrl.toggleCrouch();
    },
    walkNotify(message, ms) {
      if (walkCtrl.active) walkCtrl.notify(message, ms);
    },
    setWalkVirtual(input) {
      walkCtrl.setVirtual(input);
    },
    get walk() {
      return { active: walkCtrl.active, locked: walkCtrl.locked, spawns: walkCtrl.spawns };
    },

    renderNow() {
      renderer.shadowMap.needsUpdate = true;
      for (const tw of [...tweens]) {
        tw.update(1);
        tweens.delete(tw);
        tw.done?.();
      }
      if (cameraTween) stepCameraTween(cameraTween.start + cameraTween.duration);
      stopInertia();
      if (!plan.busy) controls.update();
      renderer.render(scene, camera);
      if (cutPlane.constant < CUT_OFF) renderCaps();
      updateLabels();
      updateCompass();
    },
    resize,

    dispose() {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      if (frame) cancelAnimationFrame(frame);
      window.clearTimeout(rippleTimer);
      frame = 0;
      walkCtrl.dispose();
      avatar.dispose();
      for (const r of mirrors) {
        r.geometry?.dispose();
        r.dispose();
      }
      daylight.dispose();
      clearInterval(sunTimer);
      ro.disconnect();
      controls.dispose();
      scene.traverse((o) => {
        if (o.isMesh || o.isLineSegments) o.geometry?.dispose();
      });
      for (const m of furnitureMaterials.values()) m.dispose?.();
      for (const ems of lampUnits.values()) for (const e of ems) e.mat?.dispose?.();
      capGeometry.dispose();
      disposed = true;
      renderer.dispose();
      renderer.forceContextLoss(); // devuelve la memoria gráfica de inmediato (importa en celulares)
      canvas.remove();
      for (const item of labelItems) item.el.remove();
    },
  };

  let disposed = false;
  canvas.addEventListener('webglcontextlost', (e) => {
    if (disposed) return;
    e.preventDefault();
    options.onContextLost?.();
  });
  canvas.addEventListener('webglcontextrestored', () => {
    options.onContextRestored?.();
    invalidate();
  });

  return api;
}
