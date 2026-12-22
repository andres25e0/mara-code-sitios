import{a as l}from"./chunks/chunk-5RDCSTCP.js";import{a as E,b as u,c as $,d as S,e as w,f as C}from"./chunks/chunk-UXC34BMZ.js";import{a as r}from"./chunks/chunk-HQ25AWGZ.js";import"./chunks/chunk-GW3DMNYR.js";import{a as R,b as i,h}from"./chunks/chunk-HOFMZO5R.js";function T(e){let a=e.images.render||e.images.card,s=!!e.images.interior,c=e.interactive3d?`<span class="project-tile__badge">${r.isoView} Interactivo 3D</span>`:`<span class="project-tile__badge project-tile__badge--neutral">${i(e.year)}</span>`;return`
    <article class="project-tile" data-cat="${i(e.category)}" data-3d="${e.interactive3d?"1":"0"}">
      <a class="project-tile__media" href="${u(e.id)}">
        <img src="${i(a)}"${h(a)} width="${s?"1344":"1152"}" height="${s?"756":"864"}" loading="lazy" decoding="async"
          alt="Render arquitect\xF3nico de ${i(e.name)} en ${i(e.location)}" />
        ${c}
      </a>
      <div class="project-tile__body">
        <div class="project-tile__meta">
          <span class="mono-pill">${i(e.index)}</span>
          <span>${i(e.categoryLabel)}</span>
          <span aria-hidden="true">\xB7</span>
          <span>${i(e.location)}</span>
        </div>
        <h3><a href="${u(e.id)}">${i(e.name)}</a></h3>
        <p class="project-tile__summary">${i(e.summary)}</p>
        <dl class="project-tile__specs">
          <div><dt>Predio</dt><dd>${e.site.area} m\xB2</dd></div>
          <div><dt>Construido</dt><dd>${e.builtArea} m\xB2</dd></div>
          <div><dt>A\xF1o</dt><dd>${i(e.year)}</dd></div>
        </dl>
        <div class="project-tile__footer">
          <a class="text-link" href="${u(e.id)}">Plano y ficha ${r.arrowRight}</a>
          ${e.interactive3d?`<a class="chip-link" href="${u(e.id,"casa")}">${r.isoView} Modelo 3D</a>`:""}
        </div>
      </div>
    </article>`}function A(e){let a=e[0],s=[{id:"render",label:"Render",src:a.images.render,alt:"Render arquitect\xF3nico fotorrealista de Casa Umbral: planta baja de concreto aparente elevado sobre el jard\xEDn en pendiente, terraza de madera con p\xE9rgola y volumen superior de cedro vertical.",caption:"Casa Umbral \xB7 Render fotogr\xE1fico exterior"},{id:"interior",label:"Interior",src:a.images.interior,alt:"Vista interior fotorrealista de Casa Umbral: estancia y comedor con muros claros, pisos de roble y canceles abiertos hacia la terraza con p\xE9rgola y el jard\xEDn.",caption:"Casa Umbral \xB7 Estancia, comedor y terraza norte"},{id:"maqueta",label:"Maqueta 3D",src:a.images.hero,alt:"Maqueta digital 3D de Casa Umbral sobre el predio en pendiente con vegetaci\xF3n y curvas de nivel.",caption:"Casa Umbral \xB7 Maqueta digital del visor 3D"}],c=R(`
    <div class="home-page">
      <!-- 1. Hero principal -->
      <section class="home" aria-labelledby="home-title">
        <div class="home__intro">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Estudio de arquitectura \xB7 Cuernavaca, Morelos</p>
          <h1 class="home__title" id="home-title">
            <span>Alejandro Rivera</span>
            <span class="home__subtitle">Arquitectura precisa en di\xE1logo con el paisaje.</span>
          </h1>
          <p class="home__lede">Dise\xF1amos vivienda contempor\xE1nea, pabellones y rehabilitaciones para climas c\xE1lidos. Cada obra comienza leyendo el terreno y se recorre en plano interactivo y modelo 3D antes de construir.</p>
          <div class="home__actions">
            <a class="btn btn--primary" href="#/proyectos">Explorar proyectos ${r.arrowRight}</a>
            <a class="btn btn--tonal" href="${u(a.id,"casa")}">${r.isoView} Abrir visor 3D</a>
          </div>
          <dl class="home__metrics" aria-label="Cifras del estudio">
            ${l.metrics.map(t=>`<div><dt>${i(t.label)}</dt><dd>${i(t.value)}</dd></div>`).join("")}
          </dl>
        </div>

        <div class="home__media home__media--showcase">
          <div class="hero-switcher" role="tablist" aria-label="Cambiar vista de Casa Umbral">
            ${s.map((t,o)=>`
              <button type="button" class="hero-switcher__btn" role="tab" aria-selected="${o===0?"true":"false"}" data-hero-mode="${t.id}">
                ${i(t.label)}
              </button>`).join("")}
          </div>
          <div class="home__stage-frame">
            <img class="hero-img" src="${i(s[0].src)}"${h(s[0].src,"(max-width: 1024px) 94vw, 58vw")} width="1344" height="756" fetchpriority="high" decoding="async" alt="${i(s[0].alt)}" />
          </div>
          <div class="home__caption">
            <span class="hero-caption-text">${i(s[0].caption)}</span>
            <a class="home__caption-link" href="${u(a.id)}">Recorrer proyecto ${r.arrowRight}</a>
          </div>
        </div>
      </section>

      <!-- 2. Principios de dise\xF1o -->
      <section class="home-section" aria-labelledby="pillars-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Filosof\xEDa del despacho</p>
          <h2 id="pillars-title">Cuatro principios que gu\xEDan cada proyecto</h2>
          <p class="section-head__lede">Un enfoque claro que combina lectura topogr\xE1fica, arquitectura pasiva y herramientas digitales abiertas para que el cliente tome decisiones informadas.</p>
        </div>
        <div class="pillars-grid">
          ${l.pillars.map((t,o)=>`
            <article class="pillar-card pillar-card--${i(t.accent)}">
              <span class="pillar-card__num">0${o+1}</span>
              <h3>${i(t.title)}</h3>
              <p>${i(t.desc)}</p>
            </article>`).join("")}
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
          <a class="btn btn--ghost" href="#/proyectos">Ver cat\xE1logo y comparativa ${r.arrowRight}</a>
        </div>

        <div class="filter-bar" role="group" aria-label="Filtrar proyectos por categor\xEDa">
          ${C.map((t,o)=>`
            <button type="button" class="filter-chip" aria-pressed="${o===0?"true":"false"}" data-filter="${i(t.id)}">${i(t.label)}</button>`).join("")}
        </div>

        <div class="projects-grid">
          ${e.map(T).join("")}
        </div>
      </section>

      <!-- 4. Spotlight interactivo: Casa Umbral 3D -->
      <section class="home-section" aria-labelledby="spotlight-title">
        <div class="spotlight-card">
          <div class="spotlight-card__copy">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Experiencia interactiva para clientes</p>
            <h2 id="spotlight-title">Recorre tu casa antes de colocar la primera piedra</h2>
            <p class="spotlight-card__lede">En lugar de planos est\xE1ticos dif\xEDciles de interpretar, cada anteproyecto incluye un explorador web con topograf\xEDa real, despiece por capas, corte en planta y simulaci\xF3n solar precisa para la ubicaci\xF3n exacta del predio.</p>

            <div class="spotlight-views">
              ${w.map((t,o)=>`
                <a class="spotlight-view-item" href="${u(a.id,t.id)}">
                  <span class="spotlight-view-item__num">0${o+1}</span>
                  <div>
                    <strong>${i(t.name)}</strong>
                    <span>${t.id==="plano"?"Plano SVG con zoom a escala y planta baja interior":t.id==="terreno"?"Maqueta 3D con pendiente real y curvas cada 0.25 m":"Modelo despiezable por capas, plantas y sol en vivo"}</span>
                  </div>
                  ${r.arrowUpRight}
                </a>`).join("")}
            </div>
          </div>

          <div class="spotlight-card__gallery">
            <figure class="spotlight-shot spotlight-shot--main">
              <img src="${i(a.images.render)}"${h(a.images.render)} width="1344" height="756" loading="lazy" decoding="async" alt="Render exterior de Casa Umbral con p\xE9rgola y jard\xEDn" />
              <figcaption>Render fotogr\xE1fico \xB7 Fachada norte y p\xE9rgola</figcaption>
            </figure>
            <figure class="spotlight-shot">
              <img src="${i(a.images.interior)}"${h(a.images.interior)} width="1344" height="756" loading="lazy" decoding="async" alt="Interior de estancia y comedor de Casa Umbral" />
              <figcaption>Interior \xB7 Luz de ma\xF1ana y conexi\xF3n al jard\xEDn</figcaption>
            </figure>
            <figure class="spotlight-shot">
              <img src="${i(a.images.staticExploded)}"${h(a.images.staticExploded)} width="1600" height="1000" loading="lazy" decoding="async" alt="Capas constructivas separadas en 3D" />
              <figcaption>Visor 3D \xB7 Despiece estructural por niveles</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- 5. Metodolog\xEDa paso a paso -->
      <section class="home-section" aria-labelledby="process-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Metodolog\xEDa desglosada</p>
          <h2 id="process-title">C\xF3mo trabajamos de principio a fin</h2>
          <p class="section-head__lede">Un proceso transparente en cuatro etapas con entregables claros, revisiones peri\xF3dicas y control t\xE9cnico desde el primer levantamiento hasta la obra terminada.</p>
        </div>
        <ol class="process-grid">
          ${l.process.map(t=>`
            <li class="process-card">
              <div class="process-card__top">
                <span class="process-card__step">${i(t.step)}</span>
                <span class="process-card__time">${r.clock} ${i(t.duration)}</span>
              </div>
              <h3>${i(t.title)}</h3>
              <p>${i(t.summary)}</p>
              <ul class="check-list">
                ${t.deliverables.map(o=>`<li>${r.check}<span>${i(o)}</span></li>`).join("")}
              </ul>
            </li>`).join("")}
        </ol>
      </section>

      <!-- 6. Servicios y alcances -->
      <section class="home-section" aria-labelledby="services-title">
        <div class="section-head section-head--row">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Servicios y alcances</p>
            <h2 id="services-title">Soluciones arquitect\xF3nicas a la medida</h2>
            <p class="section-head__lede">Acompa\xF1amos proyectos residenciales y culturales con alcance flexible: desde el anteproyecto conceptual hasta la direcci\xF3n integral de obra.</p>
          </div>
          <a class="btn btn--tonal" href="#/contacto">Solicitar propuesta ${r.arrowRight}</a>
        </div>
        <div class="services-grid">
          ${l.services.map(t=>`
            <article class="service-card">
              <div class="service-card__head">
                <span class="service-card__icon">${r[t.icon]||r.building}</span>
                <span class="mono-pill">${i(t.tag)}</span>
              </div>
              <h3>${i(t.title)}</h3>
              <p>${i(t.desc)}</p>
              <ul class="check-list">
                ${t.bullets.map(o=>`<li>${r.check}<span>${i(o)}</span></li>`).join("")}
              </ul>
            </article>`).join("")}
        </div>
      </section>

      <!-- 7. El estudio y taller -->
      <section class="home-section" aria-labelledby="home-studio-title">
        <div class="atelier-split">
          <div class="atelier-split__media">
            <img src="${i(l.atelierImage)}"${h(l.atelierImage)} width="1152" height="864" loading="lazy" decoding="async"
              alt="Mesa de trabajo en Estudio Rivera con maqueta arquitect\xF3nica en madera, muestras de travertino, concreto, cedro, aluminio negro y planos enrollados" />
          </div>
          <div class="atelier-split__body">
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>El estudio</p>
            <h2 id="home-studio-title">Taller de arquitectura en Cuernavaca</h2>
            <p>Fundado por <strong>${i(l.architect)}</strong>, Estudio Rivera combina el rigor de la maqueta f\xEDsica y la selecci\xF3n t\xE1ctil de materiales regionales con visualizaci\xF3n digital de precisi\xF3n.</p>
            <p>Trabajamos con grupos peque\xF1os de clientes cada a\xF1o para dedicar atenci\xF3n directa a cada terreno, su normativa y su ejecuci\xF3n en obra.</p>
            <dl class="recognition-list">
              ${l.recognitions.map(t=>`<div><dt>${i(t.year)}</dt><dd><strong>${i(t.award)}</strong><span>${i(t.project)}</span></dd></div>`).join("")}
            </dl>
            <div class="home__actions">
              <a class="btn btn--primary" href="#/estudio">Conocer el estudio ${r.arrowRight}</a>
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
            <p class="section-head__lede">Informaci\xF3n pr\xE1ctica sobre tiempos, alcance, visor 3D y cobertura geogr\xE1fica del despacho.</p>
            <a class="text-link" href="#/privacidad" style="margin-top: 16px;">${r.shield} Consultar Aviso de Privacidad</a>
          </div>
          <div class="faq-list">
            ${l.faqs.map((t,o)=>`
              <details class="faq-item"${o===0?" open":""}>
                <summary><span>${i(t.q)}</span>${r.chevronDown}</summary>
                <p>${i(t.a)}</p>
              </details>`).join("")}
          </div>
        </div>
      </section>

      <!-- 9. CTA de cierre -->
      <section class="home-section home-section--cta" aria-labelledby="cta-title">
        <div class="cta-banner">
          <div>
            <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Primera reuni\xF3n diagn\xF3stica</p>
            <h2 id="cta-title">\xBFTienes un terreno o proyecto en mente?</h2>
            <p>Cu\xE9ntanos la ubicaci\xF3n, superficie aproximada y tus objetivos. Respondemos en menos de 48 horas h\xE1biles con los siguientes pasos y un plan de trabajo a la medida.</p>
          </div>
          <div class="cta-banner__actions">
            <a class="btn btn--primary" href="#/contacto">Solicitar consulta inicial ${r.arrowRight}</a>
            <a class="btn btn--ghost" href="#/privacidad">Aviso de Privacidad</a>
          </div>
        </div>
      </section>
    </div>
  `),n=c.querySelector(".hero-img"),f=c.querySelector(".hero-caption-text"),z=new Map(s.map(t=>[t.id,t]));c.querySelector(".hero-switcher")?.addEventListener("click",t=>{let o=t.target.closest("[data-hero-mode]");if(!o)return;let p=z.get(o.dataset.heroMode);if(!p)return;for(let y of c.querySelectorAll(".hero-switcher__btn"))y.setAttribute("aria-selected",String(y===o));let m=h(p.src).match(/srcset="([^"]+)"/);m?n.srcset=m[1]:n.removeAttribute("srcset"),n.src=p.src,n.alt=p.alt,f.textContent=p.caption});let U=[...c.querySelectorAll(".project-tile")];return c.querySelector(".filter-bar")?.addEventListener("click",t=>{let o=t.target.closest("[data-filter]");if(!o)return;let p=o.dataset.filter;for(let m of c.querySelectorAll(".filter-chip"))m.setAttribute("aria-pressed",String(m===o));for(let m of U){let y=p==="todos"||(p==="3d"?m.dataset["3d"]==="1":m.dataset.cat===p);m.hidden=!y}}),{node:c}}var P=document.getElementById("main"),v=document.querySelector(".site-header"),k=document.querySelector('meta[name="description"]'),x=new Map,g=null,L=!0,M=0,d={portfolio:()=>import("./chunks/portfolio-37UVKUPP.js"),studio:()=>import("./chunks/studio-PS5EL5HK.js"),contact:()=>import("./chunks/contact-VMRO7MWN.js"),privacy:()=>import("./chunks/privacy-73IE3NAY.js"),terms:()=>import("./chunks/privacy-73IE3NAY.js"),project:()=>import("./chunks/project-SLERYRXZ.js"),"not-found":()=>import("./chunks/not-found-RJZHWPJG.js")},_=new Set;function F(e){let a=E(e);!a||a.name==="home"||(!_.has(a.name)&&d[a.name]&&(_.add(a.name),d[a.name]().catch(()=>{})),a.name==="project"&&a.tab!=="plano"&&!_.has("viewer")&&(_.add("viewer"),import("./chunks/viewer-4MW46OSE.js").catch(()=>{})))}function H(e){return e.name==="project"?`project:${e.id}`:e.name}async function B(e){switch(e.name){case"home":return A($);case"portfolio":{let{createPortfolio:a}=await d.portfolio();return a($)}case"studio":{let{createStudioView:a}=await d.studio();return a()}case"contact":{let{createContactView:a}=await d.contact();return a()}case"privacy":{let{createPrivacyView:a}=await d.privacy();return a()}case"terms":{let{createTermsView:a}=await d.terms();return a()}case"project":{let a=S(e.id);if(!a){let{createNotFound:c}=await d["not-found"]();return c()}let{createProjectView:s}=await d.project();return s(a,$)}default:{let{createNotFound:a}=await d["not-found"]();return a()}}}function N(e){let a="Estudio Rivera";if(e.name==="home")return{title:`${a} \xB7 Arquitectura contempor\xE1nea en Morelos`,desc:"Estudio Rivera, despacho de arquitectura contempor\xE1nea en Cuernavaca, Morelos. Portafolio residencial, metodolog\xEDa y visor interactivo 3D con recorrido en primera persona."};if(e.name==="portfolio")return{title:`Proyectos \xB7 ${a}`,desc:"Portafolio de 4 proyectos arquitect\xF3nicos en Morelos con planos SVG interactivos, topograf\xEDa 3D y recorrido en primera persona."};if(e.name==="studio")return{title:`El Estudio \xB7 ${a}`,desc:"Metodolog\xEDa, servicios y filosof\xEDa bioclim\xE1tica de Alejandro Rivera y Estudio Rivera en Cuernavaca, Morelos."};if(e.name==="contact")return{title:`Contacto y consulta \xB7 ${a}`,desc:"Agenda una reuni\xF3n diagn\xF3stica con Estudio Rivera en Cuernavaca, Morelos para tu terreno o anteproyecto residencial."};if(e.name==="privacy")return{title:`Aviso de Privacidad \xB7 ${a}`,desc:"Aviso de Privacidad Integral y uso transparente de almacenamiento local del navegador en Estudio Rivera."};if(e.name==="terms")return{title:`T\xE9rminos de uso y cr\xE9ditos \xB7 ${a}`,desc:"T\xE9rminos de uso, licencias de tipograf\xEDas y cr\xE9ditos del sitio web de Estudio Rivera."};if(e.name==="project"){let s=S(e.id);if(s){let c=w.find(n=>n.id===e.tab);return{title:s.interactive3d?`${s.name} \xB7 ${c?c.name:""} \xB7 ${a}`:`${s.name} \xB7 ${a}`,desc:`${s.name} (${s.location}): ${s.summary}`}}}return{title:`P\xE1gina no encontrada \xB7 ${a}`,desc:"La p\xE1gina solicitada no se encontr\xF3 en el portafolio de Estudio Rivera."}}function G(e){let a=e.name==="home"?"home":e.name==="studio"?"estudio":e.name==="contact"?"contacto":e.name==="portfolio"||e.name==="project"?"proyectos":"";for(let s of document.querySelectorAll(".site-nav a"))s.dataset.nav===a?s.setAttribute("aria-current","page"):s.removeAttribute("aria-current")}async function D(){let e=++M,a=E(),s=H(a),c=N(a);if(document.title=c.title,k&&k.setAttribute("content",c.desc),G(a),g&&g.key===s){g.view.update?.(a);return}let n=x.get(s);if(!n){if(n=await B(a),e!==M)return;x.set(s,n)}if(g&&(g.view.leave?.(),g.view.node.remove()),P.replaceChildren(n.node),n.node.classList.remove("view"),n.node.offsetWidth,n.node.classList.add("view"),g={key:s,view:n},window.scrollTo(0,0),n.enter?.(a),!L){let f=n.node.querySelector("h1");f&&(f.setAttribute("tabindex","-1"),f.focus({preventScroll:!0}))}L=!1}window.addEventListener("hashchange",D);var V=e=>{let a=e.target?.closest?.('a[href^="#/"]');a&&F(a.getAttribute("href"))};document.addEventListener("pointerover",V,{passive:!0});document.addEventListener("focusin",V,{passive:!0});var q=v.querySelector(".menu-btn");function b(e){v.classList.contains("is-open")!==e&&(v.classList.toggle("is-open",e),q.setAttribute("aria-expanded",String(e)),q.setAttribute("aria-label",e?"Cerrar men\xFA":"Abrir men\xFA"))}q.addEventListener("click",()=>b(!v.classList.contains("is-open")));v.querySelector(".site-nav").addEventListener("click",e=>{e.target.closest("a")&&b(!1)});document.addEventListener("pointerdown",e=>{v.contains(e.target)||b(!1)});document.addEventListener("keydown",e=>{e.key!=="Escape"||!v.classList.contains("is-open")||(b(!1),q.focus())});window.addEventListener("hashchange",()=>b(!1));document.querySelector(".skip-link")?.addEventListener("click",e=>{e.preventDefault(),P.focus()});var I=()=>v.classList.toggle("is-scrolled",window.scrollY>4);window.addEventListener("scroll",I,{passive:!0});I();var j=document.getElementById("privacy-banner");if(j){let e="er_privacy_ack_v1",a=!1;try{a=window.localStorage.getItem(e)==="1"}catch{}a||(j.hidden=!1),j.querySelector("[data-dismiss-privacy]")?.addEventListener("click",()=>{j.hidden=!0;try{window.localStorage.setItem(e,"1")}catch{}})}D();
