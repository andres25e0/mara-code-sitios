// Vista de Contacto: formulario de solicitud de consulta con validación y consentimiento de privacidad
import { el, esc, announce } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { studioInfo } from '../data/studio.js';

export function createContactView() {
  const node = el(`
    <div class="page contact-page">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Contacto y citas</p>
        <h1>Inicia tu proyecto</h1>
        <p class="lede">Compártenos los datos generales de tu terreno o inmueble. Preparamos una primera reunión diagnóstica para revisar alcances, normativa, tiempos y honorarios.</p>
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
                <label for="c-email">Correo electrónico *</label>
                <input id="c-email" name="email" type="email" required autocomplete="email" placeholder="nombre@correo.com" />
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label for="c-type">Tipo de proyecto *</label>
                <select id="c-type" name="type" required>
                  <option value="">Selecciona una opción</option>
                  <option value="Vivienda unifamiliar nueva">Vivienda unifamiliar nueva</option>
                  <option value="Casa en terreno con pendiente">Casa en terreno con pendiente</option>
                  <option value="Rehabilitación o ampliación">Rehabilitación o ampliación</option>
                  <option value="Pabellón / estudio / hospitalidad">Pabellón, estudio u hospitalidad</option>
                  <option value="Consultoría y visor 3D">Consultoría bioclimática / Visor 3D</option>
                </select>
              </div>
              <div class="field">
                <label for="c-location">Ubicación del predio *</label>
                <input id="c-location" name="location" type="text" required placeholder="Ej. Jiutepec o Cuernavaca, Morelos" />
              </div>
            </div>

            <div class="form-row">
              <div class="field">
                <label for="c-area">Superficie estimada (m²)</label>
                <input id="c-area" name="area" type="text" placeholder="Ej. Terreno 500 m² · Obra 220 m²" />
              </div>
              <div class="field">
                <label for="c-phone">Teléfono / WhatsApp (opcional)</label>
                <input id="c-phone" name="phone" type="tel" autocomplete="tel" placeholder="+52 777 000 0000" />
              </div>
            </div>

            <div class="field">
              <label for="c-message">Cuéntanos sobre tu terreno y objetivos *</label>
              <textarea id="c-message" name="message" rows="4" required placeholder="Describe número de recámaras, si el terreno tiene pendiente, vistas principales o fecha estimada de inicio…"></textarea>
            </div>

            <label class="consent-check">
              <input type="checkbox" name="privacy" required />
              <span>He leído y acepto el <a href="#/privacidad">Aviso de Privacidad Integral</a> para el tratamiento de mis datos de contacto.</span>
            </label>

            <p class="form-error" role="alert" hidden></p>

            <div class="form-actions">
              <button type="submit" class="btn btn--primary">Enviar solicitud de consulta ${icons.arrowRight}</button>
              <span class="form-hint">Respuesta habitual en menos de 48 h hábiles.</span>
            </div>
          </form>

          <div class="contact-success" hidden>
            <span class="contact-success__icon">${icons.check}</span>
            <h2>Así se vería la confirmación</h2>
            <p class="contact-success__summary"></p>
            <dl class="contact-success__folio">
              <div><dt>Folio de ejemplo</dt><dd class="folio-code"></dd></div>
              <div><dt>Estado</dt><dd>Demostración: no se envió ningún dato</dd></div>
            </dl>
            <button type="button" class="btn btn--tonal" data-reset-form>Volver al formulario</button>
          </div>
        </div>

        <aside class="contact-aside" aria-label="Información directa del estudio">
          <div class="info-card">
            <p class="eyebrow">Datos de contacto</p>
            <h2>Taller en Cuernavaca</h2>
            <ul class="contact-details">
              <li>
                ${icons.mapPin}
                <div><strong>Dirección</strong><span>${esc(studioInfo.address)}</span></div>
              </li>
              <li>
                ${icons.clock}
                <div><strong>Horario de atención</strong><span>${esc(studioInfo.hours)}</span></div>
              </li>
              <li>
                ${icons.mail}
                <div><strong>Correo de proyectos</strong><a href="mailto:${esc(studioInfo.email)}">${esc(studioInfo.email)}</a></div>
              </li>
              <li>
                ${icons.shield}
                <div><strong>Privacidad y Derechos ARCO</strong><a href="#/privacidad">Consultar Aviso de Privacidad</a></div>
              </li>
            </ul>
            <p class="tag">Datos ilustrativos de demostración</p>
          </div>

          <div class="info-card info-card--tonal">
            <h3>¿Quieres ver primero cómo entregamos un anteproyecto?</h3>
            <p>Explora el plano interactivo, la topografía y el simulador solar en vivo de Casa Umbral.</p>
            <a class="btn btn--primary btn--small" href="#/proyectos/casa-umbral/casa">${icons.isoView} Abrir Casa Umbral 3D</a>
          </div>
        </aside>
      </div>
    </div>
  `);

  const form = node.querySelector('.contact-form');
  const errorBox = node.querySelector('.form-error');
  const successBox = node.querySelector('.contact-success');
  const summaryEl = node.querySelector('.contact-success__summary');
  const folioEl = node.querySelector('.folio-code');

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const type = String(data.get('type') || '').trim();
    const location = String(data.get('location') || '').trim();
    const message = String(data.get('message') || '').trim();
    const consent = data.get('privacy') === 'on';

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !type || !location || !message) {
      errorBox.textContent = 'Por favor completa todos los campos obligatorios con un correo electrónico válido.';
      errorBox.hidden = false;
      return;
    }
    if (!consent) {
      errorBox.textContent = 'Para continuar es necesario aceptar el Aviso de Privacidad Integral.';
      errorBox.hidden = false;
      return;
    }

    errorBox.hidden = true;
    const folio = `ER-2026-${String(Math.floor(1000 + Math.random() * 9000))}`;
    folioEl.textContent = folio;
    summaryEl.textContent = `Gracias, ${name}. Este es un sitio de demostración: tu interés en «${type}» en ${location} no se envió a nadie.`;
    form.hidden = true;
    successBox.hidden = false;
    announce('Ejemplo de confirmación. No se envió ningún dato.');
    successBox.scrollIntoView({ block: 'center' });
  });

  node.querySelector('[data-reset-form]')?.addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    successBox.hidden = true;
  });

  return { node };
}
