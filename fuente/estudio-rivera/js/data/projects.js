// Registro de proyectos del portafolio de Estudio Rivera (todos con plano SVG y visor 3D interactivo).
import { casaUmbral } from './casa-umbral.js';
import { pabellonTepozteco, casaPatioLaurel, miradorAcapantzingo } from './other-projects.js';

export const projects = [casaUmbral, pabellonTepozteco, casaPatioLaurel, miradorAcapantzingo];

export function getProject(id) {
  return projects.find((p) => p.id === id) || null;
}

// Pestañas del visor interactivo: segmento de URL → etiqueta
export const projectViews = [
  { id: 'plano', name: 'Plano del terreno', short: 'Plano' },
  { id: 'terreno', name: 'Terreno 3D', short: 'Terreno 3D' },
  { id: 'casa', name: 'Modelo 3D', short: 'Modelo 3D' },
];

export const projectCategories = [
  { id: 'todos', label: 'Todos los proyectos' },
  { id: 'vivienda', label: 'Vivienda y estudio' },
  { id: 'pabellon', label: 'Pabellones' },
  { id: 'rehabilitacion', label: 'Rehabilitación' },
];
