// Ficha arquitectónica completa para proyectos con render, esquema y especificaciones
import { el, esc } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { projectHref } from '../core/router.js';

export function createProjectDossier(project, allProjects) {
  const { site, levels } = project;
  const fall = Math.abs(site.backLevel - site.frontLevel).toFixed(2);
  const others = allProjects.filter((p) => p.id !== project.id);

  const node = el(`
    <article class="project project-dossier" aria-labelledby="${esc(project.id)}-title">
      <header class="project-head">
        <div>
          <nav class="breadcrumb" aria-label="Ruta de navegación">
            <a href="#/">Inicio</a><span aria-hidden="true">/</span>
            <a href="#/proyectos">Proyectos</a><span aria-hidden="true">/</span>
            <span aria-current="page">${esc(project.name)}</span>
          </nav>
          <h1 id="${esc(project.id)}-title">${esc(project.name)}</h1>
          <p class="project-head__meta">
            <span>${esc(project.location)}</span>
            <span>${esc(project.type)}</span>
            <span class="tag">${esc(project.status)}</span>
          </p>
        </div>
        <dl class="ficha" aria-label="Ficha técnica del proyecto">
          <div><dt>Predio</dt><dd>${site.area} m²<small>${site.width} × ${site.depth} m</small></dd></div>
          <div><dt>Construido</dt><dd>${project.builtArea} m²<small>${esc(project.year)}</small></dd></div>
          <div><dt>Piso principal</dt><dd>${levels.groundFloor >= 0 ? `+${levels.groundFloor.toFixed(2)}` : `−${Math.abs(levels.groundFloor).toFixed(2)}`}<small>NPT en metros</small></dd></div>
          <div><dt>Cubierta</dt><dd>+${levels.roofTop.toFixed(2)}<small>Altura máxima</small></dd></div>
          <div><dt>Topografía</dt><dd>${Number(fall) > 0 ? `${fall} m` : 'Plana'}<small>Desnivel en predio</small></dd></div>
        </dl>
      </header>

      <figure class="dossier-hero">
        <img src="${esc(project.images.render)}" width="1600" height="1200" fetchpriority="high"
          alt="Render arquitectónico fotorrealista de ${esc(project.name)} en ${esc(project.location)}" />
        <figcaption>
          <span>${esc(project.index)} · ${esc(project.name)} · ${esc(project.location)}</span>
          <span>Render fotográfico conceptual</span>
        </figcaption>
      </figure>

      <section class="dossier-grid" aria-label="Esquema y desempeño bioclimático">
        <div class="dossier-card dossier-card--schematic">
          <div class="dossier-card__head">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Diagrama arquitectónico</p>
            <h2>Esquema espacial y relación con el sitio</h2>
          </div>
          <div class="schematic-wrap">
            <svg class="schematic-svg" viewBox="${esc(project.schematic.viewBox)}" role="img" aria-label="${esc(project.schematic.caption)}">
              ${project.schematic.svg}
            </svg>
          </div>
          <p class="coords-note">${esc(project.schematic.caption)}</p>
        </div>

        <div class="dossier-side">
          <div class="dossier-card">
            <p class="eyebrow">Paleta material</p>
            <h3>Materiales principales</h3>
            <ul class="material-board">
              ${project.materials
                .map(
                  (m) => `
                <li>
                  <span class="material-board__swatch" style="--sw:${esc(m.swatch)}" aria-hidden="true"></span>
                  <div>
                    <strong>${esc(m.name)}</strong>
                    <span>${esc(m.role)}</span>
                  </div>
                </li>`
                )
                .join('')}
            </ul>
          </div>

          <div class="dossier-card">
            <p class="eyebrow">Desempeño ambiental</p>
            <h3>Estrategias bioclimáticas</h3>
            <dl class="bio-list">
              ${project.bioclimatic
                .map((b) => `<div><dt>${esc(b.label)}</dt><dd>${esc(b.value)}</dd></div>`)
                .join('')}
            </dl>
          </div>
        </div>
      </section>

      <section class="project-notes" aria-labelledby="${esc(project.id)}-notes">
        <div>
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Memoria arquitectónica</p>
          <h2 id="${esc(project.id)}-notes">Concepto y programa del proyecto</h2>
          <p>${esc(project.summary)}</p>
          ${project.concept.map((p) => `<p>${esc(p)}</p>`).join('')}
          <dl class="program-list">
            ${project.program.map((pr) => `<div><dt>${esc(pr.area)}</dt><dd>${esc(pr.desc)}</dd></div>`).join('')}
          </dl>
        </div>
        <div>
          <table class="levels-table">
            <caption class="sr-only">Niveles de referencia de ${esc(project.name)}</caption>
            <thead><tr><th scope="col">Nivel de referencia</th><th scope="col">Cota (m)</th></tr></thead>
            <tbody>
              ${project.elevationTable.map((row) => `<tr><th scope="row">${esc(row.label)}</th><td>${esc(row.value)}</td></tr>`).join('')}
            </tbody>
          </table>
          <p class="coords-note">Cotas referidas al nivel de acceso (+0.00). Las especificaciones finales se confirman en la etapa de proyecto ejecutivo.</p>
          <div class="dossier-cta">
            <a class="btn btn--primary" href="#/contacto">Consultar un proyecto similar ${icons.arrowRight}</a>
            <a class="btn btn--tonal" href="#/proyectos/casa-umbral/casa">${icons.isoView} Probar visor 3D</a>
          </div>
        </div>
      </section>

      <section class="related-projects" aria-labelledby="related-title">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow">Seguir explorando</p>
            <h2 id="related-title">Otros proyectos del estudio</h2>
          </div>
          <a class="btn btn--ghost btn--small" href="#/proyectos">Ver todos ${icons.arrowRight}</a>
        </div>
        <div class="related-grid">
          ${others
            .map(
              (o) => `
            <a class="related-card" href="${projectHref(o.id)}">
              <div class="related-card__img">
                <img src="${esc(o.images.render || o.images.card)}" width="800" height="600" loading="lazy" alt="${esc(o.name)}" />
              </div>
              <div class="related-card__body">
                <span>${esc(o.index)} · ${esc(o.location)}</span>
                <strong>${esc(o.name)}</strong>
                <small>${o.builtArea} m² · ${o.interactive3d ? 'Incluye visor 3D interactivo' : esc(o.categoryLabel)}</small>
              </div>
            </a>`
            )
            .join('')}
        </div>
      </section>
    </article>
  `);

  return { node };
}
