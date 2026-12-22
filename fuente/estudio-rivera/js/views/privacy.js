// Aviso de Privacidad Integral (conforme a la LFPDPPP) y Términos de uso y créditos
import { el, esc } from '../core/dom.js';
import { icons } from '../core/icons.js';
import { studioInfo } from '../data/studio.js';

export function createPrivacyView() {
  const sections = [
    { id: 'responsable', title: '1. Identidad y domicilio del Responsable' },
    { id: 'datos', title: '2. Datos personales que recabamos' },
    { id: 'finalidades', title: '3. Finalidades del tratamiento' },
    { id: 'almacenamiento', title: '4. Almacenamiento local y visor 3D' },
    { id: 'transferencias', title: '5. Transferencia de datos personales' },
    { id: 'arco', title: '6. Derechos ARCO y revocación' },
    { id: 'seguridad', title: '7. Medidas de seguridad y conservación' },
    { id: 'cambios', title: '8. Cambios al Aviso de Privacidad' },
  ];

  const node = el(`
    <article class="page legal-page" aria-labelledby="privacy-title">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Protección de datos · LFPDPPP</p>
        <h1 id="privacy-title">Aviso de Privacidad Integral</h1>
        <p class="lede">Transparencia sobre cómo tratamos los datos personales y el almacenamiento técnico del navegador en el sitio web de Estudio Rivera.</p>
        <p class="legal-meta">Última actualización: <strong>${esc(studioInfo.privacyUpdated)}</strong> · Marco normativo: Ley Federal de Protección de Datos Personales en Posesión de los Particulares (México).</p>
      </header>

      <div class="legal-layout">
        <aside class="legal-toc" aria-label="Índice del aviso de privacidad">
          <h2>Contenido</h2>
          <ol>
            ${sections.map((s) => `<li><a href="#priv-${s.id}" data-scroll-id="priv-${s.id}">${esc(s.title)}</a></li>`).join('')}
          </ol>
          <div class="legal-toc__card">
            ${icons.shield}
            <p><strong>Sin rastreadores externos</strong>Este sitio funciona sin cookies publicitarias, sin píxeles de seguimiento y sin carga de servicios de terceros.</p>
          </div>
        </aside>

        <div class="legal-body">
          <div class="legal-callout">
            <strong>Nota de transparencia sobre esta demostración:</strong> Estudio Rivera es una web de portafolio de ejemplo diseñada con estándares profesionales. El formulario de contacto se valida localmente en tu navegador y no transmite información a servidores externos.
          </div>

          <section id="priv-responsable">
            <h2>1. Identidad y domicilio del Responsable</h2>
            <p><strong>${esc(studioInfo.architect)}</strong>, operando bajo el nombre comercial <strong>${esc(studioInfo.name)}</strong>, con domicilio convencional en <em>${esc(studioInfo.address)}</em>, es responsable del tratamiento, resguardo y protección de los datos personales que usted proporcione a través de este sitio web o por medios de contacto directo.</p>
          </section>

          <section id="priv-datos">
            <h2>2. Datos personales que recabamos</h2>
            <p>Para atender solicitudes de información, cotizaciones arquitectónicas y citas de diagnóstico, podremos recabar las siguientes categorías de datos personales:</p>
            <ul>
              <li><strong>Datos de identificación y contacto:</strong> nombre completo, correo electrónico y, de forma opcional, número telefónico.</li>
              <li><strong>Datos del proyecto o inmueble:</strong> ubicación general del predio, superficie aproximada, tipo de obra solicitada y comentarios descriptivos proporcionados voluntariamente.</li>
            </ul>
            <p>Estudio Rivera <strong>no recaba datos personales sensibles</strong> (como origen étnico, estado de salud, creencias o datos patrimoniales financieros detallados) a través de este sitio web.</p>
          </section>

          <section id="priv-finalidades">
            <h2>3. Finalidades del tratamiento</h2>
            <p><strong>Finalidades primarias (necesarias para el servicio solicitado):</strong></p>
            <ul>
              <li>Responder dudas, consultas técnicas y solicitudes de reunión diagnóstica.</li>
              <li>Elaborar propuestas de alcances, calendarios y cotizaciones de servicios arquitectónicos.</li>
              <li>Dar seguimiento administrativo y técnico a proyectos en curso.</li>
            </ul>
            <p><strong>Finalidades secundarias (opcionales):</strong></p>
            <ul>
              <li>Enviar invitaciones ocasionales a publicaciones, muestras o novedades del estudio. Usted puede oponerse en cualquier momento escribiendo al correo de privacidad sin que ello afecte la atención de su proyecto.</li>
            </ul>
          </section>

          <section id="priv-almacenamiento">
            <h2>4. Almacenamiento local del navegador y visor 3D</h2>
            <p>Este sitio <strong>no utiliza cookies publicitarias ni herramientas de analítica de terceros</strong>. Únicamente emplea mecanismos estándar de almacenamiento local del navegador:</p>
            <ul>
              <li><code>sessionStorage</code>: conserva temporalmente durante tu visita la posición de cámara, las capas activas, el nivel seleccionado y la hora solar dentro del visor 3D de Casa Umbral. Se borra automáticamente al cerrar la pestaña.</li>
              <li><code>localStorage</code>: registra únicamente si ya cerraste el aviso inferior de almacenamiento local (<code>er_privacy_ack_v1</code>) para no mostrarlo de nuevo en cada recarga.</li>
            </ul>
          </section>

          <section id="priv-transferencias">
            <h2>5. Transferencia de datos personales</h2>
            <p>Sus datos personales no serán vendidos, cedidos ni transferidos a terceros con fines comerciales o publicitarios. Únicamente podrán compartirse con corresponsables técnicos (como estructuristas, topógrafos o gestores de licencias) cuando sea estrictamente necesario para ejecutar un proyecto contratado y previo conocimiento del titular, o por mandato legal de autoridad competente.</p>
          </section>

          <section id="priv-arco">
            <h2>6. Derechos ARCO y revocación del consentimiento</h2>
            <p>Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones de su uso (<strong>Acceso</strong>), solicitar su corrección si son inexactos (<strong>Rectificación</strong>), pedir su eliminación cuando considere que no están siendo utilizados adecuadamente (<strong>Cancelación</strong>), así como oponerse a su tratamiento para fines específicos (<strong>Oposición</strong>).</p>
            <p>Para ejercer sus Derechos ARCO o revocar su consentimiento, envíe una solicitud al correo <a href="mailto:${esc(studioInfo.privacyEmail)}">${esc(studioInfo.privacyEmail)}</a> indicando nombre completo, medio de respuesta, descripción clara del derecho que desea ejercer y copia de identificación vigente. Recibirá respuesta en un plazo máximo de 20 días hábiles conforme a la ley.</p>
          </section>

          <section id="priv-seguridad">
            <h2>7. Medidas de seguridad y conservación</h2>
            <p>Implementamos medidas administrativas, técnicas y físicas razonables para proteger sus datos contra daño, pérdida, alteración, destrucción o acceso no autorizado. Los datos de contacto de prospectos se conservan únicamente durante el periodo necesario para atender la consulta y hasta por 12 meses salvo inicio de relación contractual.</p>
          </section>

          <section id="priv-cambios">
            <h2>8. Modificaciones al Aviso de Privacidad</h2>
            <p>El presente Aviso de Privacidad puede actualizarse para reflejar cambios normativos o mejoras en nuestras prácticas. Cualquier modificación será publicada de forma visible en esta misma sección con la fecha de última actualización.</p>
          </section>

          <div class="legal-footer-actions">
            <a class="btn btn--primary" href="#/contacto">Ir a Contacto ${icons.arrowRight}</a>
            <a class="btn btn--ghost" href="#/terminos">Ver Términos de uso y créditos</a>
          </div>
        </div>
      </div>
    </article>
  `);

  // Desplazamiento suave sin romper el enrutador por hash
  node.querySelector('.legal-toc')?.addEventListener('click', (e) => {
    const link = e.target.closest('[data-scroll-id]');
    if (!link) return;
    e.preventDefault();
    node.querySelector(`#${link.dataset.scrollId}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  return { node };
}

export function createTermsView() {
  const node = el(`
    <article class="page legal-page" aria-labelledby="terms-title">
      <header class="page-head">
        <p class="eyebrow eyebrow--pill"><span class="eyebrow__dot" aria-hidden="true"></span>Información legal y técnica</p>
        <h1 id="terms-title">Términos de uso y créditos</h1>
        <p class="lede">Condiciones de consulta del portafolio, carácter demostrativo del sitio y licencias de software y tipografía utilizadas.</p>
      </header>

      <div class="legal-body legal-body--single">
        <section>
          <h2>1. Alcance y carácter demostrativo</h2>
          <p>Este sitio web representa un portafolio comercial de ejemplo para <strong>Estudio Rivera</strong>. Todos los proyectos, ubicaciones, cifras de superficie, reconocimientos y medios de contacto se presentan con fines ilustrativos y de visualización arquitectónica conceptual.</p>
        </section>

        <section>
          <h2>2. Visualización arquitectónica y visor 3D</h2>
          <p>El plano SVG interactivo, el terreno 3D, el modelo arquitectónico despiezable y el simulador de asoleamiento de <strong>Casa Umbral</strong> tienen carácter de anteproyecto conceptual. En un encargo real, los cálculos estructurales, topográficos y de instalaciones se validan en el proyecto ejecutivo firmado por corresponsables acreditados.</p>
        </section>

        <section>
          <h2>3. Imágenes y propiedad visual</h2>
          <p>Todos los renders fotográficos exteriores, interiores, del taller y las vistas generadas a partir del modelo 3D han sido creados específicamente para este proyecto y se alojan localmente en el sitio, libres de derechos de terceros y sin marcas de agua.</p>
        </section>

        <section>
          <h2>4. Licencias de terceros</h2>
          <ul>
            <li><strong>Three.js:</strong> Licencia MIT (incluido localmente en <code>vendor/three/LICENSE</code>).</li>
            <li><strong>Google Sans Flex y Google Sans Code:</strong> Licencia SIL Open Font License 1.1 (incluidas localmente en <code>assets/fonts/</code>).</li>
          </ul>
        </section>

        <div class="legal-footer-actions">
          <a class="btn btn--primary" href="#/privacidad">Consultar Aviso de Privacidad ${icons.arrowRight}</a>
          <a class="btn btn--ghost" href="#/">Volver al inicio</a>
        </div>
      </div>
    </article>
  `);
  return { node };
}
