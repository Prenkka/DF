/* ===== 2026-12-18 · REDISEÑO DE RESERVAS: semana de horario (L–D) con el día de hoy marcado =====
   Se carga solo en reservas/index.html, después de ui-pulido.js.
   Pinta [data-rs-semana] y la frase de [data-rs-hoy]. Si este archivo no carga, se sigue viendo
   el horario de datos.js en [data-horario] (lo rellena core.js).
   Idioma: textos en {es, en}; se repinta al cambiar <html lang> (lo cambia core.js al pulsar ES/EN). */
(function () {
  'use strict';

  /* ÚNICO SITIO DE LAS FRANJAS EN ESTA PÁGINA.
     ¡Deben coincidir con datos.js › horario! (y, aparte, encanto.js tiene sus propios TURNOS; no se tocan aquí).
     Formato igual que en datos.js: 'HH:MM – HH:MM' con raya y espacios. */
  var FRANJAS = { comida: '13:00 – 15:00', cena: '20:00 – 22:30' };
  var SEMANA = [ // lunes → domingo; turnos abiertos de cada día
    { es: 'Lunes', en: 'Monday', turnos: [] },
    { es: 'Martes', en: 'Tuesday', turnos: [] },
    { es: 'Miércoles', en: 'Wednesday', turnos: ['comida', 'cena'] },
    { es: 'Jueves', en: 'Thursday', turnos: ['comida', 'cena'] },
    { es: 'Viernes', en: 'Friday', turnos: ['comida', 'cena'] },
    { es: 'Sábado', en: 'Saturday', turnos: ['comida', 'cena'] },
    { es: 'Domingo', en: 'Sunday', turnos: ['comida'] }
  ];
  var TXT = {
    comida: { es: 'Comidas', en: 'Lunch' },
    cena: { es: 'Cenas', en: 'Dinner' },
    cerrado: { es: 'Cerrado', en: 'Closed' },
    hoy: { es: 'Hoy', en: 'Today' },
    semana: { es: 'Horario de la semana', en: 'Weekly opening hours' },
    abiertoHoy: { es: 'Hoy abrimos: ', en: 'Open today: ' },
    cerradoHoy: { es: 'Hoy descansamos. Volvemos el ', en: 'We are closed today. We reopen on ' },
    y: { es: ' y ', en: ' and ' }
  };

  var lista = document.querySelector('[data-rs-semana]');
  var estado = document.querySelector('[data-rs-hoy]');
  if (!lista) return;
  var caja = lista.closest('.rs-horario');

  function idioma() { return (document.documentElement.lang || 'es').slice(0, 2) === 'en' ? 'en' : 'es'; }
  function t(o, l) { return o[l] || o.es; }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  // 2026-12-18 · «Hoy» según la hora de España (Molinaseca), no la del dispositivo del visitante.
  function hoyIdx() {
    try {
      var w = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short' }).format(new Date());
      return ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].indexOf(w);
    } catch (e) { return (new Date().getDay() + 6) % 7; }
  } // 0 = lunes

  /* Aviso para quien mantenga la web: si datos.js cambia de horas y aquí no, se nota en la consola. */
  try {
    var h = JSON.stringify((window.RESTAURANTE || {}).horario || '');
    Object.keys(FRANJAS).forEach(function (k) {
      if (h && h.indexOf(FRANJAS[k]) < 0) console.warn('reservas-nueva.js: la franja «' + FRANJAS[k] + '» no aparece en datos.js › horario. Revisa FRANJAS.');
    });
  } catch (e) { /* sin consola */ }

  function pintar() {
    var l = idioma(), hoy = hoyIdx();
    lista.textContent = '';
    lista.setAttribute('aria-label', t(TXT.semana, l));
    SEMANA.forEach(function (d, i) {
      var li = el('li', 'rs-dia' + (d.turnos.length ? '' : ' rs-cerrado') + (i === hoy ? ' rs-hoy' : ''));
      li.dataset.dia = String(i);
      var cab = el('span', 'rs-dia-cab');
      cab.appendChild(el('span', 'rs-dia-nombre', t(d, l)));
      if (i === hoy) { cab.appendChild(el('span', 'rs-dia-hoy', t(TXT.hoy, l))); li.setAttribute('aria-current', 'date'); }
      li.appendChild(cab);
      var tur = el('span', 'rs-turnos');
      if (!d.turnos.length) tur.appendChild(el('span', 'rs-turno', t(TXT.cerrado, l)));
      d.turnos.forEach(function (k) {
        var f = el('span', 'rs-turno rs-turno-' + k);
        f.appendChild(el('span', 'rs-turno-nombre', t(TXT[k], l)));
        f.appendChild(el('span', 'rs-turno-hora', FRANJAS[k]));
        tur.appendChild(f);
      });
      li.appendChild(tur);
      lista.appendChild(li);
    });
    lista.hidden = false;
    if (caja) caja.classList.add('rs-con-semana');

    if (estado) {
      var dh = SEMANA[hoy];
      estado.textContent = '';
      if (dh.turnos.length) {
        estado.appendChild(document.createTextNode(t(TXT.abiertoHoy, l)));
        dh.turnos.forEach(function (k, n) {
          if (n) estado.appendChild(document.createTextNode(t(TXT.y, l)));
          estado.appendChild(el('strong', null, t(TXT[k], l).toLowerCase() + ' ' + FRANJAS[k]));
        });
        estado.appendChild(document.createTextNode('.'));
      } else {
        var sig = hoy; do { sig = (sig + 1) % 7; } while (!SEMANA[sig].turnos.length && sig !== hoy);
        var nombre = t(SEMANA[sig], l);
        estado.appendChild(document.createTextNode(t(TXT.cerradoHoy, l)));
        estado.appendChild(el('strong', null, l === 'es' ? nombre.toLowerCase() : nombre));
        estado.appendChild(document.createTextNode('.'));
      }
    }

    /* HUECO PARA DETALLES DE ENCANTO (Whimsy Injector): escuchar este evento en lugar de tocar este archivo.
       document.addEventListener('reservas:pintada', function (e) { e.detail.hoy … e.detail.lista … }); */
    document.dispatchEvent(new CustomEvent('reservas:pintada', { detail: { lang: l, hoy: hoy, lista: lista, semana: SEMANA, franjas: FRANJAS } }));
  }

  pintar();
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  window.ReservasNueva = { FRANJAS: FRANJAS, SEMANA: SEMANA, pintar: pintar };
})();

/* ===== 2026-12-18 · ENCANTO (propuesta del Whimsy Injector, prefijo .rz-) =====
   1) WhatsApp con el mensaje de reserva ya empezado. 2) Guiño del Camino bajo la dirección.
   Para quitarlos, borra este bloque y el bloque «ENCANTO» del final de reservas-nueva.css. */
(function () {
  'use strict';
  var raiz = document.documentElement;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function T(es, ing) { return (raiz.lang || '').slice(0, 2) === 'en' ? ing : es; }
  function alCambiarIdioma(fn) { new MutationObserver(fn).observe(raiz, { attributes: true, attributeFilter: ['lang'] }); }

  function arrancar() {
    /* 1 · WhatsApp: core.js pone https://wa.me/<número>; aquí se añade el texto (no toca enlaces que ya lo traen) */
    var enlaces = [].filter.call(document.querySelectorAll('a[href*="wa.me"]'), function (a) { return !/[?&]text=/.test(a.href); });
    enlaces.forEach(function (a) { a.dataset.rzBase = a.href; });
    function pintarWa() {
      var msg = T('Hola, De Floriana. Quería reservar mesa para … personas el día … a las … . Gracias.',
                  'Hello, De Floriana. I would like to book a table for … people on … at … . Thank you.');
      enlaces.forEach(function (a) { var b = a.dataset.rzBase; a.href = b + (b.indexOf('?') < 0 ? '?' : '&') + 'text=' + encodeURIComponent(msg); });
    }
    if (enlaces.length) { pintarWa(); alCambiarIdioma(pintarWa); }

    /* 2 · Concha del Camino bajo la dirección (los 8 km a Ponferrada son los mismos de encanto.js) */
    var dir = document.querySelector('.rs-direccion');
    if (dir && !document.querySelector('.rz-camino')) {
      var caja = document.createElement('p'); caja.className = 'rz-camino';
      dir.insertAdjacentElement('afterend', caja);
      var concha = '<svg class="rz-concha" viewBox="0 0 48 48" aria-hidden="true"><path pathLength="1" d="M24 42 6 22C6 12 14 6 24 6s18 6 18 16L24 42Z"/><path pathLength="1" d="M24 42V7M24 42 13 9M24 42 35 9"/></svg>';
      var pintarCamino = function () { caja.innerHTML = concha + '<span>' + T('Si vienes por el Camino, Ponferrada queda a unos 8 km. Buen Camino.',
                                                                    'Coming along the Way? Ponferrada is about 8 km on. Buen Camino.') + '</span>'; };
      pintarCamino(); alCambiarIdioma(pintarCamino);
      if (!quieto && 'IntersectionObserver' in window) {
        caja.classList.add('rz-traza');
        var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); caja.classList.add('rz-trazada'); } }, { threshold: .6 });
        io.observe(caja);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arrancar); else setTimeout(arrancar, 0);
})();
