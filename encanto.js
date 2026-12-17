/* ===== 2026-12-17 · ENCANTO: guiños discretos de la página principal (solo index.html) =====
   Vanilla, sin librerías. Cada bloque comprueba que su elemento existe. Respeta prefers-reduced-motion.
   Idioma: lee <html lang> y se actualiza al cambiarlo. */
(function () {
  'use strict';
  if (!document.getElementById('lugar')) return;
  var raiz = document.documentElement;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function en() { return (raiz.lang || '').slice(0, 2) === 'en'; }
  function alCambiarIdioma(fn) { new MutationObserver(fn).observe(raiz, { attributes: true, attributeFilter: ['lang'] }); }
  function alVer(el, fn, umbral) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); fn(); } }, { threshold: umbral || 0.3 });
    io.observe(el);
  }

  /* 2 · La concha del peregrino se traza a mano al llegar a ella */
  (function () {
    var c = document.querySelector('.ij-concha'); if (!c || quieto) return;
    var ps = c.querySelectorAll('path');
    ps.forEach(function (p, i) { p.setAttribute('pathLength', '1'); p.style.transitionDelay = (i * 0.146).toFixed(3) + 's'; });
    c.classList.add('enc-traza');
    alVer(c, function () { c.classList.add('enc-trazada'); }, 0.6);
  })();

  /* 3 · Ruta: distancia de cada etapa a Molinaseca (a pie, aproximada) */
  var ruta = document.querySelector('.ij-ruta');
  (function () {
    if (!ruta) return;
    var KM = { 'Foncebadón': 20, 'Cruz de Ferro': 18, 'El Acebo': 8, 'Ponferrada': 8 };
    var etiquetas = [];
    [].forEach.call(ruta.children, function (li) {
      var k = li.textContent.trim();
      if (KM[k]) { var s = document.createElement('span'); s.className = 'enc-km'; s.dataset.km = KM[k]; li.appendChild(s); etiquetas.push(s); }
      li.tabIndex = 0;
    });
    function pintar() { etiquetas.forEach(function (s) { s.textContent = en() ? 'about ' + s.dataset.km + ' km' : 'a unos ' + s.dataset.km + ' km'; }); }
    pintar(); alCambiarIdioma(pintar);
  })();

  /* 4 · Easter egg: tres toques en «Molinaseca · Estás aquí» sellan la credencial */
  (function () {
    var aqui = ruta && ruta.querySelector('.ij-aqui'), caja = document.querySelector('.ij-camino');
    if (!aqui || !caja) return;
    var aviso = document.createElement('p'); aviso.className = 'enc-solo-lector'; aviso.setAttribute('aria-live', 'polite'); caja.appendChild(aviso);
    var toques = [], sello = null;
    function sellar() {
      if (sello) sello.remove();
      var d = new Date(), rom = ['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII'];
      var fecha = d.getDate() + ' · ' + rom[d.getMonth()] + ' · ' + d.getFullYear();
      sello = document.createElement('div'); sello.className = 'enc-sello'; sello.setAttribute('aria-hidden', 'true');
      sello.innerHTML = '<svg viewBox="0 0 120 120"><defs><path id="enc-arco" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"/></defs>' +
        '<circle cx="60" cy="60" r="56"/><circle cx="60" cy="60" r="36"/>' +
        '<text><textPath href="#enc-arco" textLength="268" lengthAdjust="spacing">DE FLORIANA · MOLINASECA · EL BIERZO ·</textPath></text>' +
        '<g transform="translate(46.5 34) scale(.56)"><path d="M24 42 6 22C6 12 14 6 24 6s18 6 18 16L24 42Z"/><path d="M24 42V7M24 42 13 9M24 42 35 9"/></g>' +
        '<text class="enc-fecha" x="60" y="78" text-anchor="middle">' + fecha + '</text></svg>';
      caja.appendChild(sello);
      aviso.textContent = en() ? 'Your credencial has been stamped by De Floriana. Buen Camino!' : 'Tu credencial lleva ya el sello de De Floriana. ¡Buen Camino!';
      setTimeout(function () { if (sello) sello.classList.add('enc-sello-va'); }, 6180);
      setTimeout(function () { if (sello) { sello.remove(); sello = null; } aviso.textContent = ''; }, 7800);
    }
    function toque() {
      var t = Date.now(); toques = toques.filter(function (x) { return t - x < 1618; }); toques.push(t);
      if (toques.length >= 3) { toques = []; sellar(); }
    }
    aqui.addEventListener('click', toque);
    aqui.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toque(); } });
  })();

  /* 5 · Horario: marca el día de hoy y dice, con calidez, si la chimenea está encendida (hora de Molinaseca) */
  (function () {
    var dl = document.querySelector('#contacto [data-horario]'); if (!dl) return;
    // Mismo horario que datos.js › horario. Si cambia allí, cámbialo aquí. 0 = domingo.
    var TURNOS = { 0: [[780, 900]], 3: [[780, 900], [1200, 1350]], 4: [[780, 900], [1200, 1350]], 5: [[780, 900], [1200, 1350]], 6: [[780, 900], [1200, 1350]] };
    var DIAS = { es: ['el domingo','el lunes','el martes','el miércoles','el jueves','el viernes','el sábado'], en: ['on Sunday','on Monday','on Tuesday','on Wednesday','on Thursday','on Friday','on Saturday'] };
    var linea = document.createElement('p'); linea.className = 'enc-fuego'; linea.setAttribute('role', 'status');
    dl.insertAdjacentElement('afterend', linea);
    function hh(m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
    function ahora() {
      var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
        .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
      return { dia: ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(p.weekday), min: +p.hour * 60 + +p.minute };
    }
    function pintar() {
      var a = ahora(), E = en(), hoy = TURNOS[a.dia] || [], abierto = null, luego = null;
      hoy.forEach(function (t) { if (a.min >= t[0] && a.min < t[1]) abierto = t; else if (!luego && a.min < t[0]) luego = t; });
      var txt;
      if (abierto) txt = E ? 'The fire is lit: we are serving until ' + hh(abierto[1]) + '.' : 'La chimenea está encendida: servimos hasta las ' + hh(abierto[1]) + '.';
      else if (luego) txt = E ? 'Today we light the fire at ' + hh(luego[0]) + '.' : 'Hoy encendemos la chimenea a las ' + hh(luego[0]) + '.';
      else {
        for (var i = 1; i < 8 && !TURNOS[(a.dia + i) % 7]; i++);
        var d = (a.dia + i) % 7, h = hh(TURNOS[d][0][0]), cual = i === 1 ? (E ? 'tomorrow' : 'mañana') : DIAS[E ? 'en' : 'es'][d];
        txt = hoy.length ? (E ? 'Kitchen closed for today. See you ' + cual + ' at ' + h + '.' : 'La cocina ya descansa. Te esperamos ' + cual + ' a las ' + h + '.')
                         : (E ? 'We are resting today. See you ' + cual + ' at ' + h + '.' : 'Hoy descansamos. Te esperamos ' + cual + ' a las ' + h + '.');
      }
      linea.textContent = txt; linea.classList.toggle('enc-encendida', !!abierto);
      var fila = a.dia === 0 ? 1 : (a.dia >= 3 ? 0 : 2);
      [].forEach.call(dl.querySelectorAll('.hora-fila'), function (f, k) { f.classList.toggle('enc-hoy', k === fila); });
    }
    pintar();
    new MutationObserver(pintar).observe(dl, { childList: true }); // core.js vuelve a pintar el horario al cambiar de idioma
    alCambiarIdioma(pintar);
    setInterval(pintar, 60000);
  })();

  /* 7 · Despedida en el pie, al llegar al final */
  (function () {
    var pie = document.querySelector('.pie'), ref = pie && pie.querySelector('[data-year]'); ref = ref && ref.closest('p'); if (!pie) return;
    var p = document.createElement('p'); p.className = 'enc-adios';
    function pintar() { p.textContent = en() ? 'Thank you for stopping by. Buen Camino.' : 'Gracias por la visita. Buen Camino.'; }
    pintar(); alCambiarIdioma(pintar);
    pie.insertBefore(p, ref || null);
    alVer(p, function () { p.classList.add('enc-adios-ve'); }, 0.9);
  })();

  /* 8 · Para los curiosos que abren la consola */
  try {
    console.log('%cDe Floriana · Molinaseca%c\nA unos pasos del Camino. Buen Camino. · A few steps from the Way.',
      'font:400 16px "DejaVu Serif",Georgia,serif;color:#7a5230;letter-spacing:.1em', 'font:italic 12px Georgia,serif;color:#6f5844');
  } catch (e) { /* sin consola */ }
})();
