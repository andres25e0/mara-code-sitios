// Íconos lineales (24 × 24) dibujados con currentColor.
const svg = (body, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${body}</svg>`;

export const icons = {
  arrowRight: svg('<path d="M4 12h15M13 6l6 6-6 6"/>'),
  arrowUpRight: svg('<path d="M7 17 17 7M9 7h8v8"/>'),
  arrowLeft: svg('<path d="M20 12H5M11 6l-6 6 6 6"/>'),
  plus: svg('<path d="M12 5v14M5 12h14"/>'),
  minus: svg('<path d="M5 12h14"/>'),
  rotateLeft: svg('<path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.5"/><path d="M4.5 3.8v4.4h4.4"/>'),
  rotateRight: svg('<path d="M19.5 12a7.5 7.5 0 1 1-2.4-5.5"/><path d="M19.5 3.8v4.4h-4.4"/>'),
  topView: svg('<rect x="4" y="4" width="16" height="16"/><rect x="8.5" y="8.5" width="7" height="7"/>'),
  isoView: svg('<path d="M12 3.2 19.8 7.6v8.8L12 20.8l-7.8-4.4V7.6z"/><path d="M4.2 7.6 12 12l7.8-4.4M12 12v8.8"/>'),
  resetCamera: svg('<path d="M3.6 12a8.4 8.4 0 1 0 2.6-6.1"/><path d="M3.6 3.8v4.3h4.3"/><circle cx="12" cy="12" r="2.2"/>'),
  fit: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><rect x="9" y="9" width="6" height="6"/>'),
  expand: svg('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'),
  collapse: svg('<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>'),
  chevronDown: svg('<path d="m6 9 6 6 6-6"/>'),
  menu: svg('<path d="M4.5 8h15M4.5 16h15"/>'),
  sliders: svg('<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>'),
  crouch: svg('<path d="M12 4v9M7.5 9l4.5 4.5L16.5 9M5 19h14"/>'),
  close: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
  layers: svg('<path d="m12 3.5 8.5 4.6L12 12.7 3.5 8.1z"/><path d="m3.5 12.2 8.5 4.6 8.5-4.6"/><path d="m3.5 16.2 8.5 4.6 8.5-4.6"/>'),
  // planta arquitectónica: muros con un hueco de puerta y su giro
  floorPlan: svg('<path d="M4 4h16v16H4z"/><path d="M4 11h7v4M14 4v7h6"/><path d="M11 20a4 4 0 0 0-4-4"/>'),
  play: svg('<path d="M8 5.5v13l10.5-6.5z" fill="currentColor"/>'),
  pause: svg('<path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="2.6"/>'),
  sun: svg('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/>'),
  camera: svg('<path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h2l1.2-1.8h4.6L15.5 6h2A2.5 2.5 0 0 1 20 8.5v9A2.5 2.5 0 0 1 17.5 20h-11A2.5 2.5 0 0 1 4 17.5z"/><circle cx="12" cy="12.8" r="3.4"/>'),
  check: svg('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  shield: svg('<path d="M12 3.2 19 6.2v5.4c0 4.6-3 8.1-7 9.4-4-1.3-7-4.8-7-9.4V6.2z"/><path d="m9.2 12.2 2 2 3.8-4"/>'),
  mail: svg('<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="m4.5 7 7.5 5.5L19.5 7"/>'),
  mapPin: svg('<path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0c0 5.4 6.5 11 6.5 11z"/><circle cx="12" cy="10" r="2.3"/>'),
  clock: svg('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3.2 2"/>'),
  compass: svg('<circle cx="12" cy="12" r="8.5"/><path d="m15.2 8.8-2 5.2-5.2 2 2-5.2z"/>'),
  ruler: svg('<path d="m4 16 12-12 4 4L8 20z"/><path d="m9.5 10.5 1.8 1.8M12.5 7.5l1.8 1.8M6.5 13.5l1.8 1.8"/>'),
  leaf: svg('<path d="M5 19C5 11.5 10.5 6 19 5c-1 8.5-6.5 14-14 14z"/><path d="M5 19c3-3 6-5.5 10-7.5"/>'),
  // recorrido en primera persona (videojuego)
  walk: svg('<circle cx="12" cy="5.5" r="2.1"/><path d="M9.5 11.2 12 9.4l2.8 1.6 2.2.8"/><path d="M12 9.4 10.6 15l-2.8 4.8M11.6 14.5l3 1.8.8 3.5"/>'),
  gamepad: svg('<rect x="3" y="7" width="18" height="10" rx="4.5"/><path d="M8 10v4M6 12h4"/><circle cx="15.5" cy="11" r="0.8" fill="currentColor"/><circle cx="17.5" cy="13" r="0.8" fill="currentColor"/>'),
  arrowUp: svg('<path d="M12 19V5M6 11l6-6 6 6"/>'),
  arrowDown: svg('<path d="M12 5v14M6 13l6 6 6-6"/>'),
  building: svg('<path d="M4 20h16M6 20V6l6-2.5L18 6v14M10 10h.01M14 10h.01M10 14h.01M14 14h.01M10 20v-3h4v3"/>'),
};

// Brújula del visor 3D estilo Google Maps: la aguja roja señala el norte del proyecto.
export const compassSvg = `
<svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
  <circle cx="22" cy="22" r="20.5" fill="#ffffff" fill-opacity="0.95" stroke="#e1e5ea"/>
  <g class="compass__needle">
    <path d="M22 10.5 25.2 22h-6.4z" fill="#ea4335"/>
    <path d="M22 33.5 18.8 22h6.4z" fill="#dadce0"/>
    <circle cx="22" cy="22" r="1.5" fill="#ffffff"/>
    <text x="22" y="9.2" text-anchor="middle" font-size="7.2" font-weight="700" font-family="'Google Sans Flex', system-ui, sans-serif" fill="#1f1f1f">N</text>
  </g>
</svg>`;

// Norte fijo del plano (en el plano el norte siempre queda arriba).
export const northSvg = compassSvg.replace(' class="compass__needle"', '');
