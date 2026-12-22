/* ==========================================================================
   BODEGA CENTRAL — distribuidora ficticia (sitio de ejemplo de Mara Code)
   Inicio: carga del camión, rastreo, la noche en la bodega, calculadora de
   ganancia, rutas y alta de cliente. Catálogo: hoja de pedido de mayoreo.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$, MINIMO = 3000;
  /* [id, producto, línea, piezas por caja, precio por caja, cajas en rack, kilos por caja] */
  var P = [['arroz', 'Arroz 1 kg', 'Abarrotes', 20, 640, 210, 20.4], ['aceite', 'Aceite vegetal 1 L', 'Abarrotes', 12, 576, 124, 11.6], ['frijol', 'Frijol negro 900 g', 'Abarrotes', 20, 820, 64, 18.5], ['azucar', 'Azúcar estándar 1 kg', 'Abarrotes', 20, 540, 12, 20.4], ['pasta', 'Pasta para sopa 200 g', 'Abarrotes', 40, 360, 180, 8.6], ['atun', 'Atún en agua 140 g', 'Abarrotes', 48, 912, 95, 9.2], ['sal', 'Sal de mesa 1 kg', 'Abarrotes', 20, 260, 140, 20.2],
    ['refresco', 'Refresco 600 ml', 'Bebidas', 24, 456, 96, 15.6], ['agua', 'Agua natural 1 L', 'Bebidas', 12, 132, 260, 12.4], ['cafe', 'Café molido 500 g', 'Bebidas', 12, 1740, 8, 6.5], ['jugo', 'Jugo de manzana 1 L', 'Bebidas', 12, 288, 88, 12.8], ['leche', 'Leche entera 1 L', 'Bebidas', 12, 318, 150, 12.9],
    ['detergente', 'Detergente 2 kg', 'Limpieza', 6, 552, 6, 12.3], ['cloro', 'Cloro 1 L', 'Limpieza', 12, 288, 0, 13.1], ['papel', 'Papel higiénico 12 pz', 'Limpieza', 8, 944, 42, 9.4], ['trastes', 'Jabón para trastes 750 ml', 'Limpieza', 12, 372, 74, 10.1], ['servilletas', 'Servilletas 500 pz', 'Limpieza', 12, 336, 110, 7.2], ['bolsas', 'Bolsa para basura 10 pz', 'Limpieza', 30, 540, 58, 9.8]], X = {};
  P.forEach(function (p) { X[p[0]] = p; });
  function desc(n) { return n >= 10 ? .06 : n >= 5 ? .03 : 0; }
  function precio(p, n) { return p[4] * (1 - desc(n)); }
  function hay(p) { return !p[5] ? ['Agotado', ' nada'] : p[5] < 15 ? ['Quedan ' + p[5], ' poco'] : ['En rack', '']; }
  var ped = S.leer('bodega-pedido', {}); Object.keys(ped).forEach(function (k) { if (!X[k] || !(ped[k] > 0) || !X[k][5]) delete ped[k]; });
  function cajas() { return Object.keys(ped).reduce(function (a, k) { return a + ped[k]; }, 0); }
  function total() { return Object.keys(ped).reduce(function (a, k) { return a + precio(X[k], ped[k]) * ped[k]; }, 0); }
  function ahorro() { return Object.keys(ped).reduce(function (a, k) { return a + X[k][4] * desc(ped[k]) * ped[k]; }, 0); }
  function contador() { var n = cajas(); $$('[data-cuantas]').forEach(function (x) { x.textContent = n; x.hidden = !n; }); }
  S.listo(contador);

  /* ---------- Portada: el camión se llena ---------- */
  S.listo(function () {
    var r = $('[data-cajas]'), c = $('[data-caja]'); if (!r) return; var N = 60; c.innerHTML = new Array(N + 1).join('<i></i>');
    function llenar() { var n = +r.value, k = Math.ceil(n / 2); $$('i', c).forEach(function (x, i) { var fila = Math.floor(i / 20), col = i % 20; x.classList.toggle('si', col * 3 + (2 - fila) < k); }); var t = Math.ceil(n / 40); $('[data-resultado]').innerHTML = '<b>' + n + ' cajas</b>' + (n <= 20 ? 'Van en camioneta, sin costo mínimo.' : t + (t === 1 ? ' tarima' : ' tarimas') + ', entrega mañana a las 8:00.'); }
    r.addEventListener('input', llenar); llenar();
  });

  /* ---------- Rastreo: el camión avanza por la ruta ---------- */
  S.listo(function () {
    var z = $('[data-rastreo]'); if (!z) return;
    var F = { 'BC-1042': [.72, 'En camino', 'Abarrotes Lupita', '38 cajas', '07:40', 'Va saliendo de la colonia Jardines. Es la siguiente parada.'], 'BC-1043': [.3, 'En camino', 'Miscelánea El Faro', '12 cajas', '08:25', 'Tiene dos entregas antes que la tuya.'], 'BC-1039': [1, 'Entregado', 'Tienda La Esquina', '54 cajas', '07:05', 'Lo recibió Martha en mostrador. Llegó completo.'], 'BC-1051': [.02, 'Armando carga', 'Super Conchita', '80 cajas', '09:10', 'Faltan dos productos por escanear en el andén 3.'] };
    var ruta = $('[data-ruta]', z), hecha = $('[data-hecha]', z), cam = $('[data-camion]', z), largo = ruta.getTotalLength(), pos = 0, raf = 0, inp = $('[data-folio]', z); hecha.style.strokeDasharray = largo;
    function poner(p) { pos = p; var a = ruta.getPointAtLength(p * largo), b = ruta.getPointAtLength(Math.min(largo, p * largo + 2)), c = ruta.getPointAtLength(Math.max(0, p * largo - 2)), g = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI; cam.setAttribute('transform', 'translate(' + a.x.toFixed(1) + ' ' + a.y.toFixed(1) + ') rotate(' + g.toFixed(1) + ')'); hecha.style.strokeDashoffset = (largo * (1 - p)).toFixed(1); }
    function buscar(f, quieto) {
      f = f.trim().toUpperCase(); if (/^\d+$/.test(f)) f = 'BC-' + f; var d = F[f]; inp.value = f;
      if (!d) { S.aviso('No encontramos ' + (f || 'ese folio') + '. Prueba con uno de los de ejemplo.'); inp.setAttribute('aria-invalid', 'true'); return; } inp.removeAttribute('aria-invalid');
      $('[data-e="folio"]', z).textContent = f; $('[data-e="estado"]', z).textContent = d[1]; $('[data-e="quien"]', z).textContent = d[2]; $('[data-e="cajas"]', z).textContent = d[3]; $('[data-e="hora"]', z).textContent = d[4]; $('[data-e="hora-t"]', z).textContent = d[0] === 1 ? 'Llegó' : 'Llega'; $('[data-e="nota"]', z).textContent = d[5];
      $$('[data-folio-ej]', z).forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === f)); }); $$('[data-etapa]', z).forEach(function (x, i) { x.className = d[0] >= [0, .02, .25, 1][i] ? 'si' : ''; });
      cancelAnimationFrame(raf); var de = quieto || S.calma() ? d[0] : 0, t0 = performance.now(); (function paso() { var k = S.calma() ? 1 : Math.min(1, (performance.now() - t0) / 1700), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; poner(de + (d[0] - de) * e); if (k < 1) raf = requestAnimationFrame(paso); })();
    }
    $('[data-codigo]', z).innerHTML = Array.from({ length: 46 }, function (x, i) { return '<i style="width:' + (1 + (i * 7 + 3) % 4) + 'px"></i>'; }).join('');
    $('form', z).addEventListener('submit', function (e) { e.preventDefault(); buscar(inp.value); }); $$('[data-folio-ej]', z).forEach(function (b) { b.addEventListener('click', function () { buscar(b.value); }); }); buscar('BC-1042', true);
    var visto = false; new IntersectionObserver(function (es, o) { if (es[0].isIntersecting && !visto) { visto = true; o.disconnect(); buscar('BC-1042'); } }, { threshold: .35 }).observe(z);
  });

  /* ---------- La noche en la bodega ---------- */
  S.listo(function () {
    var z = $('[data-noche]'); if (!z) return; var r = $('[data-hora]', z), toca = false, sola = null;
    var H = [[0, '18:00', 'Cierra el pedido', 'Lo que pediste hasta este momento sale mañana. El sistema junta todos los pedidos por ruta.', 0, 0], [180, '21:00', 'Se imprimen las listas', 'Cada surtidor recibe en su celular qué pasillo recorrer primero, para no caminar de más.', 210, 0], [630, '04:30', 'Se arma la carga', 'Cada caja se escanea y se descuenta del inventario. Lo último que entra es lo primero que baja.', 940, 1], [720, '06:00', 'Salen los camiones', 'Seis rutas al mismo tiempo. Te llega un aviso con tu horario estimado.', 1480, 6], [840, '08:00', 'Llega a tu tienda', 'Firmas en el celular y listo, a vender.', 1480, 6]];
    function ver() {
      var m = +r.value, h = H.filter(function (x) { return x[0] <= m; }).pop(), i = H.indexOf(h), s = H[i + 1], k = s ? (m - h[0]) / (s[0] - h[0]) : 0, t = (18 * 60 + m) % 1440, osc = m < 120 ? m / 120 : m < 620 ? 1 : Math.max(0, 1 - (m - 620) / 180);
      $('[data-reloj]', z).textContent = ('0' + Math.floor(t / 60)).slice(-2) + ':' + ('0' + t % 60).slice(-2); if (z._i !== i) { z._i = i; $('[data-n="t"]', z).textContent = h[2]; $('[data-n="p"]', z).textContent = h[3]; $$('[data-hito]', z).forEach(function (x, n) { x.classList.toggle('va', n === i); }); }
      $('[data-n="cajas"]', z).textContent = Math.round(h[4] + (s ? (s[4] - h[4]) * k : 0)).toLocaleString('es-MX'); $('[data-n="cam"]', z).textContent = Math.round(h[5] + (s ? (s[5] - h[5]) * k : 0)); z.style.setProperty('--osc', osc.toFixed(2)); z.style.setProperty('--av', (m / 840).toFixed(3));
    }
    r.addEventListener('input', function () { toca = true; parar(); ver(); }); $$('[data-hito]', z).forEach(function (b) { b.addEventListener('click', function () { parar(); r.value = b.getAttribute('data-hito'); ver(); }); });
    function parar() { if (sola) { cancelAnimationFrame(sola); sola = null; $('[data-andar]', z).textContent = 'Ver pasar la noche'; } }
    $('[data-andar]', z).addEventListener('click', function () { if (sola) { parar(); return; } if (+r.value >= 840) r.value = 0; this.textContent = 'Pausa'; var t0 = performance.now(), de = +r.value; (function paso(t) { var m = de + Math.max(0, (t || performance.now()) - t0) / 13000 * 840; r.value = Math.min(840, m); ver(); if (m < 840) sola = requestAnimationFrame(paso); else { sola = 1; parar(); } })(); }); ver();
  });

  /* ---------- Calculadora de ganancia ---------- */
  S.listo(function () {
    var z = $('[data-ganancia]'); if (!z) return; var sel = $('[data-g="prod"]', z), pv = $('[data-g="venta"]', z), n = $('[data-g="n"]', z);
    sel.innerHTML = P.map(function (p) { return '<option value="' + p[0] + '">' + p[1] + '</option>'; }).join('');
    function ver(nuevo) {
      var p = X[sel.value], k = +n.value, costo = precio(p, k) / p[3]; if (nuevo) pv.value = (Math.ceil(costo * 1.3 * 2) / 2).toFixed(2); var v = Math.max(0, parseFloat(pv.value) || 0), g = v - costo, m = v ? g / v * 100 : 0;
      $('[data-g="costo"]', z).textContent = '$' + costo.toFixed(2); $('[data-g="pieza"]', z).textContent = (g < 0 ? '−$' : '$') + Math.abs(g).toFixed(2); S.contar($('[data-g="total"]', z), Math.round(g * p[3] * k), function (x) { return (x < 0 ? '−' : '') + S.peso(Math.abs(x)); }); $('[data-g="n-t"]', z).textContent = k === 1 ? '1 caja' : k + ' cajas'; $('[data-g="pct"]', z).textContent = m.toFixed(0) + ' %'; $('[data-g="barra"]', z).style.width = Math.max(0, Math.min(100, m * 2)) + '%'; z.classList.toggle('mal', g <= 0);
      $('[data-g="txt"]', z).textContent = g <= 0 ? 'Así pierdes en cada pieza. Sube el precio.' : m < 15 ? 'Deja poco: apenas cubre la bolsa y la luz.' : m < 32 ? 'Es un margen sano para una tienda de barrio.' : 'Buen margen. Cuida que no te quede más caro que el de enfrente.' + (k < 5 ? ' Con 5 cajas te baja 3 % el costo.' : '');
    }
    sel.addEventListener('change', function () { ver(true); }); pv.addEventListener('input', function () { ver(); }); n.addEventListener('input', function () { ver(); });
    $('[data-g="agregar"]', z).addEventListener('click', function () { var p = X[sel.value]; if (!p[5]) { S.aviso(p[1] + ' está agotado por ahora.'); return; } ped[p[0]] = Math.min(p[5], (ped[p[0]] || 0) + +n.value); S.guardar('bodega-pedido', ped); contador(); S.aviso(p[1] + ', en tu hoja de pedido'); }); ver(true);
  });

  /* ---------- Rutas por día ---------- */
  S.listo(function () {
    var z = $('[data-rutas]'); if (!z) return; var R = [['Centro', [1, 2, 3, 4, 5, 6], '6:30 a 9:00'], ['Norte', [1, 3, 5], '7:00 a 10:30'], ['Jardines', [2, 4, 6], '7:00 a 10:00'], ['Poniente', [1, 4], '8:00 a 12:00'], ['La Loma', [2, 5], '8:30 a 12:30'], ['Carretera', [3, 6], '9:00 a 14:00']], D = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], L = ['', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], hoy = new Date().getDay();
    z.innerHTML = '<thead><tr><th scope="col">Zona</th>' + D.map(function (d, i) { return '<th scope="col"' + (i + 1 === hoy ? ' class="hoy"' : '') + '>' + d + '</th>'; }).join('') + '<th scope="col">Pasamos</th></tr></thead><tbody>' + R.map(function (r, k) { return '<tr data-k="' + k + '"><th scope="row"><button type="button">' + r[0] + '</button></th>' + D.map(function (d, i) { return '<td>' + (r[1].indexOf(i + 1) >= 0 ? '<i aria-hidden="true"></i><span class="solo-lector">sí</span>' : '<span class="solo-lector">no</span>') + '</td>'; }).join('') + '<td>' + r[2] + '</td></tr>'; }).join('') + '</tbody>';
    function ver(k) { var r = R[k], n = 1; while (r[1].indexOf((hoy + n) % 7) < 0) n++; $$('tbody tr', z).forEach(function (f, i) { f.classList.toggle('va', i === k); }); $('[data-ruta-txt]').textContent = r[0] + ': la próxima vuelta es ' + (n === 1 ? 'mañana' : 'el ' + L[(hoy + n) % 7]) + ', de ' + r[2] + '. Pide antes de las 18:00 del día anterior.'; }
    z.addEventListener('click', function (e) { var f = e.target.closest('tr[data-k]'); if (f) ver(+f.getAttribute('data-k')); }); ver(0);
  });

  /* ---------- Alta de cliente en tres pasos ---------- */
  S.listo(function () {
    var z = $('[data-alta]'); if (!z) return; var d = { tipo: '', cajas: 20, zona: 'Centro' }, p = 0, ps = $$('[data-paso]', z), atras = $('[data-atras]', z), sig = $('[data-sig]', z);
    function ver(foco) { ps.forEach(function (x, i) { x.hidden = i !== p; }); $$('[data-marca]', z).forEach(function (x, i) { x.className = i < p ? 'si' : i === p ? 'va' : ''; }); atras.hidden = !p || p > 2; sig.hidden = p > 2; sig.disabled = p === 0 && !d.tipo; sig.textContent = p === 2 ? 'Ver mi lista' : 'Siguiente'; $('[data-alta-n]', z).textContent = d.cajas + ' cajas al mes';
      if (p === 3) { var lista = d.cajas >= 120 ? ['A', 8] : d.cajas >= 40 ? ['B', 5] : ['C', 0]; $('[data-alta-fin]', z).innerHTML = '<b>Lista ' + lista[0] + '</b><p>' + S.esc(d.tipo) + ' en ' + d.zona + ', ' + d.cajas + ' cajas al mes. ' + (lista[1] ? 'Te toca ' + lista[1] + ' % menos en todo el catálogo.' : 'Compras sin mínimo y, al llegar a 40 cajas, bajas de precio.') + '</p><small>Resultado de muestra: no se guardó ni se envió ningún dato.</small>'; }
      if (foco) { var t = $('h3', ps[p]); t.tabIndex = -1; t.focus({ preventScroll: true }); } }
    S.elegir($('[data-tipo]', z), function (b) { d.tipo = b.value; ver(); }); $('[data-vol]', z).addEventListener('input', function () { d.cajas = +this.value; ver(); }); S.elegir($('[data-zona]', z), function (b) { d.zona = b.value; });
    sig.addEventListener('click', function () { p = Math.min(3, p + 1); ver(true); }); atras.addEventListener('click', function () { p = Math.max(0, p - 1); ver(true); }); $('[data-denuevo]', z).addEventListener('click', function () { p = 0; ver(true); }); ver();
  });

  /* ---------- Catálogo: hoja de pedido ---------- */
  S.listo(function () {
    var z = $('[data-hoja]'); if (!z) return; var f = { linea: 'Todo', q: '', rack: false };
    function limpio(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    z.innerHTML = P.map(function (p) { var h = hay(p); return '<tr data-id="' + p[0] + '"' + (p[5] ? '' : ' class="sin"') + '><td><b>' + p[1].replace(/ (?=(kg|g|L|ml|pz)$)/, '\u00a0') + '</b><small>' + p[2] + ', caja con ' + p[3] + '</small></td><td><span class="hay' + h[1] + '">' + h[0] + '</span></td><td class="num">' + S.peso(p[4]) + '</td><td class="num tr" data-t="5">' + S.peso(p[4] * .97) + '</td><td class="num tr" data-t="10">' + S.peso(p[4] * .94) + '</td><td><span class="pas"><button type="button" data-d="-1" aria-label="Quitar una caja de ' + p[1] + '"' + (p[5] ? '' : ' disabled') + '>−</button><input type="number" min="0" max="' + p[5] + '" inputmode="numeric" value="' + (ped[p[0]] || 0) + '" aria-label="Cajas de ' + p[1] + '"' + (p[5] ? '' : ' disabled') + '><button type="button" data-d="1" aria-label="Agregar una caja de ' + p[1] + '"' + (p[5] ? '' : ' disabled') + '>+</button></span></td><td class="num imp" data-imp></td></tr>'; }).join('');
    function poner(id, n) { var p = X[id]; n = Math.floor(n) || 0; if (n > p[5]) { n = p[5]; S.aviso('Solo quedan ' + p[5] + ' cajas de ' + p[1].toLowerCase()); } if (n > 0) ped[id] = n; else delete ped[id]; S.guardar('bodega-pedido', ped); pintar(id); }
    function pintar(id) {
      $$('tr', z).forEach(function (r) { var k = r.getAttribute('data-id'), n = ped[k] || 0, i = $('input', r); if (document.activeElement !== i || k !== id) i.value = n; r.classList.toggle('lleva', n > 0); $$('[data-t]', r).forEach(function (t) { var de = +t.getAttribute('data-t'); t.classList.toggle('toca', n >= de && (de === 10 || n < 10)); }); $('[data-imp]', r).textContent = n ? S.peso(precio(X[k], n) * n) : '—'; });
      var n = cajas(), t = total(), kg = Object.keys(ped).reduce(function (a, k) { return a + X[k][6] * ped[k]; }, 0), tar = Math.ceil(n / 40); contador();
      S.contar($('[data-h="total"]'), t, S.peso); $('[data-h="cajas"]').textContent = n; $('[data-h="kg"]').textContent = kg < 1000 ? Math.round(kg) + ' kg' : (kg / 1000).toFixed(1) + ' t'; $('[data-h="tar"]').textContent = tar; $('[data-h="ahorro"]').textContent = S.peso(ahorro()); $('[data-h="ahorro"]').parentNode.hidden = !ahorro();
      $('[data-h="barra"]').style.transform = 'scaleX(' + Math.min(1, t / MINIMO) + ')'; $('[data-h="min"]').textContent = !n ? 'Entrega sin costo desde ' + S.peso(MINIMO) : t < MINIMO ? 'Te faltan ' + S.peso(MINIMO - t) + ' para la entrega sin costo' : 'Entrega sin costo'; $$('[data-necesita]').forEach(function (b) { b.disabled = !n; });
      $('[data-h="tarima"]').innerHTML = Array.from({ length: 40 }, function (x, i) { var en = n ? ((n - 1) % 40) + 1 : 0; return '<i' + (i < en ? ' class="si"' : '') + '></i>'; }).join('');
    }
    z.addEventListener('click', function (e) { var b = e.target.closest('[data-d]'); if (!b) return; var id = b.closest('tr').getAttribute('data-id'); poner(id, (ped[id] || 0) + +b.getAttribute('data-d')); });
    z.addEventListener('input', function (e) { if (e.target.nodeName === 'INPUT') poner(e.target.closest('tr').getAttribute('data-id'), +e.target.value); }); z.addEventListener('focusout', function (e) { if (e.target.nodeName === 'INPUT') e.target.value = ped[e.target.closest('tr').getAttribute('data-id')] || 0; }); z.addEventListener('focusin', function (e) { if (e.target.nodeName === 'INPUT') e.target.select(); });
    /* Con las flechas arriba y abajo se pasa de un producto al otro, como en una hoja de cálculo */
    z.addEventListener('keydown', function (e) { if (e.target.nodeName !== 'INPUT' || (e.key !== 'Enter' && e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return; e.preventDefault(); var l = $$('tr:not([hidden]):not(.sin) input', z), i = l.indexOf(e.target) + (e.key === 'ArrowUp' ? -1 : 1); if (l[i]) l[i].focus(); });
    function filtrar() { var q = limpio(f.q.trim()), n = 0; $$('tr', z).forEach(function (r) { var p = X[r.getAttribute('data-id')], si = (f.linea === 'Todo' || p[2] === f.linea) && (!f.rack || p[5] >= 15) && (!q || limpio(p[1]).indexOf(q) >= 0); r.hidden = !si; if (si) n++; }); $('[data-hoja-n]').textContent = n === 1 ? '1 producto' : n + ' productos'; $('[data-hoja-nada]').hidden = n > 0; }
    S.elegir($('[data-lineas]'), function (b) { f.linea = b.value; filtrar(); }); $('[data-buscar]').addEventListener('input', function () { f.q = this.value; filtrar(); }); $('[data-rack]').addEventListener('click', function () { f.rack = !f.rack; this.setAttribute('aria-pressed', String(f.rack)); filtrar(); });
    $('[data-ultimo]').addEventListener('click', function () { ped = { arroz: 6, aceite: 5, refresco: 10, papel: 4, pasta: 3 }; S.guardar('bodega-pedido', ped); pintar(); S.aviso('Cargamos tu pedido de la semana pasada (de ejemplo).'); });
    $('[data-vaciar]').addEventListener('click', function () { ped = {}; S.guardar('bodega-pedido', ped); pintar(); });
    $('[data-csv]').addEventListener('click', function () { function c(x) { return '"' + String(x).replace(/"/g, '""') + '"'; } var r = [['Producto', 'Piezas por caja', 'Cajas', 'Precio por caja', 'Importe']].concat(Object.keys(ped).map(function (k) { var p = X[k]; return [p[1], p[3], ped[k], precio(p, ped[k]).toFixed(2), (precio(p, ped[k]) * ped[k]).toFixed(2)]; }), [['Total', '', cajas(), '', total().toFixed(2)]]); S.descargar('pedido-bodega-central.csv', 'text/csv;charset=utf-8', '\ufeff' + r.map(function (x) { return x.map(c).join(','); }).join('\r\n')); S.aviso('Se descargó tu pedido. Ábrelo en Excel o en Hojas de cálculo.'); });
    $('[data-imprimir]').addEventListener('click', function () { window.print(); });
    $('[data-enviar]').addEventListener('click', function () { var d = S.dias(1, [0])[0]; $('[data-fin-txt]').innerHTML = '<b>BC-' + (1060 + Math.floor(Math.random() * 30)) + '</b><p>' + cajas() + ' cajas por ' + S.peso(total()) + '. Salen a las 6:00 y llegan el ' + d.largo + '.</p><small>Pedido de demostración: no se envió ni se cobró nada.</small>'; S.abrir($('#v-fin')); ped = {}; S.guardar('bodega-pedido', ped); pintar(); });
    filtrar(); pintar();
  });
  /* ---------- Cuenta de cliente de demostración (tercera página) ---------- */
  S.listo(function () {
    var z = $('[data-cuenta]'); if (!z) return;
    var F = [1051, 1043, 1042, 1039, 1033, 1028, 1022, 1017, 1011, 1006, 1000, 994], BASE = { arroz: 6, aceite: 5, refresco: 10, papel: 4, pasta: 3 }, EXTRA = ['frijol', 'atun', 'agua', 'leche', 'trastes', 'servilletas', 'jugo', 'sal', 'bolsas', 'azucar'], LIMITE = 120000;
    var EST = { ruta: ['En camino', 'ruta'], pagar: ['Por pagar', 'pagar'], entregado: ['Pagado', 'ok'] }, hoy = new Date(); hoy.setHours(10, 0, 0, 0);
    function importe(id, n) { return Math.round(precio(X[id], n) * n); }
    var PED = F.map(function (f, i) {
      var d = new Date(hoy), l = {}; d.setDate(d.getDate() - (i ? 3 + (i - 1) * 14 : 0));
      Object.keys(BASE).forEach(function (k, j) { var n = BASE[k] + (f * (j + 3)) % 5 - 2; if (n > 0) l[k] = n; });
      l[EXTRA[f % EXTRA.length]] = 2 + f % 4; var e2 = EXTRA[(f * 7 + 3) % EXTRA.length]; l[e2] = (l[e2] || 0) + 1 + f % 3;
      var tot = 0, lista = 0, cajas = 0; Object.keys(l).forEach(function (k) { tot += importe(k, l[k]); lista += X[k][4] * l[k]; cajas += l[k]; });
      return { folio: 'BC-' + f, fecha: d, l: l, est: i === 0 ? 'ruta' : i < 3 ? 'pagar' : 'entregado', tot: tot, ahorro: lista - tot, cajas: cajas };
    });
    function fecha(d, largo) { return d.toLocaleDateString('es-MX', largo ? { weekday: 'long', day: 'numeric', month: 'long' } : { day: 'numeric', month: 'short' }).replace('.', ''); }
    /* Indicadores */
    var debe = PED.filter(function (p) { return p.est !== 'entregado'; }).reduce(function (a, p) { return a + p.tot; }, 0), anio = PED.filter(function (p) { return p.fecha.getFullYear() === hoy.getFullYear(); }), venc = new Date(PED[2].fecha); venc.setDate(venc.getDate() + 30);
    S.contar($('[data-k="disp"]', z), LIMITE - debe, S.peso); $('[data-k="credito"]', z).textContent = 'De una línea de ' + S.peso(LIMITE);
    setTimeout(function () { $('[data-k="barra"]', z).style.transform = 'scaleX(' + ((LIMITE - debe) / LIMITE).toFixed(3) + ')'; }, 200);
    S.contar($('[data-k="debe"]', z), debe, S.peso); $('[data-k="vence"]', z).textContent = 'El más antiguo vence el ' + fecha(venc, 1);
    S.contar($('[data-k="anio"]', z), anio.reduce(function (a, p) { return a + p.tot; }, 0), S.peso); $('[data-k="ahorro"]', z).textContent = 'Te ahorraste ' + S.peso(anio.reduce(function (a, p) { return a + p.ahorro; }, 0)) + ' por volumen';
    /* Gráfica de los últimos seis meses */
    var M = []; for (var i = 5; i >= 0; i--) { var m = new Date(hoy.getFullYear(), hoy.getMonth() - i, 1); M.push({ k: m.getFullYear() * 12 + m.getMonth(), n: m.toLocaleDateString('es-MX', { month: 'short' }).replace('.', ''), largo: m.toLocaleDateString('es-MX', { month: 'long' }), v: 0 }); }
    PED.forEach(function (p) { var k = p.fecha.getFullYear() * 12 + p.fecha.getMonth(); M.forEach(function (m) { if (m.k === k) m.v += p.tot; }); });
    var max = Math.max.apply(null, M.map(function (m) { return m.v; })) * 1.15 || 1, con = M.filter(function (m) { return m.v; }), prom = con.reduce(function (a, m) { return a + m.v; }, 0) / (con.length || 1), H = 210, y = function (v) { return 236 - v / max * H; };
    var g = $('[data-graf]', z);
    g.innerHTML = [0, .5, 1].map(function (f) { return '<line x1="0" x2="640" y1="' + y(max * f / 1.15).toFixed(1) + '" y2="' + y(max * f / 1.15).toFixed(1) + '" class="graf__l"/>'; }).join('') + M.map(function (m, i) { var x = 18 + i * 104, h = 236 - y(m.v); return '<g class="graf__b' + (i === 5 ? ' hoy' : '') + '"><rect x="' + x + '" y="' + y(m.v).toFixed(1) + '" width="78" height="' + h.toFixed(1) + '" rx="4" style="transition-delay:' + i * 70 + 'ms"/><text x="' + (x + 39) + '" y="' + (y(m.v) - 10).toFixed(1) + '" class="graf__v">' + (m.v ? '$' + (m.v / 1000).toFixed(1) + ' mil' : '—') + '</text><text x="' + (x + 39) + '" y="266" class="graf__m">' + m.n + '</text></g>'; }).join('') + '<line x1="0" x2="640" y1="' + y(prom).toFixed(1) + '" y2="' + y(prom).toFixed(1) + '" class="graf__p"/>';
    g.setAttribute('aria-label', 'Compras por mes: ' + M.map(function (m) { return m.largo + ' ' + S.peso(m.v); }).join(', '));
    $('[data-graf-t]', z).innerHTML = '<i></i>Promedio mensual: <b>' + S.peso(Math.round(prom)) + '</b>';
    var vio = false, ob = new IntersectionObserver(function (e) { if (!e[0].isIntersecting || vio) return; vio = true; ob.disconnect(); g.classList.add('vista'); }, { threshold: .3 }); ob.observe(g);
    /* Lo que más pides */
    var cuenta = {}; PED.forEach(function (p) { Object.keys(p.l).forEach(function (k) { cuenta[k] = (cuenta[k] || 0) + p.l[k]; }); });
    var top = Object.keys(cuenta).sort(function (a, b) { return cuenta[b] - cuenta[a]; }).slice(0, 5);
    $('[data-top]', z).innerHTML = top.map(function (k) { return '<li><span>' + X[k][1] + '</span><b>' + cuenta[k] + ' cajas</b><i style="--p:' + (cuenta[k] / cuenta[top[0]]).toFixed(3) + '"></i></li>'; }).join('');
    /* Historial */
    var filtro = 'todos', q = '', sel = null, filas = $('[data-h-filas]', z);
    function pintar() {
      var t = q.toLowerCase(), r = PED.filter(function (p) { return (filtro === 'todos' || p.est === filtro) && (!t || p.folio.toLowerCase().indexOf(t) >= 0 || Object.keys(p.l).some(function (k) { return X[k][1].toLowerCase().indexOf(t) >= 0; })); });
      filas.innerHTML = r.map(function (p) { return '<tr><th scope="row">' + p.folio + '</th><td>' + fecha(p.fecha) + '</td><td>' + p.cajas + '</td><td>' + S.peso(p.tot) + '</td><td><span class="est est--' + EST[p.est][1] + '">' + EST[p.est][0] + '</span></td><td><button type="button" class="ver" data-ver="' + p.folio + '" aria-label="Ver el pedido ' + p.folio + '">Ver</button></td></tr>'; }).join('') || '<tr><td colspan="6" class="vacio">No hay pedidos con ese filtro.</td></tr>';
      $('[data-h-n]', z).textContent = r.length + (r.length === 1 ? ' pedido' : ' pedidos') + ' · ' + S.peso(r.reduce(function (a, p) { return a + p.tot; }, 0));
    }
    S.elegir($('[data-h-filtro]', z), function (b) { filtro = b.value; pintar(); });
    $('[data-h-buscar]', z).addEventListener('input', function () { q = this.value.trim().slice(0, 30); pintar(); });
    filas.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ver]'); if (!b) return; sel = PED.filter(function (p) { return p.folio === b.getAttribute('data-ver'); })[0]; var v = $('#v-folio');
      $('[data-f="folio"]', v).textContent = sel.folio; $('[data-f="info"]', v).textContent = EST[sel.est][0] + ' · pedido del ' + fecha(sel.fecha, 1) + ' · ' + sel.cajas + ' cajas';
      $('[data-f="lineas"]', v).innerHTML = Object.keys(sel.l).map(function (k) { return '<tr><th scope="row">' + X[k][1] + '</th><td>' + sel.l[k] + '</td><td>' + S.peso(importe(k, sel.l[k])) + '</td></tr>'; }).join(''); $('[data-f="total"]', v).textContent = S.peso(sel.tot);
      $('[data-f-rastrear]', v).hidden = sel.est !== 'ruta'; S.abrir(v, b);
    });
    $('[data-f-repetir]').addEventListener('click', function () { var p = {}; Object.keys(sel.l).forEach(function (k) { if (X[k][5]) p[k] = Math.min(X[k][5], sel.l[k]); }); S.guardar('bodega-pedido', p); location.href = 'bodega-central-catalogo.html'; });
    $('[data-f-bajar]').addEventListener('click', function () { S.descargar('comprobante-' + sel.folio.toLowerCase() + '.txt', 'text/plain;charset=utf-8', 'BODEGA CENTRAL · Comprobante de ejemplo\nFolio ' + sel.folio + ' · ' + fecha(sel.fecha, 1) + '\nCliente: Abarrotes de Ejemplo (demostración)\n\n' + Object.keys(sel.l).map(function (k) { return X[k][1] + ' x ' + sel.l[k] + ' cajas ......... ' + S.peso(importe(k, sel.l[k])); }).join('\n') + '\n\nTotal: ' + S.peso(sel.tot) + '\nEstado: ' + EST[sel.est][0] + '\n\nDocumento de muestra, sin validez fiscal.\n'); });
    pintar();
  });
})();
