/* ==========================================================================
   CLÍNICA NÁCAR — clínica dental ficticia (sitio de ejemplo de Mara Code)
   Inicio: ¿qué te duele? (odontograma), respira conmigo, cepillado de dos
   minutos, ortodoncia mes a mes y agenda. Tratamientos: catálogo y
   presupuesto con meses. Niños: qué dientes salen a cada edad.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$, TAU = Math.PI * 2;
  var HORARIO = { 0: null, 1: ['09:00', '19:00'], 2: ['09:00', '19:00'], 3: ['09:00', '19:00'], 4: ['09:00', '19:00'], 5: ['09:00', '19:00'], 6: ['09:00', '14:00'] };
  var NOMBRE = ['incisivo central', 'incisivo lateral', 'canino', 'primer premolar', 'segundo premolar', 'primer molar', 'segundo molar', 'tercer molar (muela del juicio)'];
  var PERM = { w: [8.6, 6.6, 7.6, 7, 6.8, 10.2, 9.4, 8.6], c: [0, 0, 0, 1, 1, 2, 2, 2] }, LECHE = { w: [6.5, 5.1, 7, 7.3, 8.2, 10.2], c: [0, 0, 0, 2, 2, 2] };
  function n(x) { return x.toFixed(1); }

  /* ---------- Arcos dentales vistos desde arriba ----------
     Del lado izquierdo de la pantalla queda el lado derecho de la persona, como lo ve el dentista.
     Cada diente lleva su número internacional: el primer dígito es el cuadrante y el segundo la pieza. */
  function arco(o) {
    /* Los dientes se reparten por la longitud real del arco, con su ancho proporcional, y llenan la herradura */
    var W = o.tipo.w, C = o.tipo.c, s = o.arriba ? -1 : 1, orden = [], pts = [], L = 0, N = 240, i;
    for (i = W.length - 1; i >= 0; i--) orden.push([o.arriba ? 1 : 4, i]); for (i = 0; i < W.length; i++) orden.push([o.arriba ? 2 : 3, i]);
    for (i = 0; i <= N; i++) { var a = Math.PI * (1 - i / N), x = o.cx + Math.cos(a) * o.rx, y = o.cy + s * Math.sin(a) * o.ry; if (i) L += Math.hypot(x - pts[i - 1][0], y - pts[i - 1][1]); pts.push([x, y, L]); }
    var tot = orden.reduce(function (t, d) { return t + W[d[1]]; }, 0), k = L * .96 / tot, acum = L * .02, j = 0;
    return orden.map(function (d) {
      var w = W[d[1]] * k, cl = C[d[1]], h = (cl === 0 ? 7.2 : cl === 1 ? 8.4 : 10) * k; acum += w / 2;
      while (j < N - 1 && pts[j + 1][2] < acum) j++;
      var A = pts[j], B = pts[j + 1], f = (acum - A[2]) / (B[2] - A[2] || 1); acum += w / 2;
      return { q: d[0], p: d[1], cl: cl, fdi: '' + d[0] + (d[1] + 1), x: A[0] + (B[0] - A[0]) * f, y: A[1] + (B[1] - A[1]) * f, g: Math.atan2(B[1] - A[1], B[0] - A[0]) * 180 / Math.PI, w: w * .9, h: h, r: cl ? h * .3 : h * .44, cx: o.cx, cy: o.cy };
    });
  }
  function encia(o, ancho) { var d = 'M' + n(o.cx - o.rx) + ' ' + o.cy + 'A' + n(o.rx) + ' ' + n(o.ry) + ' 0 0 ' + (o.arriba ? 1 : 0) + ' ' + n(o.cx + o.rx) + ' ' + o.cy; return '<path class="paladar" d="' + d + 'Z"/><path class="encia-b" d="' + d + '" stroke-width="' + n(ancho) + '"/>'; }
  function dibujaDiente(t, extra) {
    var m = t.cl === 2 ? '<path d="M' + n(-t.w * .3) + ' 0H' + n(t.w * .3) + 'M0 ' + n(-t.h * .26) + 'V' + n(t.h * .26) + '" class="surco"/>' : t.cl === 1 ? '<path d="M' + n(-t.w * .24) + ' 0H' + n(t.w * .24) + '" class="surco"/>' : '';
    return '<g transform="translate(' + n(t.x) + ' ' + n(t.y) + ') rotate(' + n(t.g) + ')"' + (extra || '') + '><rect x="' + n(-t.w / 2) + '" y="' + n(-t.h / 2) + '" width="' + n(t.w) + '" height="' + n(t.h) + '" rx="' + n(t.r) + '"/>' + m + '</g>';
  }
  function boca(tipo, conNumeros, esc) {
    esc = esc || 1;
    var A1 = { cx: 300, cy: 234, rx: 168 * esc, ry: 192 * esc, arriba: true, tipo: tipo }, A2 = { cx: 300, cy: 268, rx: 158 * esc, ry: 182 * esc, arriba: false, tipo: tipo }, todos = arco(A1).concat(arco(A2)), ancho = Math.max.apply(null, todos.map(function (t) { return t.h; })) + 16;
    return { dientes: todos, fondo: encia(A1, ancho) + encia(A2, ancho), svg: function (attr) { return todos.map(function (t) { return dibujaDiente(t, attr ? attr(t) : ''); }).join('') + (conNumeros ? todos.map(function (t) { var a = Math.atan2(t.y - t.cy, t.x - t.cx), r = t.h / 2 + 15; return '<text x="' + n(t.x + Math.cos(a) * r) + '" y="' + n(t.y + Math.sin(a) * r + 4) + '" aria-hidden="true">' + t.fdi + '</text>'; }).join('') : ''); } };
  }
  var LADO = { 1: 'superior derecho', 2: 'superior izquierdo', 3: 'inferior izquierdo', 4: 'inferior derecho' };

  /* Lo que está debajo de la portada se arma después del primer cuadro, una herramienta por turno,
     para que la página aparezca rápido aun en celulares modestos */
  var pend = [], va = false;
  function turno() { var f = pend.shift(); if (f) f(); if (pend.length) (window.requestIdleCallback || setTimeout)(turno, { timeout: 250 }); else va = false; }
  function despues(fn) { S.listo(function () { pend.push(fn); if (!va) { va = true; requestAnimationFrame(function () { setTimeout(turno, 0); }); } }); }

  S.listo(function () { var e = S.estado(HORARIO); $$('[data-estado]').forEach(function (x) { x.textContent = e.texto; x.classList.toggle('abierta', e.abierto); }); $$('[data-horario] [data-d]').forEach(function (x) { if (x.getAttribute('data-d').split(',').indexOf(String(e.dia)) >= 0) x.classList.add('hoy'); }); });

  /* ---------- ¿Qué te duele? ---------- */
  var SINT = {
    frio: ['Frío o dulce', 'Sensibilidad o una caries que empieza', 'Es lo más común y casi siempre se resuelve en una cita: una resina pequeña o un barniz que protege el esmalte.', 'Revisión y resina', 'pronto'],
    morder: ['Al morder', 'Caries profunda o una fisura', 'Si molesta solo al apretar, puede haber una grieta o una resina vieja que se movió. Conviene verlo con radiografía.', 'Revisión con radiografía', 'pronto'],
    encia: ['Sangra la encía', 'Encía inflamada (gingivitis)', 'Suele ser sarro acumulado. Con una limpieza profunda y buen hilo dental se calma en un par de semanas.', 'Limpieza profunda', 'normal'],
    late: ['Late, sobre todo de noche', 'El nervio podría estar inflamado o infectado', 'No esperes a que se quite solo. Te atendemos el mismo día para quitar el dolor y revisar si hace falta endodoncia.', 'Urgencia hoy mismo', 'ya'],
    golpe: ['Se rompió o se movió', 'Fractura o golpe', 'Si un pedazo se desprendió, guárdalo en leche y tráelo. Entre más pronto, más fácil repararlo.', 'Urgencia hoy mismo', 'ya']
  };
  despues(function () {
    var z = $('[data-duele]'); if (!z) return;
    var b = boca(PERM, true), sel = null, sin = null, svg = $('[data-boca]', z);
    svg.innerHTML = b.fondo + b.svg(function (t) { return ' class="d" role="button" tabindex="0" data-fdi="' + t.fdi + '" aria-label="Diente ' + t.fdi + ', ' + NOMBRE[t.p].split(' (')[0] + ' ' + LADO[t.q] + '" aria-pressed="false"'; });
    function elegir(g) { sel = b.dientes.filter(function (t) { return t.fdi === g.getAttribute('data-fdi'); })[0]; $$('.d', svg).forEach(function (x) { x.setAttribute('aria-pressed', String(x === g)); }); ver(); }
    svg.addEventListener('click', function (e) { var g = e.target.closest('.d'); if (g) elegir(g); });
    svg.addEventListener('keydown', function (e) { var g = e.target.closest('.d'); if (!g) return; if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); elegir(g); } var l = $$('.d', svg), i = l.indexOf(g); if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); l[(i + (e.key === 'ArrowRight' ? 1 : -1) + l.length) % l.length].focus(); } });
    $('[data-sint]', z).innerHTML = Object.keys(SINT).map(function (k) { return '<button type="button" value="' + k + '" aria-pressed="false">' + SINT[k][0] + '</button>'; }).join('');
    S.elegir($('[data-sint]', z), function (x) { sin = x.value; ver(); });
    function ver() {
      var r = $('[data-resultado]', z);
      $('[data-diente]', z).textContent = sel ? 'Diente ' + sel.fdi + ': ' + NOMBRE[sel.p] + ' ' + LADO[sel.q] : 'Toca el diente que te molesta';
      if (!sel || !sin) { r.hidden = true; return; } r.hidden = false;
      var s = SINT[sin], juicio = sel.p === 7 && (sin === 'morder' || sin === 'late');
      r.className = 'resultado ' + s[4];
      $('[data-res="que"]', r).textContent = juicio ? 'Muela del juicio que empuja o se inflama' : s[1]; $('[data-res="txt"]', r).textContent = juicio ? 'Pasa mucho entre los 17 y los 25 años. Con una radiografía vemos si hay espacio o conviene retirarla.' : s[2];
      $('[data-res="cita"]', r).textContent = juicio ? 'Valoración de muela del juicio' : s[3]; $('[data-res="cuando"]', r).textContent = s[4] === 'ya' ? 'Hoy' : s[4] === 'pronto' ? 'Esta semana' : 'Cuando puedas';
    }
    $('[data-res="agendar"]', z).addEventListener('click', function () { if (window.NACAR_CITA) window.NACAR_CITA({ motivo: SINT[sin][4] === 'ya' ? 'Dolor o urgencia' : sin === 'encia' ? 'Limpieza' : 'Revisión', nota: 'Diente ' + sel.fdi + ' (' + NOMBRE[sel.p].split(' (')[0] + '), ' + SINT[sin][0].toLowerCase() }); });
    ver();
  });

  /* ---------- Respira conmigo ---------- */
  despues(function () {
    var z = $('[data-respira]'); if (!z) return;
    var F = [['Inhala', 4], ['Sostén', 4], ['Exhala', 6]], va = false, fase = 0, t0 = 0, ciclos = 0, raf = 0, globo = $('[data-globo]', z), txt = $('[data-fase]', z), seg = $('[data-seg]', z);
    function paso(t) {
      if (!va) return; raf = requestAnimationFrame(paso); var f = F[fase], k = Math.min(1, (t - t0) / (f[1] * 1000));
      var s = fase === 0 ? .66 + .34 * k : fase === 1 ? 1 : 1 - .34 * k; globo.style.transform = 'scale(' + s.toFixed(3) + ')'; seg.textContent = Math.ceil(f[1] * (1 - k)) || 1;
      if (k >= 1) { fase = (fase + 1) % 3; t0 = t; if (!fase) { ciclos++; $('[data-ciclos]', z).textContent = ciclos === 1 ? '1 respiración' : ciclos + ' respiraciones'; } txt.textContent = F[fase][0]; }
    }
    $('[data-empieza]', z).addEventListener('click', function () { va = !va; this.textContent = va ? 'Parar' : 'Empezar'; z.classList.toggle('activo', va); if (va) { fase = 0; txt.textContent = 'Inhala'; t0 = performance.now(); if (S.calma()) { txt.textContent = 'Respira'; $('[data-ciclos]', z).textContent = 'Inhala 4, sostén 4, exhala 6'; return; } raf = requestAnimationFrame(paso); } else { cancelAnimationFrame(raf); globo.style.transform = ''; txt.textContent = '¿Listo?'; seg.textContent = ''; } });
  });

  /* ---------- Cepillado de dos minutos ---------- */
  despues(function () {
    var z = $('[data-cepillo]'); if (!z) return;
    var b = boca(PERM, false), svg = $('[data-boca]', z), Q = [[1, 'Arriba a la derecha'], [2, 'Arriba a la izquierda'], [3, 'Abajo a la izquierda'], [4, 'Abajo a la derecha']], TIP = ['Cepillo a 45 grados hacia la encía, movimientos cortitos.', 'Por fuera, por dentro y donde muerdes.', 'No talles fuerte: el sarro se va con constancia, no con fuerza.', 'Termina con la lengua: ahí vive gran parte del mal aliento.'];
    svg.innerHTML = b.fondo + b.svg(function (t) { return ' class="c q' + t.q + '"'; });
    var corre = false, queda = 120, ult = 0, raf = 0, largo = TAU * 54, aro = $('[data-aro]', z), ac = null;
    aro.style.strokeDasharray = largo.toFixed(1);
    function bip(f) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.setValueAtTime(.12, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .25); o.connect(v); v.connect(ac.destination); o.start(); o.stop(ac.currentTime + .25); } catch (e) { /* sin audio */ } }
    function pintar() {
      var hecho = 120 - queda, q = Math.min(3, Math.floor(hecho / 30)), fin = queda <= 0;
      z.dataset.q = fin ? 'fin' : corre || hecho > 0 ? Q[q][0] : ''; $('[data-zona]', z).textContent = fin ? '¡Dientes limpios!' : corre || hecho ? Q[q][1] : 'Dos minutos, cuatro zonas';
      $('[data-tip]', z).textContent = fin ? 'Ahora sí, hilo dental. Una vez al día basta.' : TIP[q]; $('[data-reloj]', z).textContent = Math.floor(Math.ceil(queda) / 60) + ':' + ('0' + Math.ceil(queda) % 60).slice(-2);
      aro.style.strokeDashoffset = (largo * (1 - hecho / 120)).toFixed(1); $('[data-va]', z).textContent = fin ? 'Otra vez' : corre ? 'Pausa' : hecho ? 'Seguir' : 'Empezar';
    }
    function paso(t) { if (!corre) return; raf = requestAnimationFrame(paso); var a = Math.floor((120 - queda) / 30); queda -= Math.min(1, (t - ult) / 1000); ult = t; if (queda <= 0) { queda = 0; corre = false; bip(880); setTimeout(function () { bip(1175); }, 200); } else if (Math.floor((120 - queda) / 30) !== a) bip(660); pintar(); }
    $('[data-va]', z).addEventListener('click', function () { if (queda <= 0) queda = 120; corre = !corre; if (corre) { ult = performance.now(); raf = requestAnimationFrame(paso); } pintar(); });
    $('[data-salta]', z).addEventListener('click', function () { if (queda > 0) { queda = Math.max(0, 120 - (Math.floor((120 - queda) / 30) + 1) * 30); if (!queda) corre = false; pintar(); } });
    pintar();
  });

  /* ---------- Ortodoncia mes a mes (vista de frente) ---------- */
  despues(function () {
    var z = $('[data-orto]'); if (!z) return;
    var r = $('[data-mes]', z), svg = $('[data-frente]', z), DES = [[-6, -9], [8, 7], [-3, -14], [10, 4], [-9, 12], [5, -6], [-2, 9], [7, -10]], DES2 = [[6, 6], [-8, -10], [4, 12], [-10, -4], [9, -8], [-5, 7], [3, -12], [-6, 9]];
    function fila(p, arriba) {
      var d = arriba ? DES : DES2, h = '', W = [34, 38, 42, 56, 56, 42, 38, 34], x = 300 - W.reduce(function (a, b) { return a + b; }, 0) / 2 - 4;
      W.forEach(function (w, i) { var c = x + w / 2, cur = Math.pow((c - 300) / 160, 2) * 26, y = (arriba ? 176 + cur : 232 - cur), alto = arriba ? (i === 3 || i === 4 ? 72 : i === 2 || i === 5 ? 64 : 56) : (i === 3 || i === 4 ? 52 : 50), dy = d[i][0] * (1 - p), g = d[i][1] * (1 - p);
        h += '<g transform="translate(' + n(c) + ' ' + n(y + dy) + ') rotate(' + n(g) + ')"><path class="esm" d="M' + n(-w / 2 + 2) + ' ' + (arriba ? -alto : 0) + 'H' + n(w / 2 - 2) + 'V' + n(arriba ? -10 : alto - 10) + 'Q' + n(w / 2 - 2) + ' ' + (arriba ? 0 : alto) + ' ' + n(w / 2 - 12) + ' ' + (arriba ? 0 : alto) + 'H' + n(-w / 2 + 12) + 'Q' + n(-w / 2 + 2) + ' ' + (arriba ? 0 : alto) + ' ' + n(-w / 2 + 2) + ' ' + n(arriba ? -10 : alto - 10) + 'Z"/>' + (p < 1 ? '<rect class="br" x="-6" y="' + (arriba ? -32 : 18) + '" width="12" height="12" rx="2.5"/>' : '') + '</g>'; x += w + 1; });
      return h;
    }
    function ver() {
      var m = +r.value, p = Math.min(1, m / 18), e = 1 - Math.pow(1 - p, 2);
      svg.innerHTML = '<path class="encia" d="M60 86C140 60 460 60 540 86L540 150C460 132 140 132 60 150Z"/><path class="encia" d="M60 318C140 344 460 344 540 318L540 256C460 274 140 274 60 256Z"/>' + fila(e, true) + fila(e, false) + (m < 18 ? '<path class="alambre" d="M96 ' + n(151 + 6 * (1 - e)) + 'Q300 ' + n(158 - 8 * (1 - e)) + ' 504 ' + n(151 + 6 * (1 - e)) + '"/><path class="alambre" d="M96 ' + n(254 - 6 * (1 - e)) + 'Q300 ' + n(246 + 8 * (1 - e)) + ' 504 ' + n(254 - 6 * (1 - e)) + '"/>' : '');
      $('[data-mes-t]', z).textContent = m === 0 ? 'Primer día' : m >= 18 ? 'Mes 18: se retiran los brackets' : 'Mes ' + m;
      $('[data-mes-x]', z).textContent = m === 0 ? 'Colocamos los brackets en una cita de hora y media. Las primeras dos semanas se siente presión.' : m < 6 ? 'Los dientes empiezan a alinearse. Ajuste cada cuatro semanas, de veinte minutos.' : m < 12 ? 'Se cierran espacios y se corrige la mordida. Aquí ya se nota en las fotos.' : m < 18 ? 'Detalles finos: que cada diente quede derecho y la mordida encaje.' : 'Te damos retenedores para que no se muevan. Sí, hay que usarlos.';
    }
    r.addEventListener('input', ver); ver();
    var auto = $('[data-orto-ver]', z), raf = 0; auto.addEventListener('click', function () { cancelAnimationFrame(raf); var t0 = performance.now(); (function paso(t) { var m = Math.min(18, ((t || performance.now()) - t0) / 300); r.value = Math.round(m); ver(); if (m < 18) raf = requestAnimationFrame(paso); })(); });
  });

  /* ---------- Agenda ---------- */
  var MOTIVOS = { 'Revisión': [650, 45, ['Paula', 'Emilio', 'Sofía']], 'Limpieza': [650, 45, ['Paula', 'Sofía']], 'Dolor o urgencia': [550, 45, ['Paula', 'Emilio']], 'Ortodoncia': [500, 30, ['Emilio']], 'Blanqueamiento': [3800, 90, ['Paula']], 'Niños': [500, 30, ['Sofía']] }, DRA = { Paula: 'Dra. Paula Ibarra', Emilio: 'Dr. Emilio Rangel', Sofía: 'Dra. Sofía Treviño' };
  despues(function () {
    var f = $('[data-cita]'); if (!f) return;
    var dias = S.dias(8, [0]), c = { motivo: 'Revisión', quien: 'Paula', dia: 0, hora: '', primera: true, nota: '' }, lista = null, g = {};
    $$('[data-g]', f).forEach(function (x) { g[x.getAttribute('data-g')] = x; });
    function btn(t, on, v, off) { return '<button type="button" value="' + S.esc(v) + '" aria-pressed="' + !!on + '"' + (off ? ' disabled' : '') + '>' + t + '</button>'; }
    function horas() { var d = dias[c.dia].fecha, h = HORARIO[d.getDay()], r = [], t = parseInt(h[0], 10) * 60, fin = parseInt(h[1], 10) * 60 - MOTIVOS[c.motivo][1], i = 0; for (; t <= fin; t += 30, i++) { if (t >= 840 && t < 900) continue; r.push({ t: ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + t % 60).slice(-2), ocupada: (i * 5 + d.getDate() * 3 + c.quien.length * 7) % 9 < 4 }); } return r; }
    function pintar() {
      var m = MOTIVOS[c.motivo]; if (m[2].indexOf(c.quien) < 0) c.quien = m[2][0];
      g.motivo.innerHTML = Object.keys(MOTIVOS).map(function (k) { return btn(k, k === c.motivo, k); }).join(''); g.quien.innerHTML = Object.keys(DRA).map(function (k) { return btn(DRA[k], k === c.quien, k, m[2].indexOf(k) < 0); }).join('');
      g.dia.innerHTML = dias.map(function (d, i) { var p = d.corto.split(' '); return btn('<small>' + p[0] + '</small><b>' + p[1] + '</b>', i === c.dia, i); }).join(''); var hs = horas(); if (!hs.some(function (h) { return h.t === c.hora && !h.ocupada; })) c.hora = (hs.filter(function (h) { return !h.ocupada; })[0] || {}).t || '';
      g.hora.innerHTML = hs.map(function (h) { return btn(h.t, h.t === c.hora, h.t, h.ocupada); }).join(''); g.primera.innerHTML = btn('Sí, es la primera', c.primera, '1') + btn('Ya he venido', !c.primera, '0');
      var t = $('[data-tarjeta]'); $('[data-t="motivo"]', t).textContent = c.motivo; $('[data-t="quien"]', t).textContent = DRA[c.quien]; $('[data-t="cuando"]', t).textContent = dias[c.dia].largo + (c.hora ? ', ' + c.hora : ''); $('[data-t="dura"]', t).textContent = (m[1] + (c.primera ? 15 : 0)) + ' minutos'; $('[data-t="precio"]', t).textContent = (c.motivo === 'Blanqueamiento' ? '' : 'desde ') + S.peso(m[0]); $('[data-t="nota"]', t).textContent = c.nota; $('[data-t="nota"]', t).hidden = !c.nota;
    }
    Object.keys(g).forEach(function (k) { g[k].addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled || lista) return; if (k === 'primera') c.primera = b.value === '1'; else c[k] = k === 'dia' ? +b.value : b.value; var v = b.value; pintar(); var nb = $('[value="' + v + '"]', g[k]); if (nb) nb.focus({ preventScroll: true }); }); });
    window.NACAR_CITA = function (o) { if (!lista) { Object.keys(o).forEach(function (k) { c[k] = o[k]; }); pintar(); } $('#agenda').scrollIntoView(); };
    $$('[data-agendar]').forEach(function (a) { a.addEventListener('click', function (e) { var m = a.getAttribute('data-agendar'), q = a.getAttribute('data-con'); if (m && MOTIVOS[m] && !lista) { c.motivo = m; if (q && DRA[q]) c.quien = q; pintar(); } }); });
    /* Próximo horario libre para la portada: revisión con la Dra. Paula */
    (function () { var c0 = JSON.parse(JSON.stringify(c)); c.motivo = 'Revisión'; c.quien = 'Paula'; for (var i = 0; i < dias.length; i++) { c.dia = i; var h = horas().filter(function (x) { return !x.ocupada; })[0]; if (h) { $$('[data-proxima]').forEach(function (x) { x.textContent = dias[i].largo.replace(/ de [a-z]+$/, '') + ', ' + h.t; }); break; } } c = c0; })();
    var t = $('[data-tarjeta]');
    function estado() { t.classList.toggle('lista', !!lista); $('[data-controles]', f).inert = !!lista; $('[data-confirmar]', t).hidden = !!lista; $('[data-hecha]', t).hidden = !lista; }
    $('[data-confirmar]', t).addEventListener('click', function () { var i = $('[data-nombre]', f), v = i.value.trim().slice(0, 40); if (v.length < 2) { i.setAttribute('aria-invalid', 'true'); i.focus(); S.aviso('Escribe a nombre de quién es la cita.'); return; } if (!c.hora) { S.aviso('Ese día ya no hay lugar. Prueba otro.'); return; } i.removeAttribute('aria-invalid'); lista = JSON.parse(JSON.stringify(c)); lista.nombre = v; lista.clave = dias[c.dia].clave; S.guardar('nacar-cita', lista); estado(); $('[data-t="nombre"]', t).textContent = v; S.aviso('Cita apartada, ' + v.split(' ')[0] + '. Es una demostración: no se envió a nadie.'); });
    $('[data-cambiar]', t).addEventListener('click', function () { lista = null; S.guardar('nacar-cita', null); $('[data-t="nombre"]', t).textContent = ''; estado(); pintar(); });
    function fecha() { var d = new Date(dias[c.dia].fecha), h = c.hora.split(':'); d.setHours(+h[0], +h[1], 0, 0); return d; }
    $('[data-calendario]', t).addEventListener('click', function () { S.calendario('cita-clinica-nacar', [{ titulo: c.motivo + ' en Clínica Nácar (ejemplo)', inicio: fecha(), minutos: MOTIVOS[c.motivo][1] + (c.primera ? 15 : 0), lugar: 'Calle de Ejemplo 210, consultorio 3', nota: DRA[c.quien] + (c.nota ? '. ' + c.nota : '') + '. Llega diez minutos antes. Cita de demostración.' }]); });
    $('[data-recordar]', t).addEventListener('click', function () { var d = fecha(); d.setMonth(d.getMonth() + 6); S.calendario('proxima-limpieza-nacar', [{ titulo: 'Toca limpieza dental (recordatorio de ejemplo)', inicio: d, minutos: 45, lugar: 'Clínica Nácar', nota: 'Seis meses desde tu última visita.' }]); S.aviso('Te recordamos dentro de seis meses.'); });
    var g0 = S.leer('nacar-cita', null), i0 = g0 ? dias.map(function (d) { return d.clave; }).indexOf(g0.clave) : -1; if (i0 >= 0 && MOTIVOS[g0.motivo] && DRA[g0.quien]) { c = g0; c.dia = i0; lista = g0; $('[data-nombre]', f).value = g0.nombre || ''; }
    pintar(); estado(); if (lista) $('[data-t="nombre"]', t).textContent = lista.nombre;
  });

  /* ---------- Tratamientos y presupuesto ---------- */
  var TR = [
    ['Prevención', [['limpieza', 'Revisión y limpieza', 650, 1, '45 min', 'Revisamos cada diente, retiramos sarro y pulimos. Incluye plan por escrito.'], ['profunda', 'Limpieza profunda', 1200, 2, '60 min', 'Por debajo de la encía, por zonas, con anestesia local si hace falta.'], ['selladores', 'Selladores', 350, 1, '20 min', 'Por pieza. Protegen los surcos de las muelas, sobre todo en niños.'], ['guarda', 'Guarda para bruxismo', 1800, 2, '30 min', 'Férula a la medida para la noche si aprietas o rechinas los dientes.']]],
    ['Restauración', [['resina', 'Resina', 850, 1, '40 min', 'Por pieza. Del color de tu diente, se endurece con luz el mismo día.'], ['endodoncia', 'Endodoncia', 3800, 2, '90 min', 'Limpiamos el nervio por dentro y sellamos. Con anestesia no duele más que una resina.'], ['corona', 'Corona de porcelana', 6500, 3, '60 min', 'Cubre un diente muy dañado o con endodoncia. Se hace a la medida en laboratorio.']]],
    ['Estética', [['blanqueamiento', 'Blanqueamiento', 3800, 1, '90 min', 'En consultorio, con protección de encía. Sube de dos a cuatro tonos.'], ['carillas', 'Carillas', 7200, 3, '60 min', 'Por pieza. Láminas finas que cambian forma y color.']]],
    ['Ortodoncia', [['brackets', 'Brackets metálicos', 18000, 20, '18 a 24 meses', 'Incluye ajustes mensuales y retenedores al terminar.'], ['esteticos', 'Brackets estéticos', 24000, 20, '18 a 24 meses', 'Del color del diente. Mismo tratamiento, menos visible.'], ['alineadores', 'Alineadores', 38000, 12, '12 a 18 meses', 'Transparentes y removibles. Se cambian cada dos semanas.']]],
    ['Cirugía', [['juicio', 'Extracción de muela del juicio', 2800, 1, '45 min', 'Por pieza, con radiografía previa. Te vas con indicaciones por escrito.'], ['implante', 'Implante con corona', 16500, 4, '60 min', 'Raíz de titanio y corona de porcelana. Se hace por etapas a lo largo de unos meses.']]]
  ], TRX = {};
  TR.forEach(function (c) { c[1].forEach(function (t) { TRX[t[0]] = t; }); });
  S.listo(function () {
    var z = $('[data-catalogo]'); if (!z) return; var lleva = S.leer('nacar-presupuesto', []).filter(function (k) { return TRX[k]; }), meses = 6;
    z.innerHTML = TR.map(function (c, i) { return '<section data-cat="' + c[0] + '" aria-labelledby="tc' + i + '"><h2 id="tc' + i + '">' + c[0] + '</h2><ul>' + c[1].map(function (t) { return '<li class="tr"><div class="tr__t"><h3>' + t[1] + '</h3><p>' + t[5] + '</p><dl><div><dt>Citas</dt><dd>' + (t[3] >= 12 ? 'Una al mes' : t[3] === 1 ? 'Una' : t[3]) + '</dd></div><div><dt>Cada cita</dt><dd>' + t[4] + '</dd></div></dl></div><div class="tr__p"><b>' + S.peso(t[2]) + '</b><div class="tr__b"><button type="button" class="mas-info" data-info="' + t[0] + '" aria-label="Detalles de ' + t[1] + '">Detalles</button><button type="button" class="pre" data-pre="' + t[0] + '" aria-pressed="false" aria-label="Agregar ' + t[1] + ' al presupuesto">Agregar</button></div></div></li>'; }).join('') + '</ul></section>'; }).join('');
    function pintar() {
      $$('[data-pre]', z).forEach(function (b) { var on = lleva.indexOf(b.getAttribute('data-pre')) >= 0; b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'En el presupuesto' : 'Agregar'; });
      var tot = lleva.reduce(function (a, k) { return a + TRX[k][2]; }, 0), p = $('[data-presupuesto]'); $('[data-p="lista"]', p).innerHTML = lleva.length ? lleva.map(function (k) { return '<li><span>' + TRX[k][1] + '</span><b>' + S.peso(TRX[k][2]) + '</b></li>'; }).join('') : '<li class="vacio">Agrega tratamientos para ver cuánto sería.</li>';
      S.contar($('[data-p="total"]', p), tot, S.peso); $('[data-p="mes"]', p).textContent = tot >= 3000 ? meses + ' pagos de ' + S.peso(Math.ceil(tot / meses)) + ' sin intereses' : tot ? 'Desde $3,000 puedes pagar a meses' : ''; $$('[data-meses] button', p).forEach(function (b) { b.disabled = tot < 3000; }); $('[data-p="bajar"]', p).disabled = !tot; S.guardar('nacar-presupuesto', lleva);
    }
    z.addEventListener('click', function (e) { var b = e.target.closest('[data-pre]'); if (!b) return; var k = b.getAttribute('data-pre'), i = lleva.indexOf(k); if (i < 0) lleva.push(k); else lleva.splice(i, 1); pintar(); });
    S.elegir($('[data-meses]'), function (b) { meses = +b.value; pintar(); });
    $('[data-p="bajar"]').addEventListener('click', function () { var tot = lleva.reduce(function (a, k) { return a + TRX[k][2]; }, 0); S.descargar('presupuesto-clinica-nacar.txt', 'text/plain;charset=utf-8', 'CLÍNICA NÁCAR · Presupuesto de ejemplo\n' + new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }) + '\n\n' + lleva.map(function (k) { return TRX[k][1] + ' ......... ' + S.peso(TRX[k][2]); }).join('\n') + '\n\nTotal: ' + S.peso(tot) + (tot >= 3000 ? '\nA ' + meses + ' meses sin intereses: ' + S.peso(Math.ceil(tot / meses)) + ' al mes' : '') + '\n\nPrecios de demostración. El presupuesto real se confirma en tu valoración.\n'); });
    pintar();
  });

  /* ---------- Niños: qué dientes salen a cada edad ---------- */
  S.listo(function () {
    var z = $('[data-ninos]'); if (!z) return;
    /* meses: [sale de, sale a, se cae de, se cae a] por pieza 0 (central) a 4 (segundo molar) */
    var SUP = [[8, 12, 72, 84], [9, 13, 84, 96], [16, 22, 120, 144], [13, 19, 108, 132], [25, 33, 120, 144]], INF = [[6, 10, 72, 84], [10, 16, 84, 96], [17, 23, 108, 144], [14, 18, 108, 132], [23, 31, 120, 144]], NOM = ['Incisivo central', 'Incisivo lateral', 'Canino', 'Primer molar', 'Segundo molar'];
    var r = $('[data-edad]', z), svg = $('[data-boca]', z);
    var B = boca(LECHE, false, .9), T = B.dientes.filter(function (t) { return t.p < 5; });
    function edoDe(t, m) { if (t.p === 5) return m >= 78 ? 'perm' : m >= 66 ? 'sale' : 'no'; var d = (t.q < 3 ? SUP : INF)[t.p]; return m < d[0] ? 'no' : m <= d[1] ? 'sale' : m < d[2] ? 'leche' : m <= d[3] ? 'cambia' : 'perm'; }
    function ver() {
      var m = +r.value, ed = m < 24 ? m + (m === 1 ? ' mes' : ' meses') : Math.floor(m / 12) + ' años' + (m % 12 ? ' y medio' : '');
      svg.innerHTML = B.fondo + B.svg(function (t) { return ' class="k ' + edoDe(t, m) + '"'; });
      $('[data-edad-t]', z).textContent = ed; var c = { sale: [], cambia: [] };
      [[SUP, 'arriba'], [INF, 'abajo']].forEach(function (x) { x[0].forEach(function (d, i) { if (m >= d[0] && m <= d[1]) c.sale.push(NOM[i].toLowerCase() + ' de ' + x[1]); if (m >= d[2] && m <= d[3]) c.cambia.push(NOM[i].toLowerCase() + ' de ' + x[1]); }); });
      if (m >= 66 && m < 78) c.sale.push('molar de los seis años (este ya es permanente)');
      var cuenta = T.filter(function (t) { var e = edoDe(t, m); return e === 'leche' || e === 'cambia' || e === 'sale'; }).length;
      $('[data-edad-x]', z).innerHTML = (m < 6 ? 'Todavía no sale ninguno. Limpia sus encías con una gasa húmeda después de comer.' : '<b>' + cuenta + ' de 20</b> dientes de leche a la vista. ') + (c.sale.length ? ' Está saliendo: ' + c.sale.join(', ') + '.' : '') + (c.cambia.length ? ' Se está cambiando: ' + c.cambia.join(', ') + '.' : '') + (m >= 144 ? ' Ya casi todos son permanentes.' : '');
    }
    r.addEventListener('input', ver); ver();
  });
  /* ======================= Segunda versión: más secciones ======================= */
  var CHECK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 16.2 5.3 12l-1.4 1.4 5.6 5.6 12-12-1.4-1.4z" fill="currentColor"/></svg>';
  function rango(r) { function v() { r.style.setProperty('--v', ((r.value - r.min) / (r.max - r.min) * 100).toFixed(1) + '%'); } r.addEventListener('input', v); v(); }
  S.listo(function () { $$('.rango').forEach(rango); });

  /* ---------- Servicios en pestañas ---------- */
  var SERV = [
    ['prevencion', 'Prevención', 'guantes', 'Revisión y limpieza', 'Cada seis meses revisamos diente por diente, quitamos el sarro y pulimos. Te vas con un plan por escrito y sus precios.', ['Revisión de dientes, encías y mordida', 'Limpieza con ultrasonido y pulido', 'Radiografía solo si hace falta'], '45 minutos', '$650', 'Limpieza'],
    ['estetica', 'Estética', 'guia-tonos', 'Blanqueamiento y carillas', 'Medimos tu tono con la guía de colores y aclaramos de dos a cuatro tonos en una cita, con protección de encía. Si buscas cambiar la forma, te proponemos carillas.', ['Tono medido antes y después', 'Protección de encía durante todo el proceso', 'Revisión de sensibilidad a la semana'], '90 minutos', '$3,800', 'Blanqueamiento'],
    ['ortodoncia', 'Ortodoncia', 'modelo-dental', 'Brackets y alineadores', 'Antes de empezar te enseñamos en pantalla cómo se va a mover cada diente. Ajustes cada mes, de veinte minutos.', ['Estudio con radiografías y fotos', 'Metálicos, estéticos o alineadores', 'Retenedores al terminar'], '12 a 24 meses', '$18,000', 'Ortodoncia'],
    ['restauracion', 'Resinas y coronas', 'luz-curado', 'Resinas, endodoncia y coronas', 'Resinas del color de tu diente que se endurecen con luz en la misma cita. Si el nervio está dañado, endodoncia con anestesia y corona a la medida.', ['Resina en una sola cita', 'Endodoncia en una o dos citas', 'Coronas de porcelana hechas en laboratorio'], '40 a 90 minutos', '$850', 'Revisión'],
    ['ninos', 'Niños', 'cepillos', 'Odontopediatría', 'Desde el primer diente. La primera visita es para conocernos; después, selladores y flúor, con paciencia y premio al final.', ['Primera visita sin tratamiento', 'Selladores y barniz de flúor', 'Guía de cepillado para papás'], '30 minutos', '$500', 'Niños'],
    ['urgencias', 'Urgencias', 'instrumental', 'Dolor o golpe, el mismo día', 'Si te duele o se rompió un diente, te atendemos hoy. Primero quitamos el dolor y después planeamos el tratamiento con calma.', ['Atención el mismo día', 'Radiografía en el consultorio', 'Indicaciones y receta por escrito'], '45 minutos', '$550', 'Dolor o urgencia']
  ];
  S.listo(function () {
    var z = $('[data-servicios]'); if (!z) return;
    var tabs = $('[data-serv-tabs]', z), p = $('[data-serv-panel]', z), i = 0;
    tabs.innerHTML = SERV.map(function (s, k) { return '<button type="button" role="tab" id="st-' + s[0] + '" aria-controls="serv-panel" aria-selected="' + !k + '" tabindex="' + (k ? -1 : 0) + '">' + s[1] + '</button>'; }).join('');
    function ver(k, foco) {
      i = (k + SERV.length) % SERV.length; var s = SERV[i];
      $$('button', tabs).forEach(function (b, n) { b.setAttribute('aria-selected', String(n === i)); b.tabIndex = n === i ? 0 : -1; }); if (foco) $$('button', tabs)[i].focus();
      p.setAttribute('aria-labelledby', 'st-' + s[0]);
      S.fundir(function () { p.innerHTML = '<div class="serv__f"><img src="../assets/images/fotos/' + (/^(luz-curado|cepillos|hilo)$/.test(s[2]) ? '' : 'm/') + s[2] + '.webp" alt="" width="900" height="675"></div><div><h3>' + s[3] + '</h3><p>' + s[4] + '</p><ul>' + s[5].map(function (x) { return '<li>' + CHECK + '<span>' + x + '</span></li>'; }).join('') + '</ul><dl class="serv__d"><div><dt>Cada cita</dt><dd>' + s[6] + '</dd></div><div><dt>Desde</dt><dd>' + s[7] + '</dd></div></dl><div class="inicio__b"><a class="boton" href="#agenda" data-serv-agendar>Agendar ' + s[1].toLowerCase() + '</a><a class="texto" href="clinica-nacar-tratamientos.html">Ver precios</a></div></div>'; $('[data-serv-agendar]', p).addEventListener('click', function () { if (window.NACAR_CITA) window.NACAR_CITA({ motivo: s[8] }); }); });
    }
    tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ver($$('button', tabs).indexOf(b)); });
    tabs.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); ver(i + (e.key === 'ArrowRight' ? 1 : -1), true); } });
    ver(0);
  });

  /* ---------- Simulador de blanqueamiento ---------- */
  var TONOS = [['BL', '#FBF9F3'], ['B1', '#F5EFE0'], ['A1', '#F0E6CF'], ['B2', '#EBDEC2'], ['A2', '#E7D6B3'], ['A3', '#DFC9A0'], ['B3', '#D8C090'], ['A3.5', '#D1B684'], ['A4', '#C6A974'], ['C4', '#B59E7A']];
  function sonrisa(color) {
    function fila(arriba) {
      var h = '', W = [34, 38, 42, 56, 56, 42, 38, 34], x = 300 - W.reduce(function (a, b) { return a + b; }, 0) / 2 - 4;
      W.forEach(function (w, i) { var c = x + w / 2, cur = Math.pow((c - 300) / 160, 2) * 26, y = arriba ? 176 + cur : 232 - cur, alto = arriba ? (i === 3 || i === 4 ? 72 : i === 2 || i === 5 ? 64 : 56) : (i === 3 || i === 4 ? 52 : 50);
        h += '<path class="esm" transform="translate(' + n(c) + ' ' + n(y) + ')" d="M' + n(-w / 2 + 2) + ' ' + (arriba ? -alto : 0) + 'H' + n(w / 2 - 2) + 'V' + n(arriba ? -10 : alto - 10) + 'Q' + n(w / 2 - 2) + ' ' + (arriba ? 0 : alto) + ' ' + n(w / 2 - 12) + ' ' + (arriba ? 0 : alto) + 'H' + n(-w / 2 + 12) + 'Q' + n(-w / 2 + 2) + ' ' + (arriba ? 0 : alto) + ' ' + n(-w / 2 + 2) + ' ' + n(arriba ? -10 : alto - 10) + 'Z"/>'; x += w + 1; });
      return h;
    }
    return '<path d="M20 200C120 40 480 40 580 200C480 360 120 360 20 200Z" fill="#7A2E33"/><path class="encia" d="M60 86C140 60 460 60 540 86L540 150C460 132 140 132 60 150Z"/><path class="encia" d="M60 318C140 344 460 344 540 318L540 256C460 274 140 274 60 256Z"/><g style="--diente:' + color + '">' + fila(true) + fila(false) + '</g><path d="M0 0H600V400H0ZM20 200C120 40 480 40 580 200C480 360 120 360 20 200Z" fill="#E9B8A8" fill-rule="evenodd"/><path d="M20 200C120 40 480 40 580 200C480 360 120 360 20 200Z" fill="none" stroke="#C9877A" stroke-width="10"/>';
  }
  despues(function () {
    var z = $('[data-tono]'); if (!z) return;
    var hoy = 5, esc = $('[data-tono-escala]', z), a = $('[data-tono-a]', z), d = $('[data-tono-d]', z), caja = $('[data-tono-caja]', z), r = $('[data-tono-corte]', z);
    esc.innerHTML = TONOS.map(function (t, i) { return '<button type="button" value="' + i + '" aria-pressed="' + (i === hoy) + '" style="background:' + t[1] + '" aria-label="Tono ' + t[0] + '">' + t[0] + '</button>'; }).join('');
    function ver() {
      var des = Math.max(0, hoy - 3), sube = hoy - des;
      a.innerHTML = sonrisa(TONOS[hoy][1]); d.innerHTML = sonrisa(TONOS[des][1]); S.marcar(esc, $$('button', esc)[hoy]);
      $('[data-tono-r]', z).innerHTML = '<b>' + TONOS[hoy][0] + ' → ' + TONOS[des][0] + '</b><span>' + (sube ? sube + (sube === 1 ? ' tono' : ' tonos') + ' más claro' : 'Ya estás en el tono más claro') + '</span>';
      $('[data-tono-e="a"]', z).textContent = 'Hoy · ' + TONOS[hoy][0]; $('[data-tono-e="d"]', z).textContent = 'Después · ' + TONOS[des][0];
    }
    esc.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { hoy = +b.value; ver(); } });
    r.addEventListener('input', function () { caja.style.setProperty('--corte', r.value + '%'); });
    ver();
  });

  /* ---------- Tecnología: carrusel ---------- */
  S.listo(function () { var c = $('[data-carr]'); if (!c) return; $$('[data-carr-ir]').forEach(function (b) { b.addEventListener('click', function () { c.scrollBy({ left: +b.getAttribute('data-carr-ir') * Math.min(c.clientWidth * .8, 340), behavior: S.calma() ? 'auto' : 'smooth' }); }); }); });

  /* ---------- Primera visita ---------- */
  var VISITA = [
    ['Llegas diez minutos antes', 'Te recibimos con agua o café y llenas una ficha corta: medicamentos, alergias y si algo te preocupa.', ['Trae tu identificación', 'Si tomas medicamentos, la lista o las cajas', 'Radiografías anteriores, si las tienes'], '10 minutos'],
    ['Platicamos', 'Nos cuentas qué te molesta y qué te gustaría lograr. Si te da miedo, dilo desde el inicio: vamos más despacio.', ['Acordamos una seña para parar', 'Te explicamos cada paso antes de hacerlo'], '5 minutos'],
    ['Revisión completa', 'Revisamos dientes, encías, mordida, lengua y articulación. Si hace falta, tomamos una radiografía en el consultorio.', ['Fotos dentro de la boca para que veas lo mismo que nosotros', 'Radiografía digital solo si es necesaria'], '15 minutos'],
    ['Plan por escrito', 'Te explicamos lo que vimos con las fotos y te damos el plan con precios y opciones. Nada se hace sin que lo apruebes.', ['Lo urgente, lo recomendable y lo que puede esperar', 'Pagos a meses desde $3,000'], '10 minutos'],
    ['Limpieza, si quieres', 'Si alcanza el tiempo y estás de acuerdo, hacemos la limpieza en la misma cita. Si no, la agendamos.', ['Ultrasonido y pulido', 'Recordatorio en seis meses'], '30 minutos']
  ];
  S.listo(function () {
    var z = $('[data-visita]'); if (!z) return;
    var l = $('[data-visita-l]', z), d = $('[data-visita-d]', z);
    l.innerHTML = VISITA.map(function (v, i) { return '<li><button type="button" role="tab" aria-selected="' + !i + '" aria-controls="visita-d" id="vp' + i + '"><span><b>' + v[0] + '</b><small>' + v[3] + '</small></span></button></li>'; }).join('');
    function ver(i) { var v = VISITA[i]; $$('button', l).forEach(function (b, k) { b.setAttribute('aria-selected', String(k === i)); }); d.setAttribute('aria-labelledby', 'vp' + i); S.fundir(function () { d.innerHTML = '<p class="eti">Paso ' + (i + 1) + ' de ' + VISITA.length + '</p><h3>' + v[0] + '</h3><p>' + v[1] + '</p><ul>' + v[2].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><span class="t">' + v[3] + '</span>'; }); }
    l.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) ver($$('button', l).indexOf(b)); }); ver(0);
  });

  /* ---------- Equipo: perfiles ---------- */
  var DOC = {
    Paula: ['PI', 'Dra. Paula Ibarra', 'Odontología general y estética', 'forma', 'Lleva la clínica desde que abrió. Si es tu primera vez, seguramente te toca con ella: revisa todo con calma y te explica con fotos.', ['Primera vez', 'Resinas', 'Blanqueamiento', 'Carillas'], 'Lunes a viernes, de 9:00 a 15:00', 'Cirujana dentista con doce años de práctica.', 'Revisión'],
    Emilio: ['ER', 'Dr. Emilio Rangel', 'Ortodoncia', 'forma forma--flor', 'Brackets y alineadores. Antes de empezar te enseña en pantalla cómo se va a mover cada diente y cuánto tiempo va a tomar.', ['Brackets', 'Alineadores', 'Retenedores', 'Adultos'], 'Martes a sábado, de 11:00 a 19:00', 'Especialista en ortodoncia con nueve años de práctica.', 'Ortodoncia'],
    'Sofía': ['ST', 'Dra. Sofía Treviño', 'Odontopediatría', 'forma forma--trebol', 'Para niños desde el primer diente. Tiene un consultorio con dibujos en el techo y mucha paciencia para la primera visita.', ['Niños desde un año', 'Selladores', 'Flúor', 'Miedo al dentista'], 'Lunes, miércoles y viernes, de 10:00 a 18:00', 'Especialista en odontopediatría con siete años de práctica.', 'Niños']
  };
  S.listo(function () {
    var v = $('#v-perfil'); if (!v) return;
    $$('[data-perfil]').forEach(function (b) { b.addEventListener('click', function () {
      var k = b.getAttribute('data-perfil'), x = DOC[k];
      $('[data-perfil-c]', v).innerHTML = '<div class="perfil__c"><span class="doc__f ' + x[3] + '" aria-hidden="true">' + x[0] + '</span><div><h2 id="t-perfil">' + x[1] + '</h2><small class="eti">' + x[2] + '</small></div></div><p>' + x[4] + '</p><div class="doc__c">' + x[5].map(function (c) { return '<span>' + c + '</span>'; }).join('') + '</div><dl><div><dt>Consulta</dt><dd>' + x[6] + '</dd></div><div><dt>Formación</dt><dd>' + x[7] + ' (dato de ejemplo)</dd></div></dl><button type="button" class="boton" data-perfil-agendar>Agendar con ' + x[1].split(' ').slice(0, 2).join(' ') + '</button>';
      $('[data-perfil-agendar]', v).addEventListener('click', function () { S.cerrar(v); if (window.NACAR_CITA) window.NACAR_CITA({ motivo: x[8], quien: k }); });
      S.abrir(v);
    }); });
  });

  /* ---------- Urgencias: qué hacer ---------- */
  var URG = [
    ['cae', 'Se cayó un diente', 'Si es un diente permanente, cada minuto cuenta.', ['Tómalo de la corona, la parte blanca. No toques la raíz.', 'Si está sucio, enjuágalo unos segundos con leche o suero, sin tallarlo.', 'Si puedes, regrésalo a su lugar y muerde suave una gasa.', 'Si no, guárdalo en un vaso con leche o dentro de la boca, junto a la mejilla.', 'Ven de inmediato: lo mejor es llegar dentro de la primera hora.'], 'Si es un diente de leche, no lo regreses a su lugar: tráelo y revisamos la encía.'],
    ['roto', 'Se rompió un diente', 'Muchas veces el mismo pedazo se puede volver a pegar.', ['Enjuágate con agua tibia.', 'Guarda el pedazo en leche o en agua.', 'Si sangra, presiona con una gasa limpia durante diez minutos.', 'Ponte frío por fuera de la mejilla para bajar la hinchazón.', 'Agenda hoy mismo.'], ''],
    ['dolor', 'Dolor fuerte', 'El dolor que late o no te deja dormir no se va solo.', ['Enjuágate con agua tibia y pasa hilo dental por si hay comida atorada.', 'Puedes tomar el analgésico que usas normalmente, según su instructivo.', 'No pongas aspirina ni otro medicamento sobre la encía: la quema.', 'Ven hoy: primero quitamos el dolor.'], ''],
    ['hincha', 'Se me hinchó la cara', 'La hinchazón suele venir de una infección en un diente o en la encía.', ['Ponte frío por fuera, quince minutos sí y quince no.', 'No te pongas calor: puede hacer que la infección crezca.', 'Ven hoy para revisar de dónde viene.'], 'Si tienes fiebre alta, la hinchazón llega al ojo o al cuello, o te cuesta tragar o respirar, ve a urgencias de un hospital.'],
    ['resina', 'Se cayó una resina o corona', 'No suele ser urgente, pero conviene no dejarlo pasar.', ['Guarda la corona en una bolsita limpia.', 'Evita masticar de ese lado.', 'Si hay sensibilidad, usa pasta para dientes sensibles.', 'No la pegues con pegamento de casa.', 'Agenda en esta semana.'], ''],
    ['bracket', 'Un bracket o alambre lastima', 'Pasa, sobre todo después de un ajuste.', ['Pon un poco de cera de ortodoncia sobre la punta que lastima.', 'Si un bracket se despegó, no lo jales: déjalo en el alambre.', 'Enjuágate con agua tibia con sal si hay llagas.', 'Agenda un ajuste con el Dr. Emilio.'], '']
  ];
  S.listo(function () {
    var z = $('[data-urg]'); if (!z) return;
    var s = $('[data-urg-s]', z), p = $('[data-urg-p]', z);
    s.innerHTML = URG.map(function (u, i) { return '<button type="button" value="' + i + '" aria-pressed="' + !i + '">' + u[1] + '</button>'; }).join('');
    function ver(i) { var u = URG[i]; S.fundir(function () { p.innerHTML = '<h3>' + u[1] + '</h3><p>' + u[2] + '</p><ol>' + u[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>' + (u[4] ? '<p class="urg__a"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M1 21h22L12 2zm12-3h-2v-2h2zm0-4h-2v-4h2z"/></svg><span>' + u[4] + '</span></p>' : '') + '<div class="urg__b"><button type="button" class="boton boton--c" data-urg-agendar>Agendar urgencia hoy</button><button type="button" class="boton boton--l" data-urg-llamar>Llamar a la clínica</button></div>'; $('[data-urg-agendar]', p).addEventListener('click', function () { if (window.NACAR_CITA) window.NACAR_CITA({ motivo: 'Dolor o urgencia', nota: u[1] }); }); $('[data-urg-llamar]', p).addEventListener('click', function () { S.aviso('Es un sitio de ejemplo: Clínica Nácar no tiene teléfono real.'); }); }); }
    S.elegir(s, function (b) { ver(+b.value); }); ver(0);
  });

  /* ---------- Pagos: calculadora ---------- */
  S.listo(function () {
    var z = $('[data-calc]'); if (!z) return; var r = $('input', z), meses = 6;
    function ver() { var m = +r.value; $('[data-calc-m]', z).textContent = S.peso(m); $('output', z).textContent = S.peso(Math.ceil(m / meses)); $('[data-calc-n]', z).textContent = meses + ' pagos sin intereses'; }
    r.addEventListener('input', ver); S.elegir($('[data-calc-meses]', z), function (b) { meses = +b.value; ver(); }); ver();
  });

  /* ---------- Cómo llegar ---------- */
  var LLEGAR = { auto: 'Estacionamiento para pacientes en el sótano del edificio. Pide que te sellen el boleto en la recepción.', bus: 'La parada más cercana está a dos cuadras, frente al parque. Desde ahí son cinco minutos caminando.', silla: 'Hay rampa en la entrada y elevador. El consultorio 3 está en el primer piso, junto a la sala de espera.' };
  S.listo(function () { var z = $('[data-llegar]'); if (!z) return; var t = $('p', z); S.elegir($('.seg', z), function (b) { t.textContent = LLEGAR[b.value]; }); t.textContent = LLEGAR.auto; var m = $('[data-mapa-ir]'); if (m) m.addEventListener('click', function () { S.aviso('La dirección es de ejemplo: no hay un mapa real que abrir.'); }); });

  /* ---------- Botón flotante para agendar ---------- */
  S.listo(function () {
    var f = $('[data-fab]'), ini = $('.inicio'), ag = $('#agenda'); if (!f || !ini || !ag || !window.IntersectionObserver) return;
    var fuera = false, cerca = false; function ver() { f.classList.toggle('ve', fuera && !cerca); f.tabIndex = fuera && !cerca ? 0 : -1; }
    new IntersectionObserver(function (e) { fuera = !e[0].isIntersecting; ver(); }).observe(ini);
    new IntersectionObserver(function (e) { cerca = e[0].isIntersecting; ver(); }, { rootMargin: '0px 0px -30% 0px' }).observe(ag); ver();
  });

  /* ---------- Tratamientos: filtros y detalle ---------- */
  var DET = {
    limpieza: [['Revisión de dientes, encías y mordida', 'Ultrasonido para quitar el sarro', 'Pulido y, si hace falta, flúor'], ['Puedes comer de inmediato', 'Si te sangran las encías los primeros días, sigue con el hilo dental']],
    profunda: [['Anestesia local en la zona', 'Limpieza por debajo de la encía, por cuadrantes', 'Revisión a las seis semanas'], ['Molestia leve uno o dos días', 'Enjuague con agua tibia con sal']],
    selladores: [['Limpieza del surco', 'Gel que prepara el esmalte', 'Sellador que se endurece con luz'], ['Se puede comer al salir', 'Se revisan en cada limpieza']],
    guarda: [['Toma de impresión o escaneo', 'Fabricación en laboratorio', 'Ajuste fino en la segunda cita'], ['Úsala todas las noches', 'Lávala con agua fría y cepillo suave']],
    resina: [['Anestesia si hace falta', 'Retiramos la caries', 'Resina por capas, endurecida con luz', 'Ajuste de la mordida'], ['Espera a que pase la anestesia para comer', 'Un poco de sensibilidad al frío es normal unos días']],
    endodoncia: [['Anestesia y aislamiento del diente', 'Limpieza y desinfección de los conductos', 'Sellado y obturación'], ['Molestia al morder dos o tres días', 'Después conviene proteger el diente con una corona']],
    corona: [['Preparación del diente', 'Escaneo o impresión', 'Corona provisional', 'Corona definitiva en la tercera cita'], ['Con la provisional, evita lo pegajoso', 'Hilo dental todos los días alrededor de la corona']],
    blanqueamiento: [['Medición del tono', 'Protección de encía', 'Gel blanqueador en tres aplicaciones', 'Medición final'], ['Evita café, vino y salsas oscuras 48 horas', 'La sensibilidad es temporal', 'No aclara resinas ni coronas']],
    carillas: [['Diseño de la sonrisa con fotos', 'Preparación mínima del esmalte', 'Prueba y cementado'], ['No muerdas cosas duras con los dientes de enfrente', 'Revisión cada seis meses']],
    brackets: [['Estudio con radiografías y fotos', 'Colocación en una cita de hora y media', 'Ajuste cada cuatro semanas', 'Retenedores al terminar'], ['Corta la comida en trozos pequeños', 'Cepillo interdental y cera para las primeras semanas']],
    esteticos: [['Mismo estudio y plan que los metálicos', 'Brackets cerámicos del color del diente', 'Ajuste cada cuatro semanas'], ['Evita café y vino en exceso para que las ligas no se manchen']],
    alineadores: [['Escaneo de tu boca', 'Plan digital con la simulación del movimiento', 'Juego nuevo cada dos semanas'], ['Úsalos unas 22 horas al día', 'Quítatelos para comer y lávate antes de volver a ponerlos']],
    juicio: [['Radiografía previa', 'Anestesia local', 'Extracción y puntos si hacen falta'], ['Frío por fuera las primeras horas', 'Dieta blanda dos o tres días', 'No uses popote ni fumes la primera semana']],
    implante: [['Estudio con radiografía y escaneo', 'Colocación del implante', 'Espera de unos meses para que se integre', 'Corona definitiva'], ['Dieta blanda los primeros días', 'Limpieza como un diente propio y revisión anual']]
  };
  S.listo(function () {
    var z = $('[data-catalogo]'), f = $('[data-cat-f]'), v = $('#v-trat'); if (!z || !f) return;
    S.elegir(f, function (b) { $$('section', z).forEach(function (s) { s.hidden = b.value !== 'Todos' && s.getAttribute('data-cat') !== b.value; }); });
    z.addEventListener('click', function (e) {
      var b = e.target.closest('[data-info]'); if (!b || !v) return; var k = b.getAttribute('data-info'), t = TRX[k], d = DET[k];
      $('[data-det]', v).innerHTML = '<h2 id="t-trat">' + t[1] + '</h2><p>' + t[5] + '</p><div class="det__d"><span>Desde ' + S.peso(t[2]) + '</span><span>' + (t[3] >= 12 ? 'Una cita al mes' : t[3] === 1 ? 'Una cita' : t[3] + ' citas') + '</span><span>' + t[4] + ' cada cita</span></div><h3>Cómo es</h3><ol>' + d[0].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol><h3>Después</h3><ul>' + d[1].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul><p><small>Información general. El plan real se define en tu valoración.</small></p><button type="button" class="boton" data-det-pre>Agregar al presupuesto</button>';
      $('[data-det-pre]', v).addEventListener('click', function () { var p = $('[data-pre="' + k + '"]', z); if (p && p.getAttribute('aria-pressed') !== 'true') p.click(); S.cerrar(v); S.aviso(t[1] + ' en tu presupuesto'); });
      S.abrir(v);
    });
  });

  /* ---------- Niños: tabla de estrellas ---------- */
  S.listo(function () {
    var z = $('[data-estrellas]'); if (!z) return;
    var e = S.leer('nacar-estrellas', []), t = $('[data-tabla-e]', z), D = ['L', 'M', 'M', 'J', 'V', 'S', 'D'], DL = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'], R = ['Mañana', 'Noche'];
    if (!Array.isArray(e) || e.length !== 14) e = []; for (var i = 0; i < 14; i++) e[i] = !!e[i];
    var est = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m12 17.3 6.2 3.7-1.6-7 5.4-4.7-7.2-.6L12 2 9.2 8.7 2 9.3l5.4 4.7-1.6 7z"/></svg>';
    t.innerHTML = '<span></span>' + D.map(function (d, k) { return '<span aria-hidden="true">' + d + '</span>'; }).join('') + R.map(function (r, f) { return '<span>' + r + '</span>' + D.map(function (d, k) { var i = f * 7 + k; return '<button type="button" data-e="' + i + '" aria-pressed="' + e[i] + '" aria-label="' + r + ' del ' + DL[k] + '">' + est + '</button>'; }).join(''); }).join('');
    function ver() { var n = e.filter(Boolean).length; $('[data-e-n]', z).textContent = n + ' de 14'; $('[data-e-m]', z).textContent = n === 14 ? '¡Semana completa! Pídele a la Dra. Sofía tu premio.' : n >= 10 ? 'Ya casi. Cada noche cuenta doble para tus dientes.' : n ? 'Vas muy bien. Dos minutos, dos veces al día.' : 'Toca una casilla cada vez que te cepilles.'; S.guardar('nacar-estrellas', e); }
    t.addEventListener('click', function (ev) { var b = ev.target.closest('[data-e]'); if (!b) return; var i = +b.getAttribute('data-e'); e[i] = !e[i]; b.setAttribute('aria-pressed', String(e[i])); ver(); });
    $('[data-e-borrar]', z).addEventListener('click', function () { e = e.map(function () { return false; }); $$('[data-e]', t).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); ver(); });
    ver();
  });

  /* ---------- Consejos: filtros, búsqueda y lectura ---------- */
  S.listo(function () {
    var z = $('[data-articulos]'); if (!z) return;
    var v = $('#v-art'), cat = 'Todos', q = '', util = S.leer('nacar-util', {});
    function sin(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    function filtrar() { var n = 0; $$('[data-art]', z).forEach(function (a) { var ok = (cat === 'Todos' || a.getAttribute('data-cat') === cat) && (!q || sin(a.textContent + ' ' + $('template', a).innerHTML).indexOf(q) >= 0); a.hidden = !ok; if (ok) n++; }); $('[data-art-n]').textContent = n ? n + (n === 1 ? ' consejo' : ' consejos') : 'No encontramos nada con eso. Prueba otra palabra.'; }
    S.elegir($('[data-art-f]'), function (b) { cat = b.value; filtrar(); });
    $('[data-art-buscar]').addEventListener('input', function () { q = sin(this.value.trim().slice(0, 40)); filtrar(); });
    function abrir(a) {
      var id = a.getAttribute('data-art'); $('[data-lectura]', v).innerHTML = $('template', a).innerHTML + '<div class="lectura__p"><span>¿Te sirvió?</span><div class="seg" data-util role="group" aria-label="¿Te sirvió?"><button type="button" value="si" aria-pressed="' + (util[id] === 'si') + '">Sí</button><button type="button" value="no" aria-pressed="' + (util[id] === 'no') + '">No mucho</button></div></div><p class="lectura__n">Información general para pacientes. No sustituye una consulta.</p>';
      S.elegir($('[data-util]', v), function (b) { util[id] = b.value; S.guardar('nacar-util', util); S.aviso(b.value === 'si' ? 'Gracias. Lo tomamos en cuenta.' : 'Gracias. Lo vamos a mejorar.'); });
      S.abrir(v); if (history.replaceState) history.replaceState(null, '', '?a=' + id);
    }
    z.addEventListener('click', function (e) { var a = e.target.closest('[data-art]'); if (a) abrir(a); });
    v.addEventListener('close', function () { if (history.replaceState) history.replaceState(null, '', location.pathname); });
    var p = new URLSearchParams(location.search).get('a'), a0 = p && $('[data-art="' + p.replace(/[^a-z-]/g, '') + '"]', z); if (a0) abrir(a0);
    filtrar();
  });
})();
