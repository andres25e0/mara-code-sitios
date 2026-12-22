// Utilidades de DOM compartidas.

/** Crea un elemento a partir de una cadena HTML con un único nodo raíz. */
export function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export function esc(value) {
  return String(value).replace(/[&<>"']/g, (c) => ESC[c]);
}

/** Anuncio para lectores de pantalla (región aria-live). */
export function announce(message) {
  const region = document.getElementById('announcer');
  if (!region) return;
  region.textContent = '';
  window.setTimeout(() => {
    region.textContent = message;
  }, 40);
}

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}
export function onReducedMotionChange(fn) {
  reducedMotionQuery.addEventListener?.('change', () => fn(reducedMotionQuery.matches));
}

export const isCoarsePointer = () => window.matchMedia('(pointer: coarse)').matches;

/** Celular vertical u horizontal: la misma condición que usa css/main.css para la versión compacta. */
export const compactQuery = window.matchMedia('(max-width: 860px), (pointer: coarse) and (max-height: 540px)');

/** Fotos con versión ligera para pantallas chicas: x.webp (completa) y x-m.webp (800 px). */
export function photoSet(src, sizes = '(max-width: 860px) 94vw, 50vw') {
  if (!/\/images\/.+\.webp$/.test(src)) return '';
  const full = src.includes('casa-umbral') ? 1344 : 1152;
  return ` srcset="${src.replace('.webp', '-m.webp')} 800w, ${src} ${full}w" sizes="${sizes}"`;
}

/** Comprueba si el navegador puede crear un contexto WebGL. */
export function detectWebGL() {
  const params = new URLSearchParams(window.location.search);
  if (params.get('webgl') === '0') return false; // forzar la vista sin WebGL para pruebas
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export function storage() {
  try {
    const k = '__er_test__';
    window.sessionStorage.setItem(k, '1');
    window.sessionStorage.removeItem(k);
    return window.sessionStorage;
  } catch {
    return null;
  }
}
