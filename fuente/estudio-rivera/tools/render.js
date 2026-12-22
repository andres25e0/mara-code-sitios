// Genera las imágenes del sitio (portada, tarjeta y vistas fijas sin WebGL) con el mismo modelo del visor.
import { createViewer } from '../js/three/viewer.js';
import { casaUmbral as project } from '../js/data/casa-umbral.js';

const PAPER = '#f0f4f9';
const SUNKEN = '#f0f4f9';
const STAGE = '#f0f4f9';

// Cámara: azimut desde el sur (90° = oriente), elevación, objetivo [x, y, z] y distancia en metros.
// shiftX desplaza el encuadre horizontalmente (fracción del ancho; positivo = modelo a la derecha).
const SHOTS = [
  {
    id: 'portada',
    file: 'casa-umbral-portada.webp',
    size: [1200, 840],
    pixelRatio: 2,
    background: PAPER,
    mode: 'casa',
    view: { az: 131, el: 22.5, target: [9.4, 0.9, -15.2], distance: 53, fov: 29 },
    hideStreet: true,
  },
  {
    id: 'portada-movil',
    file: 'casa-umbral-portada-movil.webp',
    size: [600, 500],
    pixelRatio: 2,
    background: PAPER,
    mode: 'casa',
    view: { az: 128, el: 21, target: [9.4, -1.5, -15.2], distance: 50, fov: 30 },
  },
  {
    id: 'tarjeta',
    file: 'casa-umbral-tarjeta.webp',
    size: [800, 600],
    pixelRatio: 2,
    background: SUNKEN,
    mode: 'casa',
    view: { az: 128, el: 22, target: [9.4, 1.1, -15.4], distance: 52, fov: 30 },
  },
  {
    id: 'terreno',
    file: 'casa-umbral-terreno.webp',
    size: [760, 475],
    pixelRatio: 1600 / 760,
    background: STAGE,
    mode: 'terreno',
    preset: 'default',
    labels: 'big-labels',
  },
  {
    id: 'casa',
    file: 'casa-umbral-casa.webp',
    size: [640, 400],
    pixelRatio: 2.5,
    background: STAGE,
    mode: 'casa',
    preset: 'default',
  },
  {
    id: 'capas',
    file: 'casa-umbral-capas.webp',
    size: [640, 400],
    pixelRatio: 2.5,
    background: STAGE,
    mode: 'casa',
    explode: 1,
    preset: 'default',
    labels: 'xl-labels',
  },
];

const params = new URLSearchParams(location.search);
const log = document.getElementById('log');
const stage = document.getElementById('stage');
const labelsLayer = stage.querySelector('.labels-layer');
const out = document.getElementById('out');

const say = (msg) => {
  log.textContent += `\n${msg}`;
};

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

// Copia las etiquetas HTML del visor sobre la imagen
function drawLabels(ctx, scale) {
  const base = labelsLayer.getBoundingClientRect();
  for (const el of labelsLayer.children) {
    if (el.style.display === 'none') continue;
    const r = el.getBoundingClientRect();
    if (!r.width) continue;
    const cs = getComputedStyle(el);
    const x = (r.left - base.left) * scale;
    const y = (r.top - base.top) * scale;
    const h = r.height * scale;
    const padL = (parseFloat(cs.paddingLeft) || 0) * scale;
    const padR = (parseFloat(cs.paddingRight) || 0) * scale;
    const blw = parseFloat(cs.borderLeftWidth) || 0;
    const brw = parseFloat(cs.borderRightWidth) || 0;
    const hasAccentBar = blw > brw;
    const barW = hasAccentBar ? blw * scale : 0;

    ctx.font = `${cs.fontWeight} ${parseFloat(cs.fontSize) * scale}px ${cs.fontFamily}`;
    ctx.letterSpacing = `${(parseFloat(cs.letterSpacing) || 0) * scale}px`;
    ctx.textBaseline = 'middle';
    const text = cs.textTransform === 'uppercase' ? el.innerText.toUpperCase() : el.innerText;
    const measuredW = ctx.measureText(text).width + padL + padR + barW;
    const w = Math.max(r.width * scale, measuredW);

    const bg = cs.backgroundColor;
    if (bg && bg !== 'transparent' && !bg.endsWith(', 0)')) {
      ctx.fillStyle = bg;
      const radius = Math.min(h / 2, (parseFloat(cs.borderTopRightRadius) || 0) * scale);
      roundRect(ctx, x, y, w, h, hasAccentBar ? [4 * scale, radius, radius, 4 * scale] : radius);
      ctx.fill();
    }
    if (hasAccentBar) {
      ctx.fillStyle = cs.borderLeftColor;
      ctx.fillRect(x, y, barW, h);
    }
    ctx.fillStyle = cs.color;
    ctx.fillText(text, x + padL + barW, y + h / 2 + 0.5 * scale);
  }
}

async function renderShot(shot) {
  const [w, h] = shot.size;
  stage.style.width = `${w}px`;
  stage.style.height = `${h}px`;
  stage.className = shot.labels || '';
  labelsLayer.replaceChildren();

  const viewer = createViewer(stage, project, {
    labelsLayer,
    storage: null,
    reducedMotion: () => true,
    preserveDrawingBuffer: true,
    clearColor: shot.background,
    pixelRatio: shot.pixelRatio,
    shadowMapSize: 4096,
  });
  viewer.resize(w, h);
  await viewer.warmup();
  viewer.setMode(shot.mode, { animate: false });
  if (shot.explode) viewer.setExplode(shot.explode, { adjustCamera: false });
  if (shot.hideStreet) viewer.units.find((u) => u.userData.info.id === 'calle').visible = false;
  if (shot.preset) viewer.cameraPreset(shot.preset, { animate: false });
  if (shot.view) viewer.setView(shot.view);
  if (shot.shiftX) viewer.camera.setViewOffset(w, h, -shot.shiftX * w, 0, w, h);
  viewer.renderNow();
  // segundo cuadro: el mapa de sombras ya está listo
  viewer.renderNow();

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(w * shot.pixelRatio);
  canvas.height = Math.round(h * shot.pixelRatio);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(viewer.canvas, 0, 0, canvas.width, canvas.height);
  if (shot.labels) drawLabels(ctx, shot.pixelRatio);

  viewer.dispose();
  viewer.renderer.forceContextLoss();
  return canvas;
}

async function save(canvas, file) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/webp', 0.88));
  const res = await fetch(`/__render/save?name=${encodeURIComponent(file)}`, { method: 'POST', body: blob });
  if (!res.ok) throw new Error(`${file}: ${res.status} ${await res.text()}`);
  return blob.size;
}

async function main() {
  await document.fonts.ready;
  await Promise.all([
    document.fonts.load('500 14px "Google Sans Flex"'),
    document.fonts.load('600 14px "Google Sans Flex"'),
    document.fonts.load('500 14px "Google Sans Code"'),
  ]);
  const only = params.get('shot');
  const list = only ? SHOTS.filter((s) => s.id === only) : SHOTS;
  const doSave = params.has('save');
  log.textContent = doSave ? 'Generando y guardando:' : 'Vista previa (añade ?save=1 para guardar):';
  const results = [];
  for (const shot of list) {
    const canvas = await renderShot(shot);
    if (doSave) {
      const bytes = await save(canvas, shot.file);
      say(`✓ ${shot.file} · ${canvas.width}×${canvas.height} · ${Math.round(bytes / 1024)} KB`);
      results.push({ file: shot.file, w: canvas.width, h: canvas.height, kb: Math.round(bytes / 1024) });
    } else {
      say(`${shot.id} · ${canvas.width}×${canvas.height}`);
    }
    out.src = canvas.toDataURL('image/webp', 0.9);
  }
  window.__renderDone = results;
  say('Listo.');
}

main().catch((error) => {
  say(`Error: ${error.message}`);
  window.__renderDone = { error: error.message };
  console.error(error);
});
