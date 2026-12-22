import{a as r}from"./chunk-5RDCSTCP.js";import{a as e}from"./chunk-HQ25AWGZ.js";import{a as m,b as n,c as u}from"./chunk-HOFMZO5R.js";function S(){let a=m(`
    <div class="page contact-page">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Contacto y citas</p>
        <h1>Inicia tu proyecto</h1>
        <p class="lede">Comp\xE1rtenos los datos generales de tu terreno o inmueble. Preparamos una primera reuni\xF3n diagn\xF3stica para revisar alcances, normativa, tiempos y honorarios.</p>
      </header>

      <div class="contact-layout">
        <div class="contact-card">
          <form class="contact-form" novalidate>
            <div class="form-row">
              <div class="field">
                <label for="c-name">Nombre completo *</label>
                <input id="c-name" name="name" type="text" required autocomplete="name" placeholder="Ej. Mariana Ortega" />
              </div>
              <div class="field">
                <label for="c-email">Correo electr\xF3nico *</label>
                <input id="c-email" name="email" type="email" required autocomplete="email" placeholder="nombre@correo.com" />
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label for="c-type">Tipo de proyecto *</label>
                <select id="c-type" name="type" required>
                  <option value="">Selecciona una opci\xF3n</option>
                  <option value="Vivienda unifamiliar nueva">Vivienda unifamiliar nueva</option>
                  <option value="Casa en terreno con pendiente">Casa en terreno con pendiente</option>
                  <option value="Rehabilitaci\xF3n o ampliaci\xF3n">Rehabilitaci\xF3n o ampliaci\xF3n</option>
                  <option value="Pabell\xF3n / estudio / hospitalidad">Pabell\xF3n, estudio u hospitalidad</option>
                  <option value="Consultor\xEDa y visor 3D">Consultor\xEDa bioclim\xE1tica / Visor 3D</option>
                </select>
              </div>
              <div class="field">
                <label for="c-location">Ubicaci\xF3n del predio *</label>
                <input id="c-location" name="location" type="text" required placeholder="Ej. Jiutepec o Cuernavaca, Morelos" />
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label for="c-area">Superficie estimada (m\xB2)</label>
                <input id="c-area" name="area" type="text" placeholder="Ej. Terreno 500 m\xB2 \xB7 Obra 220 m\xB2" />
              </div>
              <div class="field">
                <label for="c-phone">Tel\xE9fono / WhatsApp (opcional)</label>
                <input id="c-phone" name="phone" type="tel" autocomplete="tel" placeholder="+52 777 000 0000" />
              </div>
            </div>

            <div class="field">
              <label for="c-message">Cu\xE9ntanos sobre tu terreno y objetivos *</label>
              <textarea id="c-message" name="message" rows="4" required placeholder="Describe n\xFAmero de rec\xE1maras, si el terreno tiene pendiente, vistas principales o fecha estimada de inicio\u2026"></textarea>
            </div>

            <label class="consent-check">
              <input type="checkbox" name="privacy" required />
              <span>He le\xEDdo y acepto el <a href="#/privacidad">Aviso de Privacidad Integral</a> para el tratamiento de mis datos de contacto.</span>
            </label>

            <p class="form-error" role="alert" hidden></p>

            <div class="form-actions">
              <button type="submit" class="btn btn--primary">Enviar solicitud de consulta ${e.arrowRight}</button>
              <span class="form-hint">Respuesta habitual en menos de 48 h h\xE1biles.</span>
            </div>
          </form>

          <div class="contact-success" hidden>
            <span class="contact-success__icon">${e.check}</span>
            <h2>As\xED se ver\xEDa la confirmaci\xF3n</h2>
            <p class="contact-success__summary"></p>
            <dl class="contact-success__folio">
              <div><dt>Folio de ejemplo</dt><dd class="folio-code"></dd></div>
              <div><dt>Estado</dt><dd>Demostraci\xF3n: no se envi\xF3 ning\xFAn dato</dd></div>
            </dl>
            <button type="button" class="btn btn--tonal" data-reset-form>Volver al formulario</button>
          </div>
        </div>

        <aside class="contact-aside" aria-label="Informaci\xF3n directa del estudio">
          <div class="info-card">
            <p class="eyebrow">Datos de contacto</p>
            <h2>Taller en Cuernavaca</h2>
            <ul class="contact-details">
              <li>
                ${e.mapPin}
                <div><strong>Direcci\xF3n</strong><span>${n(r.address)}</span></div>
              </li>
              <li>
                ${e.clock}
                <div><strong>Horario de atenci\xF3n</strong><span>${n(r.hours)}</span></div>
              </li>
              <li>
                ${e.mail}
                <div><strong>Correo de proyectos</strong><a href="mailto:${n(r.email)}">${n(r.email)}</a></div>
              </li>
              <li>
                ${e.shield}
                <div><strong>Privacidad y Derechos ARCO</strong><a href="#/privacidad">Consultar Aviso de Privacidad</a></div>
              </li>
            </ul>
            <p class="tag">Datos ilustrativos de demostraci\xF3n</p>
          </div>

          <div class="info-card info-card--tonal">
            <h3>\xBFQuieres ver primero c\xF3mo entregamos un anteproyecto?</h3>
            <p>Explora el plano interactivo, la topograf\xEDa y el simulador solar en vivo de Casa Umbral.</p>
            <a class="btn btn--primary btn--small" href="#/proyectos/casa-umbral/casa">${e.isoView} Abrir Casa Umbral 3D</a>
          </div>
        </aside>
      </div>
    </div>
  `),i=a.querySelector(".contact-form"),t=a.querySelector(".form-error"),s=a.querySelector(".contact-success"),v=a.querySelector(".contact-success__summary"),f=a.querySelector(".folio-code");return i.addEventListener("submit",b=>{b.preventDefault();let o=new FormData(i),c=String(o.get("name")||"").trim(),l=String(o.get("email")||"").trim(),d=String(o.get("type")||"").trim(),p=String(o.get("location")||"").trim(),h=String(o.get("message")||"").trim(),y=o.get("privacy")==="on";if(!c||!l||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l)||!d||!p||!h){t.textContent="Por favor completa todos los campos obligatorios con un correo electr\xF3nico v\xE1lido.",t.hidden=!1;return}if(!y){t.textContent="Para continuar es necesario aceptar el Aviso de Privacidad Integral.",t.hidden=!1;return}t.hidden=!0;let g=`ER-2026-${String(Math.floor(1e3+Math.random()*9e3))}`;f.textContent=g,v.textContent=`Gracias, ${c}. Este es un sitio de demostraci\xF3n: tu inter\xE9s en \xAB${d}\xBB en ${p} no se envi\xF3 a nadie.`,i.hidden=!0,s.hidden=!1,u("Ejemplo de confirmaci\xF3n. No se envi\xF3 ning\xFAn dato."),s.scrollIntoView({block:"center"})}),a.querySelector("[data-reset-form]")?.addEventListener("click",()=>{i.reset(),i.hidden=!1,s.hidden=!0}),{node:a}}export{S as createContactView};
