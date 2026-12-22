/* ==========================================================================
   PULSO GYM — gimnasio ficticio (sitio de ejemplo de Mara Code)
   Inicio: pulso vivo, clases de hoy, entrenador de intervalos, plan semanal,
   recorrido y precio por visita. Clases: horario completo y «Mi semana».
   ========================================================================== */
(function () {
  'use strict';
  var S = window.SITIO, $ = S.$, $$ = S.$$;
  var HORARIO = { 0: null, 1: ['06:00', '22:00'], 2: ['06:00', '22:00'], 3: ['06:00', '22:00'], 4: ['06:00', '22:00'], 5: ['06:00', '22:00'], 6: ['07:00', '15:00'] };
  var D = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  var TIPOS = {
    Fuerza: ['Barra, mancuerna y técnica antes que peso. Sales sabiendo cuánto cargar la próxima vez.', 'Tomás'], Movilidad: ['Cadera, espalda y hombro. La clase que nadie presume y todos necesitan.', 'Irene'], Ciclo: ['Bici, luz baja y subidas que se sienten. Tú pones la resistencia.', 'Dani'], Box: ['Costal, sombra y combinaciones. Guantes prestados si no tienes.', 'Tomás'],
    Funcional: ['Circuito de estaciones: cuerda, kettlebell, caja y piso.', 'Dani'], Yoga: ['Posturas sostenidas y respiración. Ideal después de una semana pesada.', 'Irene'], Pilates: ['Centro y postura, con control y poco impacto.', 'Irene'], Baile: ['Coreografía fácil y buen humor. Nadie te está viendo.', 'Dani']
  };
  /* día: [hora, clase, matiz, intensidad 1 a 4, minutos, lugares] */
  var H = { 1: [['07:00', 'Fuerza', 'Barra y técnica', 4, 60, 12], ['09:00', 'Movilidad', 'Para empezar suelto', 1, 45, 16], ['18:30', 'Ciclo', 'Bici con música', 3, 45, 20], ['20:00', 'Box', 'Costal y sombra', 4, 60, 14]], 2: [['07:00', 'Funcional', 'Circuito de 45 minutos', 3, 45, 18], ['09:00', 'Pilates', 'Centro y postura', 2, 50, 12], ['18:30', 'Yoga', 'Respira y estira', 1, 60, 16], ['20:00', 'Fuerza', 'Pierna y espalda', 4, 60, 12]], 3: [['07:00', 'Ciclo', 'Bici con música', 3, 45, 20], ['09:00', 'Pilates', 'Centro y postura', 2, 50, 12], ['18:30', 'Box', 'Costal y sombra', 4, 60, 14], ['20:00', 'Movilidad', 'Para bajar el día', 1, 45, 16]], 4: [['07:00', 'Fuerza', 'Empuje y jalón', 4, 60, 12], ['18:30', 'Baile', 'Nadie te está viendo', 2, 50, 24], ['20:00', 'Funcional', 'Circuito de 45 minutos', 3, 45, 18]], 5: [['07:00', 'Yoga', 'Respira y estira', 1, 60, 16], ['09:00', 'Fuerza', 'Cuerpo completo', 4, 60, 12], ['18:30', 'Ciclo', 'Bici con música', 3, 45, 20]], 6: [['08:00', 'Funcional', 'Al aire libre, en el parque', 3, 60, 24], ['10:00', 'Box', 'Todos los niveles', 3, 60, 14]] };
  var C = []; Object.keys(H).forEach(function (d) { H[d].forEach(function (c) { var n = C.length, libres = Math.max(0, c[5] - (n * 7 + 5) % (c[5] + 1)); C.push({ id: d + '-' + c[0], d: +d, h: c[0], n: c[1], nota: c[2], int: c[3], min: c[4], cupo: c[5], libres: libres, coach: TIPOS[c[1]][1] }); }); });
  var mias = S.leer('pulso-clases', []).filter(function (id) { return C.some(function (c) { return c.id === id; }); }), avisar = [];
  function tengo(c) { return mias.indexOf(c.id) >= 0; }
  function apartar(id) {
    var c = C.filter(function (x) { return x.id === id; })[0]; if (!c) return; var i = mias.indexOf(id);
    if (i < 0 && !c.libres) { S.aviso('Esa clase ya se llenó.'); return; }
    if (i < 0) mias.push(id); else mias.splice(i, 1); S.guardar('pulso-clases', mias); S.aviso(i < 0 ? c.n + ' del ' + D[c.d] + ', apartada' : 'Dejaste libre tu lugar'); avisar.forEach(function (f) { f(); });
  }
  function fuerza(n) { var f = ''; for (var k = 1; k < 5; k++) f += '<i' + (k <= n ? ' class="si"' : '') + '></i>'; return '<span class="fuerza" role="img" aria-label="Intensidad ' + n + ' de 4">' + f + '</span>'; }
  function lugares(c) { var l = c.libres - (tengo(c) ? 1 : 0); return tengo(c) ? 'Ya tienes lugar' : !c.libres ? 'Llena' : l === 1 ? 'Queda 1 lugar' : 'Quedan ' + l + ' lugares'; }
  function boton(c) { return '<button type="button" class="ap" data-apartar="' + c.id + '" aria-pressed="' + tengo(c) + '"' + (!c.libres && !tengo(c) ? ' disabled' : '') + ' aria-label="' + (tengo(c) ? 'Soltar' : 'Apartar') + ' ' + c.n + ' del ' + D[c.d] + ' a las ' + c.h + '">' + (tengo(c) ? 'Apartada' : c.libres ? 'Apartar' : 'Llena') + '</button>'; }
  document.addEventListener('click', function (e) { var b = e.target.closest('[data-apartar]'); if (!b) return; var id = b.getAttribute('data-apartar'), en = b.closest('dialog') ? '#v-clase ' : ''; apartar(id); var n = $(en + '[data-apartar="' + id + '"]'); if (n) n.focus({ preventScroll: true }); });
  S.listo(function () { function n() { $$('[data-mias]').forEach(function (x) { x.textContent = mias.length; x.hidden = !mias.length; }); } avisar.push(n); n(); var e = S.estado(HORARIO); $$('[data-estado]').forEach(function (x) { x.textContent = e.texto; x.classList.toggle('abierta', e.abierto); }); });

  /* ---------- Portada: el pulso sube con el cursor ---------- */
  S.listo(function () {
    var path = $('[data-pulso]'); if (!path) return;
    var zona = $('.salida'), lpm = 64, meta = 64, fase = 0, antes = 0, txt = $('[data-lpm]');
    function latido(u) { u = ((u % 1) + 1) % 1; if (u < .1) return -14 * Math.sin(u / .1 * Math.PI); if (u < .16) return 0; if (u < .19) return (u - .16) / .03 * 22; if (u < .23) return 22 - (u - .19) / .04 * 112; if (u < .28) return -90 + (u - .23) / .05 * 138; if (u < .32) return 48 - (u - .28) / .04 * 48; if (u < .44) return 0; if (u < .6) return -20 * Math.sin((u - .44) / .16 * Math.PI); return 0; }
    S.mientras(zona, function (t) {
      var dt = antes ? Math.min(60, t - antes) : 16; antes = t; lpm += (meta - lpm) * Math.min(1, dt / 700); fase += dt / 1000 * lpm / 60 * .42;
      var d = '', alto = .72 + (lpm - 60) / 110 * .5, ancho = 80 - (lpm - 60) * .28; for (var i = 0; i <= 240; i++) d += (i ? 'L' : 'M') + i * 5 + ' ' + (100 + latido(i / ancho + fase) * alto).toFixed(1); path.setAttribute('d', d);
      var n = Math.round(lpm); if (txt._n !== n) { txt._n = n; txt.textContent = n; }
    });
    zona.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') meta = 64 + Math.min(1, Math.max(0, e.clientX / innerWidth)) * 106; }); zona.addEventListener('pointerleave', function () { meta = 64; });
    var baja = 0; $('[data-acelera]').addEventListener('click', function () { meta = 168; clearTimeout(baja); baja = setTimeout(function () { meta = 64; }, 2600); });
  });

  /* ---------- Clases de hoy ---------- */
  S.listo(function () {
    var g = $('[data-dias]'), z = $('[data-lista]'); if (!g) return;
    var dia = S.estado(HORARIO).dia || 1;
    g.innerHTML = [1, 2, 3, 4, 5, 6].map(function (d) { return '<button type="button" value="' + d + '" aria-pressed="' + (d === dia) + '">' + D[d].slice(0, 3) + '</button>'; }).join('');
    function ver(entra) { z.classList.toggle('entra', !!entra); z.innerHTML = C.filter(function (c) { return c.d === dia; }).map(function (c, i) { return '<li style="--i:' + i + '"><time>' + c.h + '</time><span><b>' + c.n + '</b><small>' + c.nota + ', con ' + c.coach + '</small></span>' + fuerza(c.int) + '<small class="lug">' + lugares(c) + '</small>' + boton(c) + '</li>'; }).join(''); }
    S.elegir(g, function (b) { dia = +b.value; ver(true); }); avisar.push(function () { ver(false); }); ver(true);
  });

  /* ---------- Entrenador de intervalos ---------- */
  S.listo(function () {
    var z = $('[data-crono]'); if (!z) return;
    var R = { Suave: [20, 20], Parejo: [30, 15], Fuerte: [40, 20] }, E = { Suave: ['Marcha en el lugar', 'Sentadilla a la silla', 'Lagartija en pared', 'Puente de cadera'], Parejo: ['Sentadilla', 'Lagartija', 'Desplante', 'Plancha'], Fuerte: ['Sentadilla con salto', 'Burpee', 'Escalador', 'Plancha con toque'] }, TIP = { 'Marcha en el lugar': 'Sube la rodilla a la altura de la cadera.', 'Sentadilla a la silla': 'Toca el asiento y sube, sin dejarte caer.', 'Lagartija en pared': 'Cuerpo en tabla, codos a cuarenta y cinco grados.', 'Puente de cadera': 'Aprieta arriba un segundo.', 'Sentadilla': 'Peso en los talones, pecho arriba.', 'Lagartija': 'Si se te cae la cadera, apoya las rodillas.', 'Desplante': 'Da el paso largo y baja derecho.', 'Plancha': 'Ombligo adentro, respira.', 'Sentadilla con salto': 'Cae suave, como si no quisieras hacer ruido.', 'Burpee': 'A tu ritmo, pero sin parar.', 'Escalador': 'Cadera abajo, rodillas al pecho.', 'Plancha con toque': 'Toca el hombro contrario sin girar la cadera.' };
    var modo = 'Parejo', ronda = 0, descanso = true, queda = 5, total = 5, corre = false, ult = 0, raf = 0, hecho = 0, son = true, ac = null, N = 8, previo = true, largo = 2 * Math.PI * 140;
    function bip(f, ms) { if (!son) return; try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); var o = ac.createOscillator(), v = ac.createGain(); o.frequency.value = f; v.gain.setValueAtTime(.16, ac.currentTime); v.gain.exponentialRampToValueAtTime(.001, ac.currentTime + ms / 1000); o.connect(v); v.connect(ac.destination); o.start(); o.stop(ac.currentTime + ms / 1000); } catch (e) { /* sin audio */ } }
    function ej(r) { return E[modo][r % 4]; }
    function pintar() {
      var s = Math.ceil(queda); $('[data-seg]', z).textContent = s; $('[data-aro]', z).style.strokeDashoffset = (largo * (1 - queda / total)).toFixed(1); z.classList.toggle('descansa', descanso);
      $('[data-ej]', z).textContent = ronda >= N ? 'Terminaste' : previo ? 'Prepárate' : descanso ? 'Respira' : ej(ronda); $('[data-tip]', z).textContent = ronda >= N ? 'Ocho rondas, ' + Math.round(hecho) + ' segundos de trabajo. Toma agua.' : descanso ? 'Sigue: ' + ej(ronda).toLowerCase() : TIP[ej(ronda)];
      $$('[data-rondas] i', z).forEach(function (x, i) { x.className = i < ronda ? 'si' : i === ronda && !descanso ? 'va' : ''; }); $('[data-ir]', z).textContent = ronda >= N ? 'Otra vez' : corre ? 'Pausa' : previo && queda === total ? 'Empezar' : 'Seguir'; document.title = corre ? s + ' s, ' + (descanso ? 'descanso' : ej(ronda)) : titulo;
    }
    var titulo = document.title;
    function siguiente() {
      if (!descanso) { hecho += total; ronda++; if (ronda >= N) { corre = false; queda = 0; bip(660, 160); setTimeout(function () { bip(880, 500); }, 180); pintar(); S.aviso('¡Listo! Eso ya contó.'); return; } descanso = true; total = queda = R[modo][1]; bip(440, 260); }
      else { previo = false; descanso = false; total = queda = R[modo][0]; bip(880, 320); }
    }
    function paso(t) { if (!corre) return; raf = requestAnimationFrame(paso); var dt = Math.min(1.5, (t - ult) / 1000); ult = t; var a = Math.ceil(queda); queda -= dt; if (queda <= 0) siguiente(); else if (Math.ceil(queda) !== a && queda < 3) bip(600, 80); pintar(); }
    function reiniciar() { corre = false; cancelAnimationFrame(raf); ronda = 0; hecho = 0; descanso = previo = true; total = queda = 5; pintar(); }
    $('[data-rondas]', z).innerHTML = new Array(N + 1).join('<i></i>'); $('[data-aro]', z).style.strokeDasharray = largo.toFixed(1);
    $('[data-ir]', z).addEventListener('click', function () { if (ronda >= N) reiniciar(); corre = !corre; if (corre) { ult = performance.now(); raf = requestAnimationFrame(paso); } pintar(); });
    $('[data-saltar]', z).addEventListener('click', function () { if (ronda < N) { siguiente(); pintar(); } }); $('[data-cero]', z).addEventListener('click', reiniciar);
    $('[data-sonido]', z).addEventListener('click', function () { son = !son; this.setAttribute('aria-pressed', String(son)); this.textContent = son ? 'Con sonido' : 'Sin sonido'; });
    S.elegir($('[data-modo]', z), function (b) { modo = b.value; $('[data-modo-txt]', z).textContent = R[modo][0] + ' segundos de trabajo, ' + R[modo][1] + ' de descanso'; reiniciar(); });
    $('[data-modo-txt]', z).textContent = '30 segundos de trabajo, 15 de descanso'; pintar();
  });

  /* ---------- Plan semanal según tu meta ---------- */
  S.listo(function () {
    var z = $('[data-plan]'); if (!z) return;
    var M = { 'Más fuerza': ['Fuerza', 'Fuerza', 'Movilidad', 'Fuerza', 'Funcional', 'Yoga'], 'Más aire': ['Ciclo', 'Funcional', 'Box', 'Movilidad', 'Ciclo', 'Baile'], 'Moverme mejor': ['Movilidad', 'Pilates', 'Yoga', 'Funcional', 'Pilates', 'Baile'], 'Volver a empezar': ['Movilidad', 'Funcional', 'Baile', 'Yoga', 'Ciclo', 'Pilates'] }, meta = 'Más fuerza', dias = 3, turno = 'tarde', plan = [];
    function armar() {
      /* Días repartidos para descansar entre sesiones; en cada uno, lo que más acerca a la meta */
      var pide = M[meta].slice(), reparto = { 1: [3], 2: [2, 5], 3: [1, 3, 5], 4: [1, 2, 4, 5], 5: [1, 2, 3, 4, 5], 6: [1, 2, 3, 4, 5, 6] }[dias]; plan = [];
      reparto.forEach(function (d) {
        var hoy = C.filter(function (c) { return c.d === d && c.libres; }), hora = hoy.filter(function (c) { return turno === 'manana' ? c.h < '12' : c.h > '12'; }), lista = hora.length ? hora : hoy, c = null;
        for (var i = 0; i < pide.length && !c; i++) c = lista.filter(function (x) { return x.n === pide[i]; })[0] || null;
        c = c || lista[0]; if (c) { var k = pide.indexOf(c.n); if (k >= 0) pide.splice(k, 1); plan.push(c); }
      });
      $('[data-semana]', z).innerHTML = [1, 2, 3, 4, 5, 6].map(function (d) { var c = plan.filter(function (x) { return x.d === d; })[0]; return '<li class="' + (c ? 'hay' : '') + '"><span>' + D[d].slice(0, 3) + '</span><i style="--a:' + (c ? 22 + c.int * 19 : 6) + '%">' + (c ? '<b>' + c.n + '</b><small>' + c.h + '</small>' : '') + '</i></li>'; }).join('');
      $('[data-plan-txt]', z).textContent = dias + (dias === 1 ? ' día' : ' días') + ' y ' + plan.reduce(function (a, c) { return a + c.min; }, 0) + ' minutos por semana. ' + (dias < 3 ? 'Poco, pero constante: así se empieza.' : dias < 5 ? 'Buen equilibrio entre esfuerzo y descanso.' : 'Es bastante. Duerme bien y come suficiente.'); $('[data-dias-n]', z).textContent = dias;
    }
    S.elegir($('[data-meta]', z), function (b) { meta = b.value; armar(); }); S.elegir($('[data-turno]', z), function (b) { turno = b.value; armar(); }); $('[data-cuantos]', z).addEventListener('input', function () { dias = +this.value; armar(); });
    $('[data-plan-ok]', z).addEventListener('click', function () { var n = 0; plan.forEach(function (c) { if (!tengo(c)) { mias.push(c.id); n++; } }); S.guardar('pulso-clases', mias); avisar.forEach(function (f) { f(); }); S.aviso(n ? 'Apartamos ' + (n === 1 ? '1 clase' : n + ' clases') + ' en tu semana.' : 'Esas clases ya las tenías.'); }); armar();
  });

  /* ---------- Recorrido: puntos sobre la foto ---------- */
  S.listo(function () {
    var z = $('[data-recorrido]'); if (!z) return; var ps = $$('[data-punto]', z), t = $$('[data-sitio]', z);
    function ver(i) { ps.forEach(function (p, k) { p.setAttribute('aria-pressed', String(k === i)); }); t.forEach(function (x, k) { x.hidden = k !== i; }); z.style.setProperty('--ox', ps[i].style.left); z.style.setProperty('--oy', ps[i].style.top); z.classList.add('cerca'); }
    ps.forEach(function (p, i) { p.addEventListener('click', function () { if (p.getAttribute('aria-pressed') === 'true' && z.classList.contains('cerca')) { z.classList.remove('cerca'); } else ver(i); }); });
  });

  /* ---------- Planes: cuánto te cuesta cada visita ---------- */
  S.listo(function () {
    var z = $('[data-planes]'); if (!z) return; var P = { mensual: [499, 4.33], trimestral: [1349, 13], anual: [4990, 52] }, r = $('[data-veces]', z);
    function ver() { var v = +r.value; $('[data-veces-txt]', z).textContent = v === 1 ? '1 vez' : v + ' veces'; Object.keys(P).forEach(function (k) { S.contar($('[data-visita="' + k + '"]', z), P[k][0] / (P[k][1] * v), S.peso); }); } r.addEventListener('input', ver); ver();
  });

  /* ---------- Página de clases ---------- */
  S.listo(function () {
    var z = $('[data-horario]'); if (!z) return;
    var f = { tipo: 'todas', int: 0, turno: 'todo' }, horas = ['07:00', '08:00', '09:00', '10:00', '18:30', '20:00'], dia = S.estado(HORARIO).dia || 1, v = $('#v-clase'), abierta = null;
    $('[data-tipos]').innerHTML = ['todas'].concat(Object.keys(TIPOS)).map(function (t, i) { return '<button type="button" value="' + t + '" aria-pressed="' + !i + '">' + (i ? t : 'Todas') + '</button>'; }).join('');
    $('[data-dia-tel]').innerHTML = [1, 2, 3, 4, 5, 6].map(function (d) { return '<button type="button" value="' + d + '" aria-pressed="' + (d === dia) + '">' + D[d].slice(0, 3) + '</button>'; }).join('');
    function pasa(c) { return (f.tipo === 'todas' || c.n === f.tipo) && (!f.int || (f.int === 1 ? c.int < 3 : c.int > 2)) && (f.turno === 'todo' || (f.turno === 'manana') === (c.h < '12')); }
    function bloque(c) { return '<button type="button" class="bl n' + c.int + (tengo(c) ? ' mia' : '') + (pasa(c) ? '' : ' no') + '" data-clase="' + c.id + '"' + (pasa(c) ? '' : ' tabindex="-1"') + '><b>' + c.n + '</b><span>' + c.nota + '</span><small>' + lugares(c) + '</small></button>'; }
    function ver() {
      z.innerHTML = '<div class="ho__c"></div>' + [1, 2, 3, 4, 5, 6].map(function (d) { return '<div class="ho__d" data-d="' + d + '">' + D[d] + '</div>'; }).join('') + horas.map(function (h) { return '<div class="ho__h">' + h + '</div>' + [1, 2, 3, 4, 5, 6].map(function (d) { var c = C.filter(function (x) { return x.d === d && x.h === h; })[0]; return '<div class="ho__x" data-d="' + d + '">' + (c ? '<em>' + h + '</em>' + bloque(c) : '') + '</div>'; }).join(''); }).join(''); z.setAttribute('data-dia', dia);
      var n = C.filter(pasa).length; $('[data-clases-n]').textContent = n === 1 ? '1 clase' : n + ' clases'; semana();
    }
    function semana() {
      var m = C.filter(tengo).sort(function (a, b) { return a.id < b.id ? -1 : 1; }); $('[data-mi-lista]').innerHTML = m.length ? m.map(function (c) { return '<li><time>' + D[c.d].slice(0, 3) + ' ' + c.h + '</time><b>' + c.n + '</b><button type="button" data-apartar="' + c.id + '" aria-label="Soltar ' + c.n + ' del ' + D[c.d] + '">×</button></li>'; }).join('') : '<li class="vacio">Toca una clase del horario para apartarla.</li>';
      S.contar($('[data-mi-min]'), m.reduce(function (a, c) { return a + c.min; }, 0), function (x) { return Math.round(x) + ' min'; }); $('[data-mi-cal]').disabled = !m.length; $('[data-mi-borrar]').hidden = !m.length; var e = m.length ? m.reduce(function (a, c) { return a + c.int; }, 0) / m.length : 0; $('[data-mi-int]').style.transform = 'scaleX(' + e / 4 + ')'; $('[data-mi-txt]').textContent = !m.length ? 'Sin clases todavía' : e > 3.2 ? 'Semana pesada: mete una de movilidad' : e < 1.8 ? 'Semana tranquila' : 'Buen equilibrio';
    }
    $$('[data-fi]').forEach(function (g) { S.elegir(g, function (b) { var k = g.getAttribute('data-fi'); f[k] = k === 'int' ? +b.value : b.value; ver(); }); }); S.elegir($('[data-dia-tel]'), function (b) { dia = +b.value; ver(); });
    function ficha() { var c = abierta; $('[data-k="tit"]', v).textContent = c.n; $('[data-k="cuando"]', v).textContent = D[c.d] + ' a las ' + c.h + ', ' + c.min + ' minutos'; $('[data-k="txt"]', v).textContent = TIPOS[c.n][0]; $('[data-k="coach"]', v).textContent = c.coach; $('[data-k="int"]', v).innerHTML = fuerza(c.int); $('[data-k="lug"]', v).textContent = lugares(c); $('[data-k="barra"]', v).style.transform = 'scaleX(' + (1 - (c.libres - (tengo(c) ? 1 : 0)) / c.cupo) + ')'; $('[data-k="btn"]', v).innerHTML = boton(c); }
    z.addEventListener('click', function (e) { var b = e.target.closest('[data-clase]'); if (!b) return; abierta = C.filter(function (c) { return c.id === b.getAttribute('data-clase'); })[0]; ficha(); S.abrir(v); });
    avisar.push(function () { ver(); if (abierta) ficha(); });
    $('[data-mi-cal]').addEventListener('click', function () { S.calendario('mi-semana-pulso', C.filter(tengo).map(function (c) { var d = new Date(), h = c.h.split(':'); d.setDate(d.getDate() + ((c.d - d.getDay() + 7) % 7 || 7)); d.setHours(+h[0], +h[1], 0, 0); return { titulo: c.n + ' en Pulso Gym (ejemplo)', inicio: d, minutos: c.min, lugar: 'Pulso Gym, Boulevard de Ejemplo 300', nota: 'Con ' + c.coach + '. Clase de demostración de un sitio de ejemplo de Mara Code.', cada: 'WEEKLY' }; })); S.aviso('Tu semana se descargó para tu calendario.'); });
    $('[data-mi-borrar]').addEventListener('click', function () { mias = []; S.guardar('pulso-clases', mias); avisar.forEach(function (x) { x(); }); }); ver();
  });
  /* ---------- Inscripción y credencial (tercera página) ---------- */
  S.listo(function () {
    var z = $('[data-alta]'); if (!z) return;
    var PL = { mensual: ['Mensual', 499, 1], trimestral: ['Trimestral', 1349, 3], anual: ['Anual', 4990, 12] }, META = { fuerza: ['Fuerza', 'Funcional', 'Box'], cardio: ['Ciclo', 'Box', 'Baile', 'Funcional'], movilidad: ['Movilidad', 'Yoga', 'Pilates'], cero: ['Movilidad', 'Pilates', 'Baile', 'Funcional'] };
    var g = S.leer('pulso-alta', null) || {}, a = { plan: PL[g.plan] ? g.plan : 'trimestral', meta: META[g.meta] ? g.meta : '', hora: ['07:00', '09:00', '18:30', '20:00'].indexOf(g.hora) >= 0 ? g.hora : '', nombre: String(g.nombre || '').slice(0, 26), color: ['lima', 'negro', 'blanco'].indexOf(g.color) >= 0 ? g.color : 'lima', num: /^PG-\d{4}$/.test(g.num) ? g.num : 'PG-' + (2100 + Math.floor(Math.random() * 7800)), listo: !!g.listo }, paso = a.listo ? 3 : 0;
    var f = $('[data-alta-f]', z), pasos = $$('[data-paso]', f), ind = $$('[data-p-ind]', f), inN = $('[data-a-nombre]', f), pase = $('[data-pase]', z);
    inN.value = a.nombre;
    function vence() { var d = new Date(); d.setMonth(d.getMonth() + PL[a.plan][2]); return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }).replace('.', ''); }
    function sugeridas() { if (!a.meta || !a.hora) return []; var dias = {}, r = C.filter(function (c) { return c.h === a.hora && META[a.meta].indexOf(c.n) >= 0; }); if (r.length < 2) r = r.concat(C.filter(function (c) { return c.h === a.hora && r.indexOf(c) < 0; })); return r.filter(function (c) { if (dias[c.d]) return false; dias[c.d] = 1; return true; }).sort(function (x, y) { return x.d - y.d; }).slice(0, 3); }
    function qr() { var q = $('[data-pa="qr"]', pase); if (!window.MARA || !MARA.qr) { q.textContent = ''; return ''; } var s = MARA.qr.svg('PULSO GYM (EJEMPLO) ' + a.num + ' SIN VALOR', { margin: 1, color: a.color === 'negro' ? '#D4F55E' : '#0E100A' }); q.innerHTML = s; return s; }
    function pintar() {
      pasos.forEach(function (p, i) { p.hidden = i !== paso; }); $('[data-listo]', f).hidden = paso !== 3; $('[data-a-nav]', f).hidden = paso === 3;
      ind.forEach(function (l, i) { l.classList.toggle('ya', i < paso); l.classList.toggle('ahora', i === paso); if (i === paso) l.setAttribute('aria-current', 'step'); else l.removeAttribute('aria-current'); });
      $$('[data-a]', f).forEach(function (gr) { $$('button', gr).forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === a[gr.getAttribute('data-a')])); }); });
      $('[data-a-atras]', f).hidden = paso === 0; $('[data-a-sig]', f).textContent = paso === 2 ? 'Terminar' : 'Siguiente';
      var s = sugeridas(); $('[data-a-sug]', f).innerHTML = s.length ? s.map(function (c) { return '<li><b>' + D[c.d].charAt(0).toUpperCase() + D[c.d].slice(1) + ' ' + c.h + '</b><span>' + c.n + ' con ' + c.coach + '</span><small>' + c.min + ' min</small></li>'; }).join('') : '<li class="vacio">Elige qué buscas y a qué hora, y te armamos la semana.</li>';
      pase.setAttribute('data-color', a.color); $('[data-pa="plan"]', pase).textContent = 'Plan ' + PL[a.plan][0].toLowerCase(); $('[data-pa="nombre"]', pase).textContent = a.nombre || 'Tu nombre'; $('[data-pa="num"]', pase).textContent = a.num; $('[data-pa="vence"]', pase).textContent = vence(); qr();
      pase.setAttribute('aria-label', 'Credencial de ejemplo de Pulso Gym para ' + (a.nombre || 'ti') + ', plan ' + PL[a.plan][0].toLowerCase() + ', socio ' + a.num + ', vence ' + vence());
      if (paso === 3) $('[data-a-resumen]', f).textContent = (a.nombre.split(' ')[0] || 'Listo') + ', tu plan ' + PL[a.plan][0].toLowerCase() + ' queda apartado. Paga ' + S.peso(PL[a.plan][1]) + ' en recepción y empieza el mismo día. ' + (s.length ? 'Tu primera clase: ' + D[s[0].d] + ' a las ' + s[0].h + '.' : '');
      S.guardar('pulso-alta', { plan: a.plan, meta: a.meta, hora: a.hora, nombre: a.nombre, color: a.color, num: a.num, listo: paso === 3 });
    }
    $$('[data-a]', f).forEach(function (gr) { gr.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; a[gr.getAttribute('data-a')] = b.value; pintar(); }); });
    inN.addEventListener('input', function () { a.nombre = inN.value.replace(/\s+/g, ' ').slice(0, 26); inN.removeAttribute('aria-invalid'); pintar(); });
    function ir(n) { paso = n; S.fundir(pintar); var p = pasos[paso] || $('[data-listo]', f), x = p && $('button, input', p); if (x) setTimeout(function () { x.focus({ preventScroll: true }); }, 60); if (innerWidth < 860) f.scrollIntoView({ block: 'start' }); }
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (paso === 1 && (!a.meta || !a.hora)) { S.aviso(!a.meta ? 'Elige qué buscas.' : 'Elige a qué hora puedes venir.'); return; }
      if (paso === 2 && a.nombre.trim().length < 2) { inN.setAttribute('aria-invalid', 'true'); inN.focus(); S.aviso('Escribe tu nombre para la credencial.'); return; }
      ir(paso + 1);
    });
    $('[data-a-atras]', f).addEventListener('click', function () { if (paso > 0) ir(paso - 1); });
    $('[data-a-otra]', f).addEventListener('click', function () { a.listo = false; ir(0); });
    $('[data-a-clases]', f).addEventListener('click', function () { var n = 0; sugeridas().forEach(function (c) { if (mias.indexOf(c.id) < 0) { mias.push(c.id); n++; } }); S.guardar('pulso-clases', mias); avisar.forEach(function (x) { x(); }); S.aviso(n ? n + (n === 1 ? ' clase apartada' : ' clases apartadas') + ' en Mi semana' : 'Ya las tenías apartadas'); });
    $('[data-a-bajar]', f).addEventListener('click', function () {
      var C2 = { lima: ['#D4F55E', '#0E100A'], negro: ['#0E100A', '#D4F55E'], blanco: ['#FFFFFF', '#0E100A'] }[a.color], q = qr().replace('<svg ', '<svg x="150" y="430" width="300" height="300" '), e = function (s) { return S.esc(s); };
      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 960" width="600" height="960"><rect width="600" height="960" rx="44" fill="' + C2[0] + '"/>' + (a.color === 'blanco' ? '<rect x="1" y="1" width="598" height="958" rx="43" fill="none" stroke="#0E100A" stroke-width="2"/>' : '') +
        '<g fill="' + C2[1] + '" font-family="Anybody, Arial Black, sans-serif"><text x="48" y="104" font-size="64" font-weight="900" font-stretch="150%">PULSO</text><text x="552" y="98" font-size="22" text-anchor="end" font-family="Familjen Grotesk, Arial, sans-serif">Plan ' + e(PL[a.plan][0].toLowerCase()) + '</text>' +
        '<text x="48" y="330" font-size="52" font-weight="900">' + e(a.nombre || 'Socio') + '</text><rect x="126" y="406" width="348" height="348" rx="28" fill="#FFFFFF"/></g>' + q +
        '<g fill="' + C2[1] + '" font-family="Familjen Grotesk, Arial, sans-serif" font-size="24"><text x="48" y="830">Socio ' + e(a.num) + '</text><text x="552" y="830" text-anchor="end">Vence ' + e(vence()) + '</text><text x="300" y="900" font-size="18" text-anchor="middle" opacity=".7">Credencial de ejemplo de Mara Code · sin valor</text></g></svg>';
      S.descargar('credencial-pulso-gym.svg', 'image/svg+xml;charset=utf-8', svg); S.aviso('Credencial descargada');
    });
    pintar();
  });
})();
