import{a as s}from"./chunk-5RDCSTCP.js";import{a as i}from"./chunk-HQ25AWGZ.js";import{a as t,b as a,h as c}from"./chunk-HOFMZO5R.js";function p(){return{node:t(`
    <div class="page studio-page">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>El estudio \xB7 ${a(s.city)}</p>
        <h1>Alejandro Rivera</h1>
        <p class="lede">Pr\xE1ctica independiente de arquitectura residencial y paisaje enfocada en estructuras honestas, confort t\xE9rmico pasivo y transparencia digital en cada etapa de dise\xF1o.</p>
      </header>

      <section class="atelier-split atelier-split--top" aria-labelledby="studio-bio">
        <div class="atelier-split__media">
          <img src="${a(s.atelierImage)}"${c(s.atelierImage)} width="1152" height="864" fetchpriority="high" decoding="async"
            alt="Taller de Estudio Rivera en Cuernavaca con maqueta de madera, muestras de materiales y planos" />
        </div>
        <div class="atelier-split__body">
          <p class="eyebrow">Perfil del despacho</p>
          <h2 id="studio-bio">Arquitectura que respeta el sitio y acompa\xF1a al cliente</h2>
          <p>Estudio Rivera nace en Cuernavaca con la convicci\xF3n de que una buena casa se resuelve antes de dibujar la fachada: observando la pendiente natural, el recorrido del sol y el microclima del jard\xEDn.</p>
          <p>Integramos el oficio tradicional del taller \u2014maquetas f\xEDsicas, muestras de piedra, concreto y madera\u2014 con modelos web 3D interactivos para que cada familia recorra y valide su proyecto sin ambig\xFCedades.</p>
          <dl class="facts">
            <div><dt>Arquitecto titular</dt><dd>${a(s.architect)} \xB7 2011</dd></div>
            <div><dt>Sede</dt><dd>Cuernavaca, Morelos</dd></div>
            <div><dt>Especialidad</dt><dd>Vivienda en pendiente y clima c\xE1lido</dd></div>
            <div><dt>Atenci\xF3n</dt><dd><a href="#/contacto">Reuni\xF3n diagn\xF3stica previa cita</a></dd></div>
          </dl>
        </div>
      </section>

      <section class="studio-section" aria-labelledby="studio-metrics-title">
        <h2 class="sr-only" id="studio-metrics-title">Indicadores del estudio</h2>
        <dl class="metrics-strip">
          ${s.metrics.map(e=>`<div><dt>${a(e.label)}</dt><dd>${a(e.value)}</dd></div>`).join("")}
        </dl>
      </section>

      <section class="studio-section" aria-labelledby="studio-process-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Proceso de trabajo</p>
          <h2 id="studio-process-title">Cuatro etapas con entregables claros</h2>
        </div>
        <ol class="process-grid">
          ${s.process.map(e=>`
            <li class="process-card">
              <div class="process-card__top">
                <span class="process-card__step">${a(e.step)}</span>
                <span class="process-card__time">${i.clock} ${a(e.duration)}</span>
              </div>
              <h3>${a(e.title)}</h3>
              <p>${a(e.summary)}</p>
              <ul class="check-list">
                ${e.deliverables.map(d=>`<li>${i.check}<span>${a(d)}</span></li>`).join("")}
              </ul>
            </li>`).join("")}
        </ol>
      </section>

      <section class="studio-section" aria-labelledby="studio-services-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Servicios</p>
          <h2 id="studio-services-title">Alcances y especialidades</h2>
        </div>
        <div class="services-grid">
          ${s.services.map(e=>`
            <article class="service-card">
              <div class="service-card__head">
                <span class="service-card__icon">${i[e.icon]||i.building}</span>
                <span class="mono-pill">${a(e.tag)}</span>
              </div>
              <h3>${a(e.title)}</h3>
              <p>${a(e.desc)}</p>
              <ul class="check-list">
                ${e.bullets.map(d=>`<li>${i.check}<span>${a(d)}</span></li>`).join("")}
              </ul>
            </article>`).join("")}
        </div>
      </section>

      <section class="studio-section" aria-labelledby="studio-faq-title">
        <div class="faq-layout">
          <div class="section-head">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Preguntas frecuentes</p>
            <h2 id="studio-faq-title">Todo lo que necesitas saber</h2>
            <p class="section-head__lede">\xBFTienes una duda espec\xEDfica sobre tu terreno o presupuesto?</p>
            <a class="btn btn--primary" href="#/contacto" style="margin-top: 20px;">Escribir al estudio ${i.arrowRight}</a>
          </div>
          <div class="faq-list">
            ${s.faqs.map((e,d)=>`
              <details class="faq-item"${d===0?" open":""}>
                <summary><span>${a(e.q)}</span>${i.chevronDown}</summary>
                <p>${a(e.a)}</p>
              </details>`).join("")}
          </div>
        </div>
      </section>
    </div>
  `)}}export{p as createStudioView};
