// Portafolio completo filtrable y tabla comparativa de proyectos
import { el, esc, photoSet } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { projectHref } from '../core/router.js';
import { projectViews, projectCategories } from '../data/projects.js';

function projectCard(project) {
  const { site, levels } = project;
  const fall = Math.abs(site.backLevel - site.frontLevel).toFixed(2);
  const img = project.images.render || project.images.card;
  const direct = project.interactive3d
    ? `
      <nav class="direct-links" aria-label="Accesos directos a ${esc(project.name)}">
        Vistas interactivas
        <ul>
          ${projectViews.map((v) => `<li><a href="${projectHref(project.id, v.id)}">${esc(v.name)}</a></li>`).join('')}
        </ul>
      </nav>`
    : `
      <div class="material-chips" aria-label="Materiales principales">
        ${(project.materials || [])
          .slice(0, 3)
          .map((m) => `<span class="material-chip"><i style="--sw:${esc(m.swatch)}"></i>${esc(m.name)}</span>`)
          .join('')}
      </div>`;

  return `
    <article class="project-card" data-cat="${esc(project.category)}" data-3d="${project.interactive3d ? '1' : '0'}" aria-labelledby="card-${esc(project.id)}">
      <a class="project-card__media" href="${projectHref(project.id)}" tabindex="-1" aria-hidden="true">
        <img src="${esc(img)}"${photoSet(img)} width="${project.images.interior ? '1344' : '1152'}" height="${project.images.interior ? '756' : '864'}" loading="lazy" decoding="async" alt="" />
        ${project.interactive3d ? `<span class="project-tile__badge">${icons.isoView} Interactivo 3D</span>` : `<span class="project-tile__badge project-tile__badge--neutral">${esc(project.year)}</span>`}
      </a>
      <div class="project-card__body">
        <p class="eyebrow">${esc(project.index)} · ${esc(project.type)}</p>
        <h2 id="card-${esc(project.id)}">${esc(project.name)}</h2>
        <p class="project-card__place">${esc(project.location)} · ${esc(project.year)}</p>
        <p class="project-card__desc">${esc(project.summary)}</p>
        <dl class="facts">
          <div><dt>Tipo de obra</dt><dd>${esc(project.type)}</dd></div>
          <div><dt>Predio</dt><dd>${site.area} m² · ${site.width} × ${site.depth} m</dd></div>
          <div><dt>Construido</dt><dd>${project.builtArea} m²</dd></div>
          <div><dt>Topografía</dt><dd>${Number(fall) > 0 ? `Desnivel ${fall} m · cubierta +${levels.roofTop.toFixed(2)}` : `Predio plano · cubierta +${levels.roofTop.toFixed(2)}`}</dd></div>
        </dl>
        <div class="project-card__actions">
          <a class="btn btn--primary" href="${projectHref(project.id)}">Explorar proyecto ${icons.arrowRight}</a>
          ${project.interactive3d ? `<a class="btn btn--tonal" href="${projectHref(project.id, 'casa')}">${icons.isoView} Abrir Modelo 3D</a>` : ''}
        </div>
        ${direct}
        <p class="tag">${esc(project.status)}</p>
      </div>
    </article>`;
}

export function createPortfolio(projects) {
  const node = el(`
    <div class="page portfolio">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Portafolio · ${projects.length} obras</p>
        <h1>Proyectos</h1>
        <p class="lede">Casas, pabellones y rehabilitaciones en Morelos diseñadas desde la pendiente, el asoleamiento y los materiales locales.</p>
      </header>

      <div class="filter-bar" role="group" aria-label="Filtrar portafolio">
        ${projectCategories
          .map(
            (c, i) => `
          <button type="button" class="filter-chip" aria-pressed="${i === 0 ? 'true' : 'false'}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`
          )
          .join('')}
      </div>

      <div class="portfolio-list">
        ${projects.map(projectCard).join('')}
      </div>

      <section class="compare-section" aria-labelledby="compare-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Resumen técnico</p>
          <h2 id="compare-title">Comparativa de proyectos</h2>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th scope="col">Proyecto</th>
                <th scope="col">Ubicación</th>
                <th scope="col">Tipología</th>
                <th scope="col">Predio</th>
                <th scope="col">Construido</th>
                <th scope="col">Año</th>
                <th scope="col">Experiencia</th>
              </tr>
            </thead>
            <tbody>
              ${projects
                .map(
                  (p) => `
                <tr>
                  <th scope="row"><a href="${projectHref(p.id)}">${esc(p.index)} · ${esc(p.name)}</a></th>
                  <td>${esc(p.location)}</td>
                  <td>${esc(p.categoryLabel)}</td>
                  <td class="num-cell">${p.site.area} m²</td>
                  <td class="num-cell">${p.builtArea} m²</td>
                  <td class="num-cell">${esc(p.year)}</td>
                  <td>${p.interactive3d ? `<a class="chip-link" href="${projectHref(p.id, 'casa')}">Plano + Visor 3D</a>` : `<a class="chip-link" href="${projectHref(p.id)}">Ficha y planta</a>`}</td>
                </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `);

  const cards = [...node.querySelectorAll('.project-card')];
  node.querySelector('.filter-bar')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    const f = chip.dataset.filter;
    for (const c of node.querySelectorAll('.filter-chip')) {
      c.setAttribute('aria-pressed', String(c === chip));
    }
    for (const card of cards) {
      const show = f === 'todos' || (f === '3d' ? card.dataset['3d'] === '1' : card.dataset.cat === f);
      card.hidden = !show;
    }
  });

  return { node };
}
