// Arranque del sitio: rutas con división de código (lazy loading), precarga inteligente,
// metadatos SEO dinámicos, estado de la cabecera y aviso de almacenamiento local.
import { parseHash } from './core/router.js';
import { projects, getProject, projectViews } from './data/projects.js';
import { createHome } from './views/home.js';

const main = document.getElementById('main');
const header = document.querySelector('.site-header');
const metaDesc = document.querySelector('meta[name="description"]');
const views = new Map(); // las vistas se conservan para mantener el estado del visor durante la sesión
let current = null;
let firstRender = true;
let renderSeq = 0;

// Cargadores diferidos por ruta para minimizar el JavaScript inicial
const loaders = {
  portfolio: () => import('./views/portfolio.js'),
  studio: () => import('./views/studio.js'),
  contact: () => import('./views/contact.js'),
  privacy: () => import('./views/privacy.js'),
  terms: () => import('./views/privacy.js'),
  project: () => import('./views/project.js'),
  'not-found': () => import('./views/not-found.js'),
};
const prefetched = new Set();
function prefetchRoute(hash) {
  const route = parseHash(hash);
  if (!route || route.name === 'home') return;
  if (!prefetched.has(route.name) && loaders[route.name]) {
    prefetched.add(route.name);
    loaders[route.name]().catch(() => {});
  }
  if (route.name === 'project' && route.tab !== 'plano' && !prefetched.has('viewer')) {
    prefetched.add('viewer');
    import('./three/viewer.js').catch(() => {});
  }
}

function viewKey(route) {
  if (route.name === 'project') return `project:${route.id}`;
  return route.name;
}

async function createView(route) {
  switch (route.name) {
    case 'home':
      return createHome(projects);
    case 'portfolio': {
      const { createPortfolio } = await loaders.portfolio();
      return createPortfolio(projects);
    }
    case 'studio': {
      const { createStudioView } = await loaders.studio();
      return createStudioView();
    }
    case 'contact': {
      const { createContactView } = await loaders.contact();
      return createContactView();
    }
    case 'privacy': {
      const { createPrivacyView } = await loaders.privacy();
      return createPrivacyView();
    }
    case 'terms': {
      const { createTermsView } = await loaders.terms();
      return createTermsView();
    }
    case 'project': {
      const project = getProject(route.id);
      if (!project) {
        const { createNotFound } = await loaders['not-found']();
        return createNotFound();
      }
      const { createProjectView } = await loaders.project();
      return createProjectView(project, projects);
    }
    default: {
      const { createNotFound } = await loaders['not-found']();
      return createNotFound();
    }
  }
}

function documentMeta(route) {
  const studio = 'Estudio Rivera';
  if (route.name === 'home') {
    return {
      title: `${studio} · Arquitectura contemporánea en Morelos`,
      desc: 'Estudio Rivera, despacho de arquitectura contemporánea en Cuernavaca, Morelos. Portafolio residencial, metodología y visor interactivo 3D con recorrido en primera persona.',
    };
  }
  if (route.name === 'portfolio') {
    return {
      title: `Proyectos · ${studio}`,
      desc: 'Portafolio de 4 proyectos arquitectónicos en Morelos con planos SVG interactivos, topografía 3D y recorrido en primera persona.',
    };
  }
  if (route.name === 'studio') {
    return {
      title: `El Estudio · ${studio}`,
      desc: 'Metodología, servicios y filosofía bioclimática de Alejandro Rivera y Estudio Rivera en Cuernavaca, Morelos.',
    };
  }
  if (route.name === 'contact') {
    return {
      title: `Contacto y consulta · ${studio}`,
      desc: 'Agenda una reunión diagnóstica con Estudio Rivera en Cuernavaca, Morelos para tu terreno o anteproyecto residencial.',
    };
  }
  if (route.name === 'privacy') {
    return {
      title: `Aviso de Privacidad · ${studio}`,
      desc: 'Aviso de Privacidad Integral y uso transparente de almacenamiento local del navegador en Estudio Rivera.',
    };
  }
  if (route.name === 'terms') {
    return {
      title: `Términos de uso y créditos · ${studio}`,
      desc: 'Términos de uso, licencias de tipografías y créditos del sitio web de Estudio Rivera.',
    };
  }
  if (route.name === 'project') {
    const project = getProject(route.id);
    if (project) {
      const tab = projectViews.find((v) => v.id === route.tab);
      return {
        title: project.interactive3d ? `${project.name} · ${tab ? tab.name : ''} · ${studio}` : `${project.name} · ${studio}`,
        desc: `${project.name} (${project.location}): ${project.summary}`,
      };
    }
  }
  return {
    title: `Página no encontrada · ${studio}`,
    desc: 'La página solicitada no se encontró en el portafolio de Estudio Rivera.',
  };
}

function updateNav(route) {
  const active =
    route.name === 'home'
      ? 'home'
      : route.name === 'studio'
        ? 'estudio'
        : route.name === 'contact'
          ? 'contacto'
          : route.name === 'portfolio' || route.name === 'project'
            ? 'proyectos'
            : '';
  for (const link of document.querySelectorAll('.site-nav a')) {
    if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

async function render() {
  const seq = ++renderSeq;
  const route = parseHash();
  const key = viewKey(route);
  const meta = documentMeta(route);
  document.title = meta.title;
  if (metaDesc) metaDesc.setAttribute('content', meta.desc);
  updateNav(route);

  if (current && current.key === key) {
    current.view.update?.(route);
    return;
  }

  let view = views.get(key);
  if (!view) {
    view = await createView(route);
    if (seq !== renderSeq) return; // otra navegación ocurrió mientras cargaba el módulo
    views.set(key, view);
  }

  if (current) {
    current.view.leave?.();
    current.view.node.remove();
  }

  main.replaceChildren(view.node);
  view.node.classList.remove('view');
  void view.node.offsetWidth; // reinicia la animación de entrada
  view.node.classList.add('view');
  current = { key, view };

  window.scrollTo(0, 0);
  view.enter?.(route);

  // Lleva el foco al título de la nueva vista (no en la primera carga)
  if (!firstRender) {
    const heading = view.node.querySelector('h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
    }
  }
  firstRender = false;
}

window.addEventListener('hashchange', render);

// Precarga silenciosa de módulos al pasar el cursor o enfocar un enlace interno
const onIntent = (event) => {
  const a = event.target?.closest?.('a[href^="#/"]');
  if (a) prefetchRoute(a.getAttribute('href'));
};
document.addEventListener('pointerover', onIntent, { passive: true });
document.addEventListener('focusin', onIntent, { passive: true });

// Menú en pantallas chicas
const menuBtn = header.querySelector('.menu-btn');
function setMenu(open) {
  if (header.classList.contains('is-open') === open) return;
  header.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menuBtn.addEventListener('click', () => setMenu(!header.classList.contains('is-open')));
header.querySelector('.site-nav').addEventListener('click', (e) => {
  if (e.target.closest('a')) setMenu(false);
});
document.addEventListener('pointerdown', (e) => {
  if (!header.contains(e.target)) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape' || !header.classList.contains('is-open')) return;
  setMenu(false);
  menuBtn.focus();
});
window.addEventListener('hashchange', () => setMenu(false));

// El enlace «Saltar al contenido» no debe alterar la ruta
document.querySelector('.skip-link')?.addEventListener('click', (event) => {
  event.preventDefault();
  main.focus();
});

const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 4);
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Banner discreto de almacenamiento local y acceso al Aviso de Privacidad
const privacyBanner = document.getElementById('privacy-banner');
if (privacyBanner) {
  const KEY = 'er_privacy_ack_v1';
  let ack = false;
  try {
    ack = window.localStorage.getItem(KEY) === '1';
  } catch {}
  if (!ack) privacyBanner.hidden = false;
  privacyBanner.querySelector('[data-dismiss-privacy]')?.addEventListener('click', () => {
    privacyBanner.hidden = true;
    try {
      window.localStorage.setItem(KEY, '1');
    } catch {}
  });
}

render();
