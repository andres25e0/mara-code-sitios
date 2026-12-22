/* ==========================================================================
   MARA CODE — Comportamiento común de los sitios de ejemplo (carpeta sitios/)
   Revelado, menú del teléfono, ventanas, avisos, calendario, descargas y cápsula
   de demostración. Lo propio de cada marca está en sitios/js/<marca>.js, dentro de
   SITIO.listo(fn). Nada se envía: son marcas ficticias. La bolsa, las reservas y
   las clases apartadas se guardan solo en el navegador de quien visita.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document, root = doc.documentElement, cola = [], lista = false;
  root.classList.add('js');
  var calma = window.matchMedia('(prefers-reduced-motion: reduce)');

  var S = window.SITIO = {
    $: function (s, r) { return (r || doc).querySelector(s); },
    $$: function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); },
    calma: function () { return calma.matches; },
    peso: function (n) { return '$' + Math.round(n).toLocaleString('es-MX'); },
    /* Ejecuta protegido: si algo falla, el resto de la página sigue */
    seguro: function (fn) { try { fn(); } catch (e) { if (window.console) console.error('[Sitio de ejemplo]', e); } },
    listo: function (fn) { if (lista) S.seguro(fn); else cola.push(fn); },
    esc: function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); },
    /* Grupo de botones donde solo uno queda elegido. Busca los botones en cada clic,
       así también sirve si el grupo se vuelve a dibujar */
    elegir: function (grupo, alCambiar) {
      grupo.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b || !grupo.contains(b) || b.disabled) return;
        S.marcar(grupo, b); alCambiar(b);
      });
    },
    marcar: function (grupo, b) { S.$$('button', grupo).forEach(function (x) { if (x.hasAttribute('aria-pressed') || x === b) x.setAttribute('aria-pressed', String(x === b)); }); },
    /* Memoria de cada marca, solo en este navegador */
    leer: function (k, def) { try { var v = JSON.parse(localStorage.getItem('mc-sitio-' + k)); return v == null ? def : v; } catch (e) { return def; } },
    guardar: function (k, v) { try { localStorage.setItem('mc-sitio-' + k, JSON.stringify(v)); } catch (e) { /* sin acceso */ } },
    /* Aviso breve que se lee en voz alta */
    aviso: function (texto) {
      var z = S.$('.avisos'); if (!z) { z = doc.createElement('div'); z.className = 'avisos'; z.setAttribute('role', 'status'); z.setAttribute('aria-live', 'polite'); doc.body.appendChild(z); }
      var abierta = S.$$('dialog[open]').pop(); (abierta || doc.body).appendChild(z); // encima de la ventana abierta
      while (z.children.length > 1) z.firstChild.remove();
      var p = doc.createElement('p'); p.textContent = texto; z.appendChild(p);
      setTimeout(function () { p.classList.add('sale'); setTimeout(function () { p.remove(); }, 320); }, 2800);
    },
    /* Ventanas con <dialog>: el navegador se encarga del foco y de la tecla Esc */
    abrir: function (d) { if (d && !d.open) { d.classList.remove('sale'); d.showModal(); var c = S.$('.v__caja', d); if (c) c.scrollTop = 0; } },
    cerrar: function (d) {
      if (!d || !d.open || d.classList.contains('sale')) return;
      d.classList.add('sale'); setTimeout(function () { d.classList.remove('sale'); d.close(); }, S.calma() ? 0 : 190);
    },
    /* Horario semanal { 0: null, 1: ['10:00', '19:00'], … } con la hora del centro de México */
    estado: function (horario) {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      var dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), ahora = p.hour + ':' + p.minute, h = horario[dia];
      if (h && ahora >= h[0] && ahora < h[1]) return { dia: dia, abierto: true, texto: 'Abierto, cierra a las ' + h[1] };
      if (h && ahora < h[0]) return { dia: dia, abierto: false, texto: 'Cerrado, abre hoy a las ' + h[0] };
      for (var i = 1; i < 8; i++) { var s = (dia + i) % 7; if (horario[s]) return { dia: dia, abierto: false, texto: 'Cerrado, abre ' + (i === 1 ? 'mañana' : 'el ' + ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'][s]) + ' a las ' + horario[s][0] }; }
      return { dia: dia, abierto: false, texto: 'Cerrado' };
    },
    /* Próximos n días abiertos: [{ fecha, clave: '2026-12-21', corto: 'lun 21', largo: 'lunes 21 de diciembre' }] */
    dias: function (n, cerrado) {
      var r = [], d = new Date();
      while (r.length < n) { d.setDate(d.getDate() + 1); if ((cerrado || []).indexOf(d.getDay()) >= 0) continue; var f = new Date(d); r.push({ fecha: f, clave: f.getFullYear() + '-' + ('0' + (f.getMonth() + 1)).slice(-2) + '-' + ('0' + f.getDate()).slice(-2), corto: f.toLocaleDateString('es-MX', { weekday: 'short', day: 'numeric' }).replace('.', ''), largo: f.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' }).replace(',', '') }); }
      return r;
    },
    descargar: function (nombre, tipo, texto) {
      var a = doc.createElement('a'), u = URL.createObjectURL(new Blob([texto], { type: tipo })); a.href = u; a.download = nombre; doc.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000);
    },
    /* Archivo de calendario que abren Google Calendar, Outlook y el teléfono.
       eventos: [{ titulo, inicio: Date, minutos, lugar, nota, cada: 'WEEKLY' }] */
    calendario: function (nombre, eventos) {
      function dos(x) { return ('0' + x).slice(-2); }
      function f(d) { return d.getFullYear() + dos(d.getMonth() + 1) + dos(d.getDate()) + 'T' + dos(d.getHours()) + dos(d.getMinutes()) + '00'; }
      function t(x) { return String(x || '').replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n'); }
      var r = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mara Code//Sitio de ejemplo//ES', 'CALSCALE:GREGORIAN'];
      eventos.forEach(function (e, i) { r.push('BEGIN:VEVENT', 'UID:' + f(e.inicio) + '-' + i + '@ejemplo.maracode', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(e.inicio), 'DTEND:' + f(new Date(e.inicio.getTime() + e.minutos * 60000)), 'SUMMARY:' + t(e.titulo), 'LOCATION:' + t(e.lugar), 'DESCRIPTION:' + t(e.nota)); if (e.cada) r.push('RRULE:FREQ=' + e.cada + ';COUNT=8'); r.push('END:VEVENT'); });
      S.descargar(nombre + '.ics', 'text/calendar;charset=utf-8', r.concat('END:VCALENDAR', '').join('\r\n'));
    },
    /* Cambio con fundido donde el navegador lo permite. Si llega otro antes de terminar, se salta al nuevo */
    fundir: function (fn) {
      if (!doc.startViewTransition || S.calma()) { fn(); return; }
      var t = doc.startViewTransition(fn), nada = function () {}; t.ready.catch(nada); t.finished.catch(nada);
    },
    /* Número que cambia contando */
    contar: function (el, a, fmt) {
      var de = el._v == null ? a : el._v, t0 = performance.now(); el._v = a; cancelAnimationFrame(el._r || 0);
      if (S.calma() || de === a) { el.textContent = fmt(a); return; }
      (function paso() { var k = Math.min(1, (performance.now() - t0) / 420), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(de + (a - de) * e); if (k < 1) el._r = requestAnimationFrame(paso); })();
    },
    /* Avance de 0 a 1 de un bloque alto mientras se recorre (para escenas que cambian al bajar) */
    avance: function (el, fn) {
      var cerca = false, raf = 0;
      function medir() { raf = 0; var r = el.getBoundingClientRect(), t = r.height - innerHeight; fn(Math.max(0, Math.min(1, t > 0 ? -r.top / t : 0))); }
      function pedir() { if (cerca && !raf) raf = requestAnimationFrame(medir); }
      new IntersectionObserver(function (es) { cerca = es[es.length - 1].isIntersecting; pedir(); }, { rootMargin: '20% 0px' }).observe(el);
      addEventListener('scroll', pedir, { passive: true }); addEventListener('resize', pedir);
    },
    /* Llama fn(t) mientras el elemento está a la vista */
    mientras: function (el, fn) {
      var on = false, raf = 0;
      function paso(t) { if (!on) return; raf = requestAnimationFrame(paso); fn(t); }
      function poner(v) { if (v === on) return; on = v; if (on) raf = requestAnimationFrame(paso); else cancelAnimationFrame(raf); }
      if (S.calma()) { fn(0); return; }
      if (!('IntersectionObserver' in window)) { poner(true); return; }
      new IntersectionObserver(function (es) { poner(es[es.length - 1].isIntersecting); }).observe(el);
    }
  };

  /* Revela todo lo que ya pasó por la ventana. Se mide en cada cuadro de desplazamiento,
     así que saltar al final o bajar muy rápido nunca deja un bloque oculto */
  function revelar() {
    var faltan = S.$$('[data-r]');
    function medir() {
      var tope = innerHeight * .94;
      faltan = faltan.filter(function (el) { if (el.getBoundingClientRect().top > tope) return true; el.classList.add('ya'); return false; });
      if (!faltan.length) { removeEventListener('scroll', medir); removeEventListener('resize', medir); }
    }
    if (S.calma()) { faltan.forEach(function (el) { el.classList.add('ya'); }); return; }
    addEventListener('scroll', medir, { passive: true }); addEventListener('resize', medir);
    addEventListener('load', medir); medir();
  }

  function menu() {
    var b = S.$('[data-menu]'), n = b && doc.getElementById(b.getAttribute('aria-controls')); if (!n) return;
    function poner(v) { b.setAttribute('aria-expanded', String(v)); b.setAttribute('aria-label', v ? 'Cerrar menú' : 'Abrir menú'); n.classList.toggle('abierto', v); doc.body.classList.toggle('sin-mover', v); }
    matchMedia('(min-width: 901px)').addEventListener('change', function () { poner(false); });
    b.addEventListener('click', function () { poner(b.getAttribute('aria-expanded') !== 'true'); });
    n.addEventListener('click', function (e) { if (e.target.closest('a')) poner(false); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape' && b.getAttribute('aria-expanded') === 'true') { poner(false); b.focus(); } });
  }

  /* Cerrar ventanas: botón, clic fuera o Esc. Y el encabezado sabe si ya se bajó */
  function ventanas() {
    doc.addEventListener('click', function (e) {
      var x = e.target.closest('[data-cerrar]'), d = x ? x.closest('dialog') : e.target.nodeName === 'DIALOG' ? e.target : null;
      if (d) S.cerrar(d);
      var a = e.target.closest('[data-abrir]'); if (a) { e.preventDefault(); S.abrir(doc.getElementById(a.getAttribute('data-abrir'))); }
    });
    doc.addEventListener('cancel', function (e) { if (e.target.nodeName === 'DIALOG') { e.preventDefault(); S.cerrar(e.target); } }, true);
    var bajo = null, antes = 0;
    function mirar() {
      var y = Math.max(0, scrollY), v = y > 60; if (v !== bajo) { bajo = v; doc.body.classList.toggle('bajo', v); }
      if (Math.abs(y - antes) > 10) { doc.body.classList.toggle('bajando', y > antes && y + innerHeight < doc.documentElement.scrollHeight - 80); antes = y; }
    }
    addEventListener('scroll', mirar, { passive: true }); requestAnimationFrame(mirar);
  }

  function capsula() {
    var n = doc.createElement('nav');
    var h = doc.createElement('div'); h.className = 'mc-hueco';
    n.className = 'mc'; n.setAttribute('aria-label', 'Demostración de Mara Code');
    n.innerHTML = '<span>Sitio de ejemplo</span><a href="../index.html">Ver los siete sitios</a>';
    h.appendChild(n);
    var salto = S.$('.saltar'); if (salto) salto.insertAdjacentElement('afterend', h); else doc.body.insertBefore(h, doc.body.firstChild);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (es) { n.classList.toggle('flota', !es[es.length - 1].isIntersecting); }, { rootMargin: '240px 0px 0px 0px' }).observe(h);
  }

  function inicio() {
    if (lista) return; lista = true;
    S.seguro(capsula); S.seguro(menu); S.seguro(ventanas);
    cola.forEach(S.seguro);
    S.seguro(revelar);
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', inicio); else inicio();
})();
