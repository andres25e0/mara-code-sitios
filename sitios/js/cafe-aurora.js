/* ==========================================================================
   CAFÉ AURORA — cafetería ficticia (sitio de ejemplo de Mara Code)
   Inicio: momento del día, comida corrida, arma tu café, orígenes, sellos,
   agenda y elección de mesa. Menú: buscador, filtros, opciones y pedido.
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$, F = '../assets/images/fotos/';
  var HORARIO = { 0: ['08:00', '21:00'], 1: ['07:00', '20:00'], 2: ['07:00', '20:00'], 3: ['07:00', '20:00'], 4: ['07:00', '22:00'], 5: ['07:00', '20:00'], 6: ['08:00', '21:00'] };
  /* [id, nombre, descripción, precio, foto, etiquetas]  v: vegetariano · l: sin lácteos · p: pica · n: nuevo */
  var MENU = [
    ['Para empezar el día', 'Se sirven hasta la una, o hasta que se acabe la salsa.', [
      ['chilaquiles', 'Chilaquiles verdes', 'Totopos en salsa verde, huevo pochado, queso fresco y guacamole.', 145, 'chilaquiles', 'vp'],
      ['huevos', 'Huevos rancheros', 'Dos huevos en salsa roja con aguacate, rábano y cilantro.', 125, 'huevos', 'vlp'],
      ['hotcakes', 'Hot cakes de avena', 'Tres, con plátano, nuez y miel de abeja.', 115, 'hotcakes', 'v'],
      ['aguacate', 'Tostada de aguacate', 'Pan de masa madre, aguacate, limón y germinado.', 125, 'tostada-aguacate', 'vln'],
      ['jitomate', 'Tostada de jitomate', 'Pan artesanal, jitomate fresco, sal de mar y aceite de oliva.', 110, 'jitomate', 'vl'],
      ['avena', 'Avena con fruta', 'Cocida despacio con canela. Lleva plátano y mora azul.', 95, 'avena', 'v']]],
    ['Café', 'Grano de altura, tostado cada semana. Pídelo con la leche que quieras.', [
      ['olla', 'Café de olla', 'Con canela y piloncillo, en jarro de peltre.', 55, 'peltre', 'vl'],
      ['latte', 'Latte de temporada', 'Espresso, leche y especias de temporada.', 75, 'taza', 'vn'],
      ['espresso', 'Espresso', 'Corto y con cuerpo. Si lo quieres doble, son diez pesos más.', 40, 'cafetera', 'vl'],
      ['americano', 'Americano', 'Espresso alargado con agua caliente.', 45, '', 'vl'],
      ['capuchino', 'Capuchino', 'Partes iguales de café, leche y espuma.', 62, '', 'v'],
      ['filtrado', 'Filtrado en la mesa', 'Lo preparamos frente a ti en cuatro minutos. Rinde dos tazas.', 85, 'tetera', 'vl'],
      ['frio', 'Café frío', 'Reposa dieciocho horas. Suave, nada amargo.', 65, 'cafe-frio', 'vl']]],
    ['A mediodía', 'Además de la comida corrida de cada día.', [
      ['ensalada', 'Ensalada de la huerta', 'Hojas verdes, huevo, rábano, aguacate y aderezo de limón.', 135, 'ensalada', 'v'],
      ['crema', 'Crema de calabaza', 'Con queso fresco, pepitas tostadas y pan.', 90, 'crema-calabaza', 'v']]],
    ['Sin café', 'También hay para quien no toma.', [
      ['agua', 'Agua fresca del día', 'Pregunta por el sabor de hoy.', 45, 'agua-fresca', 'vl'],
      ['te', 'Té de la casa', 'Verde, manzanilla o hierbabuena.', 48, 'te', 'vl'],
      ['chocolate', 'Chocolate caliente', 'De mesa, batido a mano. Con agua o con leche.', 60, 'chocolate', 'v']]],
    ['Del horno', 'Sale a las siete y otra vez a las cuatro.', [
      ['concha', 'Concha', 'De vainilla o de chocolate.', 28, 'conchas', 'v'],
      ['croissant', 'Croissant', 'De mantequilla. Relleno de jamón y queso, veinte pesos más.', 48, 'croissants', 'v'],
      ['platano', 'Pastel de plátano', 'Con nuez caramelizada y betún de vainilla.', 65, 'pastel', 'v'],
      ['moras', 'Pastel de moras', 'Bizcocho de almendra, crema y mora azul.', 85, 'pay', 'v'],
      ['galleta', 'Galleta de avena', 'Grande, crujiente en la orilla y suave en medio.', 35, 'galletas', 'v']]]
  ];
  var TAG = { v: 'Vegetariano', l: 'Sin lácteos', p: 'Pica', n: 'Nuevo' }, TODO = {};
  MENU.forEach(function (c) { c[2].forEach(function (p) { TODO[p[0]] = p; }); });

  /* ---------- Pedido: se conserva entre páginas ---------- */
  var pedido = S.leer('aurora-pedido', []).filter(function (x) { return x && x.nombre && x.precio > 0 && x.q > 0; });
  function suma() { return pedido.reduce(function (a, x) { return a + x.precio * x.q; }, 0); }
  function cuantos() { return pedido.reduce(function (a, x) { return a + x.q; }, 0); }
  function agregar(nombre, precio, nota) {
    var x = pedido.filter(function (p) { return p.nombre === nombre && p.nota === (nota || ''); })[0];
    if (x) x.q = Math.min(20, x.q + 1); else pedido.push({ nombre: nombre, precio: precio, nota: nota || '', q: 1 });
    pintarPedido(); S.aviso(nombre + ', agregado a tu pedido');
  }
  function pintarPedido() {
    S.guardar('aurora-pedido', pedido); var n = cuantos();
    $$('[data-pedido-n]').forEach(function (x) { x.textContent = n; x.classList.toggle('hay', n > 0); });
    $$('[data-pedido-boton]').forEach(function (x) { x.setAttribute('aria-label', 'Ver pedido, ' + (n === 1 ? '1 producto' : n + ' productos')); });
    var l = $('[data-pedido-lista]'); if (!l) return;
    l.innerHTML = pedido.length ? pedido.map(function (x, i) { return '<li><div><b>' + S.esc(x.nombre) + '</b>' + (x.nota ? '<small>' + S.esc(x.nota) + '</small>' : '') + '<span>' + S.peso(x.precio * x.q) + '</span></div><div class="mas"><button type="button" data-menos="' + i + '" aria-label="Quitar uno de ' + S.esc(x.nombre) + '">−</button><span>' + x.q + '</span><button type="button" data-suma="' + i + '" aria-label="Agregar otro ' + S.esc(x.nombre) + '">+</button></div></li>'; }).join('') : '<li class="vacio">Todavía no eliges nada. ¿Empezamos con un café?</li>';
    S.contar($('[data-pedido-total]'), suma(), S.peso); $('[data-pedido-pedir]').disabled = !pedido.length;
  }
  S.listo(function () {
    var v = $('#v-pedido'); if (!v) return;
    v.addEventListener('click', function (e) {
      var a = e.target.closest('[data-menos]'), b = e.target.closest('[data-suma]'); if (!a && !b) return;
      var i = +(a || b).getAttribute(a ? 'data-menos' : 'data-suma'), x = pedido[i]; if (!x) return;
      x.q = Math.min(20, x.q + (a ? -1 : 1)); if (x.q < 1) pedido.splice(i, 1); pintarPedido();
      var s = $('[data-' + (a ? 'menos' : 'suma') + '="' + i + '"]', v) || $('[data-cerrar]', v); if (s) s.focus({ preventScroll: true });
    });
    var donde = 'Para llevar'; S.elegir($('[data-donde]', v), function (b) { donde = b.textContent; $('[data-mesa-campo]', v).hidden = donde !== 'En mi mesa'; });
    $('[data-pedido-pedir]', v).addEventListener('click', function () {
      var n = cuantos(), min = 6 + Math.min(14, n * 2), folio = 100 + Math.floor(Math.random() * 900);
      $('[data-ticket]', v).innerHTML = '<p class="ticket__n">' + folio + '</p><p><b>' + (donde === 'En mi mesa' ? 'Va a la mesa ' + ($('[data-mesa-campo] input', v).value || '4') : 'Lo recoges en barra') + '</b>, listo en unos ' + min + ' minutos.</p><p>' + pedido.map(function (x) { return x.q + ' × ' + S.esc(x.nombre); }).join('<br>') + '</p><p>Total ' + S.peso(suma()) + '</p><small>Pedido de demostración: no se envió ni se cobró nada.</small>';
      pedido = []; pintarPedido(); $('[data-arma]', v).hidden = true; $('[data-hecho]', v).hidden = false; $('[data-hecho] button', v).focus();
    });
    $('[data-otro]', v).addEventListener('click', function () { $('[data-arma]', v).hidden = false; $('[data-hecho]', v).hidden = true; S.cerrar(v); });
    pintarPedido();
  });
  S.listo(function () { var e = S.estado(HORARIO); $$('[data-estado]').forEach(function (x) { x.textContent = e.texto; x.classList.toggle('abierta', e.abierto); }); });

  /* ---------- Portada: el momento del día cambia color, sol y platillo ---------- */
  S.listo(function () {
    var plato = $('[data-plato]'); if (!plato) return;
    var DIA = { manana: ['Buenos días.', 'Abrimos cuando sale el sol. El café de olla ya está en la lumbre.', 'chilaquiles', '34svh'], mediodia: ['Hora de comer.', 'Algo fresco, algo rico y de vuelta a lo tuyo. O quédate otro rato.', 'ensalada', '2svh'], tarde: ['Buenas tardes.', 'Baja el sol y sale el pastel del horno. Queda mesa junto a la ventana.', 'moras', '50svh'] };
    var turno = 0, reloj = $('[data-reloj]'), hoyPlato = null;
    function momento(h, directo) {
      var d = DIA[h], p = TODO[d[2]], mio = ++turno; hoyPlato = p;
      document.body.dataset.hora = h; $('.sol').style.setProperty('--alto', d[3]); $('[data-saludo]').textContent = d[0]; $('[data-frase]').textContent = d[1];
      var img = new Image(); img.src = F + p[4] + '.webp';
      function poner() { if (mio !== turno) return; var i = $('img', plato); i.src = img.src; i.alt = p[1]; $('[data-etiqueta]').textContent = p[1] + ', ' + S.peso(p[3]); plato.classList.remove('cambia'); }
      if (directo) { poner(); return; } plato.classList.add('cambia');
      Promise.race([img.decode ? img.decode().catch(function () {}) : Promise.resolve(), new Promise(function (r) { setTimeout(r, 900); })]).then(function () { setTimeout(poner, S.calma() ? 0 : 320); });
    }
    S.elegir(reloj, function (b) { momento(b.dataset.h); });
    $('[data-etiqueta]').addEventListener('click', function () { agregar(hoyPlato[1], hoyPlato[3]); });
    var hr = new Date().getHours(), ahora = hr >= 5 && hr < 12 ? 'manana' : hr >= 12 && hr < 17 ? 'mediodia' : 'tarde';
    $$('button', reloj).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.h === ahora)); }); momento(ahora, true);
  });

  /* ---------- Comida corrida ---------- */
  S.listo(function () {
    var g = $('[data-semana]'); if (!g) return;
    var C = { 1: ['Sopa de fideo', 'Pollo en pipián con arroz', 'Gelatina de mosaico'], 2: ['Crema de elote', 'Tortitas de papa en salsa verde', 'Arroz con leche'], 3: ['Caldo tlalpeño', 'Picadillo con papa y calabacita', 'Plátano con crema'], 4: ['Sopa de verduras', 'Enchiladas de mole con queso', 'Flan de la casa'], 5: ['Consomé', 'Pescado a la talla con nopales', 'Pay de limón'], 6: ['Sopa de tortilla', 'Chiles rellenos de queso', 'Capirotada'], 0: ['Pancita o consomé', 'Barbacoa con frijoles', 'Nieve de limón'] };
    var N = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], hoy = S.estado(HORARIO).dia, orden = [1, 2, 3, 4, 5, 6, 0], z = $('[data-corrida]');
    g.innerHTML = orden.map(function (d) { return '<button type="button" value="' + d + '" aria-pressed="' + (d === hoy) + '">' + N[d].slice(0, 3) + (d === hoy ? '<i aria-label="hoy"></i>' : '') + '</button>'; }).join('');
    function poner(d) { z.innerHTML = C[d].map(function (p, i) { return '<li style="--i:' + i + '"><small>' + ['Primero', 'Después', 'Y al final'][i] + '</small>' + p + '</li>'; }).join(''); $('[data-corrida-dia]').textContent = d === hoy ? 'Hoy, ' + N[d] : 'El ' + N[d]; $('[data-corrida-pedir]').hidden = d !== hoy; }
    S.elegir(g, function (b) { poner(+b.value); }); poner(hoy);
    $('[data-corrida-pedir]').addEventListener('click', function () { agregar('Comida corrida', 130, C[hoy][1]); });
  });

  /* ---------- Arma tu café: la taza se llena por capas ---------- */
  S.listo(function () {
    var z = $('[data-taza]'); if (!z) return;
    var BASE = { Espresso: [45, .34, '#3A1A0E'], 'De olla': [55, .86, '#5B2C14'], Filtrado: [60, .86, '#4A2412'], Frío: [65, .74, '#2E150B'] }, LECHE = { Ninguna: 0, Entera: 12, Avena: 18, Coco: 18 }, SABOR = { Natural: 0, Canela: 5, Vainilla: 10, Piloncillo: 5 }, TAM = { Chico: [0, .82], Mediano: [8, .91], Grande: [15, 1] };
    var t = S.leer('aurora-taza', { base: 'Espresso', leche: 'Entera', sabor: 'Canela', tam: 'Mediano' });
    if (!BASE[t.base] || LECHE[t.leche] == null || SABOR[t.sabor] == null || !TAM[t.tam]) t = { base: 'Espresso', leche: 'Entera', sabor: 'Canela', tam: 'Mediano' };
    function precio() { return BASE[t.base][0] + LECHE[t.leche] + SABOR[t.sabor] + TAM[t.tam][0]; }
    function nombre() {
      var con = t.leche !== 'Ninguna', n = t.base === 'Espresso' ? (con ? 'Latte' : 'Espresso') : t.base === 'De olla' ? 'Café de olla' + (con ? ' con leche' : '') : t.base === 'Filtrado' ? (con ? 'Café con leche' : 'Café filtrado') : (con ? 'Café frío con leche' : 'Café frío');
      return n + (con && t.leche !== 'Entera' ? ' de ' + t.leche.toLowerCase() : '') + (t.sabor !== 'Natural' ? (con && t.base !== 'Espresso' ? ' y ' : ' con ') + t.sabor.toLowerCase() : '');
    }
    function pintar() {
      var b = BASE[t.base], con = t.leche !== 'Ninguna', cafe = con ? Math.min(b[1], t.base === 'Espresso' ? .34 : .5) : b[1], leche = con ? .86 - cafe : 0, espuma = con && t.base !== 'Frío' ? .1 : t.base === 'Espresso' ? .05 : 0;
      function y(n) { return (1 - n) * 250; }
      $('[data-capa="cafe"]', z).style.transform = 'translateY(' + y(cafe) + 'px)'; $('[data-capa="cafe"]', z).style.fill = b[2];
      $('[data-capa="leche"]', z).style.transform = 'translateY(' + y(cafe + leche) + 'px)'; $('[data-capa="leche"]', z).style.fill = { Entera: '#D9A679', Avena: '#CFA276', Coco: '#E6C3A0', Ninguna: '#D9A679' }[t.leche];
      $('[data-capa="espuma"]', z).style.transform = 'translateY(' + y(Math.min(.98, cafe + leche + espuma)) + 'px)';
      z.classList.toggle('fria', t.base === 'Frío'); z.classList.toggle('vaso', t.base === 'Frío'); z.dataset.sabor = t.sabor; $('[data-vaso]', z).style.transform = 'scale(' + TAM[t.tam][1] + ')';
      $('[data-taza-nombre]').textContent = nombre(); S.contar($('[data-taza-precio]'), precio(), S.peso); $('[data-taza-detalle]').textContent = t.tam + (t.base === 'Frío' ? ', con hielo' : ', bien caliente');
      $$('[data-t]').forEach(function (g) { $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x.value === t[g.getAttribute('data-t')])); }); }); S.guardar('aurora-taza', t);
    }
    $$('[data-t]').forEach(function (g) { S.elegir(g, function (b) { t[g.getAttribute('data-t')] = b.value; pintar(); }); });
    $('[data-taza-pedir]').addEventListener('click', function () { agregar(nombre(), precio(), t.tam); });
    pintar();
  });

  /* ---------- Orígenes: la gráfica cambia de forma ---------- */
  S.listo(function () {
    var z = $('[data-origen]'); if (!z) return;
    var O = { Coatepec: [[3, 4.4, 4, 4.2, 2], 'Veracruz, 1,200 metros', 'Naranja, piloncillo y nuez. Ligero y brillante: el que sugerimos para filtrado.', 'Filtrado'], 'Pluma Hidalgo': [[3.4, 3, 4.6, 4.8, 2.2], 'Oaxaca, 1,300 metros', 'Flores, miel y chocolate con leche. El más aromático de los tres.', 'De olla'], Soconusco: [[4.8, 2.6, 3.4, 3.6, 3.8], 'Chiapas, 1,100 metros', 'Cacao, caramelo tostado y mucho cuerpo. Es la base de nuestro espresso.', 'Espresso'] };
    var EJES = ['Cuerpo', 'Acidez', 'Dulzor', 'Aroma', 'Amargor'], ahora = null, raf = 0;
    function pts(v, r) { return v.map(function (x, i) { var a = -Math.PI / 2 + i / 5 * Math.PI * 2; return (200 + Math.cos(a) * x / 5 * r).toFixed(1) + ',' + (190 + Math.sin(a) * x / 5 * r).toFixed(1); }).join(' '); }
    $('[data-radar]', z).innerHTML = [5, 3.5, 2].map(function (n) { return '<polygon points="' + pts([n, n, n, n, n], 140) + '" fill="none" stroke="currentColor" stroke-opacity=".22"/>'; }).join('') + '<polygon data-forma fill="#FF8A66" fill-opacity=".85" stroke="#C7341E" stroke-width="3" stroke-linejoin="round"/>' +
      EJES.map(function (e, i) { var a = -Math.PI / 2 + i / 5 * Math.PI * 2; return '<text x="' + (200 + Math.cos(a) * 166).toFixed(0) + '" y="' + (196 + Math.sin(a) * 160).toFixed(0) + '" text-anchor="' + (Math.abs(Math.cos(a)) < .2 ? 'middle' : Math.cos(a) > 0 ? 'start' : 'end') + '">' + e + '</text>'; }).join('');
    function poner(n) {
      var o = O[n], de = ahora || [0, 0, 0, 0, 0], t0 = performance.now(); cancelAnimationFrame(raf);
      (function paso() { var k = S.calma() ? 1 : Math.min(1, (performance.now() - t0) / 600), e = 1 - Math.pow(1 - k, 4); ahora = de.map(function (x, i) { return x + (o[0][i] - x) * e; }); $('[data-forma]', z).setAttribute('points', pts(ahora, 140)); if (k < 1) raf = requestAnimationFrame(paso); })();
      $('[data-o-lugar]', z).textContent = o[1]; $('[data-o-nota]', z).textContent = o[2]; $('[data-o-como]', z).textContent = 'Va mejor: ' + o[3].toLowerCase();
    }
    S.elegir($('[data-origenes]', z), function (b) { poner(b.value); }); poner('Coatepec');
  });

  /* ---------- Sellos ---------- */
  S.listo(function () {
    var t = $('[data-tazas]'); if (!t) return; var n = Math.max(0, Math.min(10, S.leer('aurora-sellos', 3)));
    t.innerHTML = Array.from({ length: 10 }, function (x, i) { return '<button type="button" style="--g:' + ((i * 37) % 22 - 11) + 'deg" aria-label="Sello ' + (i + 1) + '"><svg viewBox="0 0 24 24"><path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.5h1.6a2.4 2.4 0 0 1 0 4.8H16M8 3.2c-.8 1 .8 1.8 0 3M12 3.2c-.8 1 .8 1.8 0 3"/></svg></button>'; }).join('');
    function sellar() { $$('button', t).forEach(function (b, i) { b.setAttribute('aria-pressed', String(i < n)); }); $('[data-cuenta]').textContent = n + ' de 10'; var f = 10 - n; $('[data-falta]').textContent = f ? (f === 1 ? 'Te falta 1 café' : 'Te faltan ' + f + ' cafés') + ' para el de cortesía.' : '¡Este va por nuestra cuenta!'; S.guardar('aurora-sellos', n); }
    t.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var i = $$('button', t).indexOf(b) + 1; n = i === n ? i - 1 : i; sellar(); }); sellar();
  });

  /* ---------- Agenda ---------- */
  S.listo(function () {
    var z = $('[data-agenda]'); if (!z) return;
    var A = [['latte', 2, '18:00', 90, 'Dibuja en tu latte', 'Taller para principiantes. Incluye dos cafés, o los que se echen a perder.', 280, 8], ['piano', 4, '20:00', 120, 'Jueves de piano', 'Cerramos más tarde y alguien toca el de la esquina. A veces es un cliente.', 0, 24], ['cata', 6, '11:00', 60, 'Cata de tres cafés', 'Los tres orígenes de la casa, uno tras otro, para encontrar el tuyo.', 190, 10]], mias = S.leer('aurora-agenda', []);
    function fecha(d, h) { var x = new Date(), m = h.split(':'); x.setDate(x.getDate() + ((d - x.getDay() + 7) % 7 || 7)); x.setHours(+m[0], +m[1], 0, 0); return x; }
    function pintar() {
      z.innerHTML = A.map(function (a) { var f = fecha(a[1], a[2]), on = mias.indexOf(a[0]) >= 0, libres = a[7] - (f.getDate() % Math.max(2, a[7] - 3)) - (on ? 1 : 0);
        return '<li class="' + (on ? 'va' : '') + '"><time datetime="' + f.toISOString().slice(0, 10) + '"><b>' + f.getDate() + '</b>' + f.toLocaleDateString('es-MX', { weekday: 'long' }) + ', ' + a[2] + '</time><div><h3>' + a[4] + '</h3><p>' + a[5] + '</p></div><div class="agenda__b"><span>' + (a[6] ? S.peso(a[6]) : 'Entrada libre') + ' · ' + (libres < 2 ? 'queda 1 lugar' : 'quedan ' + libres + ' lugares') + '</span><button type="button" class="boton" data-ap="' + a[0] + '" aria-pressed="' + on + '">' + (on ? 'Ya tienes lugar' : 'Apartar lugar') + '</button>' + (on ? '<button type="button" class="enlace" data-cal="' + a[0] + '">Guardar en mi calendario</button>' : '') + '</div></li>'; }).join('');
    }
    z.addEventListener('click', function (e) {
      var b = e.target.closest('[data-ap]'), c = e.target.closest('[data-cal]');
      if (b) { var id = b.getAttribute('data-ap'), i = mias.indexOf(id); if (i < 0) mias.push(id); else mias.splice(i, 1); S.guardar('aurora-agenda', mias); pintar(); S.aviso(i < 0 ? 'Lugar apartado (de ejemplo).' : 'Liberamos tu lugar.'); $('[data-ap="' + id + '"]', z).focus({ preventScroll: true }); }
      if (c) { var a = A.filter(function (x) { return x[0] === c.getAttribute('data-cal'); })[0]; S.calendario('cafe-aurora', [{ titulo: a[4] + ' en Café Aurora (ejemplo)', inicio: fecha(a[1], a[2]), minutos: a[3], lugar: 'Avenida de Ejemplo 48, Col. Centro', nota: 'Evento de demostración de un sitio de ejemplo de Mara Code.' }]); }
    }); pintar();
  });

  /* ---------- Elige tu mesa en el plano ---------- */
  S.listo(function () {
    var z = $('[data-plano]'); if (!z) return;
    /* [número, personas, x %, y %, zona, forma] */
    var M = [[1, 2, 9, 20, 'junto a la ventana'], [2, 2, 9, 50, 'junto a la ventana'], [3, 2, 9, 80, 'junto a la ventana'], [4, 4, 31, 30, 'al centro'], [5, 4, 31, 72, 'al centro'], [6, 6, 54, 70, 'la mesa larga', 'larga'], [7, 1, 47, 26, 'en la barra', 'banco'], [8, 1, 55, 26, 'en la barra', 'banco'], [9, 1, 63, 26, 'en la barra', 'banco'], [10, 2, 88, 26, 'en la terraza'], [11, 4, 88, 70, 'en la terraza']];
    var dias = S.dias(5), sel = { gente: 2, dia: 0, hora: '10:00', mesa: 0 }, H = ['09:00', '10:00', '12:00', '14:00', '17:00', '19:00'], gd = $('[data-mesa-dia]'), gh = $('[data-mesa-hora]');
    gd.innerHTML = dias.map(function (d, i) { return '<button type="button" value="' + i + '" aria-pressed="' + !i + '">' + d.corto + '</button>'; }).join('');
    gh.innerHTML = H.map(function (h) { return '<button type="button" value="' + h + '" aria-pressed="' + (h === sel.hora) + '">' + h + '</button>'; }).join('');
    function ocupada(m) { return (m[0] * 7 + dias[sel.dia].fecha.getDate() * 3 + H.indexOf(sel.hora) * 5) % 9 < 3; }
    function pintar() {
      var libres = M.filter(function (m) { return !ocupada(m) && m[1] >= sel.gente; }); if (!libres.some(function (m) { return m[0] === sel.mesa; })) sel.mesa = 0;
      z.innerHTML = '<span class="plano__z" style="left:1.5%;top:4%">Ventana</span><span class="plano__z" style="left:47%;top:3%">Barra</span><span class="plano__z" style="left:81%;top:3%">Terraza</span><i class="plano__barra"></i><i class="plano__muro"></i>' + M.map(function (m) {
        var o = ocupada(m), no = o || m[1] < sel.gente;
        return '<button type="button" class="mesa__b ' + (m[5] || (m[1] > 2 ? 'grande' : '')) + '" style="left:' + m[2] + '%;top:' + m[3] + '%" value="' + m[0] + '" aria-pressed="' + (m[0] === sel.mesa) + '"' + (no ? ' disabled' : '') + ' aria-label="Mesa ' + m[0] + ', ' + m[4] + ', para ' + m[1] + (o ? ', ocupada' : no ? ', muy chica' : '') + '">' + m[0] + '</button>'; }).join('');
      var m = M.filter(function (x) { return x[0] === sel.mesa; })[0];
      $('[data-mesa-texto]').textContent = m ? 'Mesa ' + m[0] + ', ' + m[4] + ', el ' + dias[sel.dia].largo + ' a las ' + sel.hora + ', ' + (sel.gente === 1 ? '1 persona' : sel.gente + ' personas') + '.' : libres.length ? 'Toca una mesa libre. Hay ' + libres.length + ' para ' + (sel.gente === 1 ? 'ti' : sel.gente) + '.' : 'A esa hora ya no hay mesa para ' + sel.gente + '. Prueba otro horario.';
      $('[data-mesa-ok]').disabled = !m; $('[data-gente]').textContent = sel.gente;
    }
    z.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; sel.mesa = +b.value; pintar(); $('[value="' + sel.mesa + '"]', z).focus({ preventScroll: true }); });
    S.elegir(gd, function (b) { sel.dia = +b.value; pintar(); }); S.elegir(gh, function (b) { sel.hora = b.value; pintar(); });
    $$('[data-gente-mas]').forEach(function (b) { b.addEventListener('click', function () { sel.gente = Math.max(1, Math.min(6, sel.gente + +b.getAttribute('data-gente-mas'))); pintar(); }); });
    $('[data-mesa-ok]').addEventListener('click', function () { var h = sel.hora.split(':'), d = new Date(dias[sel.dia].fecha); d.setHours(+h[0], +h[1], 0, 0); S.calendario('mesa-cafe-aurora', [{ titulo: 'Mesa ' + sel.mesa + ' en Café Aurora (ejemplo)', inicio: d, minutos: 90, lugar: 'Avenida de Ejemplo 48, Col. Centro', nota: 'Reserva de demostración.' }]); S.aviso('Mesa ' + sel.mesa + ' apartada (de ejemplo). Te bajamos el recordatorio.'); });
    pintar();
  });

  /* ---------- Página del menú ---------- */
  S.listo(function () {
    var z = $('[data-menu-lista]'); if (!z) return;
    var busca = $('[data-buscar]'), tabs = $('[data-cats]'), filtros = {}, v = $('#v-platillo');
    function limpio(s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
    tabs.innerHTML = MENU.map(function (c, i) { return '<a href="#c' + i + '"' + (i ? '' : ' aria-current="true"') + '>' + c[0] + '</a>'; }).join('');
    z.innerHTML = MENU.map(function (c, i) {
      return '<section id="c' + i + '" aria-labelledby="h' + i + '"><header><h2 id="h' + i + '">' + c[0] + '</h2><p>' + c[1] + '</p></header><ul>' + c[2].map(function (p) {
        return '<li data-id="' + p[0] + '" class="' + (p[4] ? '' : 'sin') + '"><button type="button" class="pl" data-ver="' + p[0] + '">' + (p[4] ? '<img src="' + F + 'p/' + p[4] + '.webp" alt="" width="400" height="400" loading="lazy" decoding="async">' : '') + '<span class="pl__t"><b>' + p[1] + '</b><span>' + p[2] + '</span><small>' + p[5].split('').map(function (t) { return TAG[t]; }).join(', ') + '</small></span><span class="pl__p">' + S.peso(p[3]) + '</span></button><button type="button" class="pl__mas" data-add="' + p[0] + '" aria-label="Agregar ' + p[1] + '">+</button></li>'; }).join('') + '</ul></section>'; }).join('');
    function filtrar() {
      var q = limpio(busca.value.trim()), n = 0;
      $$('section', z).forEach(function (s) { var hay = 0; $$('li', s).forEach(function (li) { var p = TODO[li.getAttribute('data-id')], si = (!q || limpio(p[1] + ' ' + p[2]).indexOf(q) >= 0) && Object.keys(filtros).every(function (f) { return !filtros[f] || (f === 'p' ? p[5].indexOf('p') < 0 : p[5].indexOf(f) >= 0); }); li.hidden = !si; if (si) { hay++; n++; } }); s.hidden = !hay; });
      $('[data-menu-nada]').hidden = n > 0; $('[data-menu-n]').textContent = n === 1 ? '1 opción' : n + ' opciones';
    }
    busca.addEventListener('input', filtrar);
    $$('[data-f]').forEach(function (b) { b.addEventListener('click', function () { var f = b.getAttribute('data-f'); filtros[f] = !filtros[f]; b.setAttribute('aria-pressed', String(filtros[f])); filtrar(); }); });
    $('[data-menu-limpiar]').addEventListener('click', function () { busca.value = ''; filtros = {}; $$('[data-f]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); filtrar(); busca.focus(); });
    /* La pestaña sigue a la sección que se está leyendo */
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (!e.isIntersecting) return; $$('a', tabs).forEach(function (a) { var on = a.hash === '#' + e.target.id; if (on) { a.setAttribute('aria-current', 'true'); tabs.scrollTo({ left: a.offsetLeft - 20, behavior: S.calma() ? 'auto' : 'smooth' }); } else a.removeAttribute('aria-current'); }); }); }, { rootMargin: '-30% 0px -60% 0px' });
    $$('section', z).forEach(function (s) { io.observe(s); });
    /* Ficha con opciones */
    var act = null, op = {};
    function opciones(p) { var cafe = MENU[1][2].indexOf(p) >= 0 || p[0] === 'chocolate'; return cafe ? { Tamaño: [['Chico', 0], ['Mediano', 8], ['Grande', 15]], Leche: p[5].indexOf('l') >= 0 ? null : [['Entera', 0], ['Avena', 6], ['Coco', 6]] } : MENU[0][2].indexOf(p) >= 0 ? { Acompañar: [['Así está bien', 0], ['Café americano', 35], ['Jugo', 40]] } : {}; }
    function total() { return act[3] + Object.keys(op).reduce(function (a, k) { return a + op[k][1]; }, 0); }
    z.addEventListener('click', function (e) {
      var a = e.target.closest('[data-add]'), b = e.target.closest('[data-ver]');
      if (a) { var p = TODO[a.getAttribute('data-add')]; agregar(p[1], p[3]); return; } if (!b) return;
      act = TODO[b.getAttribute('data-ver')]; op = {}; var o = opciones(act);
      $('[data-fi="foto"]', v).innerHTML = act[4] ? '<img src="' + F + act[4] + '.webp" alt="" width="900" height="900">' : ''; $('[data-fi="caja"]', v).classList.toggle('sinfoto', !act[4]);
      $('[data-fi="nombre"]', v).textContent = act[1]; $('[data-fi="desc"]', v).textContent = act[2]; $('[data-fi="tags"]', v).textContent = act[5].split('').map(function (t) { return TAG[t]; }).join(', ');
      $('[data-fi="ops"]', v).innerHTML = Object.keys(o).filter(function (k) { return o[k]; }).map(function (k) { op[k] = o[k][0]; return '<fieldset><legend>' + k + '</legend><div class="pildoras" data-op="' + k + '">' + o[k].map(function (x, i) { return '<button type="button" value="' + i + '" aria-pressed="' + !i + '">' + x[0] + (x[1] ? ' +' + S.peso(x[1]) : '') + '</button>'; }).join('') + '</div></fieldset>'; }).join('');
      $$('[data-op]', v).forEach(function (g) { var k = g.getAttribute('data-op'); S.elegir(g, function (x) { op[k] = o[k][+x.value]; S.contar($('[data-fi="precio"]', v), total(), S.peso); }); });
      var pr = $('[data-fi="precio"]', v); pr._v = null; S.contar(pr, total(), S.peso); $('[data-fi="nota"]', v).value = ''; S.abrir(v);
    });
    $('[data-fi="agregar"]', v).addEventListener('click', function () { var ex = Object.keys(op).map(function (k) { return op[k][0]; }).filter(function (x) { return x !== 'Así está bien'; }), n = $('[data-fi="nota"]', v).value.trim().slice(0, 80); if (n) ex.push(n); agregar(act[1], total(), ex.join(', ')); S.cerrar(v); });
    filtrar();
  });
  /* ---------- Café en grano y cronómetro de preparación (tercera página) ---------- */
  S.listo(function () {
    var z = $('[data-bolsas]'); if (!z) return;
    var PR = { coatepec: ['Coatepec', 165, 295], pluma: ['Pluma Hidalgo', 185, 335], soconusco: ['Soconusco', 155, 279] };
    $$('[data-bolsa-g]', z).forEach(function (li) { S.elegir($('[data-g-tam]', li), function () { }); $('[data-g-agregar]', li).addEventListener('click', function () { var p = PR[li.getAttribute('data-bolsa-g')], tam = $('[data-g-tam] [aria-pressed="true"]', li).value, mol = $('[data-g-mol]', li).value; agregar('Café ' + p[0] + ' ' + tam + ' g', tam === '500' ? p[2] : p[1], mol === 'Grano entero' ? 'En grano' : 'Molido para ' + mol.toLowerCase()); }); });
  });
  S.listo(function () {
    var z = $('[data-metodo]'); if (!z) return;
    /* método: [agua por taza, proporción, molienda, temperatura, nota, pasos [nombre, segundos, parte del agua]] */
    var M = {
      V60: [200, 16, 'Media fina, como sal de mesa', '93 °C', 'Enjuaga el filtro con agua caliente antes: le quita el sabor a papel y calienta la taza.', [['Florece', 40, .12], ['Primer vertido, en espiral', 35, .55], ['Segundo vertido', 35, 1], ['Deja que escurra', 70, 1]]],
      Prensa: [200, 15, 'Gruesa, como azúcar morena', '94 °C', 'No aprietes de más el émbolo: el café se pone amargo y se cuela el polvo.', [['Vierte toda el agua', 20, 1], ['Reposa con la tapa puesta', 220, 1], ['Rompe la costra y revuelve', 20, 1], ['Baja el émbolo despacio', 30, 1]]],
      Chemex: [200, 17, 'Media gruesa', '94 °C', 'El filtro grueso deja una taza muy limpia; vale la pena la espera.', [['Florece', 45, .12], ['Primer vertido', 60, .55], ['Segundo vertido', 60, 1], ['Deja que escurra', 75, 1]]],
      Moka: [60, 7, 'Fina, sin llegar a polvo', 'Agua caliente de la llave', 'Llena el filtro sin apretar y deja la tapa abierta para ver cuándo sale.', [['Agua hasta la válvula', 30, 1], ['Café al ras, sin apretar', 30, 1], ['Fuego medio', 180, 1], ['Retira cuando gorgotee', 20, 1]]],
      'Cold brew': [150, 8, 'Muy gruesa', 'Agua fría', 'Se hace de un día para otro: dieciséis horas en el refri. Cuela, sirve con hielo y rebaja con agua o leche. Dura cuatro días.', [['Mezcla café y agua fría', 60, 1], ['Al refri, dieciséis horas', 0, 1]]]
    };
    var met = 'V60', tazas = 2, r = $('[data-m-tazas]', z), cr = $('[data-cron]', z), aro = $('[data-c-aro]', cr), L = 2 * Math.PI * 96, va = false, t = 0, ult = 0, raf = 0, ac = null, pasoAnt = -1;
    aro.style.strokeDasharray = L.toFixed(1);
    function m() { return M[met]; } function ml() { return m()[0] * tazas; } function total() { return m()[5].reduce(function (a, p) { return a + p[1]; }, 0); }
    function reloj(s) { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }
    function bip(f) { try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.setValueAtTime(.1, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + .3); o.connect(v); v.connect(ac.destination); o.start(); o.stop(ac.currentTime + .3); } catch (e) { /* sin sonido */ } }
    function receta() {
      var x = m(); $('[data-m-tazas-t]', z).textContent = tazas === 1 ? '1 taza' : tazas + ' tazas';
      $('[data-m="g"]', z).textContent = Math.round(ml() / x[1]) + ' g'; $('[data-m="ml"]', z).textContent = ml() + ' ml' + (met === 'Cold brew' ? ' de concentrado' : ''); $('[data-m="mol"]', z).textContent = x[2]; $('[data-m="temp"]', z).textContent = x[3]; $('[data-m="nota"]', z).textContent = x[4] + ' Proporción 1 a ' + x[1] + '.';
      $('[data-c-pasos]', cr).innerHTML = x[5].map(function (p) { return '<li><span>' + p[0] + '</span><small>' + (p[1] ? reloj(p[1]) : '16 h') + (p[2] < 1 || (met !== 'Moka' && met !== 'Cold brew' && p[2] === 1 && p[0].indexOf('vertido') >= 0) ? ' · hasta ' + Math.round(ml() * p[2]) + ' ml' : '') + '</small></li>'; }).join('');
      pintar();
    }
    function pintar() {
      var x = m(), T = total(), acum = 0, i = 0, frio = met === 'Cold brew';
      for (; i < x[5].length - 1 && t >= acum + x[5][i][1]; i++) acum += x[5][i][1];
      var fin = !frio && t >= T, p = x[5][i];
      $$('li', $('[data-c-pasos]', cr)).forEach(function (li, k) { li.classList.toggle('ya', fin || k < i); li.classList.toggle('ahora', !fin && k === i && (va || t > 0)); });
      $('[data-c-reloj]', cr).textContent = frio ? '16 h' : reloj(fin ? 0 : T - t); aro.style.strokeDashoffset = (L * (1 - Math.min(1, t / (T || 1)))).toFixed(1);
      $('[data-c-paso]', cr).textContent = frio ? 'De un día para otro' : fin ? '¡A servir!' : va || t ? p[0] : 'Listo cuando tú';
      $('[data-c-meta]', cr).textContent = frio || fin || !(va || t) ? '' : p[2] < 1 || p[0].indexOf('vertido') >= 0 ? 'hasta ' + Math.round(ml() * p[2]) + ' ml' : '';
      $('[data-c-va]', cr).textContent = frio ? 'Recordarme mañana' : fin ? 'Otra vez' : va ? 'Pausa' : t ? 'Seguir' : 'Empezar';
      if (va && i !== pasoAnt && pasoAnt >= 0) bip(660); pasoAnt = va ? i : pasoAnt;
    }
    function paso(now) { if (!va) return; raf = requestAnimationFrame(paso); t += Math.min(1, (now - ult) / 1000); ult = now; if (t >= total()) { t = total(); va = false; bip(880); setTimeout(function () { bip(1175); }, 220); } pintar(); }
    S.elegir($('[data-m-met]', z), function (b) { met = b.value; va = false; cancelAnimationFrame(raf); t = 0; pasoAnt = -1; receta(); });
    r.addEventListener('input', function () { tazas = +r.value; receta(); });
    $('[data-c-va]', cr).addEventListener('click', function () {
      if (met === 'Cold brew') { var d = new Date(); d.setHours(d.getHours() + 16); S.calendario('cold-brew-cafe-aurora', [{ titulo: 'Tu cold brew ya está listo (recordatorio de ejemplo)', inicio: d, minutos: 15, lugar: 'Tu cocina', nota: 'Cuélalo y guárdalo en el refri. Café Aurora es una marca ficticia.' }]); S.aviso('Te avisamos en dieciséis horas.'); return; }
      if (t >= total()) { t = 0; pasoAnt = -1; } va = !va; if (va) { ult = performance.now(); pasoAnt = -1; raf = requestAnimationFrame(paso); } else cancelAnimationFrame(raf); pintar();
    });
    $('[data-c-reinicia]', cr).addEventListener('click', function () { va = false; cancelAnimationFrame(raf); t = 0; pasoAnt = -1; pintar(); });
    receta();
  });
})();
