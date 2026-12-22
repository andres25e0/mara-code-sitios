// Vista dedicada del Estudio: perfil del arquitecto, metodología, servicios y preguntas frecuentes
import { el, esc, photoSet } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { studioInfo } from '../data/studio.js';

export function createStudioView() {
  const node = el(`
    <div class="page studio-page">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>El estudio · ${esc(studioInfo.city)}</p>
        <h1>Alejandro Rivera</h1>
        <p class="lede">Práctica independiente de arquitectura residencial y paisaje enfocada en estructuras honestas, confort térmico pasivo y transparencia digital en cada etapa de diseño.</p>
      </header>

      <section class="atelier-split atelier-split--top" aria-labelledby="studio-bio">
        <div class="atelier-split__media">
          <img src="${esc(studioInfo.atelierImage)}"${photoSet(studioInfo.atelierImage)} width="1152" height="864" fetchpriority="high" decoding="async"
            alt="Taller de Estudio Rivera en Cuernavaca con maqueta de madera, muestras de materiales y planos" />
        </div>
        <div class="atelier-split__body">
          <p class="eyebrow">Perfil del despacho</p>
          <h2 id="studio-bio">Arquitectura que respeta el sitio y acompaña al cliente</h2>
          <p>Estudio Rivera nace en Cuernavaca con la convicción de que una buena casa se resuelve antes de dibujar la fachada: observando la pendiente natural, el recorrido del sol y el microclima del jardín.</p>
          <p>Integramos el oficio tradicional del taller —maquetas físicas, muestras de piedra, concreto y madera— con modelos web 3D interactivos para que cada familia recorra y valide su proyecto sin ambigüedades.</p>
          <dl class="facts">
            <div><dt>Arquitecto titular</dt><dd>${esc(studioInfo.architect)} · 2011</dd></div>
            <div><dt>Sede</dt><dd>Cuernavaca, Morelos</dd></div>
            <div><dt>Especialidad</dt><dd>Vivienda en pendiente y clima cálido</dd></div>
            <div><dt>Atención</dt><dd><a href="#/contacto">Reunión diagnóstica previa cita</a></dd></div>
          </dl>
        </div>
      </section>

      <section class="studio-section" aria-labelledby="studio-metrics-title">
        <h2 class="sr-only" id="studio-metrics-title">Indicadores del estudio</h2>
        <dl class="metrics-strip">
          ${studioInfo.metrics.map((m) => `<div><dt>${esc(m.label)}</dt><dd>${esc(m.value)}</dd></div>`).join('')}
        </dl>
      </section>

      <section class="studio-section" aria-labelledby="studio-process-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Proceso de trabajo</p>
          <h2 id="studio-process-title">Cuatro etapas con entregables claros</h2>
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

      <section class="studio-section" aria-labelledby="studio-services-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Servicios</p>
          <h2 id="studio-services-title">Alcances y especialidades</h2>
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

      <section class="studio-section" aria-labelledby="studio-faq-title">
        <div class="faq-layout">
          <div class="section-head">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Preguntas frecuentes</p>
            <h2 id="studio-faq-title">Todo lo que necesitas saber</h2>
            <p class="section-head__lede">¿Tienes una duda específica sobre tu terreno o presupuesto?</p>
            <a class="btn btn--primary" href="#/contacto" style="margin-top: 20px;">Escribir al estudio ${icons.arrowRight}</a>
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
    </div>
  `);

  return { node };
}
