// Portada / Índice completo de Estudio Rivera estilo Google Design & Material 3
import { el, esc, photoSet } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { projectHref } from '../core/router.js';
import { projectCategories, projectViews } from '../data/projects.js';
import { studioInfo } from '../data/studio.js';

function renderProjectTile(p) {
  const thumb = p.images.render || p.images.card;
  const isWide = !!p.images.interior;
  const badge3d = p.interactive3d
    ? `<span class="project-tile__badge">${icons.isoView} Interactivo 3D</span>`
    : `<span class="project-tile__badge project-tile__badge--neutral">${esc(p.year)}</span>`;
  return `
    <article class="project-tile" data-cat="${esc(p.category)}" data-3d="${p.interactive3d ? '1' : '0'}">
      <a class="project-tile__media" href="${projectHref(p.id)}">
        <img src="${esc(thumb)}"${photoSet(thumb)} width="${isWide ? '1344' : '1152'}" height="${isWide ? '756' : '864'}" loading="lazy" decoding="async"
          alt="Render arquitectónico de ${esc(p.name)} en ${esc(p.location)}" />
        ${badge3d}
      </a>
      <div class="project-tile__body">
        <div class="project-tile__meta">
          <span class="mono-pill">${esc(p.index)}</span>
          <span>${esc(p.categoryLabel)}</span>
          <span aria-hidden="true">·</span>
          <span>${esc(p.location)}</span>
        </div>
        <h3><a href="${projectHref(p.id)}">${esc(p.name)}</a></h3>
        <p class="project-tile__summary">${esc(p.summary)}</p>
        <dl class="project-tile__specs">
          <div><dt>Predio</dt><dd>${p.site.area} m²</dd></div>
          <div><dt>Construido</dt><dd>${p.builtArea} m²</dd></div>
          <div><dt>Año</dt><dd>${esc(p.year)}</dd></div>
        </dl>
        <div class="project-tile__footer">
          <a class="text-link" href="${projectHref(p.id)}">Plano y ficha ${icons.arrowRight}</a>
          ${p.interactive3d ? `<a class="chip-link" href="${projectHref(p.id, 'casa')}">${icons.isoView} Modelo 3D</a>` : ''}
        </div>
      </div>
    </article>`;
}

export function createHome(projects) {
  const featured = projects[0];
  const heroModes = [
    {
      id: 'render',
      label: 'Render',
      src: featured.images.render,
      alt: 'Render arquitectónico fotorrealista de Casa Umbral: planta baja de concreto aparente elevado sobre el jardín en pendiente, terraza de madera con pérgola y volumen superior de cedro vertical.',
      caption: 'Casa Umbral · Render fotográfico exterior',
    },
    {
      id: 'interior',
      label: 'Interior',
      src: featured.images.interior,
      alt: 'Vista interior fotorrealista de Casa Umbral: estancia y comedor con muros claros, pisos de roble y canceles abiertos hacia la terraza con pérgola y el jardín.',
      caption: 'Casa Umbral · Estancia, comedor y terraza norte',
    },
    {
      id: 'maqueta',
      label: 'Maqueta 3D',
      src: featured.images.hero,
      alt: 'Maqueta digital 3D de Casa Umbral sobre el predio en pendiente con vegetación y curvas de nivel.',
      caption: 'Casa Umbral · Maqueta digital del visor 3D',
    },
  ];

  const node = el(`
    <div class="home-page">
      <!-- 1. Hero principal -->
      <section class="home" aria-labelledby="home-title">
        <div class="home__intro">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Estudio de arquitectura · Cuernavaca, Morelos</p>
          <h1 class="home__title" id="home-title">
            <span>Alejandro Rivera</span>
            <span class="home__subtitle">Arquitectura precisa en diálogo con el paisaje.</span>
          </h1>
          <p class="home__lede">Diseñamos vivienda contemporánea, pabellones y rehabilitaciones para climas cálidos. Cada obra comienza leyendo el terreno y se recorre en plano interactivo y modelo 3D antes de construir.</p>
          <div class="home__actions">
            <a class="btn btn--primary" href="#/proyectos">Explorar proyectos ${icons.arrowRight}</a>
            <a class="btn btn--tonal" href="${projectHref(featured.id, 'casa')}">${icons.isoView} Abrir visor 3D</a>
          </div>
          <dl class="home__metrics" aria-label="Cifras del estudio">
            ${studioInfo.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join('')}
          </dl>
        </div>

        <div class="home__media home__media--showcase">
          <div class="hero-switcher" role="tablist" aria-label="Cambiar vista de Casa Umbral">
            ${heroModes
              .map(
                (m, i) => `
              <button type="button" class="hero-switcher__btn" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}" data-hero-mode="${m.id}">
                ${esc(m.label)}
              </button>`
              )
              .join('')}
          </div>
          <div class="home__stage-frame">
            <img class="hero-img" src="${esc(heroModes[0].src)}"${photoSet(heroModes[0].src, '(max-width: 1024px) 94vw, 58vw')} width="1344" height="756" fetchpriority="high" decoding="async" alt="${esc(heroModes[0].alt)}" />
          </div>
          <div class="home__caption">
            <span class="hero-caption-text">${esc(heroModes[0].caption)}</span>
            <a class="home__caption-link" href="${projectHref(featured.id)}">Recorrer proyecto ${icons.arrowRight}</a>
          </div>
        </div>
      </section>

      <!-- 2. Principios de diseño -->
      <section class="home-section" aria-labelledby="pillars-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Filosofía del despacho</p>
          <h2 id="pillars-title">Cuatro principios que guían cada proyecto</h2>
          <p class="section-head__lede">Un enfoque claro que combina lectura topográfica, arquitectura pasiva y herramientas digitales abiertas para que el cliente tome decisiones informadas.</p>
        </div>
        <div class="pillars-grid">
          ${studioInfo.pillars
            .map(
              (p, i) => `
            <article class="pillar-card pillar-card--${esc(p.accent)}">
              <span class="pillar-card__num">0${i + 1}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.desc)}</p>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <!-- 3. Obra seleccionada (4 proyectos con filtro interactivo) -->
      <section class="home-section" id="obra" aria-labelledby="work-title">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Portafolio seleccionado</p>
            <h2 id="work-title">Proyectos en Morelos</h2>
            <p class="section-head__lede">Viviendas unifamiliares, pabellones y rehabilitaciones resueltas a partir del clima, la pendiente y la materialidad local.</p>
          </div>
          <a class="btn btn--ghost" href="#/proyectos">Ver catálogo y comparativa ${icons.arrowRight}</a>
        </div>

        <div class="filter-bar" role="group" aria-label="Filtrar proyectos por categoría">
          ${projectCategories
            .map(
              (c, i) => `
            <button type="button" class="filter-chip" aria-pressed="${i === 0 ? 'true' : 'false'}" data-filter="${esc(c.id)}">${esc(c.label)}</button>`
            )
            .join('')}
        </div>

        <div class="projects-grid">
          ${projects.map(renderProjectTile).join('')}
        </div>
      </section>

      <!-- 4. Spotlight interactivo: Casa Umbral 3D -->
      <section class="home-section" aria-labelledby="spotlight-title">
        <div class="spotlight-card">
          <div class="spotlight-card__copy">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Experiencia interactiva para clientes</p>
            <h2 id="spotlight-title">Recorre tu casa antes de colocar la primera piedra</h2>
            <p class="spotlight-card__lede">En lugar de planos estáticos difíciles de interpretar, cada anteproyecto incluye un explorador web con topografía real, despiece por capas, corte en planta y simulación solar precisa para la ubicación exacta del predio.</p>

            <div class="spotlight-views">
              ${projectViews
                .map(
                  (v, i) => `
                <a class="spotlight-view-item" href="${projectHref(featured.id, v.id)}">
                  <span class="spotlight-view-item__num">0${i + 1}</span>
                  <div>
                    <strong>${esc(v.name)}</strong>
                    <span>${
                      v.id === 'plano'
                        ? 'Plano SVG con zoom a escala y planta baja interior'
                        : v.id === 'terreno'
                          ? 'Maqueta 3D con pendiente real y curvas cada 0.25 m'
                          : 'Modelo despiezable por capas, plantas y sol en vivo'
                    }</span>
                  </div>
                  ${icons.arrowUpRight}
                </a>`
                )
                .join('')}
            </div>
          </div>

          <div class="spotlight-card__gallery">
            <figure class="spotlight-shot spotlight-shot--main">
              <img src="${esc(featured.images.render)}"${photoSet(featured.images.render)} width="1344" height="756" loading="lazy" decoding="async" alt="Render exterior de Casa Umbral con pérgola y jardín" />
              <figcaption>Render fotográfico · Fachada norte y pérgola</figcaption>
            </figure>
            <figure class="spotlight-shot">
              <img src="${esc(featured.images.interior)}"${photoSet(featured.images.interior)} width="1344" height="756" loading="lazy" decoding="async" alt="Interior de estancia y comedor de Casa Umbral" />
              <figcaption>Interior · Luz de mañana y conexión al jardín</figcaption>
            </figure>
            <figure class="spotlight-shot">
              <img src="${esc(featured.images.staticExploded)}"${photoSet(featured.images.staticExploded)} width="1600" height="1000" loading="lazy" decoding="async" alt="Capas constructivas separadas en 3D" />
              <figcaption>Visor 3D · Despiece estructural por niveles</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- 5. Metodología paso a paso -->
      <section class="home-section" aria-labelledby="process-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Metodología desglosada</p>
          <h2 id="process-title">Cómo trabajamos de principio a fin</h2>
          <p class="section-head__lede">Un proceso transparente en cuatro etapas con entregables claros, revisiones periódicas y control técnico desde el primer levantamiento hasta la obra terminada.</p>
        </div>
        <ol class="process-grid">
          ${studioInfo.process
            .map(
              (s) => `
            <li class="process-card">
              <div class="process-card__top">
                <span class="process-card__step">${esc(s.step)}</span>
                <span class="process-card__time">${icons.clock} ${esc(s.duration)}</span>
              </div>
              <h3>${esc(s.title)}</h3>
              <p>${esc(s.summary)}</p>
              <ul class="check-list">
                ${s.deliverables.map((d) => `<li>${icons.check}<span>${esc(d)}</span></li>`).join('')}
              </ul>
            </li>`
            )
            .join('')}
        </ol>
      </section>

      <!-- 6. Servicios y alcances -->
      <section class="home-section" aria-labelledby="services-title">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Servicios y alcances</p>
            <h2 id="services-title">Soluciones arquitectónicas a la medida</h2>
            <p class="section-head__lede">Acompañamos proyectos residenciales y culturales con alcance flexible: desde el anteproyecto conceptual hasta la dirección integral de obra.</p>
          </div>
          <a class="btn btn--tonal" href="#/contacto">Solicitar propuesta ${icons.arrowRight}</a>
        </div>
        <div class="services-grid">
          ${studioInfo.services
            .map(
              (srv) => `
            <article class="service-card">
              <div class="service-card__head">
                <span class="service-card__icon">${icons[srv.icon] || icons.building}</span>
                <span class="mono-pill">${esc(srv.tag)}</span>
              </div>
              <h3>${esc(srv.title)}</h3>
              <p>${esc(srv.desc)}</p>
              <ul class="check-list">
                ${srv.bullets.map((b) => `<li>${icons.check}<span>${esc(b)}</span></li>`).join('')}
              </ul>
            </article>`
            )
            .join('')}
        </div>
      </section>

      <!-- 7. El estudio y taller -->
      <section class="home-section" aria-labelledby="home-studio-title">
        <div class="atelier-split">
          <div class="atelier-split__media">
            <img src="${esc(studioInfo.atelierImage)}"${photoSet(studioInfo.atelierImage)} width="1152" height="864" loading="lazy" decoding="async"
              alt="Mesa de trabajo en Estudio Rivera con maqueta arquitectónica en madera, muestras de travertino, concreto, cedro, aluminio negro y planos enrollados" />
          </div>
          <div class="atelier-split__body">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>El estudio</p>
            <h2 id="home-studio-title">Taller de arquitectura en Cuernavaca</h2>
            <p>Fundado por <strong>${esc(studioInfo.architect)}</strong>, Estudio Rivera combina el rigor de la maqueta física y la selección táctil de materiales regionales con visualización digital de precisión.</p>
            <p>Trabajamos con grupos pequeños de clientes cada año para dedicar atención directa a cada terreno, su normativa y su ejecución en obra.</p>
            <dl class="recognition-list">
              ${studioInfo.recognitions
                .map((r) => `<div><dt>${esc(r.year)}</dt><dd><strong>${esc(r.award)}</strong><span>${esc(r.project)}</span></dd></div>`)
                .join('')}
            </dl>
            <div class="home__actions">
              <a class="btn btn--primary" href="#/estudio">Conocer el estudio ${icons.arrowRight}</a>
              <a class="btn btn--ghost" href="#/contacto">Hablar con nosotros</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Preguntas frecuentes -->
      <section class="home-section" aria-labelledby="faq-title">
        <div class="faq-layout">
          <div class="section-head">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Preguntas frecuentes</p>
            <h2 id="faq-title">Dudas habituales antes de empezar</h2>
            <p class="section-head__lede">Información práctica sobre tiempos, alcance, visor 3D y cobertura geográfica del despacho.</p>
            <a class="text-link" href="#/privacidad" style="margin-top: 16px;">${icons.shield} Consultar Aviso de Privacidad</a>
          </div>
          <div class="faq-list">
            ${studioInfo.faqs
              .map(
                (item, i) => `
              <details class="faq-item"${i === 0 ? ' open' : ''}>
                <summary><span>${esc(item.q)}</span>${icons.chevronDown}</summary>
                <p>${esc(item.a)}</p>
              </details>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- 9. CTA de cierre -->
      <section class="home-section home-section--cta" aria-labelledby="cta-title">
        <div class="cta-banner">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Primera reunión diagnóstica</p>
            <h2 id="cta-title">¿Tienes un terreno o proyecto en mente?</h2>
            <p>Cuéntanos la ubicación, superficie aproximada y tus objetivos. Respondemos en menos de 48 horas hábiles con los siguientes pasos y un plan de trabajo a la medida.</p>
          </div>
          <div class="cta-banner__actions">
            <a class="btn btn--primary" href="#/contacto">Solicitar consulta inicial ${icons.arrowRight}</a>
            <a class="btn btn--ghost" href="#/privacidad">Aviso de Privacidad</a>
          </div>
        </div>
      </section>
    </div>
  `);

  // Interacción: selector de vistas del hero (Render / Interior / Maqueta 3D)
  const heroImg = node.querySelector('.hero-img');
  const heroCaption = node.querySelector('.hero-caption-text');
  const modeById = new Map(heroModes.map((m) => [m.id, m]));
  node.querySelector('.hero-switcher')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-hero-mode]');
    if (!btn) return;
    const mode = modeById.get(btn.dataset.heroMode);
    if (!mode) return;
    for (const b of node.querySelectorAll('.hero-switcher__btn')) {
      b.setAttribute('aria-selected', String(b === btn));
    }
    const set = photoSet(mode.src).match(/srcset="([^"]+)"/);
    if (set) heroImg.srcset = set[1];
    else heroImg.removeAttribute('srcset');
    heroImg.src = mode.src;
    heroImg.alt = mode.alt;
    heroCaption.textContent = mode.caption;
  });

  // Interacción: filtro de proyectos por categoría
  const tiles = [...node.querySelectorAll('.project-tile')];
  node.querySelector('.filter-bar')?.addEventListener('click', (e) => {
    const chip = e.target.closest('[data-filter]');
    if (!chip) return;
    const f = chip.dataset.filter;
    for (const c of node.querySelectorAll('.filter-chip')) {
      c.setAttribute('aria-pressed', String(c === chip));
    }
    for (const tile of tiles) {
      const show = f === 'todos' || (f === '3d' ? tile.dataset['3d'] === '1' : tile.dataset.cat === f);
      tile.hidden = !show;
    }
  });

  return { node };
}
