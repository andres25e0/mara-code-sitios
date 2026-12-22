/* ==========================================================================
   CASA NAVAJA — barbería ficticia (sitio de ejemplo de Mara Code)
   Inicio: carta, probador de cortes, ritual, barberos y reserva.
   Estilos: catálogo de cortes que se pueden probar y reservar.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$;
  var HORARIO = { 0: null, 1: ['10:00', '19:00'], 2: ['10:00', '19:00'], 3: ['10:00', '19:00'], 4: ['10:00', '20:00'], 5: ['10:00', '20:00'], 6: ['10:00', '18:00'] };
  var SERVICIOS = { 'Corte clásico': [180, 30], 'Corte + barba': [260, 45], 'Arreglo de barba': [150, 30], 'Corte infantil': [150, 30] };
  var EXTRAS = { 'Pomada mate': 190, 'Aceite para barba': 160, 'Loción de afeitar': 140 };

  /* ---------- Retrato: un dibujo que se calcula con cinco números ----------
     lados 0 a 3 · arriba 0 a 10 · barba 0 a 3 · forma · cambia con animación */
  var FORMAS = { atras: 'hacia atrás', lado: 'de lado', fleco: 'con fleco', rizo: 'rizado' };
  var ids = 0;
  function retrato(o) {
    var id = 'rt' + (++ids), h = 12 + o.arriba * 8.6, L = o.lados, b = o.barba, pelo = '#12100E', piel = '#F4EADD', luz = '#C9B9A6';
    function n(x) { return x.toFixed(1); }
    /* Lados: ancho y hasta dónde bajan. Con lados cortos se desvanecen */
    var w = 5 + L * 6.4, fin = L < 2.4 ? 236 : 236 + (L - 2.4) * 90;
    var lado = 'M' + n(121 - w * .3) + ' 168C' + n(114 - w) + ' 186 ' + n(113 - w) + ' ' + n(fin - 30) + ' ' + n(117 - w * .6) + ' ' + n(fin) + 'L126 ' + n(fin) + 'C124 214 126 196 138 176Z';
    var tapa = '', rayas = '', i;
    if (o.forma === 'rizo') {
      for (i = 0; i < 26; i++) { var a = Math.PI * (1.04 + (i % 13) / 12 * .92), capa = i < 13 ? 1 : .55, r = 13 + h * .17; tapa += '<circle cx="' + n(200 + Math.cos(a) * (74 + h * .22 * capa)) + '" cy="' + n(184 + Math.sin(a) * (44 + h * .78 * capa)) + '" r="' + n(r) + '"/>'; }
      tapa += '<path d="M116 200C96 ' + n(150 - h * .4) + ' 136 ' + n(124 - h * .72) + ' 200 ' + n(122 - h * .74) + 'C264 ' + n(124 - h * .72) + ' 304 ' + n(150 - h * .4) + ' 284 200C268 166 132 166 116 200Z"/>';
    } else if (o.forma === 'lado') {
      tapa = '<path d="M117 198C108 ' + n(150 - h * .2) + ' 122 ' + n(128 - h * .55) + ' 160 ' + n(122 - h * .75) + 'L168 160C148 162 128 174 117 198Z"/><path d="M163 ' + n(121 - h * .76) + 'C222 ' + n(94 - h * .95) + ' 304 ' + n(112 - h * .5) + ' 284 198C276 176 246 160 171 161Z"/>';
      for (i = 0; i < 4; i++) rayas += '<path d="M' + (182 + i * 14) + ' ' + n(150 - i * 2) + 'C' + (206 + i * 12) + ' ' + n(128 - h * (.5 - i * .06)) + ' ' + (238 + i * 8) + ' ' + n(128 - h * (.42 - i * .05)) + ' ' + (262 + i * 4) + ' ' + n(152 - h * .1 + i * 4) + '"/>';
    } else if (o.forma === 'fleco') {
      var y = 168 + h * .34;
      tapa = '<path d="M117 200C104 ' + n(128 - h * .25) + ' 150 ' + n(112 - h * .6) + ' 202 ' + n(112 - h * .6) + 'C254 ' + n(112 - h * .6) + ' 296 ' + n(128 - h * .25) + ' 283 200C280 190 276 182 270 ' + n(y - 8) + 'L256 ' + n(y + 8) + 'L244 ' + n(y - 4) + 'L226 ' + n(y + 12) + 'L212 ' + n(y - 2) + 'L192 ' + n(y + 13) + 'L178 ' + n(y - 3) + 'L160 ' + n(y + 9) + 'L148 ' + n(y - 5) + 'L132 ' + n(y + 4) + 'C124 182 120 190 117 200Z"/>';
      for (i = 0; i < 5; i++) rayas += '<path d="M' + (152 + i * 24) + ' ' + n(128 - h * .3) + 'C' + (148 + i * 24) + ' 140 ' + (150 + i * 23) + ' 152 ' + (156 + i * 22) + ' ' + n(y - 8) + '"/>';
    } else {
      tapa = '<path d="M117 198C104 ' + n(140 - h * .3) + ' 124 ' + n(116 - h * .86) + ' 196 ' + n(112 - h) + 'C276 ' + n(106 - h * 1.02) + ' 306 ' + n(138 - h * .5) + ' 283 198C276 172 252 160 226 158C196 152 158 154 138 164C126 172 121 184 117 198Z"/>';
      for (i = 0; i < 5; i++) rayas += '<path d="M' + (150 + i * 22) + ' ' + n(154 - i % 2 * 2) + 'C' + (146 + i * 23) + ' ' + n(138 - h * .34) + ' ' + (160 + i * 22) + ' ' + n(128 - h * .66) + ' ' + (184 + i * 17) + ' ' + n(126 - h * .74) + '"/>';
    }
    /* Barba: sombra, corta o larga */
    var largo = Math.max(0, b - 1.4) * 44, barba = b < .05 ? '' : '<path d="M121 226C123 262 126 300 146 ' + n(330 + largo * .5) + 'C166 ' + n(352 + largo) + ' 234 ' + n(352 + largo) + ' 254 ' + n(330 + largo * .5) + 'C274 300 277 262 279 226C272 250 262 268 246 276C232 266 168 266 154 276C138 268 128 250 121 226Z" opacity="' + n(Math.min(1, .12 + b * .5)) + '"/>' +
      '<path d="M166 284C178 272 194 272 200 277C206 272 222 272 234 284C222 284 212 282 200 284C188 282 178 284 166 284Z" opacity="' + n(Math.min(1, b * .55)) + '"/>';
    return '<svg viewBox="60 -20 280 500" aria-hidden="true"><defs><linearGradient id="' + id + '" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="' + pelo + '"/><stop offset="' + n(Math.min(1, .25 + L * .34)) + '" stop-color="' + pelo + '" stop-opacity="' + n(Math.min(1, .5 + L * .25)) + '"/><stop offset="1" stop-color="' + pelo + '" stop-opacity="' + n(Math.min(1, Math.max(0, L - .6) * .6)) + '"/></linearGradient></defs>' +
      '<path d="M166 300L166 372C150 388 96 396 72 424L60 480L340 480L328 424C304 396 250 388 234 372L234 300Z" fill="' + luz + '"/><path d="M60 480L70 426C92 398 140 392 158 384C176 402 224 402 242 384C260 392 308 398 330 426L340 480Z" fill="' + pelo + '"/><path d="M158 384C176 402 224 402 242 384" fill="none" stroke="' + piel + '" stroke-width="3"/>' +
      '<ellipse cx="119" cy="236" rx="13" ry="23" fill="' + luz + '"/><ellipse cx="281" cy="236" rx="13" ry="23" fill="' + luz + '"/>' +
      '<path d="M121 190C119 118 281 118 279 190C281 250 278 292 254 322C236 344 164 344 146 322C122 292 119 250 121 190Z" fill="' + piel + '"/>' +
      '<g fill="' + pelo + '">' + barba + '</g><g fill="url(#' + id + ')"><path d="' + lado + '"/><path d="' + lado + '" transform="matrix(-1 0 0 1 400 0)"/></g>' +
      '<g fill="' + pelo + '">' + tapa + '</g><g fill="none" stroke="#EE8450" stroke-width="2.2" stroke-linecap="round" opacity=".8">' + rayas + '</g>' +
      '<g fill="none" stroke="' + pelo + '" stroke-linecap="round" stroke-linejoin="round"><path d="M146 214C156 207 170 207 180 212M254 214C244 207 230 207 220 212" stroke-width="6.5"/><path d="M152 233C160 238 170 238 177 233M248 233C240 238 230 238 223 233" stroke-width="3.6"/><path d="M203 226L208 262C204 268 197 268 193 265" stroke-width="3"/><path d="M182 296C194 302 208 302 220 295" stroke-width="3.6" ' + (b > 1.4 ? 'stroke="' + piel + '"' : '') + '/></g></svg>';
  }
  /* Mueve el retrato de un corte a otro, como si el pelo creciera */
  function animar(el, meta) {
    var de = el._o || meta, t0 = performance.now(); cancelAnimationFrame(el._r || 0);
    (function paso() {
      var k = S.calma() ? 1 : Math.min(1, (performance.now() - t0) / 520), e = 1 - Math.pow(1 - k, 3), o = { forma: meta.forma };
      ['lados', 'arriba', 'barba'].forEach(function (c) { o[c] = de[c] + (meta[c] - de[c]) * e; });
      el._o = o; el.innerHTML = retrato(o); if (k < 1) el._r = requestAnimationFrame(paso);
    })();
  }
  var LADOS = ['al ras, máquina 0', 'cortos, máquina 1 a 2', 'medios, máquina 3 a 4', 'largos, a tijera'], BARBA = ['sin barba', 'barba de tres días', 'barba corta perfilada', 'barba larga'];
  function describe(o) {
    var cm = (1.5 + o.arriba * 1.05).toFixed(0), conBarba = o.barba > 1;
    return { texto: 'Lados ' + LADOS[o.lados] + '. Arriba ' + cm + ' cm, ' + FORMAS[o.forma] + '. ' + BARBA[o.barba].charAt(0).toUpperCase() + BARBA[o.barba].slice(1) + '.',
      servicio: conBarba ? 'Corte + barba' : 'Corte clásico', cada: o.lados === 0 ? 2 : o.lados === 1 ? 3 : o.lados === 2 ? 4 : 6, arreglo: Math.round(2 + o.arriba * .7 + (o.forma === 'atras' ? 3 : 0) + (conBarba ? 3 : 0)) };
  }

  /* ---------- Catálogo de estilos ---------- */
  var ESTILOS = [
    { id: 'copete', nombre: 'Copete de rótulo', lados: 1, arriba: 8, barba: 0, forma: 'atras', largo: 'largo', nota: 'El de las fotos viejas, con volumen al frente. Pide secadora y pomada.' },
    { id: 'raya', nombre: 'Raya al lado', lados: 2, arriba: 4, barba: 0, forma: 'lado', largo: 'medio', nota: 'Formal sin verse rígido. Aguanta bien entre corte y corte.' },
    { id: 'ras', nombre: 'Al ras', lados: 0, arriba: 0, barba: 1, forma: 'fleco', largo: 'corto', nota: 'Cero complicaciones. Se lava, se seca solo y te vas.' },
    { id: 'texturizado', nombre: 'Fleco con textura', lados: 1, arriba: 4, barba: 0, forma: 'fleco', largo: 'medio', nota: 'Puntas a tijera para que caiga suelto. Se peina con los dedos.' },
    { id: 'rizos', nombre: 'Rizos arriba', lados: 1, arriba: 5, barba: 1, forma: 'rizo', largo: 'medio', nota: 'Lados limpios y el rizo con su forma natural. Se corta en seco.' },
    { id: 'ejecutivo', nombre: 'Junta de las nueve', lados: 2, arriba: 3, barba: 2, forma: 'lado', largo: 'medio', nota: 'Raya discreta y barba con línea definida.' },
    { id: 'leñador', nombre: 'Monte adentro', lados: 1, arriba: 6, barba: 3, forma: 'atras', largo: 'largo', nota: 'Barba con cuerpo y lados cortos para que no pese la cara.' },
    { id: 'melena', nombre: 'Melena corta', lados: 3, arriba: 6, barba: 1, forma: 'lado', largo: 'largo', nota: 'A pura tijera. Crece bien: puedes tardar seis semanas en volver.' },
    { id: 'colegial', nombre: 'Primer día de clases', lados: 2, arriba: 2, barba: 0, forma: 'fleco', largo: 'corto', nota: 'Parejo, fresco y rápido. El favorito de los más chicos.' },
    { id: 'afro', nombre: 'Corona', lados: 1, arriba: 9, barba: 2, forma: 'rizo', largo: 'largo', nota: 'Volumen redondo con contorno a navaja.' }
  ];

  S.listo(function () {
    var e = S.estado(HORARIO);
    $$('[data-estado]').forEach(function (x) { x.textContent = e.texto; x.classList.toggle('abierta', e.abierto); });
    $$('[data-horario] [data-d]').forEach(function (x) { if (x.getAttribute('data-d').split(',').indexOf(String(e.dia)) >= 0) x.classList.add('hoy'); });
  });

  /* ---------- Inicio: la carta muestra su foto junto al cursor ---------- */
  S.listo(function () {
    var lista = $('[data-carta]'), foto = $('[data-carta-foto]'); if (!lista || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    var x = 0, y = 0, cx = 0, cy = 0, raf = 0, on = false;
    function paso() { cx += (x - cx) * .16; cy += (y - cy) * .16; foto.style.transform = 'translate(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px) rotate(' + ((x - cx) * .03).toFixed(2) + 'deg)'; raf = on || Math.abs(x - cx) > .5 ? requestAnimationFrame(paso) : 0; }
    lista.addEventListener('pointermove', function (ev) { var r = lista.getBoundingClientRect(); x = ev.clientX - r.left; y = ev.clientY - r.top; if (!on) { cx = x; cy = y; } var a = ev.target.closest('[data-foto]'); if (a) { var i = $('img', foto), s = a.getAttribute('data-foto'); if (i.getAttribute('src') !== s) i.src = s; } on = true; foto.classList.add('ver'); if (!raf) raf = requestAnimationFrame(paso); });
    lista.addEventListener('pointerleave', function () { on = false; foto.classList.remove('ver'); });
  });

  /* ---------- Inicio: probador de cortes ---------- */
  var corte = null;
  S.listo(function () {
    var z = $('[data-probador]'); if (!z) return;
    var q = new URLSearchParams(location.search).get('corte'), base = ESTILOS.filter(function (s) { return s.id === q; })[0] || S.leer('navaja-corte', null) || ESTILOS[0];
    corte = { lados: base.lados, arriba: base.arriba, barba: base.barba, forma: base.forma };
    var cara = $('[data-cara]', z);
    function pintar(sin) {
      var d = describe(corte); animar(cara, corte);
      $('[data-receta]', z).textContent = d.texto; $('[data-cada]', z).textContent = d.cada + ' semanas'; $('[data-diario]', z).textContent = d.arreglo + ' min';
      S.contar($('[data-precio]', z), SERVICIOS[d.servicio][0], S.peso); $('[data-serv]', z).textContent = d.servicio + ', ' + SERVICIOS[d.servicio][1] + ' min';
      $$('[data-c]', z).forEach(function (g) { var c = g.getAttribute('data-c'); if (g.type === 'range') g.value = corte[c]; else $$('button', g).forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === String(corte[c]))); }); });
      if (!sin) S.guardar('navaja-corte', corte);
    }
    $$('[data-c]', z).forEach(function (g) {
      var c = g.getAttribute('data-c');
      if (g.type === 'range') g.addEventListener('input', function () { corte[c] = +g.value; pintar(); });
      else S.elegir(g, function (b) { corte[c] = c === 'forma' ? b.value : +b.value; pintar(); });
    });
    $('[data-azar]', z).addEventListener('click', function () { var s; do { s = ESTILOS[Math.floor(Math.random() * ESTILOS.length)]; } while (s.arriba === corte.arriba && s.forma === corte.forma); corte = { lados: s.lados, arriba: s.arriba, barba: s.barba, forma: s.forma }; pintar(); S.aviso(s.nombre); });
    $('[data-copiar]', z).addEventListener('click', function () { var t = $('[data-receta]', z).textContent; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { S.aviso('Copiado. Enséñaselo a tu barbero.'); }, function () { S.aviso(t); }); });
    $('[data-pedir]', z).addEventListener('click', function () { var d = describe(corte); if (window.NAVAJA_RESERVA) window.NAVAJA_RESERVA({ servicio: d.servicio, corte: d.texto }); });
    pintar(true);
    if (q) requestAnimationFrame(function () { z.scrollIntoView({ block: 'start' }); });
  });

  /* ---------- Inicio: el ritual cambia de escena al bajar ---------- */
  S.listo(function () {
    var r = $('[data-ritual]'); if (!r) return;
    var pasos = $$('[data-paso]', r), fotos = $$('[data-escena]', r), n = pasos.length, va = -1;
    S.avance(r, function (p) {
      var i = Math.min(n - 1, Math.floor(p * n * .999)); r.style.setProperty('--p', p.toFixed(3));
      if (i === va) return; va = i;
      pasos.forEach(function (x, k) { x.classList.toggle('va', k === i); }); fotos.forEach(function (x, k) { x.classList.toggle('va', k <= i); });
    });
  });

  /* ---------- Inicio: reserva completa ---------- */
  S.listo(function () {
    var f = $('[data-reserva]'); if (!f) return;
    var OCUPA = { 'Cualquiera': 0, 'Beto': 1, 'Nacho': 3, 'Samuel': 5 }, DESCANSA = { 'Beto': 1, 'Nacho': 3, 'Samuel': 6 };
    var dias = S.dias(8, [0]), sel = { servicio: 'Corte clásico', barbero: 'Cualquiera', dia: 0, hora: '', extras: [], corte: '', nombre: '' }, lista = null;
    var g = {}; $$('[data-g]', f).forEach(function (x) { g[x.getAttribute('data-g')] = x; });
    function boton(t, on, v, off) { return '<button type="button" value="' + S.esc(v == null ? t : v) + '" aria-pressed="' + !!on + '"' + (off ? ' disabled' : '') + '>' + t + '</button>'; }
    function horas() {
      var d = dias[sel.dia].fecha, h = HORARIO[d.getDay()], r = [], t = parseInt(h[0], 10) * 60, fin = parseInt(h[1], 10) * 60 - SERVICIOS[sel.servicio][1], k = OCUPA[sel.barbero];
      for (var i = 0; t <= fin; t += 45, i++) { if (t >= 840 && t < 900) continue; r.push({ t: ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + t % 60).slice(-2), ocupada: ((i * 7 + d.getDate() * 5 + k * 3) % 11) < (k ? 5 : 3) }); }
      return r;
    }
    function total() { return SERVICIOS[sel.servicio][0] + sel.extras.reduce(function (a, x) { return a + EXTRAS[x]; }, 0); }
    function pintar() {
      g.servicio.innerHTML = Object.keys(SERVICIOS).map(function (s) { return boton(s + '<small>' + S.peso(SERVICIOS[s][0]) + '</small>', s === sel.servicio, s); }).join('');
      var dw = dias[sel.dia].fecha.getDay();
      if (DESCANSA[sel.barbero] === dw) sel.barbero = 'Cualquiera';
      g.barbero.innerHTML = Object.keys(OCUPA).map(function (b) { return boton(b, b === sel.barbero, b, DESCANSA[b] === dw); }).join('');
      g.dia.innerHTML = dias.map(function (d, i) { return boton(d.corto, i === sel.dia, i); }).join('');
      var hs = horas(); if (!hs.some(function (h) { return h.t === sel.hora && !h.ocupada; })) sel.hora = (hs.filter(function (h) { return !h.ocupada; })[0] || {}).t || '';
      g.hora.innerHTML = hs.map(function (h) { return boton(h.t, h.t === sel.hora, h.t, h.ocupada); }).join('');
      g.extras.innerHTML = Object.keys(EXTRAS).map(function (x) { return boton(x + '<small>' + S.peso(EXTRAS[x]) + '</small>', sel.extras.indexOf(x) >= 0, x); }).join('');
      boleto();
    }
    function boleto() {
      var b = $('[data-boleto]'), d = dias[sel.dia];
      $('[data-b="servicio"]', b).textContent = sel.servicio; $('[data-b="dia"]', b).textContent = d.largo; $('[data-b="hora"]', b).textContent = sel.hora || '—';
      $('[data-b="barbero"]', b).textContent = sel.barbero === 'Cualquiera' ? 'El primero libre' : sel.barbero;
      $('[data-b="corte"]', b).textContent = sel.corte; $('[data-b="corte"]', b).hidden = !sel.corte;
      $('[data-b="extras"]', b).textContent = sel.extras.length ? 'Te llevas: ' + sel.extras.join(', ').toLowerCase() : ''; $('[data-b="extras"]', b).hidden = !sel.extras.length;
      S.contar($('[data-b="total"]', b), total(), S.peso);
    }
    function enfocar(grupo, valor) { var b = $$('button', grupo).filter(function (x) { return x.value === String(valor); })[0]; if (b) b.focus({ preventScroll: true }); }
    Object.keys(g).forEach(function (k) {
      g[k].addEventListener('click', function (ev) {
        var b = ev.target.closest('button'); if (!b || b.disabled) return;
        if (k === 'extras') { var i = sel.extras.indexOf(b.value); if (i < 0) sel.extras.push(b.value); else sel.extras.splice(i, 1); } else sel[k] = k === 'dia' ? +b.value : b.value;
        var v = b.value; pintar(); enfocar(g[k], v);
      });
    });
    window.NAVAJA_RESERVA = function (o) { if (lista) return $('#reserva').scrollIntoView(); Object.keys(o).forEach(function (k) { sel[k] = o[k]; }); pintar(); $('#reserva').scrollIntoView(); };
    $$('[data-servicio]').forEach(function (a) { a.addEventListener('click', function () { if (!lista) { sel.servicio = a.getAttribute('data-servicio'); pintar(); } }); });
    $$('[data-barbero]').forEach(function (a) { a.addEventListener('click', function () { if (!lista) { sel.barbero = a.getAttribute('data-barbero'); while (DESCANSA[sel.barbero] === dias[sel.dia].fecha.getDay()) sel.dia = (sel.dia + 1) % dias.length; pintar(); } }); });

    var caja = $('[data-boleto]');
    function ver() {
      caja.classList.toggle('lista', !!lista); $('[data-controles]', f).inert = !!lista; $('[data-confirmar]', caja).hidden = !!lista; $('[data-listo]', caja).hidden = !lista;
      $('[data-estado-cita]', caja).textContent = lista ? 'Cita apartada (ejemplo)' : 'Tu cita';
    }
    $('[data-confirmar]', caja).addEventListener('click', function () {
      var n = $('[data-nombre]', f), v = n.value.trim().slice(0, 40);
      if (v.length < 2) { n.setAttribute('aria-invalid', 'true'); n.focus(); S.aviso('Escribe tu nombre para apartar la silla.'); return; }
      if (!sel.hora) { S.aviso('Ese día ya está lleno. Prueba otro.'); return; }
      n.removeAttribute('aria-invalid'); sel.nombre = v; lista = JSON.parse(JSON.stringify(sel)); lista.clave = dias[sel.dia].clave; S.guardar('navaja-cita', lista);
      ver(); $('[data-b="nombre"]', caja).textContent = v; S.aviso('Listo, ' + v.split(' ')[0] + '. Es una reserva de ejemplo: no se envió a nadie.');
    });
    $('[data-cambiar]', caja).addEventListener('click', function () { lista = null; S.guardar('navaja-cita', null); $('[data-b="nombre"]', caja).textContent = ''; ver(); pintar(); S.aviso('Puedes elegir otra hora.'); });
    $('[data-calendario]', caja).addEventListener('click', function () {
      var d = new Date(dias[sel.dia].fecha), h = sel.hora.split(':'); d.setHours(+h[0], +h[1], 0, 0);
      S.calendario('casa-navaja', [{ titulo: sel.servicio + ' en Casa Navaja (ejemplo)', inicio: d, minutos: SERVICIOS[sel.servicio][1], lugar: 'Calle de Ejemplo 12, Col. Centro', nota: (sel.corte ? sel.corte + '\n' : '') + 'Reserva de demostración creada en un sitio de ejemplo de Mara Code.' }]);
    });
    /* Si ya había una cita guardada y su día sigue en la lista, se muestra */
    var g0 = S.leer('navaja-cita', null), i0 = g0 ? dias.map(function (d) { return d.clave; }).indexOf(g0.clave) : -1;
    if (i0 >= 0 && SERVICIOS[g0.servicio] && OCUPA[g0.barbero] != null) { sel = g0; sel.dia = i0; sel.extras = (g0.extras || []).filter(function (x) { return EXTRAS[x]; }); lista = g0; $('[data-nombre]', f).value = g0.nombre || ''; }
    pintar(); ver(); if (lista) $('[data-b="nombre"]', caja).textContent = lista.nombre;
    /* Próximo lugar libre, para la portada */
    var libre = $('[data-libre]'); if (libre && sel.hora) { var pr = dias[0], k0 = sel.dia; sel.dia = 0; var pl = horas().filter(function (h) { return !h.ocupada; })[0]; sel.dia = k0; if (pl) libre.textContent = 'Próximo lugar: ' + pr.corto + ' a las ' + pl.t; }
  });

  /* ---------- Página de estilos ---------- */
  S.listo(function () {
    var z = $('[data-estilos]'); if (!z) return;
    var filtros = { largo: 'todos', barba: 'todos' }, ver = $('#v-estilo');
    z.innerHTML = ESTILOS.map(function (s, i) {
      return '<li class="estilo" data-i="' + i + '"><button type="button" aria-label="Ver ' + S.esc(s.nombre) + '"><span class="estilo__cara">' + retrato(s) + '</span><span class="estilo__n">' + s.nombre + '</span><span class="estilo__d">' + describe(s).servicio + ', ' + S.peso(SERVICIOS[describe(s).servicio][0]) + '</span></button></li>';
    }).join('');
    function filtrar() {
      var n = 0; $$('.estilo', z).forEach(function (li) { var s = ESTILOS[+li.getAttribute('data-i')], si = (filtros.largo === 'todos' || s.largo === filtros.largo) && (filtros.barba === 'todos' || (filtros.barba === 'con') === (s.barba > 1)); li.hidden = !si; if (si) n++; });
      $('[data-cuantos]').textContent = n === 1 ? '1 corte' : n + ' cortes'; $('[data-nada]').hidden = n > 0;
    }
    function aplicar() { S.fundir(filtrar); }
    $$('[data-filtro]').forEach(function (g) { S.elegir(g, function (b) { filtros[g.getAttribute('data-filtro')] = b.value; aplicar(); }); });
    var i = 0;
    function mostrar(k) {
      i = (k + ESTILOS.length) % ESTILOS.length; var s = ESTILOS[i], d = describe(s);
      animar($('[data-v="cara"]', ver), s); $('[data-v="nombre"]', ver).textContent = s.nombre; $('[data-v="nota"]', ver).textContent = s.nota; $('[data-v="receta"]', ver).textContent = d.texto;
      $('[data-v="cada"]', ver).textContent = 'cada ' + d.cada + ' semanas'; $('[data-v="diario"]', ver).textContent = d.arreglo + ' minutos al día'; $('[data-v="precio"]', ver).textContent = S.peso(SERVICIOS[d.servicio][0]) + ', ' + SERVICIOS[d.servicio][1] + ' min';
      $('[data-v="probar"]', ver).href = 'casa-navaja.html?corte=' + encodeURIComponent(s.id) + '#probador';
    }
    z.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; mostrar(+b.parentNode.getAttribute('data-i')); S.abrir(ver); });
    $$('[data-mover]', ver).forEach(function (b) { b.addEventListener('click', function () { mostrar(i + +b.getAttribute('data-mover')); }); });
    ver.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') mostrar(i + 1); if (e.key === 'ArrowLeft') mostrar(i - 1); });
    filtrar();
  });
  /* ---------- Tarjeta de regalo (tercera página) ---------- */
  S.listo(function () {
    var z = $('[data-regalo]'); if (!z) return;
    var Q = { clasico: ['Corte clásico', 180], barba: ['Corte + barba', 260], arreglo: ['Arreglo de barba', 150], m300: ['', 300], m500: ['', 500], m800: ['', 800] }, DIS = ['poste', 'navaja', 'hueso'];
    var g = S.leer('navaja-regalo', null) || {}, r = { que: Q[g.que] ? g.que : 'barba', dis: DIS.indexOf(g.dis) >= 0 ? g.dis : 'poste', para: String(g.para || '').slice(0, 24), de: String(g.de || '').slice(0, 24), msg: String(g.msg || '').slice(0, 90), folio: /^CN-R\d{4}$/.test(g.folio) ? g.folio : 'CN-R' + (4100 + Math.floor(Math.random() * 800)) };
    var vence = new Date(); vence.setMonth(vence.getMonth() + 6); var vt = vence.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
    var t = $('[data-rg-tarjeta]', z), ins = { para: $('[data-rg-para]', z), de: $('[data-rg-de]', z), msg: $('[data-rg-msg]', z) };
    Object.keys(ins).forEach(function (k) { ins[k].value = r[k]; ins[k].addEventListener('input', function () { r[k] = ins[k].value.replace(/\s+/g, ' ').slice(0, k === 'msg' ? 90 : 24); pintar(); }); });
    function T(k, v) { $('[data-rg-t="' + k + '"]', z).textContent = v; }
    function que() { return Q[r.que][0] || 'Lo que tú quieras'; }
    function pintar() {
      $$('[data-rg] button', z).forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === r[b.parentNode.getAttribute('data-rg')])); });
      t.setAttribute('data-dis', r.dis); T('que', que()); T('monto', S.peso(Q[r.que][1])); T('para', r.para || '…'); T('de', r.de || '…'); T('msg', r.msg); T('folio', 'Folio ' + r.folio); T('vence', vt);
      $('[data-rg-cuenta]', z).textContent = r.msg.length + ' / 90';
      t.setAttribute('aria-label', 'Tarjeta de regalo de Casa Navaja: ' + que() + ' por ' + S.peso(Q[r.que][1]) + (r.para ? ', para ' + r.para : '') + (r.de ? ', de ' + r.de : '') + '. Folio ' + r.folio + '.');
      S.guardar('navaja-regalo', r);
    }
    $$('[data-rg]', z).forEach(function (gr) { gr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; r[gr.getAttribute('data-rg')] = b.value; pintar(); }); });
    function lineas(c, txt, max) { var l = [], a = ''; txt.split(' ').forEach(function (w) { var s = a ? a + ' ' + w : w; if (c.measureText(s).width > max && a) { l.push(a); a = w; } else a = s; }); if (a) l.push(a); return l; }
    $('[data-rg-bajar]', z).addEventListener('click', function () {
      var b = this; b.disabled = true;
      var fuentes = document.fonts ? Promise.all(["800 100px 'Barlow Condensed'", "400 30px 'Albert Sans'", "600 30px 'Albert Sans'"].map(function (f) { return document.fonts.load(f); })) : Promise.resolve();
      fuentes.catch(function () { /* se usa la letra de respaldo */ }).then(function () {
        var W = 1200, H = 750, cv = document.createElement('canvas'), c = cv.getContext('2d'), C = { poste: ['#12100E', '#F4EADD', '#EE8450'], navaja: ['#EE8450', '#1A0D05', '#1A0D05'], hueso: ['#F4EADD', '#1A0D05', '#EE8450'] }[r.dis], k;
        cv.width = W; cv.height = H; c.fillStyle = C[0]; c.fillRect(0, 0, W, H);
        if (r.dis === 'poste') { c.save(); c.beginPath(); c.rect(1068, 0, 132, H); c.clip(); c.translate(1134, H / 2); c.rotate(Math.PI / 4); for (k = -30; k < 30; k++) { c.fillStyle = ['#EE8450', '#F4EADD', '#12100E'][(k % 3 + 3) % 3]; c.fillRect(k * 34, -900, 34, 1800); } c.restore(); }
        if (r.dis === 'navaja') { c.strokeStyle = '#1A0D05'; c.lineWidth = 3; c.strokeRect(30, 30, W - 60, H - 60); }
        if (r.dis === 'hueso') { c.strokeStyle = '#EE8450'; c.lineWidth = 4; c.setLineDash([18, 12]); c.strokeRect(30, 30, W - 60, H - 60); c.setLineDash([]); }
        c.fillStyle = C[1]; c.textBaseline = 'alphabetic';
        c.font = "800 64px 'Barlow Condensed', 'Arial Narrow', sans-serif"; c.fillText('CASA NAVAJA', 72, 128);
        c.font = "600 24px 'Albert Sans', Arial, sans-serif"; c.fillText('TARJETA DE REGALO', 72, 166);
        c.font = "800 92px 'Barlow Condensed', 'Arial Narrow', sans-serif"; c.fillText(que().toUpperCase(), 72, 340);
        c.fillStyle = C[2]; c.font = "800 210px 'Barlow Condensed', 'Arial Narrow', sans-serif"; c.fillText(S.peso(Q[r.que][1]), 66, 530);
        c.fillStyle = C[1]; c.font = "400 30px 'Albert Sans', Arial, sans-serif"; lineas(c, r.msg, 900).slice(0, 2).forEach(function (l, i) { c.fillText(l, 72, 592 + i * 40); });
        c.font = "600 24px 'Albert Sans', Arial, sans-serif"; c.fillText('PARA  ' + (r.para || '—').toUpperCase() + '      DE  ' + (r.de || '—').toUpperCase(), 72, 690);
        c.font = "400 20px 'Albert Sans', Arial, sans-serif"; c.textAlign = 'right'; c.fillText('Folio ' + r.folio + ' · vale hasta el ' + vt, r.dis === 'poste' ? 1036 : 1128, 128); c.fillText('Tarjeta de ejemplo, sin valor real', r.dis === 'poste' ? 1036 : 1128, 690);
        cv.toBlob(function (bl) { b.disabled = false; if (!bl) { S.aviso('Tu navegador no pudo crear la imagen.'); return; } var a = document.createElement('a'), u = URL.createObjectURL(bl); a.href = u; a.download = 'tarjeta-regalo-casa-navaja.png'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(u); }, 4000); S.aviso('Tarjeta descargada.'); }, 'image/png');
      });
    });
    $('[data-rg-apartar]', z).addEventListener('click', function () { if (!r.para) { ins.para.setAttribute('aria-invalid', 'true'); ins.para.focus(); S.aviso('Escribe para quién es la tarjeta.'); return; } ins.para.removeAttribute('aria-invalid'); t.classList.remove('sellada'); void t.offsetWidth; t.classList.add('sellada'); S.aviso('Tarjeta ' + r.folio + ' apartada para ' + r.para + '. Es una demostración: no se cobró ni se envió nada.'); });
    pintar();
  });
})();
