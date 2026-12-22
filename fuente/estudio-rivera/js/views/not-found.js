import { el } from '../core/dom.js';

export function createNotFound() {
  const node = el(`
    <div class="page not-found">
      <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Error 404</p>
      <div class="page-head"><h1>Esta página no existe</h1></div>
      <p class="lede">Puede que el enlace haya cambiado o esté incompleto.</p>
      <a class="btn btn--primary" href="#/proyectos">Ver proyectos</a>
    </div>
  `);
  return { node };
}
