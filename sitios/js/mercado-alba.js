/* ==========================================================================
   MERCADO ALBA — tienda ficticia (sitio de ejemplo de Mara Code)
   Inicio: puesto, lo de la semana, recetas, calendario de temporada, canasta
   y entrega. Tienda: filtros, orden, ficha, bolsa con envío y cupón.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$, F = '../assets/images/fotos/', GRATIS = 499, ENVIO = 59;
  var HORARIO = { 0: ['09:00', '15:00'], 1: ['08:00', '20:00'], 2: ['08:00', '20:00'], 3: ['08:00', '20:00'], 4: ['08:00', '20:00'], 5: ['08:00', '20:00'], 6: ['08:00', '20:00'] };
  /* [id, nombre, unidad, precio, foto, categoría, descripción, de temporada] */
  var P = [
    ['aguacate', 'Aguacate', 'kilo', 78, 'aguacate', 'Fruta', 'Te preguntamos para cuándo lo quieres y te lo damos en su punto.', 1], ['fresa', 'Fresa', 'medio kilo', 62, 'fresas', 'Fruta', 'Chica y dulce. Lávala hasta que la vayas a comer.', 1],
    ['platano', 'Plátano', 'kilo', 24, 'platano', 'Fruta', 'Mitad verde y mitad maduro, para que te dure la semana.', 0], ['citricos', 'Surtido de cítricos', 'kilo', 38, 'citricos', 'Fruta', 'Naranja, toronja y granada. Va cambiando según llegue.', 1],
    ['jitomate', 'Jitomate', 'kilo', 32, 'jitomate', 'Verdura', 'Rojo y firme, bueno para salsa y para ensalada.', 0], ['verdura', 'Verdura surtida', 'kilo', 48, 'verduras', 'Verdura', 'Papa, cebolla y lo que esté más fresco hoy.', 0],
    ['calabaza', 'Calabaza de castilla', 'kilo', 29, 'calabazas', 'Verdura', 'Para crema, para dulce o para el horno.', 1], ['huevo', 'Huevo de rancho', 'docena', 54, 'huevo-canasta', 'Alacena', 'De gallina libre. Por eso vienen de varios colores.', 0],
    ['pan', 'Pan de masa madre', 'hogaza', 118, 'hogaza', 'Pan', 'Sale a las seis de la mañana. Fermenta un día entero.', 0], ['croissant', 'Croissants', 'caja con 4', 96, 'croissants', 'Pan', 'De mantequilla. Cinco minutos en el horno y quedan como recién hechos.', 0],
    ['concha', 'Conchas', 'caja con 4', 72, 'conchas', 'Pan', 'Dos de vainilla y dos de chocolate.', 0], ['galletas', 'Galletas de avena', 'paquete', 79, 'galletas', 'Pan', 'Seis galletas grandes con chispas.', 0],
    ['cafe', 'Café de grano', '500 gramos', 189, 'cafe-grano', 'Alacena', 'Tueste medio. Si quieres, te lo molemos.', 0], ['te', 'Té verde', 'lata', 95, 'te', 'Alacena', 'Hoja suelta, suave y sin amargor.', 0],
    ['miel', 'Miel de abeja', '350 gramos', 135, 'miel', 'Alacena', 'De flor de azahar. Si cristaliza, es buena señal.', 0], ['nueces', 'Mezcla de nueces', '250 gramos', 129, 'nueces', 'Alacena', 'Nuez, cacahuate y almendra, sin sal.', 0],
    ['chocolate', 'Chocolate 70 %', 'barra', 65, 'chocolate', 'Alacena', 'Cacao, azúcar y nada más.', 0], ['jugo', 'Jugo de naranja', 'litro', 66, 'naranja', 'Alacena', 'Se exprime cuando haces el pedido.', 1],
    ['lavanda', 'Lavanda seca', 'ramo', 72, 'lavanda', 'Casa', 'Para el clóset o para un florero sin agua.', 0], ['vela', 'Vela de soya', 'pieza', 210, 'vela', 'Casa', 'Cuarenta horas de luz, aroma a canela.', 0],
    ['telas', 'Telas de cocina', '3 piezas', 149, 'telas', 'Casa', 'Algodón. Entre más se lavan, mejor secan.', 0], ['cuidado', 'Set de cuidado facial', 'caja', 135, 'cosmetica', 'Casa', 'Jabón, crema y bálsamo de caléndula.', 0]
  ], X = {};
  P.forEach(function (p) { X[p[0]] = p; });

  /* ---------- Bolsa: productos y canastas, se conserva entre páginas ---------- */
  var B = S.leer('alba-bolsa', null); B = B && B.p && B.c ? B : { p: {}, c: [], cupon: false, zona: '', hora: '' };
  Object.keys(B.p).forEach(function (k) { if (!X[k] || !(B.p[k] > 0)) delete B.p[k]; });
  function cuantos() { return Object.keys(B.p).reduce(function (a, k) { return a + B.p[k]; }, 0) + B.c.length; }
  function suma() { return Object.keys(B.p).reduce(function (a, k) { return a + B.p[k] * X[k][3]; }, 0) + B.c.reduce(function (a, c) { return a + c.precio; }, 0); }
  function poner(id, d, calla) {
    var n = Math.max(0, Math.min(20, (B.p[id] || 0) + d)); if (n) B.p[id] = n; else delete B.p[id];
    if (d > 0 && !calla) S.aviso(X[id][1] + ', en tu bolsa'); pintar();
  }
  function mas(id) { var n = B.p[id] || 0; return '<span class="mas' + (n ? '' : ' cero') + '" data-mas="' + id + '"><button type="button" data-d="-1" aria-label="Quitar uno de ' + X[id][1] + '">−</button><span>' + n + '</span><button type="button" data-d="1" aria-label="Agregar ' + X[id][1] + '">+</button></span>'; }
  function pintar() {
    S.guardar('alba-bolsa', B); var n = cuantos(), t = suma();
    $$('[data-mas]').forEach(function (m) { var k = B.p[m.getAttribute('data-mas')] || 0; $('span', m).textContent = k; m.classList.toggle('cero', !k); });
    $$('[data-bolsa]').forEach(function (b) { $('[data-n]', b).textContent = n; $('[data-total]', b).textContent = n ? S.peso(t) : 'Bolsa'; b.classList.toggle('llena', n > 0); if (b._n != null && b._n !== n) { b.classList.remove('salta'); void b.offsetWidth; b.classList.add('salta'); } b._n = n; });
    var l = $('[data-lista]'); if (!l) return;
    var desc = B.cupon ? Math.round(t * .1) : 0, env = !t || t - desc >= GRATIS ? 0 : ENVIO;
    l.innerHTML = n ? Object.keys(B.p).map(function (k) { var p = X[k]; return '<li><img src="' + F + 'p/' + p[4] + '.webp" alt="" width="64" height="64"><div><b>' + p[1] + '</b><small>' + p[2] + ', ' + S.peso(p[3]) + '</small></div>' + mas(k) + '</li>'; }).join('') + B.c.map(function (c, i) { return '<li><i class="cestita" aria-hidden="true"></i><div><b>' + c.nombre + '</b><small>' + c.trae.map(function (x) { return X[x] ? X[x][1].toLowerCase() : ''; }).join(', ') + '</small></div><button type="button" class="enlace" data-quitar-c="' + i + '" aria-label="Quitar ' + c.nombre + '">Quitar</button></li>'; }).join('') : '<li class="vacio">Está vacía. Date una vuelta por el puesto.</li>';
    var falta = Math.max(0, GRATIS - (t - desc)); $('[data-falta]').textContent = !t ? 'Envío gratis desde ' + S.peso(GRATIS) : falta ? 'Te faltan ' + S.peso(falta) + ' para el envío gratis' : 'Ya tienes envío gratis'; $('[data-barra]').style.transform = 'scaleX(' + Math.min(1, (t - desc) / GRATIS) + ')';
    $('[data-r="sub"]').textContent = S.peso(t); $('[data-r="desc"]').textContent = '−' + S.peso(desc); $('[data-r="desc"]').parentNode.hidden = !desc; $('[data-r="env"]').textContent = env ? S.peso(env) : 'Gratis'; S.contar($('[data-r="total"]'), t - desc + env, S.peso);
    $('[data-entrega]').textContent = B.zona && B.hora ? 'Entrega en ' + B.zona + ', ' + B.hora : 'Eliges horario de entrega en el siguiente paso'; $('[data-pagar]').disabled = !n; $('[data-cupon-ok]').hidden = !B.cupon; $('[data-cupon-f]').hidden = B.cupon;
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-mas] [data-d]'); if (!b) return; var m = b.closest('[data-mas]'), id = m.getAttribute('data-mas'), en = !!m.closest('[data-lista]'), d = +b.getAttribute('data-d');
    poner(id, d, en || d < 0); var r = en ? $('[data-lista] [data-mas="' + id + '"] [data-d="' + d + '"]') || $('#v-bolsa [data-cerrar]') : B.p[id] ? b : $('[data-d="1"]', m); if (r) r.focus({ preventScroll: true });
  });
  S.listo(function () {
    var v = $('#v-bolsa'); if (!v) return; pintar();
    v.addEventListener('click', function (e) { var q = e.target.closest('[data-quitar-c]'); if (q) { B.c.splice(+q.getAttribute('data-quitar-c'), 1); pintar(); } });
    $('[data-cupon-f]').addEventListener('submit', function (e) { e.preventDefault(); var c = $('input', this).value.trim().toUpperCase(); if (c === 'ALBA10') { B.cupon = true; pintar(); S.aviso('Cupón aplicado: 10 % menos.'); } else S.aviso('Ese cupón no existe. Prueba con ALBA10.'); });
    $('[data-compartir]').addEventListener('click', function () { var t = 'Mi lista de Mercado Alba:\n' + Object.keys(B.p).map(function (k) { return '• ' + B.p[k] + ' × ' + X[k][1] + ' (' + X[k][2] + ')'; }).concat(B.c.map(function (c) { return '• ' + c.nombre; })).join('\n'); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { S.aviso('Lista copiada. Pégala donde quieras.'); }, function () { S.aviso('Tu navegador no dejó copiar la lista.'); }); });
    $('[data-pagar]').addEventListener('click', function () {
      $('[data-nota]').innerHTML = '<p class="nota__n">Pedido ' + (2000 + Math.floor(Math.random() * 900)) + '</p><p>' + cuantos() + ' productos por ' + $('[data-r="total"]').textContent + '.</p><p>' + (B.zona && B.hora ? 'Llega a ' + B.zona + ', ' + B.hora + '.' : 'Llega mañana entre 9:00 y 12:00.') + '</p><small>Compra de demostración: no se cobró ni se envió nada.</small>';
      B = { p: {}, c: [], cupon: false, zona: B.zona, hora: B.hora }; pintar(); $('[data-compra]').hidden = true; $('[data-hecho]').hidden = false; $('[data-hecho] button').focus();
    });
    $('[data-seguir]').addEventListener('click', function () { $('[data-compra]').hidden = false; $('[data-hecho]').hidden = true; S.cerrar(v); });
  });

  /* ---------- Portada: reloj de entrega de hoy ---------- */
  S.listo(function () {
    var r = $('[data-cuenta]'); if (!r) return;
    function tic() {
      var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/Mexico_City', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = +x.value; });
      var m = 13 * 60 - (p.hour * 60 + p.minute); r.innerHTML = m > 0 && p.hour >= 6 ? 'Pide en <b>' + (m >= 60 ? Math.floor(m / 60) + ' h ' : '') + m % 60 + ' min</b> y llega hoy' : 'Pide ahora y <b>llega mañana</b> desde las 9:00';
    } tic(); setInterval(tic, 20000);
    $$('[data-cajon]').forEach(function (b) { b.addEventListener('click', function () { poner(b.getAttribute('data-cajon'), 1); }); });
  });

  /* ---------- Carrusel de la semana ---------- */
  function tarjeta(p) { return '<li class="prod" data-id="' + p[0] + '"><button type="button" class="prod__f" data-ficha="' + p[0] + '" aria-label="Ver ' + p[1] + '"><img src="' + F + 'p/' + p[4] + '.webp" alt="" width="400" height="400" loading="lazy" decoding="async">' + (p[7] ? '<span class="sello">De temporada</span>' : '') + '</button><h3>' + p[1] + '</h3><div class="prod__p"><span><b>' + S.peso(p[3]) + '</b> ' + p[2] + '</span>' + mas(p[0]) + '</div></li>'; }
  S.listo(function () {
    var r = $('[data-riel]'); if (!r) return;
    r.innerHTML = ['fresa', 'pan', 'aguacate', 'citricos', 'huevo', 'calabaza', 'miel', 'concha', 'cafe', 'chocolate'].map(function (k) { return tarjeta(X[k]); }).join('') + '<li class="prod prod--fin"><a href="mercado-alba-tienda.html">Ver los ' + P.length + ' productos</a></li>';
    $$('[data-ir]').forEach(function (b) { b.addEventListener('click', function () { r.scrollBy({ left: +b.getAttribute('data-ir') * r.clientWidth * .7, behavior: S.calma() ? 'auto' : 'smooth' }); }); });
    /* Se puede arrastrar con el mouse */
    var x0 = null, s0 = 0, movio = false;
    r.addEventListener('pointerdown', function (e) { if (e.pointerType === 'mouse' && !e.target.closest('.mas')) { x0 = e.clientX; s0 = r.scrollLeft; movio = false; } });
    addEventListener('pointermove', function (e) { if (x0 == null) return; if (Math.abs(e.clientX - x0) > 6) { movio = true; r.classList.add('jala'); } r.scrollLeft = s0 - (e.clientX - x0); });
    addEventListener('pointerup', function () { x0 = null; r.classList.remove('jala'); });
    r.addEventListener('click', function (e) { if (movio) { e.preventDefault(); e.stopPropagation(); movio = false; } }, true); r.addEventListener('dragstart', function (e) { e.preventDefault(); });
  });

  /* ---------- Recetas ---------- */
  S.listo(function () {
    var z = $('[data-recetas]'); if (!z) return;
    /* ingrediente: [producto o null, texto, cantidad para 2, unidad, cuántos comprar para 2] */
    var R = [['Ensalada de la huerta', 'ensalada', '15 minutos', 'Cuece los huevos siete minutos. Corta todo en rebanadas delgadas y alíñalo hasta el final, para que no se agüe.', [['verdura', 'Verdura surtida', 300, 'g', .3], ['aguacate', 'Aguacate', 1, 'pieza', .25], ['huevo', 'Huevo', 2, 'piezas', .17], ['citricos', 'Limón o toronja', 1, 'pieza', .2], [null, 'Aceite de oliva y sal', 0, '', 0]]],
      ['Crema de calabaza', 'crema-calabaza', '35 minutos', 'Asa la calabaza con todo y cáscara: se pela sola y sabe más dulce. Licúa con su propio jugo y decora con nuez.', [['calabaza', 'Calabaza', 700, 'g', .7], ['jitomate', 'Jitomate', 1, 'pieza', .15], ['nueces', 'Mezcla de nueces', 40, 'g', .16], ['pan', 'Pan de masa madre', 2, 'rebanadas', .2], [null, 'Queso fresco', 60, 'g', 0]]],
      ['Desayuno con fresas', 'hotcakes', '20 minutos', 'Machaca el plátano con el huevo y listo, ya tienes la masa. Fuego bajo, tapa puesta y miel al servir.', [['platano', 'Plátano', 2, 'piezas', .3], ['huevo', 'Huevo', 2, 'piezas', .17], ['fresa', 'Fresa', 200, 'g', .4], ['miel', 'Miel', 2, 'cucharadas', .1], [null, 'Avena molida', 80, 'g', 0]]]];
    var i = 0, gente = 2;
    function compra(x) { return Math.max(1, Math.ceil(x[4] * gente / 2)); }
    function lista() {
      $('[data-ingredientes]', z).innerHTML = R[i][4].map(function (x, k) { var c = x[2] * gente / 2; return '<li><label><input type="checkbox" data-k="' + k + '"' + (x[0] ? ' checked' : ' disabled') + '><span><b>' + x[1] + '</b>' + (x[2] ? ' ' + (c >= 1000 ? (c / 1000).toFixed(1) + ' k' + x[3] : c + ' ' + x[3]) : '') + '</span><em>' + (x[0] ? S.peso(compra(x) * X[x[0]][3]) : 'seguro ya tienes') + '</em></label></li>'; }).join(''); costo();
    }
    function elegidos() { return $$('[data-ingredientes] input', z).filter(function (c) { return c.checked && !c.disabled; }).map(function (c) { return R[i][4][+c.getAttribute('data-k')]; }); }
    function costo() { var e = elegidos(); S.contar($('[data-receta-total]', z), e.reduce(function (a, x) { return a + compra(x) * X[x[0]][3]; }, 0), S.peso); $('[data-receta-echar]', z).disabled = !e.length; $('[data-gente]', z).textContent = gente; }
    function ver(k) { i = k; var r = R[k]; $('[data-receta-nombre]', z).textContent = r[0]; $('[data-receta-como]', z).textContent = r[3]; $('[data-receta-tiempo]', z).textContent = r[2]; $$('[data-receta-foto]', z).forEach(function (f, n) { f.classList.toggle('va', n === k); }); lista(); }
    S.elegir($('[data-receta-tabs]', z), function (b) { ver(+b.value); }); z.addEventListener('change', costo);
    $$('[data-gente-mas]', z).forEach(function (b) { b.addEventListener('click', function () { gente = Math.max(2, Math.min(8, gente + +b.getAttribute('data-gente-mas'))); lista(); }); });
    $('[data-receta-echar]', z).addEventListener('click', function () { elegidos().forEach(function (x) { poner(x[0], compra(x), true); }); S.aviso('Todo para «' + R[i][0] + '» ya está en tu bolsa.'); }); ver(0);
  });

  /* ---------- Calendario de temporada ---------- */
  S.listo(function () {
    var z = $('[data-calendario]'); if (!z) return;
    var T = [['Aguacate', 1, 12], ['Calabacita', 6, 11], ['Durazno', 5, 9], ['Elote', 6, 10], ['Fresa', 12, 4], ['Granada', 8, 10], ['Guayaba', 9, 2], ['Mandarina', 10, 1], ['Mango', 3, 8], ['Nopal', 3, 8], ['Sandía', 4, 8], ['Tejocote', 11, 12]], M = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'], L = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'], hoy = new Date().getMonth();
    function si(t, m) { return t[1] <= t[2] ? m >= t[1] && m <= t[2] : m >= t[1] || m <= t[2]; }
    z.innerHTML = '<thead><tr><td></td>' + M.map(function (m, i) { return '<th scope="col"><button type="button" data-m="' + i + '" aria-pressed="false" aria-label="' + L[i] + '">' + m + '</button></th>'; }).join('') + '</tr></thead><tbody>' + T.map(function (t) { return '<tr><th scope="row">' + t[0] + '</th>' + M.map(function (m, i) { var a = si(t, i + 1); return '<td data-m="' + i + '"' + (a ? ' class="si' + (si(t, (i + 11) % 12 + 1) && i ? '' : ' ini') + (si(t, (i + 1) % 12 + 1) && i < 11 ? '' : ' fin') + '"' : '') + '><span class="solo-lector">' + (a ? 'sí' : 'no') + '</span></td>'; }).join('') + '</tr>'; }).join('') + '</tbody>';
    function mes(m) { $$('[data-m]', z).forEach(function (c) { var on = +c.getAttribute('data-m') === m; if (c.nodeName === 'BUTTON') c.setAttribute('aria-pressed', String(on)); else c.classList.toggle('va', on); }); $$('tbody tr', z).forEach(function (f, i) { f.classList.toggle('va', si(T[i], m + 1)); }); var a = T.filter(function (t) { return si(t, m + 1); }).map(function (t) { return t[0].toLowerCase(); }); $('[data-cosecha]').textContent = 'En ' + L[m] + ': ' + a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] + '.'; }
    z.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) mes(+b.getAttribute('data-m')); }); mes(hoy);
  });

  /* ---------- Arma tu canasta ---------- */
  S.listo(function () {
    var z = $('[data-canasta]'); if (!z) return;
    var TAM = { Chica: [5, 249], Mediana: [8, 429], Grande: [12, 799] }, OP = ['aguacate', 'fresa', 'platano', 'citricos', 'jitomate', 'verdura', 'calabaza', 'huevo', 'pan', 'concha', 'galletas', 'cafe', 'miel', 'nueces'], tam = 'Mediana', trae = ['jitomate', 'aguacate', 'pan'];
    $('[data-opciones]', z).innerHTML = OP.map(function (k) { return '<button type="button" value="' + k + '"><img src="' + F + 'p/' + X[k][4] + '.webp" alt="" width="72" height="72" loading="lazy"><span>' + X[k][1] + '</span></button>'; }).join('');
    function pintarC(nuevo) {
      var n = TAM[tam][0], h = ''; for (var i = 0; i < n; i++) h += trae[i] ? '<button type="button" class="hueco lleno' + (i === nuevo ? ' cae' : '') + '" data-i="' + i + '" aria-label="Sacar ' + X[trae[i]][1] + '"><img src="' + F + 'p/' + X[trae[i]][4] + '.webp" alt="" width="120" height="120"></button>' : '<span class="hueco"></span>';
      $('[data-huecos]', z).innerHTML = h; $('[data-huecos]', z).style.setProperty('--n', n > 8 ? 4 : n > 5 ? 4 : 3);
      $('[data-canasta-txt]', z).textContent = trae.length < n ? 'Caben ' + (n - trae.length) + ' más' : 'Llena. Toca algo para sacarlo'; S.contar($('[data-canasta-precio]', z), TAM[tam][1], S.peso); $('[data-canasta-ok]', z).disabled = trae.length < n;
      $$('[data-opciones] button', z).forEach(function (b) { b.disabled = trae.length >= n; });
    }
    S.elegir($('[data-canasta-tam]', z), function (b) { tam = b.value; trae = trae.slice(0, TAM[tam][0]); pintarC(); });
    $('[data-opciones]', z).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; trae.push(b.value); pintarC(trae.length - 1); });
    $('[data-huecos]', z).addEventListener('click', function (e) { var b = e.target.closest('[data-i]'); if (b) { trae.splice(+b.getAttribute('data-i'), 1); pintarC(); } });
    $('[data-llenar]', z).addEventListener('click', function () { var o = OP.slice(); while (trae.length < TAM[tam][0]) { var k = Math.floor(Math.random() * o.length); trae.push(o.splice(k, 1)[0] || OP[0]); } pintarC(); });
    $('[data-canasta-ok]', z).addEventListener('click', function () { B.c.push({ nombre: 'Canasta ' + tam.toLowerCase(), precio: TAM[tam][1], trae: trae.slice() }); trae = []; pintar(); pintarC(); S.aviso('Canasta ' + tam.toLowerCase() + ', en tu bolsa'); }); pintarC();
  });

  /* ---------- Entrega ---------- */
  S.listo(function () {
    var z = $('[data-envio]'); if (!z) return;
    var Z = { Centro: [0, 'Vamos a pie: es nuestra colonia.'], Jardines: [0, 'Pasamos dos veces al día.'], 'La Loma': [15, 'La subida es pesada, vamos en moto.'], 'San Miguel': [0, 'Entrega en bici antes del mediodía.'], 'El Mirador': [20, 'Una vuelta al día, por la tarde.'], 'Las Flores': [10, 'Pasamos en la mañana.'] }, H = ['9:00 a 12:00', '12:00 a 15:00', '17:00 a 20:00'], dias = S.dias(3), zona = B.zona && Z[B.zona] ? B.zona : 'Centro', elegido = B.hora;
    $('[data-zonas]', z).innerHTML = Object.keys(Z).map(function (k) { return '<button type="button" value="' + k + '" aria-pressed="' + (k === zona) + '">' + k + '</button>'; }).join('');
    function ver() { $('[data-zona-txt]', z).textContent = Z[zona][1]; $('[data-turnos]', z).innerHTML = dias.map(function (d, i) { return '<div><b>' + d.corto + '</b>' + H.map(function (h, k) { var lleno = (d.fecha.getDate() + k * 2 + zona.length) % 5 === 0 || (zona === 'El Mirador' && k < 2) || (zona === 'Las Flores' && k === 2), v = d.corto + ' de ' + h; return '<button type="button" value="' + v + '" aria-pressed="' + (v === elegido) + '"' + (lleno ? ' disabled' : '') + '>' + h + (lleno ? '<small>lleno</small>' : '') + '</button>'; }).join('') + '</div>'; }).join(''); }
    S.elegir($('[data-zonas]', z), function (b) { zona = b.value; elegido = ''; B.zona = zona; B.hora = ''; pintar(); ver(); });
    S.elegir($('[data-turnos]', z), function (b) { elegido = b.value; B.zona = zona; B.hora = elegido; pintar(); S.aviso('Te lo llevamos a ' + zona + ', ' + elegido); }); ver();
  });

  /* ---------- Tienda ---------- */
  S.listo(function () {
    var z = $('[data-tienda]'); if (!z) return;
    var f = { cat: new URLSearchParams(location.search).get('cat') || 'Todo', q: '', max: 210, temp: false, orden: 'puesto' }, cats = ['Todo', 'Fruta', 'Verdura', 'Pan', 'Alacena', 'Casa']; if (cats.indexOf(f.cat) < 0) f.cat = 'Todo';
    function limpio(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    $('[data-cats]').innerHTML = cats.map(function (c) { return '<button type="button" value="' + c + '" aria-pressed="' + (c === f.cat) + '">' + c + ' <small>' + (c === 'Todo' ? P.length : P.filter(function (p) { return p[5] === c; }).length) + '</small></button>'; }).join('');
    function dibujar() {
      var q = limpio(f.q.trim()), r = P.filter(function (p) { return (f.cat === 'Todo' || p[5] === f.cat) && p[3] <= f.max && (!f.temp || p[7]) && (!q || limpio(p[1] + ' ' + p[6] + ' ' + p[5]).indexOf(q) >= 0); });
      if (f.orden === 'barato') r.sort(function (a, b) { return a[3] - b[3]; }); if (f.orden === 'caro') r.sort(function (a, b) { return b[3] - a[3]; }); if (f.orden === 'abc') r.sort(function (a, b) { return a[1].localeCompare(b[1], 'es'); });
      z.innerHTML = r.map(tarjeta).join(''); $('[data-tienda-n]').textContent = r.length === 1 ? '1 producto' : r.length + ' productos'; $('[data-tienda-nada]').hidden = r.length > 0; $('[data-max-txt]').textContent = 'Hasta ' + S.peso(f.max);
    }
    function cambiar() { S.fundir(dibujar); }
    S.elegir($('[data-cats]'), function (b) { f.cat = b.value; cambiar(); }); $('[data-buscar]').addEventListener('input', function () { f.q = this.value; dibujar(); }); $('[data-max]').addEventListener('input', function () { f.max = +this.value; dibujar(); });
    $('[data-temp]').addEventListener('click', function () { f.temp = !f.temp; this.setAttribute('aria-pressed', String(f.temp)); cambiar(); }); $('[data-orden]').addEventListener('change', function () { f.orden = this.value; cambiar(); });
    $('[data-tienda-todo]').addEventListener('click', function () { f = { cat: 'Todo', q: '', max: 210, temp: false, orden: f.orden }; $('[data-buscar]').value = ''; $('[data-max]').value = 210; $('[data-temp]').setAttribute('aria-pressed', 'false'); S.marcar($('[data-cats]'), $('[data-cats] button')); dibujar(); }); dibujar();
  });
  /* Ficha de producto */
  S.listo(function () {
    var v = $('#v-producto'); if (!v) return; var ids = P.map(function (p) { return p[0]; }), i = 0;
    function ver(k) { i = (k + ids.length) % ids.length; var p = P[i]; $('[data-p="foto"]', v).innerHTML = '<img src="' + F + p[4] + '.webp" alt="" width="900" height="900">'; $('[data-p="nombre"]', v).textContent = p[1]; $('[data-p="desc"]', v).textContent = p[6]; $('[data-p="precio"]', v).textContent = S.peso(p[3]); $('[data-p="unidad"]', v).textContent = p[2] + (p[7] ? ', de temporada' : ''); $('[data-p="mas"]', v).innerHTML = mas(p[0]); var r = P.filter(function (x) { return x[5] === p[5] && x !== p; }).slice(0, 3); $('[data-p="rel"]', v).innerHTML = r.map(function (x) { return '<button type="button" data-ficha="' + x[0] + '"><img src="' + F + 'p/' + x[4] + '.webp" alt="" width="64" height="64">' + x[1] + '</button>'; }).join(''); }
    document.addEventListener('click', function (e) { var b = e.target.closest('[data-ficha]'); if (b) { ver(ids.indexOf(b.getAttribute('data-ficha'))); S.abrir(v); } });
    v.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') ver(i + 1); if (e.key === 'ArrowLeft') ver(i - 1); });
  });
  S.listo(function () { var e = S.estado(HORARIO); $$('[data-estado]').forEach(function (x) { x.textContent = e.texto; }); });
  /* ---------- Tu semana: platos por día y lista del mercado (tercera página) ---------- */
  S.listo(function () {
    var z = $('[data-semana]'); if (!z) return;
    /* plato: [nombre, foto, {producto: cantidad para dos personas, en la unidad en que se vende}] */
    var PL = [['Huevos a la mexicana con pan', 'huevos', { huevo: .5, jitomate: .25, pan: .25 }], ['Crema de calabaza', 'crema-calabaza', { calabaza: .75, verdura: .25, pan: .25 }], ['Ensalada de cítricos y aguacate', 'ensalada', { aguacate: .5, citricos: .5, verdura: .25 }], ['Tostadas de aguacate', 'tostada-aguacate', { aguacate: .5, jitomate: .25, huevo: .25 }],
      ['Hot cakes de plátano y miel', 'hotcakes', { platano: .5, huevo: .25, miel: .25 }], ['Verduras asadas con huevo', 'verduras', { verdura: .75, huevo: .25, jitomate: .25 }], ['Molletes de masa madre', 'hogaza', { pan: .5, jitomate: .25, aguacate: .25 }], ['Fruta con nueces y miel', 'fresas', { fresa: .5, platano: .5, nueces: .5, miel: .25 }], ['Calabaza al horno con miel', 'calabazas', { calabaza: .5, miel: .25, nueces: .25 }]];
    var DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'], g = S.leer('alba-semana', null) || {};
    var plan = Array.isArray(g.plan) && g.plan.length === 7 ? g.plan.map(function (x) { return x === -1 || PL[x] ? x : 0; }) : [0, 1, 2, 5, 6, 4, -1], gente = Math.max(1, Math.min(6, +g.gente || 2)), tengo = Array.isArray(g.tengo) ? g.tengo.filter(function (k) { return X[k]; }) : [];
    var d = $('[data-sem-dias]', z);
    d.innerHTML = DIAS.map(function (n, i) { return '<li class="dia"><label for="dia' + i + '">' + n + '</label><div class="dia__f" data-dia-foto></div><div class="dia__e"><b data-dia-nombre></b><span aria-hidden="true">Cambiar</span><select id="dia' + i + '" data-dia="' + i + '"><option value="-1">Comemos fuera</option>' + PL.map(function (p, k) { return '<option value="' + k + '">' + p[0] + '</option>'; }).join('') + '</select></div><p data-dia-lleva></p></li>'; }).join('');
    function necesita() { var n = {}; plan.forEach(function (k) { if (k < 0) return; Object.keys(PL[k][2]).forEach(function (id) { n[id] = (n[id] || 0) + PL[k][2][id] * gente / 2; }); }); return n; }
    function lista() { var n = necesita(); return Object.keys(n).sort(function (a, b) { return X[a][5].localeCompare(X[b][5]) || X[a][1].localeCompare(X[b][1]); }).map(function (id) { return { id: id, usa: n[id], lleva: Math.max(1, Math.ceil(n[id] - 1e-6)), tengo: tengo.indexOf(id) >= 0 }; }); }
    function cant(x) { var u = X[x.id][2]; if (/^\d/.test(u)) return x.lleva + ' × ' + u.replace(' gramos', ' g'); return x.lleva + ' ' + (x.lleva > 1 ? u.replace(/^kilo$/, 'kilos').replace(/^docena$/, 'docenas').replace(/^hogaza$/, 'hogazas').replace(/^medio kilo$/, 'bolsas de medio kilo') : u); }
    function pintar() {
      $$('[data-dia]', d).forEach(function (s, i) { var k = plan[i], li = s.closest('.dia'); s.value = String(k); li.classList.toggle('fuera', k < 0); $('[data-dia-nombre]', li).textContent = k < 0 ? 'Comemos fuera' : PL[k][0]; $('[data-dia-foto]', li).style.backgroundImage = k < 0 ? '' : 'url(../assets/images/fotos/p/' + PL[k][1] + '.webp)'; $('[data-dia-lleva]', li).textContent = k < 0 ? 'Sin lista' : Object.keys(PL[k][2]).map(function (id) { return X[id][1].split(' ')[0].toLowerCase(); }).join(', '); });
      $$('[data-sem-gente] button', z).forEach(function (b) { b.setAttribute('aria-pressed', String(+b.value === gente)); });
      var L = lista(), comprar = L.filter(function (x) { return !x.tengo; }), tot = comprar.reduce(function (a, x) { return a + x.lleva * X[x.id][3]; }, 0), comidas = plan.filter(function (k) { return k >= 0; }).length;
      $('[data-sup-n]', z).textContent = comidas + (comidas === 1 ? ' comida' : ' comidas') + ' para ' + gente + (gente === 1 ? ' persona' : ' personas') + ' · ' + comprar.length + ' productos';
      $('[data-sup-lista]', z).innerHTML = L.length ? L.map(function (x) { return '<li' + (x.tengo ? ' class="tengo"' : '') + '><label><input type="checkbox" data-tengo="' + x.id + '"' + (x.tengo ? ' checked' : '') + '><span>' + X[x.id][1] + '<small>' + cant(x) + '</small></span></label><b>' + S.peso(x.lleva * X[x.id][3]) + '</b></li>'; }).join('') : '<li class="vacio">Elige al menos una comida.</li>';
      S.contar($('[data-sup-total]', z), tot, S.peso); $('[data-sup-echar]', z).disabled = !comprar.length;
      S.guardar('alba-semana', { plan: plan, gente: gente, tengo: tengo });
    }
    d.addEventListener('change', function (e) { var s = e.target.closest('[data-dia]'); if (s) { plan[+s.getAttribute('data-dia')] = +s.value; pintar(); } });
    $('[data-sup-lista]', z).addEventListener('change', function (e) { var c = e.target.closest('[data-tengo]'); if (!c) return; var id = c.getAttribute('data-tengo'), i = tengo.indexOf(id); if (c.checked && i < 0) tengo.push(id); if (!c.checked && i >= 0) tengo.splice(i, 1); pintar(); var nc = $('[data-tengo="' + id + '"]', z); if (nc) nc.focus({ preventScroll: true }); });
    S.elegir($('[data-sem-gente]', z), function (b) { gente = +b.value; pintar(); });
    $('[data-sem-azar]', z).addEventListener('click', function () { var b = PL.map(function (p, k) { return k; }).sort(function () { return Math.random() - .5; }); plan = DIAS.map(function (n, i) { return i === 6 && Math.random() < .5 ? -1 : b[i % b.length]; }); S.fundir(pintar); });
    $('[data-sup-echar]', z).addEventListener('click', function () { var c = lista().filter(function (x) { return !x.tengo; }); c.forEach(function (x) { poner(x.id, x.lleva, true); }); S.aviso(c.length + ' productos en tu bolsa'); });
    function texto() { return 'Lista de Mercado Alba (ejemplo)\n' + plan.map(function (k, i) { return DIAS[i] + ': ' + (k < 0 ? 'comemos fuera' : PL[k][0]); }).join('\n') + '\n\n' + lista().filter(function (x) { return !x.tengo; }).map(function (x) { return '[ ] ' + X[x.id][1] + ' · ' + cant(x); }).join('\n') + '\n'; }
    $('[data-sup-copiar]', z).addEventListener('click', function () { var t = texto(); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { S.aviso('Lista copiada'); }, function () { S.descargar('lista-mercado-alba.txt', 'text/plain;charset=utf-8', t); }); });
    $('[data-sup-bajar]', z).addEventListener('click', function () { S.descargar('lista-mercado-alba.txt', 'text/plain;charset=utf-8', texto()); });
    pintar();
  });
})();
