// Asoleamiento: posición del sol en el sitio del proyecto para una fecha y una hora de reloj.
// Fórmulas aproximadas (declinación de Cooper y ecuación del tiempo simplificada); su error,
// de pocos minutos y décimas de grado, es irrelevante para visualizar luces y sombras.

export const SEASONS = [
  { id: 'invierno', name: 'Invierno', date: '21 dic', long: '21 de diciembre', dayOfYear: 355 },
  { id: 'equinoccio', name: 'Equinoccio', date: '20 mar', long: '20 de marzo', dayOfYear: 79 },
  { id: 'verano', name: 'Verano', date: '21 jun', long: '21 de junio', dayOfYear: 172 },
];

/** Luz por omisión: media mañana del equinoccio (el sol entra por el oriente y el sur). */
export const DEFAULT_SUN = { season: 'equinoccio', minutes: 10 * 60 };

/** Intervalo del control de hora (minutos de reloj): del alba al anochecer en cualquier época. */
export const SUN_RANGE = { start: 5 * 60 + 30, end: 20 * 60, step: 5 };

const RAD = Math.PI / 180;
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);

const seasonOf = (id) => SEASONS.find((s) => s.id === id) || SEASONS[1];
const declination = (n) => 23.45 * Math.sin(RAD * (360 / 365) * (284 + n));
function equationOfTime(n) {
  const b = RAD * (360 / 365) * (n - 81);
  return 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b);
}
// Diferencia (min) entre la hora solar y la del reloj: longitud respecto al meridiano del huso + ecuación del tiempo
const timeCorrection = (geo, n) => 4 * (geo.lon - 15 * geo.utcOffset) + equationOfTime(n);

/**
 * Dirección hacia el sol como vector unitario (este, norte, arriba), con su elevación y azimut
 * (grados; azimut desde el norte, en sentido horario).
 */
export function sunPosition(geo, seasonId, clockMinutes) {
  const n = seasonOf(seasonId).dayOfYear;
  const d = declination(n) * RAD;
  const phi = geo.lat * RAD;
  const solar = clockMinutes + timeCorrection(geo, n);
  const h = (solar / 60 - 12) * 15 * RAD; // ángulo horario: negativo por la mañana
  const east = -Math.cos(d) * Math.sin(h);
  const north = Math.sin(d) * Math.cos(phi) - Math.cos(d) * Math.sin(phi) * Math.cos(h);
  const up = Math.sin(d) * Math.sin(phi) + Math.cos(d) * Math.cos(phi) * Math.cos(h);
  return { east, north, up, elevation: Math.asin(clamp(up, -1, 1)) / RAD, azimuth: (Math.atan2(east, north) / RAD + 360) % 360 };
}

/** Salida, mediodía solar y puesta del sol (minutos de reloj), con la refracción del horizonte. */
export function sunTimes(geo, seasonId) {
  const n = seasonOf(seasonId).dayOfYear;
  const d = declination(n) * RAD;
  const phi = geo.lat * RAD;
  const cosH0 = (Math.sin(-0.833 * RAD) - Math.sin(phi) * Math.sin(d)) / (Math.cos(phi) * Math.cos(d));
  const h0 = Math.acos(clamp(cosH0, -1, 1)) / RAD;
  const noon = 12 * 60 - timeCorrection(geo, n);
  return { sunrise: noon - h0 * 4, noon, sunset: noon + h0 * 4 };
}

export function formatClock(minutes) {
  const m = Math.round(minutes);
  return `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
}

/** Momento del día, para leerlo junto a la hora. */
export function dayPhase(elevation, minutes, noon) {
  const morning = minutes < noon;
  if (elevation < -6) return 'noche'; // fin del crepúsculo civil
  if (elevation < -0.5) return morning ? 'alba' : 'anochecer';
  if (elevation < 8) return morning ? 'amanecer' : 'atardecer';
  if (Math.abs(minutes - noon) <= 60) return 'mediodía';
  return morning ? 'mañana' : 'tarde';
}

export function seasonInfo(id) {
  return seasonOf(id);
}
