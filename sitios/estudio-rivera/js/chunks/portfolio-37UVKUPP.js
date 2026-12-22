import{b as l,e as n,f as p}from"./chunk-UXC34BMZ.js";import{a as c}from"./chunk-HQ25AWGZ.js";import"./chunk-GW3DMNYR.js";import{a as h,b as e,h as $}from"./chunk-HOFMZO5R.js";function m(a){let{site:s,levels:o}=a,t=Math.abs(s.backLevel-s.frontLevel).toFixed(2),d=a.images.render||a.images.card,r=a.interactive3d?`
      <nav class="direct-links" aria-label="Accesos directos a ${e(a.name)}">
        Vistas interactivas
        <ul>
          ${n.map(i=>`<li><a href="${l(a.id,i.id)}">${e(i.name)}</a></li>`).join("")}
        </ul>
      </nav>`:`
      <div class="material-chips" aria-label="Materiales principales">
        ${(a.materials||[]).slice(0,3).map(i=>`<span class="material-chip"><i style="--sw:${e(i.swatch)}"></i>${e(i.name)}</span>`).join("")}
      </div>`;return`
    <article class="project-card" data-cat="${e(a.category)}" data-3d="${a.interactive3d?"1":"0"}" aria-labelledby="card-${e(a.id)}">
      <a class="project-card__media" href="${l(a.id)}" tabindex="-1" aria-hidden="true">
        <img src="${e(d)}"${$(d)} width="${a.images.interior?"1344":"1152"}" height="${a.images.interior?"756":"864"}" loading="lazy" decoding="async" alt="" />
        ${a.interactive3d?`<span class="project-tile__badge">${c.isoView} Interactivo 3D</span>`:`<span class="project-tile__badge project-tile__badge--neutral">${e(a.year)}</span>`}
      </a>
      <div class="project-card__body">
        <p class="eyebrow">${e(a.index)} \xB7 ${e(a.type)}</p>
        <h2 id="card-${e(a.id)}">${e(a.name)}</h2>
        <p class="project-card__place">${e(a.location)} \xB7 ${e(a.year)}</p>
        <p class="project-card__desc">${e(a.summary)}</p>
        <dl class="facts">
          <div><dt>Tipo de obra</dt><dd>${e(a.type)}</dd></div>
          <div><dt>Predio</dt><dd>${s.area} m\xB2 \xB7 ${s.width} \xD7 ${s.depth} m</dd></div>
          <div><dt>Construido</dt><dd>${a.builtArea} m\xB2</dd></div>
          <div><dt>Topograf\xEDa</dt><dd>${Number(t)>0?`Desnivel ${t} m \xB7 cubierta +${o.roofTop.toFixed(2)}`:`Predio plano \xB7 cubierta +${o.roofTop.toFixed(2)}`}</dd></div>
        </dl>
        <div class="project-card__actions">
          <a class="btn btn--primary" href="${l(a.id)}">Explorar proyecto ${c.arrowRight}</a>
          ${a.interactive3d?`<a class="btn btn--tonal" href="${l(a.id,"casa")}">${c.isoView} Abrir Modelo 3D</a>`:""}
        </div>
        ${r}
        <p class="tag">${e(a.status)}</p>
      </div>
    </article>`}function g(a){let s=h(`
    <div class="page portfolio">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Portafolio \xB7 ${a.length} obras</p>
        <h1>Proyectos</h1>
        <p class="lede">Casas, pabellones y rehabilitaciones en Morelos dise\xF1adas desde la pendiente, el asoleamiento y los materiales locales.</p>
      </header>

      <div class="filter-bar" role="group" aria-label="Filtrar portafolio">
        ${p.map((t,d)=>`
          <button type="button" class="filter-chip" aria-pressed="${d===0?"true":"false"}" data-filter="${e(t.id)}">${e(t.label)}</button>`).join("")}
      </div>

      <div class="portfolio-list">
        ${a.map(m).join("")}
      </div>

      <section class="compare-section" aria-labelledby="compare-title">
        <div class="section-head">
          <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Resumen t\xE9cnico</p>
          <h2 id="compare-title">Comparativa de proyectos</h2>
        </div>
        <div class="table-wrap">
          <table class="compare-table">
            <thead>
              <tr>
                <th scope="col">Proyecto</th>
                <th scope="col">Ubicaci\xF3n</th>
                <th scope="col">Tipolog\xEDa</th>
                <th scope="col">Predio</th>
                <th scope="col">Construido</th>
                <th scope="col">A\xF1o</th>
                <th scope="col">Experiencia</th>
              </tr>
            </thead>
            <tbody>
              ${a.map(t=>`
                <tr>
                  <th scope="row"><a href="${l(t.id)}">${e(t.index)} \xB7 ${e(t.name)}</a></th>
                  <td>${e(t.location)}</td>
                  <td>${e(t.categoryLabel)}</td>
                  <td class="num-cell">${t.site.area} m\xB2</td>
                  <td class="num-cell">${t.builtArea} m\xB2</td>
                  <td class="num-cell">${e(t.year)}</td>
                  <td>${t.interactive3d?`<a class="chip-link" href="${l(t.id,"casa")}">Plano + Visor 3D</a>`:`<a class="chip-link" href="${l(t.id)}">Ficha y planta</a>`}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  `),o=[...s.querySelectorAll(".project-card")];return s.querySelector(".filter-bar")?.addEventListener("click",t=>{let d=t.target.closest("[data-filter]");if(!d)return;let r=d.dataset.filter;for(let i of s.querySelectorAll(".filter-chip"))i.setAttribute("aria-pressed",String(i===d));for(let i of o){let b=r==="todos"||(r==="3d"?i.dataset["3d"]==="1":i.dataset.cat===r);i.hidden=!b}}),{node:s}}export{g as createPortfolio};
