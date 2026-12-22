// Rutas con hash, para que el sitio funcione desde cualquier servidor estático.
//   #/                               → inicio completo del estudio
//   #/proyectos                      → portafolio filtrable
//   #/proyectos/<id>                 → ficha de proyecto (o «Plano del terreno» si tiene visor 3D)
//   #/proyectos/<id>/plano|terreno|casa
//   #/estudio                        → el estudio, metodología, servicios y preguntas frecuentes
//   #/contacto                       → solicitud de consulta y ubicación
//   #/privacidad                     → aviso de privacidad integral (LFPDPPP)
//   #/terminos                       → términos de uso y licencias

export const TABS = ['plano', 'terreno', 'casa'];

export function parseHash(hash = window.location.hash) {
  let path = decodeURIComponent(hash.replace(/^#/, '')) || '/';
  if (!path.startsWith('/')) path = `/${path}`;
  const parts = path.split('/').filter(Boolean);

  if (parts.length === 0) return { name: 'home' };
  if (parts.length === 1) {
    if (parts[0] === 'proyectos') return { name: 'portfolio' };
    if (parts[0] === 'estudio') return { name: 'studio' };
    if (parts[0] === 'contacto') return { name: 'contact' };
    if (parts[0] === 'privacidad') return { name: 'privacy' };
    if (parts[0] === 'terminos') return { name: 'terms' };
  }
  if (parts[0] === 'proyectos') {
    if (parts.length === 2) return { name: 'project', id: parts[1], tab: 'plano' };
    if (parts.length === 3 && TABS.includes(parts[2])) return { name: 'project', id: parts[1], tab: parts[2] };
  }
  return { name: 'not-found', path };
}

export function projectHref(id, tab) {
  return tab ? `#/proyectos/${id}/${tab}` : `#/proyectos/${id}`;
}
