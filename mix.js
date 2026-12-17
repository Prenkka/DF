/* MIX · huecos automáticos de foto + visor de imágenes.
   Cuando subas una foto a images/pendientes/ con el nombre indicado,
   aparecerá sola en su hueco sin tocar código. Si no existe, se queda
   el bloque elegante «Foto próximamente». */
(function () {
  'use strict';

  document.querySelectorAll('[data-foto]').forEach(function (fig) {
    var src = fig.getAttribute('data-foto');
    var prueba = new Image();
    prueba.onload = function () {
      var img = document.createElement('img');
      img.src = src;
      img.alt = fig.getAttribute('data-alt') || '';
      img.loading = 'lazy';
      var hueco = fig.querySelector('.esp-hueco');
      if (hueco) hueco.replaceWith(img); else fig.prepend(img);
      fig.classList.remove('esp-pendiente');
    };
    prueba.src = src;
  });

  // Visor sencillo para espacios y galería (clic para ampliar, Esc para cerrar).
  var visor = document.createElement('div');
  visor.className = 'mix-visor';
  visor.hidden = true;
  visor.innerHTML = '<button type="button" aria-label="Cerrar">×</button><img alt="">';
  document.body.appendChild(visor);
  var visorImg = visor.querySelector('img');

  function cerrar() { visor.hidden = true; visorImg.removeAttribute('src'); }
  visor.addEventListener('click', cerrar);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrar(); });
  document.addEventListener('click', function (e) {
    var img = e.target.closest('.esp-card img, .galeria .foto img, .mg-foto img, .ge-foto img');
    if (!img) return;
    visorImg.src = img.currentSrc || img.src;
    visorImg.alt = img.alt || '';
    visor.hidden = false;
  });

  // MIX · imágenes provisionales del menú Navidad 2026 (boceto generado;
  // sustituir el archivo en images/navidad/ por la foto real con el mismo
  // nombre y aparecerá sin tocar código). Se insertan junto a cada paso sin
  // alterar el contenido ni las visuales del menú, y se reinsertan si el
  // menú se vuelve a pintar (p. ej. al cambiar de idioma).
  var FOTOS_NAVIDAD = [
    ['images/navidad/navidad-paso1-pizarra.jpg?v=real1', 'Primer paso: los cuatro bocados sobre tabla de madera y hoja de plátano'],
    ['images/navidad/navidad-paso2-ravioli.jpg', 'Raviolí de puerro y perrotxicos, crema de foie y trufa'],
    ['images/navidad/navidad-paso3-rodaballo.jpg', 'Rodaballo a la brasa en pil pil de carabineros'],
    ['images/navidad/navidad-paso4-sorbete.jpg', 'Sorbete de mojito de granada, rojo y medio líquido, en copa de champán de culo estrecho'],
    ['images/navidad/navidad-paso5-brocheta.jpg', 'Brocheta de ternera y guanciale a la carbonara sobre patata pavé'],
    ['images/navidad/navidad-paso6-torrija.jpg', 'Torrija de panetone con helado de turrón de Jijona y sus natillas']
  ];
  function ponerFotosNavidad() {
    var base = window.BASE || '';
    document.querySelectorAll('.menus .mg-paso').forEach(function (paso, i) {
      if (!FOTOS_NAVIDAD[i] || paso.querySelector('.mg-foto')) return;
      var fig = document.createElement('figure');
      fig.className = 'mg-foto';
      var img = document.createElement('img');
      img.src = base + FOTOS_NAVIDAD[i][0];
      img.alt = FOTOS_NAVIDAD[i][1];
      img.loading = 'lazy';
      fig.appendChild(img);
      paso.appendChild(fig);
    });
    // 2026-12-16 · Mientras las fotos sean bocetos, una nota discreta al pie del menú lo dice.
    // Cuando estén las fotos reales, pon FOTOS_NAVIDAD_REALES = true y la nota desaparece.
    var FOTOS_NAVIDAD_REALES = false;
    var pasos = document.querySelector('.menus .mg-pasos');
    if (!FOTOS_NAVIDAD_REALES && pasos && !document.querySelector('.menus .mg-ilustrativas')) {
      var nota = document.createElement('p');
      nota.className = 'mg-ilustrativas';
      var textoNota = function () { nota.textContent = document.documentElement.lang === 'en' ? 'Illustrative images' : 'Imágenes ilustrativas'; };
      textoNota();
      new MutationObserver(textoNota).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
      pasos.parentNode.insertBefore(nota, pasos.nextSibling);
    }
  }
  document.addEventListener('DOMContentLoaded', ponerFotosNavidad);
  document.querySelectorAll('[data-degustacion]').forEach(function (caja) {
    new MutationObserver(ponerFotosNavidad).observe(caja, { childList: true });
  });

  // MIX · apertura del menú Navidad 2026: cerrado se presenta como una
  // ventana grande con forma perfecta de estrella, desplazada a la
  // izquierda y asomando desde ese lado, con parte fuera de pantalla.
  // Es literalmente una ventana:
  // las capas reales del fondo del menú (lucecitas, adornos y nieve de
  // navidad.js) se recortan con la silueta, así que dentro se ve el
  // mismo fondo que tendrá el menú abierto y fuera no hay luces. Al
  // pulsarla, la ventana se expande, el recorte se libera y se despliega
  // el menú completo, sin tocar su contenido ni sus visuales.
  // Botón real con aria-expanded; se puede cerrar de nuevo.
  function aperturaNavidad() {
    var seccion = document.getElementById('menus');
    if (!seccion || seccion.querySelector('.nav-estrella-caja')) return;
    var contenido = seccion.querySelector('.seccion-in');
    if (!contenido) return;
    contenido.id = contenido.id || 'menu-navidad-contenido';

    var caja = document.createElement('div');
    caja.className = 'nav-estrella-caja';
    caja.innerHTML =
      '<button type="button" class="nav-estrella" aria-expanded="false" ' +
      'aria-controls="' + contenido.id + '">' +
      '<svg class="nav-estrella-borde" viewBox="0 0 100 100" ' +
      'preserveAspectRatio="none" aria-hidden="true"><polygon points="' +
      '50,0 50.96,6.92 52.17,13.33 53.62,19.25 55.33,24.67 57.29,29.58 59.5,34 61.96,37.92 64.67,41.33 67.62,44.25 70.83,46.67 74.29,48.58 78,50 74.29,51.42 70.83,53.33 67.62,55.75 64.67,58.67 61.96,62.08 59.5,66 57.29,70.42 55.33,75.33 53.62,80.75 52.17,86.67 50.96,93.08 50,100 49.04,93.08 47.83,86.67 46.38,80.75 44.67,75.33 42.71,70.42 40.5,66 38.04,62.08 35.33,58.67 32.38,55.75 29.17,53.33 25.71,51.42 22,50 25.71,48.58 29.17,46.67 32.38,44.25 35.33,41.33 38.04,37.92 40.5,34 42.71,29.58 44.67,24.67 46.38,19.25 47.83,13.33 49.04,6.92' +
      '"/></svg>' +
      '<span class="nav-estrella-ventana">' +
      // Papá Noel en su trineo, en la misma silueta dorada luminosa del
      // menú (navidad.js): cruza de vez en cuando por dentro de la
      // estrella, recortado por su forma. Decorativo, no bloquea el botón.
      '<svg class="nav-estrella-santa" viewBox="0 0 220 84" aria-hidden="true">' +
      '<g fill="#ffe2a0" stroke="#ffe2a0" stroke-linecap="round" stroke-linejoin="round">' +
      // trineo y saco
      '<path stroke="none" d="M14 58h44q9 0 9 8l-1 5H24q-9 0-10-13Z"/>' +
      '<path fill="none" stroke-width="2.4" d="M8 78h58q11 0 8-9M24 71v7M52 71v7"/>' +
      '<circle stroke="none" cx="20" cy="52" r="8"/>' +
      // Papá Noel gordito, gorro con pompón y bracito con las riendas
      '<path stroke="none" d="M28 70q-8-15 1-27q7-9 16-3q10 7 7 30q-12 4-24 0Z"/>' +
      '<path stroke="none" d="M31 40q10-6 18 0q-9-13-22-12Z"/><circle stroke="none" cx="27" cy="28" r="3"/>' +
      '<path fill="none" stroke-width="4" d="M48 55q7 2 10-2"/>' +
      // riendas
      '<path fill="none" stroke-width="1" opacity=".8" d="M58 53q22 8 44 2"><animate attributeName="d" dur="1.1s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" values="M58 53q22 6 44 2;M58 53q21 13 44 2;M58 53q22 6 44 2"/></path>' +
      '<path fill="none" stroke-width="1" opacity=".8" d="M118 55q16 5 32 0"><animate attributeName="d" dur=".85s" begin="-.3s" repeatCount="indefinite" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1" values="M118 55q16 3 32 0;M118 55q15 9 32 0;M118 55q16 3 32 0"/></path>' +
      // dos renos al galope
      '<g><ellipse stroke="none" cx="122" cy="58" rx="17" ry="6.5"/>' +
      '<path fill="none" stroke-width="4" d="M133 55q7-5 11-12"/><ellipse stroke="none" cx="148" cy="41" rx="6.5" ry="3.6" transform="rotate(18 148 41)"/>' +
      '<path fill="none" stroke-width="1.6" d="M144 38q-5-7-4-13M142 32l-6-2M147 37q0-8 4-13M149 31l6-2"/>' +
      '<path fill="none" stroke-width="2.2" d="M132 62l8 7 7-3M128 63l3 10-6 4M112 62l-8 6-7-2M116 63l-2 10 6 4"/>' +
      '<path fill="none" stroke-width="1.6" d="M106 55q-6-2-7-7"/></g>' +
      '<g transform="translate(52 -4)"><ellipse stroke="none" cx="122" cy="58" rx="17" ry="6.5"/>' +
      '<path fill="none" stroke-width="4" d="M133 55q7-5 11-12"/><ellipse stroke="none" cx="148" cy="41" rx="6.5" ry="3.6" transform="rotate(18 148 41)"/>' +
      '<path fill="none" stroke-width="1.6" d="M144 38q-5-7-4-13M142 32l-6-2M147 37q0-8 4-13M149 31l6-2"/>' +
      '<path fill="none" stroke-width="2.2" d="M132 62l7 8 8-2M128 63l1 10-7 3M112 62l-9 5-6-3M116 63l-4 9 5 5"/>' +
      '<path fill="none" stroke-width="1.6" d="M106 55q-6-2-7-7"/></g>' +
      '</g></svg></span>' +
      // El texto va fuera de la ventana recortada, en el espacio libre
      // junto a la estrella, para que se lea bien.
      '<span class="nav-estrella-menu">' +
      '<span class="nav-estrella-mini-nombre"></span>' +
      '<span class="nav-estrella-mini-orn"><i></i></span>' +
      '<span class="nav-estrella-mini-toca"></span>' +
      '</span>' +
      '</button>';
    seccion.insertBefore(caja, contenido);

    var boton = caja.querySelector('.nav-estrella');
    var miniNombre = caja.querySelector('.nav-estrella-mini-nombre');
    var miniToca = caja.querySelector('.nav-estrella-mini-toca');

    var cerrar = document.createElement('button');
    cerrar.type = 'button';
    cerrar.className = 'nav-cerrar';
    cerrar.setAttribute('aria-expanded', 'true');
    cerrar.setAttribute('aria-controls', contenido.id);
    contenido.appendChild(cerrar);

    function textos() {
      var en = document.documentElement.lang === 'en';
      // Único texto visible en estado cerrado; el aria-label sí
      // describe la acción para lectores de pantalla.
      boton.setAttribute('aria-label', en
        ? 'Open the Christmas 2026 tasting menu, six courses'
        : 'Abrir el menú degustación de Navidad 2026, seis pasos');
      // Texto visible reducido a lo esencial junto a la estrella.
      miniNombre.textContent = en ? 'Christmas 2026' : 'Navidad 2026';
      miniToca.textContent = en
        ? 'Tap the star to see the menu'
        : 'Toca la estrella para ver el menú';
      cerrar.textContent = en ? 'Go to the website' : 'Ir a la web';
    }
    textos();
    new MutationObserver(textos).observe(document.documentElement,
      { attributes: true, attributeFilter: ['lang'] });

    // La ventana literal: recorta las capas del fondo real del menú
    // (luces, adornos/nieve y viajeros de navidad.js) con la silueta de
    // la estrella, en coordenadas de la sección. Con escala > 1 la
    // ventana crece desde su centro, para la animación de apertura.
    // Estrella de cuatro puntas con lados curvos hacia dentro (como las del dibujo del pueblo).
    var SILUETA = [[50, 0], [50.96, 6.92], [52.17, 13.33], [53.62, 19.25], [55.33, 24.67], [57.29, 29.58], [59.5, 34], [61.96, 37.92], [64.67, 41.33], [67.62, 44.25], [70.83, 46.67], [74.29, 48.58], [78, 50], [74.29, 51.42], [70.83, 53.33], [67.62, 55.75], [64.67, 58.67], [61.96, 62.08], [59.5, 66], [57.29, 70.42], [55.33, 75.33], [53.62, 80.75], [52.17, 86.67], [50.96, 93.08], [50, 100], [49.04, 93.08], [47.83, 86.67], [46.38, 80.75], [44.67, 75.33], [42.71, 70.42], [40.5, 66], [38.04, 62.08], [35.33, 58.67], [32.38, 55.75], [29.17, 53.33], [25.71, 51.42], [22, 50], [25.71, 48.58], [29.17, 46.67], [32.38, 44.25], [35.33, 41.33], [38.04, 37.92], [40.5, 34], [42.71, 29.58], [44.67, 24.67], [46.38, 19.25], [47.83, 13.33], [49.04, 6.92]];
    function capasFondo() {
      return seccion.querySelectorAll(
        ':scope > .luces-navidad, :scope > .adornos-navidad, ' +
        ':scope > .cielo-viajeros');
    }
    function recortarFondo(escala) {
      if (!seccion.classList.contains('nav-cerrado') || caja.hidden) return;
      var rs = seccion.getBoundingClientRect();
      var rb = boton.getBoundingClientRect();
      if (!rb.width) return;
      var cx = rb.left - rs.left + rb.width / 2;
      var cy = rb.top - rs.top + rb.height / 2;
      var k = escala || 1;
      // Silueta como trazado: la estrella grande y, mientras está cerrada (k = 1), también la
      // de Nochevieja, para que las dos dejen ver el mismo fondo real del menú.
      function silueta(r, k) {
        var ox = r.left - rs.left, oy = r.top - rs.top, mx = ox + r.width / 2, my = oy + r.height / 2;
        return 'M' + SILUETA.map(function (p) {
          var x = ox + r.width * p[0] / 100, y = oy + r.height * p[1] / 100;
          return (mx + (x - mx) * k).toFixed(1) + ' ' + (my + (y - my) * k).toFixed(1);
        }).join(' L') + ' Z';
      }
      var d = silueta(rb, k);
      var nv = k === 1 && seccion.querySelector('.cielo-nochevieja');
      if (nv) { var rn = nv.getBoundingClientRect(); if (rn.width) d += ' ' + silueta(rn, 1); }
      capasFondo().forEach(function (cv) {
        cv.style.clipPath = 'path(\'' + d + '\')';
      });
    }
    function liberarFondo() {
      capasFondo().forEach(function (cv) { cv.style.clipPath = ''; });
    }
    // El recorte sigue a la estrella si la pantalla cambia de tamaño.
    if (window.ResizeObserver) {
      new ResizeObserver(function () { recortarFondo(); }).observe(seccion);
      new ResizeObserver(function () { recortarFondo(); }).observe(boton);
    }
    window.addEventListener('resize', function () { recortarFondo(); });
    caja.recortarFondo = function () { recortarFondo(); };

    var abriendo = false;
    function mostrarMenu() {
      liberarFondo();
      seccion.classList.remove('nav-cerrado');
      contenido.hidden = false;
      caja.hidden = true;
      caja.classList.remove('nav-estrella-abriendo');
      seccion.classList.remove('nav-abriendo');
      // Reinicia la animación de expansión de la noche.
      void seccion.offsetWidth;
      seccion.classList.add('nav-abriendo');
      abriendo = false;
      // El menú se ve siempre desde arriba: se coloca el principio de la
      // sección justo bajo la cabecera (sin que el navegador salte al final).
      var cab = document.querySelector('.cabecera');
      var y = seccion.getBoundingClientRect().top + window.scrollY - (cab ? cab.offsetHeight : 0);
      window.scrollTo(0, Math.max(0, y));
      var cabeceraMenu = contenido.querySelector('.mg-nombre');
      if (cabeceraMenu) {
        cabeceraMenu.setAttribute('tabindex', '-1');
        cabeceraMenu.focus({ preventScroll: true });
      } else {
        cerrar.focus({ preventScroll: true });
      }
    }
    function abrir() {
      if (abriendo) return;
      abriendo = true;
      boton.setAttribute('aria-expanded', 'true');
      // La silueta de estrella crece y se funde con la noche del menú;
      // con movimiento reducido se abre directamente, sin animación.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        mostrarMenu();
      } else {
        caja.classList.add('nav-estrella-abriendo');
        // La ventana crece de verdad: el recorte del fondo se expande
        // con la estrella hasta fundirse con la noche del menú.
        var inicio = performance.now();
        (function crecer(ahora) {
          var q = Math.min(1, (ahora - inicio) / 620);
          recortarFondo(1 + 1.1 * (1 - Math.pow(1 - q, 3)));
          if (q < 1 && abriendo) requestAnimationFrame(crecer);
        })(inicio);
        setTimeout(mostrarMenu, 620);
      }
    }
    function cerrarMenu() {
      if (seccion.classList.contains('menu-directo')) return;   // sin estrellas, «Ir a la web» solo entra en la web
      seccion.classList.remove('nav-abriendo');
      contenido.hidden = true;
      caja.hidden = false;
      boton.setAttribute('aria-expanded', 'false');
      seccion.classList.add('nav-cerrado');
      caja.classList.remove('nav-estrella-volviendo');
      void caja.offsetWidth;
      caja.classList.add('nav-estrella-volviendo');
      boton.focus({ preventScroll: true });
      seccion.scrollIntoView({ block: 'center' });
      requestAnimationFrame(function () { recortarFondo(); });
    }
    boton.addEventListener('click', abrir);
    cerrar.addEventListener('click', cerrarMenu);

    // 2026-12-15 · A petición del usuario, de prueba: sin estrellas. Al bajar de la pantalla
    // principal ya está el menú de Navidad abierto, con el cielo, las nubes y el pueblo de fondo.
    // (Para volver a las estrellas: SIN_ESTRELLAS = false.)
    var SIN_ESTRELLAS = true;
    if (SIN_ESTRELLAS) {
      seccion.classList.add('menu-directo');
      contenido.hidden = false;
      caja.hidden = true;
      boton.setAttribute('aria-expanded', 'true');
    } else {
      contenido.hidden = true;
      seccion.classList.add('nav-cerrado');
      requestAnimationFrame(function () { recortarFondo(); });
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', aperturaNavidad);
  } else {
    aperturaNavidad();
  }
})();

/* MIX · entrada delicada de «Nuestra esencia»: la primera foto y su
   texto aparecen suavemente al llegar a pantalla, como cierre del
   fundido desde la zona oscura. Sin JS, o con movimiento reducido,
   todo se ve directamente como siempre. */
(function () {
  'use strict';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!('IntersectionObserver' in window)) return;
  var arte = document.querySelector('.menus + .lugar .lugar-arte');
  if (!arte) return;
  var texto = arte.parentElement.querySelector(':scope > div:last-child');
  arte.classList.add('mix-revela');
  if (texto) texto.classList.add('mix-revela', 'mix-revela-tarde');
  var io = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('visible');
      io.unobserve(e.target);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' });
  io.observe(arte);
  if (texto) io.observe(texto);
})();

/* 2026-12-14 · Portada de solo cielo estrellado.
   Al entrar en la web solo se ve el cielo (logo + estrella del menú de Navidad).
   Junto a la estrella está el logo DF en contorno: al tocarlo se abre la página principal
   (Nuestra esencia, platos, galería, contacto…). La clase «solo-cielo» la pone
   un pequeño script en el <head> de index.html; aquí se quita. */
(function () {
  var raiz = document.documentElement;
  if (!document.getElementById('intro') || !document.getElementById('menus')) return;
  var OCULTAS = ['lugar', 'destacados', 'galeria', 'contacto'];
  function entrar(destino, suave) {
    var estaba = raiz.classList.contains('solo-cielo');
    raiz.classList.remove('solo-cielo');
    var el = document.getElementById(destino || 'lugar');
    if (!el) return;
    if (estaba) {
      document.body.classList.add('cielo-entrando');
      setTimeout(function () { document.body.classList.remove('cielo-entrando'); }, 1400);
    }
    var cab = document.querySelector('.cabecera');
    var y = el.getBoundingClientRect().top + window.scrollY - (cab ? cab.offsetHeight : 0) + 1;
    window.scrollTo({ top: Math.max(0, y), behavior: suave === false ? 'auto' : 'smooth' });
  }
  // Enlaces del menú (#lugar, #contacto…) o llegadas con esa dirección: se abre la página.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || !raiz.classList.contains('solo-cielo')) return;
    var id = (a.getAttribute('href').split('#')[1] || '');
    if (OCULTAS.indexOf(id) < 0) return;
    e.preventDefault(); entrar(id);
    if (history.replaceState) history.replaceState(null, '', '#' + id);
  });
  window.addEventListener('hashchange', function () {
    var id = location.hash.slice(1);
    if (OCULTAS.indexOf(id) >= 0 && raiz.classList.contains('solo-cielo')) entrar(id);
  });

  // Dos copas de champán (solo contorno dorado, como la estrella) que brindan.
  // Dos copas de champán rectas, en el mismo trazo dorado que la estrella. Dentro de la
  // primera suben burbujas con los números del año nuevo, uno tras otro: 2, 0, 2, 7.
  // digitos = [[cifra, segundo de salida], ...]: las cifras se reparten entre las dos copas
  // y salen alternas (2 en la primera, 0 en la segunda, 2 en la primera, 7 en la segunda).
  var COPA = function (id, digitos) {
    var bol = 'M-10 0C-11.5 18-11 40-6.5 51C-3.8 57.5-1.6 61 0 62C1.6 61 3.8 57.5 6.5 51C11 40 11.5 18 10 0Z', extra = '';
    if (digitos) digitos.forEach(function (par, i) {
      var d = par[0], ini = par[1].toFixed(1), dx = i % 2 ? 2.5 : -2.5;
      extra += '<g class="cp-numero" opacity="0">' +
        '<animateTransform attributeName="transform" type="translate" dur="8.8s" begin="' + ini + 's" repeatCount="indefinite" calcMode="spline" ' +
        'keyTimes="0;.42;1" keySplines=".3 0 .6 1;0 0 1 1" values="' + dx + ' 0;' + (-dx) + ' -41;' + (-dx) + ' -41"/>' +
        '<animate attributeName="opacity" dur="8.8s" begin="' + ini + 's" repeatCount="indefinite" keyTimes="0;.05;.36;.44;1" values="0;1;1;0;0"/>' +
        '<circle cx="0" cy="54" r="4.3"/><text x="0" y="56" text-anchor="middle">' + d + '</text></g>';
    });
    return '<clipPath id="' + id + '"><path d="' + bol + '"/></clipPath>' +
      '<path class="cp-liquido" clip-path="url(#' + id + ')" d="M-15 12Q0 10 15 12V62H-15Z"/>' +
      '<path class="cp-superficie" d="M-10.6 12Q0 10 10.6 12"/>' +
      '<g clip-path="url(#' + id + ')"><circle class="cp-burbuja" cx="-3" cy="50" r=".9"/><circle class="cp-burbuja b2" cx="3.5" cy="44" r=".7"/>' +
      '<circle class="cp-burbuja b3" cx="-1" cy="36" r=".6"/><circle class="cp-burbuja b4" cx="5" cy="52" r=".6"/>' + extra + '</g>' +
      '<path class="cp-trazo" d="' + bol + '"/>' +
      '<path class="cp-fino" d="M0 62V129"/><path class="cp-trazo" d="M-15 132Q0 127 15 132Q0 134.5 -15 132Z"/>';
  };
  var COPAS = '<g transform="translate(24 1)">' + COPA('cpA', [['2', 0], ['2', 4.4]]) + '</g>' +
    '<g transform="translate(58 1)">' + COPA('cpB', [['0', 2.2], ['7', 6.6]]) + '</g>';


  // Estrella de Nochevieja: la misma silueta y el mismo trazo dorado que la del menú de
  // Navidad, a 0,75 de su tamaño; dentro, un cielo de estrellitas que titilan.
  var PUNTAS = '50,0 50.96,6.92 52.17,13.33 53.62,19.25 55.33,24.67 57.29,29.58 59.5,34 61.96,37.92 64.67,41.33 67.62,44.25 70.83,46.67 74.29,48.58 78,50 74.29,51.42 70.83,53.33 67.62,55.75 64.67,58.67 61.96,62.08 59.5,66 57.29,70.42 55.33,75.33 53.62,80.75 52.17,86.67 50.96,93.08 50,100 49.04,93.08 47.83,86.67 46.38,80.75 44.67,75.33 42.71,70.42 40.5,66 38.04,62.08 35.33,58.67 32.38,55.75 29.17,53.33 25.71,51.42 22,50 25.71,48.58 29.17,46.67 32.38,44.25 35.33,41.33 38.04,37.92 40.5,34 42.71,29.58 44.67,24.67 46.38,19.25 47.83,13.33 49.04,6.92';
  var ESTRELLA_NV = (function () {
    var semilla = 7, al = function () { semilla = (semilla * 9301 + 49297) % 233280; return semilla / 233280; };
    var pts = '';
    for (var i = 0; i < 70; i++) {
      var x = (4 + al() * 92).toFixed(1), y = (2 + al() * 88).toFixed(1), r = (.12 + al() * .32).toFixed(2);
      var d = (2.4 + al() * 4).toFixed(1), b = (-al() * 6).toFixed(1), o = (.25 + al() * .6).toFixed(2);
      pts += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" opacity="' + o + '"><animate attributeName="opacity" dur="' + d +
        's" begin="' + b + 's" repeatCount="indefinite" values="' + o + ';.05;' + o + '"/></circle>';
    }
    return function (id) {
      return '<defs><clipPath id="' + id + '"><polygon points="' + PUNTAS + '"/></clipPath></defs>' +
        '<g class="nv-cielo" clip-path="url(#' + id + ')">' + pts + '</g>' +
        '<polygon class="nv-borde" points="' + PUNTAS + '"/>';
    };
  })();

  // Estrella fugaz que hace de flecha hacia la web: cabeza en el mismo trazo dorado que la
  // estrella grande, apuntando a la derecha, con su estela y «www» sobre ella.
  var FUGAZ = '<defs><linearGradient id="fgEstela" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="180" y2="0">' +
    '<stop offset="0" stop-color="#f0cf86" stop-opacity="0"/><stop offset=".7" stop-color="#f0cf86" stop-opacity=".5"/>' +
    '<stop offset="1" stop-color="#ffe2a0" stop-opacity=".95"/></linearGradient>' +
    '<radialGradient id="fgHalo"><stop offset="0" stop-color="#ffe2a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffe2a0" stop-opacity="0"/></radialGradient></defs>' +
    '<g class="fg-todo" transform="rotate(12 120 60)">' +
    '<path class="fg-cuña" d="M6 60L178 53.5V66.5Z"/>' +
    '<path class="fg-linea" d="M34 49L176 55"/><path class="fg-linea" d="M24 71L176 65"/><path class="fg-linea fg-gruesa" d="M0 60H176"/>' +
    '<circle class="fg-chispa" cx="58" cy="52" r="1.3"/><circle class="fg-chispa c2" cx="96" cy="68" r="1.1"/><circle class="fg-chispa c3" cx="130" cy="51" r="1.2"/>' +
    '<circle cx="196" cy="60" r="34" fill="url(#fgHalo)"/>' +
    '<polygon class="cp-trazo fg-cabeza" points="218.0,60.0 203.0,65.1 202.8,80.9 193.3,68.2 178.2,72.9 187.4,60.0 178.2,47.1 193.3,51.8 202.8,39.1 203.0,54.9"/>' +
    '<text class="fg-www" x="104" y="42" text-anchor="middle">www</text></g>';

  // Panel de Nochevieja: baja desde arriba como un telón, negro con estrellas.
  var panelNV = null, volverA = null;
  function abrirNochevieja(origen) {
    volverA = origen;
    if (!panelNV) {
      panelNV = document.createElement('div');
      panelNV.className = 'cielo-nv-panel'; panelNV.setAttribute('role', 'dialog'); panelNV.setAttribute('aria-modal', 'true');
      var cielo = '';
      for (var i = 0; i < 140; i++) {
        var x = (Math.random() * 100).toFixed(2), y = (Math.random() * 100).toFixed(2), o = (.25 + Math.random() * .6).toFixed(2);
        cielo += (i ? ',' : '') + x + 'vw ' + y + 'vh 0 ' + (Math.random() < .15 ? '1px' : '0') + ' rgba(255,240,210,' + o + ')';
      }
      panelNV.innerHTML = '<span class="nv-estrellas" aria-hidden="true" style="box-shadow:' + cielo + '"></span>' +
        '<div class="nv-caja"><svg class="cielo-nv-estrella nv-copas" viewBox="0 0 100 100" aria-hidden="true">' + ESTRELLA_NV('nvPanel') + '</svg>' +
        '<p class="nv-sobre"></p><h2 class="nv-titulo"></h2>' +
        '<span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span>' +
        '<p class="nv-pronto"></p><button type="button" class="nv-volver"></button></div>';
      document.body.appendChild(panelNV);
      panelNV.querySelector('.nv-volver').addEventListener('click', cerrarNochevieja);
      panelNV.addEventListener('keydown', function (e) { if (e.key === 'Escape') cerrarNochevieja(); });
    }
    var en = raiz.lang === 'en';
    panelNV.setAttribute('aria-label', en ? 'New Year’s Eve menu' : 'Menú especial de Nochevieja');
    panelNV.querySelector('.nv-sobre').textContent = en ? 'Special menu' : 'Menú especial';
    panelNV.querySelector('.nv-titulo').textContent = en ? 'New Year’s Eve 2026' : 'Nochevieja 2026';
    panelNV.querySelector('.nv-pronto').textContent = en ? 'Coming soon…' : 'Próximamente…';
    panelNV.querySelector('.nv-volver').textContent = en ? 'Back' : 'Volver';
    panelNV.hidden = false; void panelNV.offsetWidth;
    panelNV.classList.add('abierto'); document.documentElement.classList.add('nv-abierto');
    setTimeout(function () { panelNV.querySelector('.nv-volver').focus({ preventScroll: true }); }, 400);
  }
  function cerrarNochevieja() {
    if (!panelNV) return;
    panelNV.classList.remove('abierto'); document.documentElement.classList.remove('nv-abierto');
    setTimeout(function () { if (!panelNV.classList.contains('abierto')) panelNV.hidden = true; }, 1200);
    if (volverA) volverA.focus({ preventScroll: true });
  }

  // Estrella fugaz hacia la web, hecha como la estela del trineo de Papá Noel: un haz de luz
  // que sube hacia la derecha y se desvanece hacia atrás, una cabeza luminosa con destello
  // en cruz, un pulso de luz que recorre la estela y chispas que se van quedando atrás.
  function estelaWeb(cv, boton) {
    if (!cv) return;
    var ctx = cv.getContext('2d'), w = 0, h = 0, chispas = [], antes = 0, foco = 0, visible = true;
    var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function medir() {
      var r = cv.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height; cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function curva(u) {   // de abajo a la izquierda a la cabeza, arriba a la derecha
      var P0 = [w * .02, h * .86], P1 = [w * .5, h * .84], P2 = [w * .86, h * .34], v = 1 - u;
      return [v * v * P0[0] + 2 * v * u * P1[0] + u * u * P2[0], v * v * P0[1] + 2 * v * u * P1[1] + u * u * P2[1]];
    }
    boton.addEventListener('mouseenter', function () { foco = 1; });
    boton.addEventListener('mouseleave', function () { foco = 0; });
    boton.addEventListener('focus', function () { foco = 1; });
    boton.addEventListener('blur', function () { foco = 0; });
    var brillo = 0;
    function pintar(ms) {
      var t = ms / 1000, dt = antes ? Math.min(.05, t - antes) : 0; antes = t;
      brillo += (foco - brillo) * Math.min(1, dt * 4);
      if (!w) medir();
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
      var s = w / 300, N = 70, pulso = (t * .45) % 1.6, p0 = curva(0);
      // estela: tramos cada vez más gruesos y luminosos hacia la cabeza
      for (var i = 1; i <= N; i++) {
        var u0 = (i - 1) / N, u1 = i / N, a = curva(u0), b2 = curva(u1);
        var onda = Math.exp(-Math.pow((u1 - pulso) * 7, 2)) * .5;
        var al = (.03 + .7 * Math.pow(u1, 2.2)) * (.85 + .15 * Math.sin(t * 9 + i)) + onda * u1 + brillo * .15 * u1;
        ctx.strokeStyle = 'rgba(255, 226, 160,' + Math.min(1, al).toFixed(3) + ')';
        ctx.lineWidth = (.4 + 3.2 * Math.pow(u1, 1.6)) * s;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
        // halo difuso alrededor del haz
        ctx.strokeStyle = 'rgba(240, 207, 134,' + (al * .12).toFixed(3) + ')';
        ctx.lineWidth = (3 + 14 * Math.pow(u1, 1.4)) * s;
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke();
      }
      // chispas que se desprenden y se quedan atrás, cayendo un poco
      var nuevas = quieto ? 0 : 2 + Math.round(brillo * 2);
      for (var k = 0; k < nuevas; k++) {
        var uu = Math.pow(Math.random(), .45), q = curva(uu);
        chispas.push({ x: q[0] + (Math.random() - .5) * 6 * s, y: q[1] + (Math.random() - .5) * 6 * s, vx: -(8 + Math.random() * 22) * s, vy: (2 + Math.random() * 10) * s,
          t0: t, vida: .7 + Math.random() * 1.1, r: (.4 + Math.random() * 1.2) * s });
      }
      chispas = chispas.filter(function (c) { return t - c.t0 < c.vida; });
      chispas.forEach(function (c) {
        var e = t - c.t0, qq = 1 - e / c.vida;
        ctx.fillStyle = 'rgba(255, 232, 170,' + (qq * .85).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(c.x + c.vx * e, c.y + c.vy * e, c.r * qq + .25, 0, 6.2832); ctx.fill();
      });
      // cabeza: núcleo, halo y destello en cruz que titila
      var H = curva(1), late = .8 + .2 * Math.sin(t * 3.1) + brillo * .3;
      var g = ctx.createRadialGradient(H[0], H[1], 0, H[0], H[1], 26 * s * late);
      g.addColorStop(0, 'rgba(255, 248, 225, .95)'); g.addColorStop(.18, 'rgba(255, 226, 160, .55)'); g.addColorStop(1, 'rgba(240, 207, 134, 0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(H[0], H[1], 26 * s * late, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = 'rgba(255, 240, 205,' + (.55 * late).toFixed(3) + ')'; ctx.lineWidth = 1.1 * s;
      var L = 22 * s * late;
      ctx.beginPath(); ctx.moveTo(H[0] - L, H[1]); ctx.lineTo(H[0] + L, H[1]); ctx.moveTo(H[0], H[1] - L * .8); ctx.lineTo(H[0], H[1] + L * .8); ctx.stroke();
      // «www» sobre la estela
      ctx.globalCompositeOperation = 'source-over';
      var m = curva(.5), m2 = curva(.56), ang = Math.atan2(m2[1] - m[1], m2[0] - m[0]);
      ctx.save(); ctx.translate(m[0], m[1]); ctx.rotate(ang);
      ctx.font = 'italic ' + Math.round(17 * s) + 'px "DejaVu Serif", Georgia, serif';
      ctx.fillStyle = 'rgba(240, 207, 134, .95)'; ctx.textAlign = 'center';
      if (ctx.letterSpacing !== undefined) ctx.letterSpacing = Math.round(5 * s) + 'px';
      ctx.shadowColor = 'rgba(255, 205, 110, .6)'; ctx.shadowBlur = 8;
      ctx.fillText('www', 0, -14 * s); ctx.restore();
      if (!quieto && visible) requestAnimationFrame(pintar);
    }
    new ResizeObserver(function () { medir(); }).observe(cv);
    new IntersectionObserver(function (e) { var era = visible; visible = e[0].isIntersecting; if (visible && !era) { antes = 0; requestAnimationFrame(pintar); } }).observe(cv);
    requestAnimationFrame(pintar);
  }

  function ponerLuna() {
    var caja = document.querySelector('#menus .nav-estrella-caja');
    if (!caja) return false;
    if (caja.querySelector('.cielo-luna')) return true;
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'cielo-luna';
    // El logo DF dibujado solo con el contorno dorado, como la estrella (sin relleno).
    // Sin logo (ya está arriba a la izquierda): solo «De Floriana · Entrar en la web».
    b.innerHTML = '<canvas class="cielo-fugaz" aria-hidden="true"></canvas>' +
      '<span class="cielo-luna-texto"><span class="cielo-luna-nombre"></span>' +
      '<span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span>' +
      '<span class="cielo-luna-toca"></span></span>';
    function textos() {
      var en = raiz.lang === 'en';
      b.setAttribute('aria-label', en ? 'Enter the De Floriana website' : 'Entrar en la web de De Floriana');
      b.querySelector('.cielo-luna-nombre').textContent = 'De Floriana';
      b.querySelector('.cielo-luna-toca').textContent = en ? 'Enter the website' : 'Entrar en la web';
    }
    textos();
    new MutationObserver(textos).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    b.addEventListener('click', function () { entrar('lugar'); });
    estelaWeb(b.querySelector('.cielo-fugaz'), b);
    // «Ir a la web» al final del menú de Navidad: lo cierra y entra en la página principal.
    var irWeb = document.querySelector('#menus .nav-cerrar');
    if (irWeb) irWeb.addEventListener('click', function () { setTimeout(function () { entrar('lugar', false); }, 30); });
    // Zona de Navidad en proporción áurea: la estrella ocupa el 61,8 % izquierdo y en el
    // 38,2 % derecho van «Felices fiestas», la llamada a la estrella y el logo para entrar.
    var col = document.createElement('div'); col.className = 'cielo-col';
    var fel = document.createElement('div'); fel.className = 'cielo-felices';
    fel.innerHTML = '<p class="cf-titulo"></p><span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span><p class="cf-sub"></p><p class="cf-deseo"></p>';
    var nav = document.createElement('button'); nav.type = 'button'; nav.className = 'cielo-navidad';
    nav.innerHTML = '<span class="nav-estrella-mini-nombre"></span><span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span><span class="nav-estrella-mini-toca"></span>';
    var estrella = caja.querySelector('.nav-estrella');
    nav.addEventListener('click', function () { if (estrella) estrella.click(); });
    nav.addEventListener('mouseenter', function () { if (estrella) estrella.classList.add('cielo-realce'); });
    nav.addEventListener('mouseleave', function () { if (estrella) estrella.classList.remove('cielo-realce'); });
    function textos2() {
      var en = raiz.lang === 'en';
      fel.querySelector('.cf-titulo').textContent = en ? 'Season\u2019s greetings' : 'Felices fiestas';
      fel.querySelector('.cf-sub').textContent = en ? 'and a happy 2027' : 'y feliz 2027';
      fel.querySelector('.cf-deseo').textContent = en
        ? 'We wish you happy holidays and look forward to making your wishes come true for one more year. De Floriana Eventos'
        : 'Os deseamos unas felices fiestas y esperamos hacer realidad vuestros deseos un año más. De Floriana Eventos';
      nav.querySelector('.nav-estrella-mini-nombre').textContent = en ? 'Christmas 2026' : 'Navidad 2026';
      nav.querySelector('.nav-estrella-mini-toca').textContent = en ? 'Tap the star to see the menu' : 'Toca la estrella para ver el menú';
      nav.setAttribute('aria-label', en ? 'Open the Christmas 2026 tasting menu' : 'Abrir el menú de Navidad 2026');
    }
    textos2();
    new MutationObserver(textos2).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    // 2026-12-16 · Pasada la fecha FIN_NAVIDAD de datos.js, la felicitación desaparece sola.
    if (new Date() >= new Date(((window.RESTAURANTE || {}).finNavidad || '2027-01-07') + 'T00:00:00')) fel.hidden = true;
    // Nochevieja: dos copas de trazo dorado brindando; al tocarlas se abre su menú (próximamente).
    var nv = document.createElement('button'); nv.type = 'button'; nv.className = 'cielo-nochevieja';
    nv.innerHTML = '<svg class="cielo-nv-estrella" viewBox="0 0 100 100" aria-hidden="true">' + ESTRELLA_NV('nvPortada') + '</svg>' +
      '<span class="cn-texto"><span class="nav-estrella-mini-nombre"></span><span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span><span class="nav-estrella-mini-toca"></span></span>';
    nv.addEventListener('click', function () { abrirNochevieja(nv); });
    // Papá Noel también cruza por dentro de la estrella de Nochevieja: el mismo dibujo que en la
    // de Navidad, recortado con su silueta, y sale poco después, como si pasara de una a otra.
    var santaN = estrella && estrella.querySelector('.nav-estrella-santa');
    if (santaN) {
      var vent = document.createElement('span'); vent.className = 'nv-ventana'; vent.setAttribute('aria-hidden', 'true');
      var copia = santaN.cloneNode(true); copia.classList.add('nv-santa'); copia.removeAttribute('style');
      vent.appendChild(copia); nv.insertBefore(vent, nv.firstChild.nextSibling);
    }
    function textos3() {
      var en = raiz.lang === 'en';
      nv.querySelector('.nav-estrella-mini-nombre').textContent = en ? 'New Year\u2019s Eve 2026' : 'Nochevieja 2026';
      nv.querySelector('.nav-estrella-mini-toca').textContent = en ? 'Tap the star' : 'Toca la estrella';
      nv.setAttribute('aria-label', en ? 'Open the New Year\u2019s Eve menu' : 'Abrir el menú especial de Nochevieja');
    }
    textos3();
    new MutationObserver(textos3).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    col.appendChild(nav); col.appendChild(nv); col.appendChild(b);
    caja.appendChild(col);
    // La felicitación va abajo del todo, justo encima del pueblo, entre las nubes.
    var secM = caja.closest('section') || caja.parentNode; secM.appendChild(fel);
    // La estrella de Nochevieja deja ver el mismo fondo que la de Navidad (recorte en mix.js › recortarFondo).
    var recortar = function () { if (caja.recortarFondo) caja.recortarFondo(); };
    requestAnimationFrame(recortar);
    if (window.ResizeObserver) new ResizeObserver(recortar).observe(nv);
    nv.addEventListener('transitionend', recortar);
    return true;
  }
  if (!ponerLuna()) {
    var mo = new MutationObserver(function () { if (ponerLuna()) mo.disconnect(); });
    mo.observe(document.getElementById('menus'), { childList: true, subtree: true });
  }
})();

/* 2026-12-14 · Papá Noel de bienvenida: nada más entrar sale en la pantalla principal,
   da un par de vueltas alrededor del logo y baja a meterse en la estrella. Es el mismo
   Papá Noel del menú de Navidad (renos al galope, trineo que se mece, riendas flexibles,
   estela y chispas), dibujado en un lienzo por encima de la página; al girar se ladea
   como en 3D en vez de ponerse boca abajo. Al llegar arranca su paseo dentro de la estrella. */
(function () {
  if (!document.getElementById('intro')) return;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var azar = function (a, b) { return a + Math.random() * (b - a); };
  // El Papá Noel del menú (navidad.js › viajeros) no sale hasta que este se haya ido.
  window.santaIntroVolando = true;
  function volar() {
    var estrella = document.querySelector('#menus .nav-estrella');
    var santa = estrella && estrella.querySelector('.nav-estrella-santa');
    var intro = document.getElementById('intro');
    if (window.scrollY > 40 || !estrella || !intro) { window.santaIntroVolando = false; return; }
    // los de dentro (estrella de Navidad y de Nochevieja) esperan a que llegue este
    document.querySelectorAll('#menus .nav-estrella-santa').forEach(function (el) { el.style.animation = 'none'; });
    var cv = document.createElement('canvas'); cv.className = 'cielo-santa-vuelo'; cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    var ctx = cv.getContext('2d'), W = 0, H = 0;
    function medir() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = innerWidth; H = innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    medir(); addEventListener('resize', medir);

    // Ruta en coordenadas de la página (así no se descoloca si se baja mientras vuela).
    // Hecha con piezas exactas y empalmadas sin quiebros: entra con una curva suave, da
    // dos vueltas y media en un círculo perfecto alrededor del logo (en sentido horario,
    // como un rizo: siempre con los pies hacia dentro, sin voltearse) y sale por abajo
    // con otra curva suave que termina en la estrella.
    var ri = intro.getBoundingClientRect(), re = estrella.getBoundingClientRect();
    var cx = W * .5, cy = ri.top + scrollY + H * .43;
    var R = Math.min(W < 700 ? W * .42 : W * .28, H * .36);
    var pts = [];
    function cubica(P0, P1, P2, P3) {
      var n = Math.max(60, Math.round(Math.hypot(P3[0] - P0[0], P3[1] - P0[1]) / 2));
      for (var i = 0; i < n; i++) {
        var t = i / n, u = 1 - t;
        pts.push([u*u*u*P0[0] + 3*u*u*t*P1[0] + 3*u*t*t*P2[0] + t*t*t*P3[0], u*u*u*P0[1] + 3*u*u*t*P1[1] + 3*u*t*t*P2[1] + t*t*t*P3[1]]);
      }
    }
    function enCirculo(th) { return [cx + R * Math.cos(th), cy - R * Math.sin(th)]; }
    function tangente(th) { return [Math.sin(th), Math.cos(th)]; }   // sentido horario en pantalla
    // con estrellas: vuelta y media (acaba abajo a la derecha); sin ellas: una sola vuelta
    var giro = re.width ? Math.PI * 3 : Math.PI * 2;
    var th0 = Math.PI * .75, th1 = th0 - giro;
    var Q0 = enCirculo(th0), t0 = tangente(th0);
    var E = [-160, cy + R * .25];
    cubica(E, [E[0] + W * .18, E[1]], [Q0[0] - t0[0] * R * .75, Q0[1] - t0[1] * R * .75], Q0);
    var pasos = Math.round(giro * R / 1.5);
    for (var i = 0; i < pasos; i++) pts.push(enCirculo(th0 + (th1 - th0) * i / pasos));
    var marca;
    if (!re.width) {
      // Sin estrellas: tras las vueltas al logo se aleja con una curva suave y sale por la derecha.
      var Qz = enCirculo(th1), tz = tangente(th1), Z = [W + 240, cy - R * 1.15], kz = W * .3;
      cubica(Qz, [Qz[0] + tz[0] * kz, Qz[1] + tz[1] * kz], [Z[0] - kz, Z[1] + R * .2], Z);
      pts.push(Z); marca = pts.length - 1;
    } else {
    // Baja a la estrella y le da una vuelta completa por fuera (círculo perfecto alrededor
    // de su centro, en el mismo sentido), y desde su lado derecho entra en ella.
    var Sc = [re.left + re.width * .5, re.top + scrollY + re.height * .526];
    // la vuelta va alrededor de la parte visible de la estrella y cabe entera en la pantalla
    var secTop = estrella.closest('section').getBoundingClientRect().top + scrollY;
    var Rs = Math.min(re.width * .56, H * .45, W < H ? W * .47 : W * .3);
    var C = [Math.min(Math.max(Sc[0], Rs + 12), W - Rs - 12), Math.min(Math.max(Sc[1], secTop + Rs + 12), secTop + H - Rs - 12)];
    if (2 * Rs + 24 > W) C[0] = W / 2;
    function enEstrella(ph) { return [C[0] + Rs * Math.cos(ph), C[1] - Rs * Math.sin(ph)]; }
    var ph0 = Math.PI / 4, ph1 = ph0 - Math.PI * 2 - Math.PI / 4;     // una vuelta y acaba en su punto derecho
    var Q1 = enCirculo(th1), t1 = tangente(th1), S0 = enEstrella(ph0), s0 = tangente(ph0);
    var k1 = Math.hypot(S0[0] - Q1[0], S0[1] - Q1[1]) * .4;
    cubica(Q1, [Q1[0] + t1[0] * k1, Q1[1] + t1[1] * k1], [S0[0] - s0[0] * k1, S0[1] - s0[1] * k1], S0);
    var pasosE = Math.round(2.25 * Math.PI * Rs / 1.5);
    for (i = 0; i < pasosE; i++) pts.push(enEstrella(ph0 + (ph1 - ph0) * i / pasosE));
    marca = pts.length;
    var S1 = enEstrella(ph1), s1 = tangente(ph1), T = Sc, k = Rs * .5;
    cubica(S1, [S1[0] + s1[0] * k, S1[1] + s1[1] * k], [T[0] + k * .9, T[1] + k * .15], T);
    pts.push(T);
    }
    var L = [0];
    for (i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    var total = L[L.length - 1], salida = L[marca];
    function punto(d) {
      var lo = 0, hi = L.length - 1;
      while (hi - lo > 1) { var m = (lo + hi) >> 1; if (L[m] < d) lo = m; else hi = m; }
      var u = (d - L[lo]) / ((L[hi] - L[lo]) || 1);
      return [pts[lo][0] + (pts[hi][0] - pts[lo][0]) * u, pts[lo][1] + (pts[hi][1] - pts[lo][1]) * u];
    }
    function sitio(d) {
      var dd = Math.max(0, Math.min(total, d)), p = punto(dd), a = punto(Math.max(0, dd - 10)), b = punto(Math.min(total, dd + 10));
      return { x: p[0], y: p[1] - scrollY, ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
    }
    // Sin volteretas: cada pieza mira siempre hacia donde va, como en el menú.
    function lado() { return 1; }
    function enMundo(p, s, lx, ly) {
      ly *= lado(p.ang);
      return [p.x + (Math.cos(p.ang) * lx - Math.sin(p.ang) * ly) * s, p.y + (Math.sin(p.ang) * lx + Math.cos(p.ang) * ly) * s];
    }
    function pieza(p, s, a, dibujo) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.ang); ctx.scale(s, s * lado(p.ang));
      ctx.globalAlpha = a; ctx.fillStyle = ctx.strokeStyle = '#ffe2a0';
      ctx.shadowColor = 'rgba(255, 205, 110, .95)'; ctx.shadowBlur = 14;
      ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      dibujo(); ctx.restore();
    }
    function reno(t, n) {
      var f = t * 8.5 + n * 1.7, by = Math.sin(f * 2) * 1.6, inc = Math.sin(f) * .06;
      ctx.translate(0, by); ctx.rotate(inc);
      ctx.beginPath(); ctx.ellipse(0, 0, 16, 6, 0, 0, 6.2832); ctx.fill();
      ctx.lineWidth = 2.1;
      function pata(hx, fase, del) {
        var gg = Math.sin(f + fase);
        var a1 = Math.PI / 2 + (del ? -.15 - .75 * gg : .15 + .7 * gg);
        var kx = hx + Math.cos(a1) * 7.5, ky = 3 + Math.sin(a1) * 7.5;
        var dobla = del ? .25 + 1.1 * Math.max(0, Math.sin(f + fase + 1.2)) : -(.25 + 1 * Math.max(0, Math.sin(f + fase - 1.2)));
        var a2 = a1 + dobla;
        ctx.beginPath(); ctx.moveTo(hx, 3); ctx.lineTo(kx, ky); ctx.lineTo(kx + Math.cos(a2) * 7.5, ky + Math.sin(a2) * 7.5); ctx.stroke();
      }
      pata(9, 0, true); pata(12, .5, true); pata(-9, 3.1, false); pata(-12, 3.6, false);
      ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(-15, -2); ctx.quadraticCurveTo(-19, -4 + Math.sin(f * 2) * 2, -21, -7 + Math.sin(f * 2) * 2); ctx.stroke();
      var cab = Math.sin(f + .8) * 1.8, hx = 21, hy = -13 + cab;
      ctx.lineWidth = 4.2; ctx.beginPath(); ctx.moveTo(10, -2); ctx.quadraticCurveTo(15, -5, hx - 2, hy + 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(hx, hy, 6, 3.3, .25 + cab * .04, 0, 6.2832); ctx.fill();
      ctx.lineWidth = 1.5; ctx.beginPath();
      ctx.moveTo(hx - 3, hy - 2); ctx.quadraticCurveTo(hx - 7, hy - 8, hx - 6, hy - 13); ctx.moveTo(hx - 5.4, hy - 8); ctx.lineTo(hx - 10, hy - 10);
      ctx.moveTo(hx - 1, hy - 3); ctx.quadraticCurveTo(hx, hy - 9, hx + 2, hy - 13); ctx.moveTo(hx + .3, hy - 8.5); ctx.lineTo(hx + 4.5, hy - 10.5);
      ctx.stroke();
    }
    function trineo(t) {
      ctx.rotate(Math.sin(t * 2.2) * .04);
      ctx.beginPath(); ctx.moveTo(-28, -12); ctx.lineTo(20, -12); ctx.quadraticCurveTo(30, -12, 30, -3); ctx.lineTo(30, 2); ctx.lineTo(-20, 2); ctx.quadraticCurveTo(-30, 2, -28, -12); ctx.fill();
      ctx.lineWidth = 2.4; ctx.beginPath();
      ctx.moveTo(-34, 10); ctx.lineTo(26, 10); ctx.quadraticCurveTo(38, 10, 35, 0);
      ctx.moveTo(-18, 2); ctx.lineTo(-18, 10); ctx.moveTo(14, 2); ctx.lineTo(14, 10); ctx.stroke();
      ctx.beginPath(); ctx.arc(-22, -18, 8.5, 0, 6.2832); ctx.fill();
      var resp = 1 + Math.sin(t * 2.6) * .03;
      ctx.save(); ctx.translate(3, -6); ctx.scale(1 / resp, resp);
      ctx.beginPath(); ctx.moveTo(-15, 0);
      ctx.bezierCurveTo(-23, -14, -13, -36, 2, -36); ctx.bezierCurveTo(17, -36, 26, -14, 18, 0);
      ctx.quadraticCurveTo(1.5, 5, -15, 0); ctx.fill();
      ctx.shadowBlur = 0; ctx.strokeStyle = 'rgba(120, 78, 28, .55)'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-18, -9); ctx.quadraticCurveTo(1.5, -5, 21, -9); ctx.stroke();
      ctx.fillStyle = 'rgba(110, 70, 25, .7)';
      ctx.beginPath(); ctx.arc(5, -25, 1.5, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(11, -25, 1.5, 0, 6.2832); ctx.fill();
      ctx.fillStyle = ctx.strokeStyle = '#ffe2a0'; ctx.shadowBlur = 14;
      var gorro = Math.sin(t * 3) * 1.8;
      ctx.beginPath(); ctx.moveTo(-9, -32); ctx.quadraticCurveTo(3, -39, 14, -32); ctx.quadraticCurveTo(2, -46, -12 + gorro, -47); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.arc(-12 + gorro, -47, 2.8, 0, 6.2832); ctx.fill();
      ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(16, -14); ctx.quadraticCurveTo(22, -11, 24, -14); ctx.stroke();
      ctx.restore();
    }

    var base = Math.max(.75, Math.min(1.5, W / 1000)), vel = Math.max(380, Math.min(720, W * .46));
    var d = 0, antes = 0, estela = [], chispas = [];
    function pintar(ms) {
      var t = ms / 1000, dt = antes ? Math.min(.05, t - antes) : 0; antes = t;
      // arranca y llega con suavidad (sin tirones): la velocidad cambia de forma continua
      var falta = total - d, suave = Math.min(1, .3 + d / 500) * (falta < 700 ? .55 + .45 * falta / 700 : 1);
      d += vel * dt * suave;
      ctx.clearRect(0, 0, W, H);
      var acaba = d >= total;
      if (!acaba) {
        var fin = Math.max(0, Math.min(1, (d - (total - 320 * base)) / (320 * base)));   // solo al final: se hace pequeño y se apaga al entrar
        var s = base * (1 - .55 * fin * fin), a = Math.min(1, d / 220) * (1 - Math.pow(fin, 3));
        var r1 = sitio(d), r2 = sitio(d - 47 * s), tr = sitio(d - 152 * s);
        var cola = enMundo(tr, s, -34, 8);
        estela.push({ x: cola[0], y: cola[1] + scrollY, t: t });
        estela = estela.filter(function (e) { return t - e.t < 1.6; });
        ctx.lineCap = 'round';
        for (var i = 1; i < estela.length; i++) {
          var e0 = estela[i - 1], e1 = estela[i], qq = 1 - (t - e1.t) / 1.6;
          ctx.strokeStyle = 'rgba(255, 226, 160,' + qq * .55 * a + ')'; ctx.lineWidth = .6 + qq * 2.2;
          ctx.beginPath(); ctx.moveTo(e0.x, e0.y - scrollY); ctx.lineTo(e1.x, e1.y - scrollY); ctx.stroke();
        }
        var mano = enMundo(tr, s, 24, -18), pecho2 = enMundo(r2, s, 12, -3), cola1 = enMundo(r1, s, -12, -3), pecho1 = enMundo(r1, s, 12, -3);
        ctx.strokeStyle = 'rgba(255, 226, 160,' + .8 * a + ')'; ctx.lineWidth = .9;
        ctx.beginPath(); ctx.moveTo(mano[0], mano[1]);
        // riendas sueltas: cuelgan y se balancean con el galope y el viento, nunca rectas
        var c1 = 6 + 3.5 * Math.sin(t * 5.3) + 1.5 * Math.sin(t * 2.1), c2 = 4.5 + 2.5 * Math.sin(t * 6.4 + 1.3);
        ctx.quadraticCurveTo((mano[0] + pecho2[0]) / 2 - Math.sin(r1.ang) * c1 * s, (mano[1] + pecho2[1]) / 2 + Math.cos(r1.ang) * c1 * s, pecho2[0], pecho2[1]);
        ctx.moveTo(pecho2[0], pecho2[1]); ctx.quadraticCurveTo((pecho2[0] + cola1[0]) / 2 - Math.sin(r1.ang) * c2 * s, (pecho2[1] + cola1[1]) / 2 + Math.cos(r1.ang) * c2 * s, pecho1[0], pecho1[1]);
        ctx.stroke();
        pieza(tr, s, a, function () { trineo(t); });
        pieza(r2, s, a, function () { reno(t, 0); });
        pieza(r1, s, a, function () { reno(t, 1); });
        for (var k2 = 0; k2 < 2; k2++) chispas.push({ x: cola[0] + azar(-4, 4), y: cola[1] + scrollY + azar(-4, 4), t0: t, vida: azar(.8, 1.6), r: azar(.6, 1.6), a: a });
      }
      chispas = chispas.filter(function (c) { return t - c.t0 < c.vida; });
      chispas.forEach(function (c) {
        var qq = 1 - (t - c.t0) / c.vida;
        ctx.fillStyle = 'rgba(255,232,170,' + qq * c.a + ')';
        ctx.beginPath(); ctx.arc(c.x, c.y - scrollY + (1 - qq) * 6, c.r * qq + .3, 0, 6.2832); ctx.fill();
      });
      if (!acaba || chispas.length) requestAnimationFrame(pintar);
      else {
        cv.remove(); removeEventListener('resize', medir);
        window.santaIntroVolando = false;
        document.querySelectorAll('#menus .nav-estrella-santa').forEach(function (el) {
          el.style.animation = 'none'; void el.offsetWidth; el.style.animation = '';
          el.style.animationDelay = el.classList.contains('nv-santa') ? '3.4s' : '0s';
        });
      }
    }
    requestAnimationFrame(pintar);
  }
  if (document.readyState === 'complete') setTimeout(volar, 1300);
  else addEventListener('load', function () { setTimeout(volar, 1300); });
})();

/* 2026-12-14 · Pantalla de bienvenida: en vez de la niebla del centro, una nebulosa de
   purpurina dorada que cruza de lado a lado (un velo muy tenue y miles de destellos
   diminutos que titilan), y un «Desliza» sobre el ratoncito de abajo. */
(function () {
  var intro = document.getElementById('intro');
  if (!intro) return;
  var raiz = document.documentElement;
  // «Desliza»
  var bajar = intro.querySelector('.bajar');
  if (bajar) {
    var pon = function () { bajar.setAttribute('data-desliza', raiz.lang === 'en' ? 'Scroll' : 'Desliza'); };
    pon(); new MutationObserver(pon).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
  }
  // Nebulosa
  var cv = document.createElement('canvas'); cv.className = 'intro-nebulosa'; cv.setAttribute('aria-hidden', 'true');
  intro.insertBefore(cv, intro.firstChild);
  intro.classList.add('con-nebulosa');
  var ctx = cv.getContext('2d'), velo = document.createElement('canvas'), W = 0, H = 0, motas = [], visible = true, pedido = 0, antes = 0;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var semilla = 7;
  function azar() { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; }
  function gauss() { return (azar() + azar() + azar() + azar() - 2) / 2; }   // aprox. normal, entre -1 y 1
  function linea(x) { return H * (.5 + .07 * Math.sin(x / W * Math.PI * 1.6 + .6) + .03 * Math.sin(x / W * Math.PI * 4.2 + 2)); }
  // Nebulosa tenue y profunda: un velo amplio casi imperceptible que ocupa buena parte de la
  // pantalla, filamentos algo más definidos a lo largo de una curva suave, y tres capas de
  // polvo de purpurina (lejana, media y cercana) que se desplazan a velocidades distintas.
  var CAPAS = [{ n: .62, r: [.25, .55], a: .42, v: 1.2 }, { n: .3, r: [.45, .9], a: .62, v: 3 }, { n: .08, r: [.8, 1.5], a: .8, v: 6.5 }];
  function crear() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = intro.clientWidth; H = intro.clientHeight;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    // El velo se calcula con precisión (en decimales) a baja resolución y se pasa a tamaño
    // real con interpolación suave y un tramado aleatorio: así no salen escalones ni cuadrícula.
    semilla = 7;
    var q = 4, w = Math.ceil(W / q) + 1, h = Math.ceil(H / q) + 1, R = new Float32Array(w * h), G = new Float32Array(w * h), B = new Float32Array(w * h);
    function nube(x, y, r, a, c, sy) {
      var cc = c.split(',').map(Number), sy2 = sy || 1, x0 = Math.max(0, Math.floor((x - r) / q)), x1 = Math.min(w - 1, Math.ceil((x + r) / q)),
        y0 = Math.max(0, Math.floor((y - r * sy2) / q)), y1 = Math.min(h - 1, Math.ceil((y + r * sy2) / q));
      for (var yy = y0; yy <= y1; yy++) for (var xx = x0; xx <= x1; xx++) {
        var dx = (xx * q - x) / r, dy = (yy * q - y) / (r * sy2), d2 = dx * dx + dy * dy;
        if (d2 >= 1) continue;
        var k = a * Math.exp(-d2 * 3.2) * (1 - d2), j = yy * w + xx;
        R[j] += cc[0] * k; G[j] += cc[1] * k; B[j] += cc[2] * k;
      }
    }
    var i, x;
    for (i = 0; i < 26; i++) { x = azar() * W; nube(x, linea(x) + gauss() * H * .3, H * (.3 + azar() * .4), .0025 + azar() * .004, '255,226,170'); }
    for (i = 0; i < 60; i++) { x = azar() * W; nube(x, linea(x) + gauss() * H * .12, H * (.08 + azar() * .16), .006 + azar() * .009, azar() < .6 ? '255,220,150' : '255,240,215', .35 + azar() * .3); }
    velo.width = W; velo.height = H;
    var v = velo.getContext('2d'), img = v.createImageData(W, H), px = img.data;
    for (var yy = 0; yy < H; yy++) {
      var fy = yy / q, iy = Math.min(h - 2, fy | 0), ty = fy - iy;
      for (var xx = 0; xx < W; xx++) {
        var fx = xx / q, ix = Math.min(w - 2, fx | 0), tx = fx - ix, j0 = iy * w + ix, j1 = j0 + w, o = (yy * W + xx) * 4, ruido = Math.random() - .5;
        var a00 = (1 - tx) * (1 - ty), a10 = tx * (1 - ty), a01 = (1 - tx) * ty, a11 = tx * ty;
        px[o] = R[j0] * a00 + R[j0 + 1] * a10 + R[j1] * a01 + R[j1 + 1] * a11 + ruido;
        px[o + 1] = G[j0] * a00 + G[j0 + 1] * a10 + G[j1] * a01 + G[j1 + 1] * a11 + ruido;
        px[o + 2] = B[j0] * a00 + B[j0 + 1] * a10 + B[j1] * a01 + B[j1 + 1] * a11 + ruido;
        px[o + 3] = 255;
      }
    }
    v.putImageData(img, 0, 0);
    motas = []; var total = Math.round(Math.min(3200, W * H / 480));
    CAPAS.forEach(function (capa, k) {
      for (var j = 0; j < total * capa.n; j++) {
        var mx = azar() * W, d = gauss() * (1.25 - k * .2);
        motas.push({ x: mx, y: linea(mx) + d * H * .36, r: capa.r[0] + azar() * (capa.r[1] - capa.r[0]), f: capa.a * (1 - Math.min(.9, Math.abs(d) * .7)),
          sp: .4 + azar() * 1.8, ph: azar() * 6.283, v: capa.v, k: k, c: azar() < .55 ? '255,222,150' : azar() < .7 ? '255,240,205' : '255,250,240' });
      }
    });
  }
  function pintar(ms) {
    var t = ms / 1000;
    if (!quieto && t - antes < 1 / 32) { pedido = requestAnimationFrame(pintar); return; }
    antes = t;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = .88 + .12 * Math.sin(t * .25);
    ctx.drawImage(velo, Math.round(Math.sin(t * .04) * W * .012), 0, W, H);
    ctx.globalAlpha = 1;
    for (var i = 0; i < motas.length; i++) {
      var m = motas[i], s = .5 + .5 * Math.sin(t * m.sp + m.ph), a = m.f * (.15 + .85 * s * s * s);
      if (a < .015) continue;
      var x = (m.x + t * m.v) % (W + 4) - 2;
      ctx.fillStyle = 'rgba(' + m.c + ',' + a.toFixed(3) + ')';
      ctx.fillRect(x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      if (m.k === 2 && s > .96) {
        var L = m.r * 4;
        ctx.fillStyle = 'rgba(' + m.c + ',' + (a * .35).toFixed(3) + ')';
        ctx.fillRect(x - L, m.y - .3, L * 2, .6); ctx.fillRect(x - .3, m.y - L, .6, L * 2);
      }
    }
    ctx.globalCompositeOperation = 'source-over';
    if (!quieto && visible) pedido = requestAnimationFrame(pintar);
  }
  crear(); pedido = requestAnimationFrame(pintar);
  var espera;
  new ResizeObserver(function () { clearTimeout(espera); espera = setTimeout(function () { crear(); cancelAnimationFrame(pedido); pedido = requestAnimationFrame(pintar); }, 150); }).observe(intro);
  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting; cancelAnimationFrame(pedido);
    if (visible) pedido = requestAnimationFrame(pintar);
  }).observe(intro);
})();

// ===== 2026-12-14 · «Felices fiestas» en el paso de la bienvenida a la zona de las estrellas =====
// Nace en la transición entre la pantalla principal y la de las estrellas, crece mientras
// se baja y, al llegar a las estrellas, estalla en confeti dorado y brillante.
(function () {
  var menus = document.getElementById('menus'), intro = document.getElementById('intro');
  if (!menus || !intro) return;
  var raiz = document.documentElement;
  // 2026-12-16 · El «Felices fiestas» que estalla no sale pasada la fecha FIN_NAVIDAD de datos.js.
  var Rf = window.RESTAURANTE || {};
  if (new Date() >= new Date((Rf.finNavidad || '2027-01-07') + 'T00:00:00')) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cartel = document.createElement('div');
  cartel.className = 'ff-vuelo'; cartel.setAttribute('aria-hidden', 'true');
  cartel.innerHTML = '<span class="ff-titulo"></span><span class="nav-estrella-mini-orn"><i></i></span><span class="ff-sub"></span>';
  document.body.appendChild(cartel);
  raiz.classList.add('ff-activo');   // el título del menú espera a que estalle (final de mix.css)
  var titulo = cartel.querySelector('.ff-titulo'), sub = cartel.querySelector('.ff-sub');
  // Título art déco: mayúsculas en Monoton (letras hechas de varias líneas paralelas), con
  // relleno dorado y un brillo que lo recorre.
  function textos() {
    var en = raiz.lang === 'en', txt = en ? 'SEASON\u2019S GREETINGS' : 'FELICES FIESTAS';
    titulo.textContent = txt;
    sub.textContent = en ? 'and a happy 2027' : 'y feliz 2027';
  }
  textos();
  new MutationObserver(textos).observe(raiz, { attributes: true, attributeFilter: ['lang'] });

  var cv = document.createElement('canvas');
  cv.className = 'ff-confeti'; cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  var ctx = cv.getContext('2d'), parts = [], animando = false, dpr = 1;
  var OROS = ['#f0cf86', '#ffe2a0', '#fff4d8', '#e7bf6a', '#c9973f', '#fffaf0'];

  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr);
  }
  medir(); window.addEventListener('resize', function () { medir(); pintar(); });

  // Muestra los píxeles del texto tal y como se ve en ese momento y crea una pieza de confeti por cada uno.
  function estallar() {
    var r = cartel.getBoundingClientRect();
    if (!r.width) return;
    var w = Math.ceil(r.width), h = Math.ceil(r.height);
    var o = document.createElement('canvas'); o.width = w; o.height = h;
    var c2 = o.getContext('2d');
    var rt = titulo.getBoundingClientRect(), rs = sub.getBoundingClientRect();
    var est = getComputedStyle(titulo), fam = getComputedStyle(sub).fontFamily;
    var escala = rt.width / (titulo.offsetWidth || 1) || 1;
    c2.fillStyle = '#fff'; c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.font = (parseFloat(est.fontSize) * escala) + 'px ' + est.fontFamily;   // 2026-12-16: la letra de la marca, no Monoton
    if ('wordSpacing' in c2) c2.wordSpacing = (parseFloat(est.wordSpacing) || 0) * escala + 'px';
    if ('letterSpacing' in c2) c2.letterSpacing = (parseFloat(est.letterSpacing) || 0) * escala + 'px';
    c2.fillText(titulo.textContent, rt.left - r.left + rt.width / 2, rt.top - r.top + rt.height / 2, rt.width);
    if ('wordSpacing' in c2) c2.wordSpacing = '0px';
    if ('letterSpacing' in c2) c2.letterSpacing = '0px';
    c2.textBaseline = 'middle';
    var es = getComputedStyle(sub);
    c2.font = '400 ' + (parseFloat(es.fontSize) * escala) + 'px ' + fam;
    c2.fillText(sub.textContent, rs.left - r.left + rs.width / 2, rs.top - r.top + rs.height / 2, rs.width);
    var datos = c2.getImageData(0, 0, w, h).data;
    var paso = Math.max(3, Math.round(Math.sqrt(w * h / 2600)));
    var cx = r.left + w / 2, cy = r.top + h / 2;
    for (var y = 0; y < h; y += paso) for (var x = 0; x < w; x += paso) {
      if (datos[(y * w + x) * 4 + 3] < 120) continue;
      var px = r.left + x, py = r.top + y, dx = px - cx, dy = py - cy, d = Math.hypot(dx, dy) || 1;
      var v = 40 + Math.random() * 220;
      parts.push({ x: px, y: py, vx: dx / d * v + (Math.random() - .5) * 120, vy: dy / d * v * .7 - 60 - Math.random() * 120,
        g: 120 + Math.random() * 160, rot: Math.random() * 6.3, vr: (Math.random() - .5) * 12,
        t: 0, vida: 1.6 + Math.random() * 1.6, l: paso * (.7 + Math.random() * .9), a: .35 + Math.random() * .45,
        col: OROS[(Math.random() * OROS.length) | 0], brillo: Math.random() < .14, fase: Math.random() * 6.3 });
    }
    if (!animando) { animando = true; cv.classList.add('activo'); ultimo = performance.now(); requestAnimationFrame(paso1); }
  }
  var ultimo = 0;
  function paso1(ahora) {
    var dt = Math.min(.05, (ahora - ultimo) / 1000); ultimo = ahora;
    parts = parts.filter(function (p) { return (p.t += dt) < p.vida; });
    parts.forEach(function (p) {
      p.vx *= Math.pow(.35, dt); p.vy = p.vy * Math.pow(.35, dt) + p.g * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
    });
    pintar();
    if (parts.length) requestAnimationFrame(paso1);
    else { animando = false; cv.classList.remove('activo'); }
  }
  function pintar() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    parts.forEach(function (p) {
      var k = p.t / p.vida, al = k < .1 ? k / .1 : 1 - Math.pow((k - .1) / .9, 1.6);
      if (p.brillo) {
        var b = .5 + .5 * Math.sin(p.fase + p.t * 14);
        ctx.globalAlpha = al * (.4 + .6 * b);
        var R = p.l * (.45 + .5 * b);
        var gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 2.2);
        gr.addColorStop(0, 'rgba(255,248,225,.95)'); gr.addColorStop(.35, 'rgba(255,226,160,.45)'); gr.addColorStop(1, 'rgba(255,226,160,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(p.x, p.y, R * 2.2, 0, 6.283); ctx.fill();
      } else {
        ctx.globalAlpha = al;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.scale(1, Math.abs(Math.cos(p.rot * 1.7)) * .8 + .2);
        ctx.fillStyle = p.col; ctx.fillRect(-p.l / 2, -p.l * p.a / 2, p.l, p.l * p.a);
        ctx.restore();
      }
    });
    ctx.globalAlpha = 1;
  }

  var roto = false, primero = true, pedido = false;
  function suave(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function actualizar() {
    pedido = false;
    var vh = innerHeight, top = menus.getBoundingClientRect().top + scrollY;
    var p = Math.max(0, Math.min(1, scrollY / Math.max(1, top)));
    var oculto = !(menus.classList.contains('nav-cerrado') || menus.classList.contains('menu-directo')) || raiz.classList.contains('nv-abierto') ||
      !raiz.classList.contains('solo-cielo') && scrollY > top + vh;
    // Sigue la línea entre las dos pantallas, sin salirse por abajo ni pasar de la mitad.
    var y = Math.max(vh * .4, Math.min(vh * .82, top - scrollY));
    var s = .62 + .6 * suave(p);
    // Y siempre en el hueco libre: por debajo del logo (y del «Desliza» si aún se ve) y por
    // encima del contenido del menú. Si el hueco se queda pequeño, se encoge; si ya no cabe, estalla.
    var vw = innerWidth, nw = cartel.offsetWidth || 1, nh = cartel.offsetHeight || 1;
    s = Math.min(s, vw * .88 / nw);
    var arriba = 8, abajo = vh - 8, bw = nw * s;
    function cruza(r) { return r.width && r.right > vw / 2 - bw / 2 && r.left < vw / 2 + bw / 2; }
    var logo = document.querySelector('.intro-marca'), baja = intro.querySelector('.bajar');
    var cont = menus.querySelector('.mg-cab + .mg-orn') || menus.querySelector('.menu-gran > *') || menus.querySelector('#menu-navidad-contenido');
    if (logo) { var rl = logo.getBoundingClientRect(); if (cruza(rl) && rl.bottom < y) arriba = Math.max(arriba, rl.bottom + 14); }
    if (baja && scrollY < 12) {
      var rb = baja.getBoundingClientRect(), bt = rb.top - 34;   // con su rótulo «Desliza» encima
      if (rb.bottom < y) arriba = Math.max(arriba, rb.bottom + 14); else abajo = Math.min(abajo, bt - 10);
    }
    if (cont) { var rc = cont.getBoundingClientRect(); abajo = Math.min(abajo, rc.top - 18); }
    var hueco = abajo - arriba;
    s = Math.max(.3, Math.min(s, hueco / nh));
    var mh = nh * s / 2;
    y = Math.max(arriba + mh, Math.min(abajo - mh, y));
    var noCabe = hueco < nh * .5;
    cartel.style.transform = 'translate(-50%, -50%) translateY(' + y.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
    if ((p >= .9 || noCabe && p > .15) && !roto) {
      roto = true;
      if (!primero && !quieto && !oculto) estallar();
      raiz.classList.add('ff-hecho');
    } else if (p < .55 && !noCabe && roto) { roto = false; raiz.classList.remove('ff-hecho'); }
    cartel.classList.toggle('ff-roto', roto || oculto);
    primero = false;
  }
  function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(actualizar); } }
  window.addEventListener('scroll', pedir, { passive: true });
  window.addEventListener('resize', pedir);
  new MutationObserver(pedir).observe(menus, { attributes: true, attributeFilter: ['class'] });
  new MutationObserver(pedir).observe(raiz, { attributes: true, attributeFilter: ['class'] });
  actualizar();
})();

// ===== 2026-12-14 · Abajo del todo de la zona de las estrellas, el pueblo navideño que mandó el cliente,
// vectorizado en dorado sobre negro (images/pueblo-navidad.svg). Antes era un dibujo propio en trazo
// dorado, sencillo y variado: sierra lejana, colinas, casas, iglesia, pinos, el árbol con estrella,
// regalos y dos guirnaldas de luces que titilan. El relleno negro tapa lo de detrás, como una silueta.
(function () {
  function poner() {
    var menus = document.getElementById('menus'), caja = menus && menus.querySelector('.nav-estrella-caja');
    if (!caja || menus.querySelector('.cielo-pueblo')) return !!caja;
    var d = document.createElement('div'); d.className = 'cielo-pueblo'; d.setAttribute('aria-hidden', 'true');
    d.innerHTML = '<img src="images/pueblo-navidad.svg" alt="" decoding="async">';
    caja.parentNode.insertBefore(d, caja.nextSibling);
    return true;
  }
  if (!poner()) {
    var n = 0, t = setInterval(function () { if (poner() || ++n > 40) clearInterval(t); }, 150);
  }
})();

// ===== 2026-12-14 · El cielo de la bienvenida sigue por la zona de las estrellas hasta el pueblo:
// la misma purpurina (velo tenue y polvo dorado en tres capas), que se va apagando al acercarse
// al horizonte, donde flotan unas nubes muy sutiles que se desplazan despacio.
(function () {
  var sec = document.getElementById('menus');
  if (!sec) return;
  var cv = document.createElement('canvas'); cv.className = 'menus-cielo'; cv.setAttribute('aria-hidden', 'true');
  sec.insertBefore(cv, sec.firstChild);
  var ctx = cv.getContext('2d'), velo = document.createElement('canvas'), nubes = document.createElement('canvas');
  var W = 0, H = 0, HOR = 0, motas = [], visible = true, pedido = 0, antes = 0, semilla = 11;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function azar() { semilla = (semilla * 16807) % 2147483647; return (semilla - 1) / 2147483646; }
  function gauss() { return (azar() + azar() + azar() + azar() - 2) / 2; }
  function suave(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
  // Capa con manchas gaussianas calculada en decimales a baja resolución y ampliada con tramado (sin cuadrícula).
  function capa(destino, w0, h0, manchas) {
    var q = 4, w = Math.ceil(w0 / q) + 1, h = Math.ceil(h0 / q) + 1, R = new Float32Array(w * h), A = new Float32Array(w * h);
    manchas.forEach(function (m) {
      var x0 = Math.max(0, Math.floor((m.x - m.r) / q)), x1 = Math.min(w - 1, Math.ceil((m.x + m.r) / q)),
        y0 = Math.max(0, Math.floor((m.y - m.r * m.sy) / q)), y1 = Math.min(h - 1, Math.ceil((m.y + m.r * m.sy) / q));
      for (var yy = y0; yy <= y1; yy++) for (var xx = x0; xx <= x1; xx++) {
        var dx = (xx * q - m.x) / m.r, dy = (yy * q - m.y) / (m.r * m.sy), d2 = dx * dx + dy * dy;
        if (d2 >= 1) continue;
        A[yy * w + xx] += m.a * Math.exp(-d2 * 3.2) * (1 - d2);
      }
    });
    destino.width = w0; destino.height = h0;
    var c = destino.getContext('2d'), img = c.createImageData(w0, h0), px = img.data;
    for (var yy = 0; yy < h0; yy++) {
      var fy = yy / q, iy = Math.min(h - 2, fy | 0), ty = fy - iy;
      for (var xx = 0; xx < w0; xx++) {
        var fx = xx / q, ix = Math.min(w - 2, fx | 0), tx = fx - ix, j0 = iy * w + ix, j1 = j0 + w, o = (yy * w0 + xx) * 4;
        var a = A[j0] * (1 - tx) * (1 - ty) + A[j0 + 1] * tx * (1 - ty) + A[j1] * (1 - tx) * ty + A[j1 + 1] * tx * ty;
        var v = a * 255 + Math.random() - .5;
        px[o] = v; px[o + 1] = v * .92; px[o + 2] = v * .8; px[o + 3] = 255;
      }
    }
    c.putImageData(img, 0, 0);
  }
  // Nubes realistas: ruido fractal (varias octavas) que se repite en horizontal para poder
  // desplazarse en bucle sin costura, concentrado alrededor de la felicitación (justo encima del
  // pueblo) y en una franja fina sobre el horizonte. Muy tenue, en blanco cálido.
  function nubesReales() {
    var q = 4, w = Math.ceil(W / q), h = Math.ceil(H / q), A = new Float32Array(w * h);
    var fel = sec.querySelector('.cielo-felices'), rs = cv.getBoundingClientRect(), ty = HOR - H * .12;
    if (fel && fel.offsetHeight) { var rf = fel.getBoundingClientRect(); ty = rf.top - rs.top + rf.height / 2; }
    var redes = [];
    for (var o = 0; o < 5; o++) {
      var nx = 6 << o, ny = Math.max(2, Math.round(nx * H / W * 1.6)), g = new Float32Array(nx * (ny + 1));
      for (var k = 0; k < g.length; k++) g[k] = azar();
      redes.push({ nx: nx, ny: ny, g: g, a: Math.pow(.52, o) });
    }
    function ruido(u, v) {
      var t = 0, n = 0;
      redes.forEach(function (r) {
        var x = u * r.nx, y = v * r.ny, ix = Math.floor(x), iy = Math.min(r.ny - 1, Math.floor(y)), fx = x - ix, fy = y - iy;
        fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
        var x0 = ix % r.nx, x1 = (ix + 1) % r.nx, g = r.g, N = r.nx;
        var a = g[iy * N + x0] * (1 - fx) + g[iy * N + x1] * fx, b = g[(iy + 1) * N + x0] * (1 - fx) + g[(iy + 1) * N + x1] * fx;
        t += r.a * (a * (1 - fy) + b * fy); n += r.a;
      });
      return t / n;
    }
    for (var yy = 0; yy < h; yy++) {
      var Y = yy * q, mT = Math.exp(-Math.pow((Y - ty) / (H * .085), 2)), mH = .7 * Math.exp(-Math.pow((Y - (HOR - H * .03)) / (H * .045), 2));
      if (mT + mH < .01) continue;
      for (var xx = 0; xx < w; xx++) {
        var X = xx * q, cx = Math.exp(-Math.pow((X - W / 2) / (W * .42), 2));
        var m = mT * (.45 + .55 * cx) + mH;
        var c = ruido(X / W, Y / H);
        c = Math.max(0, Math.min(1, (c - .42) / .4)); c = c * c * (3 - 2 * c);
        A[yy * w + xx] = c * m * .17;
      }
    }
    nubes.width = W; nubes.height = H;
    var cc = nubes.getContext('2d'), img = cc.createImageData(W, H), px = img.data;
    for (var y2 = 0; y2 < H; y2++) {
      var fy2 = y2 / q, iy2 = Math.min(h - 2, fy2 | 0), ty2 = fy2 - iy2;
      for (var x2 = 0; x2 < W; x2++) {
        var fx2 = x2 / q, ix2 = Math.min(w - 2, fx2 | 0), tx2 = fx2 - ix2, j0 = iy2 * w + ix2, j1 = j0 + w, o2 = (y2 * W + x2) * 4;
        var v = (A[j0] * (1 - tx2) * (1 - ty2) + A[j0 + 1] * tx2 * (1 - ty2) + A[j1] * (1 - tx2) * ty2 + A[j1 + 1] * tx2 * ty2) * 255 + Math.random() - .5;
        px[o2] = v; px[o2 + 1] = v * .94; px[o2 + 2] = v * .84; px[o2 + 3] = 255;
      }
    }
    cc.putImageData(img, 0, 0);
  }
  function crear() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = cv.clientWidth || sec.clientWidth; H = cv.clientHeight || sec.clientHeight;
    var pueblo = sec.querySelector('.cielo-pueblo');
    HOR = H - (pueblo ? pueblo.offsetHeight * .55 : H * .12);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    semilla = 11;
    var m = [], i;
    for (i = 0; i < 30; i++) m.push({ x: azar() * W, y: azar() * HOR * .85, r: Math.min(W, H) * (.25 + azar() * .35), sy: .6 + azar() * .5, a: .002 + azar() * .0035 });
    capa(velo, W, H, m);
    // Nubes: bandas alargadas y muy tenues sobre el horizonte, con algo de altura variable.
    nubesReales();
    motas = []; var total = Math.round(Math.min(3600, W * H / 520));
    [{ n: .62, r: [.25, .55], a: .42, v: 1.2 }, { n: .3, r: [.45, .9], a: .62, v: 3 }, { n: .08, r: [.8, 1.5], a: .8, v: 6.5 }].forEach(function (c, k) {
      for (var j = 0; j < total * c.n; j++) {
        var y = azar() * HOR;
        // Las estrellas se van apagando y dejan de aparecer al acercarse al horizonte.
        var dens = 1 - suave(HOR * .45, HOR * .95, y);
        if (azar() > dens) continue;
        motas.push({ x: azar() * W, y: y, r: c.r[0] + azar() * (c.r[1] - c.r[0]), f: c.a * (.35 + .65 * dens), sp: .4 + azar() * 1.8, ph: azar() * 6.283, v: c.v, k: k,
          c: azar() < .55 ? '255,222,150' : azar() < .7 ? '255,240,205' : '255,250,240' });
      }
    });
  }
  function pintar(ms) {
    var t = ms / 1000;
    if (!quieto && t - antes < 1 / 32) { pedido = requestAnimationFrame(pintar); return; }
    antes = t;
    ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = .88 + .12 * Math.sin(t * .25);
    ctx.drawImage(velo, 0, 0, W, H);
    ctx.globalAlpha = 1;
    for (var i = 0; i < motas.length; i++) {
      var m = motas[i], s = .5 + .5 * Math.sin(t * m.sp + m.ph), a = m.f * (.15 + .85 * s * s * s);
      if (a < .015) continue;
      var x = (m.x + t * m.v) % (W + 4) - 2;
      ctx.fillStyle = 'rgba(' + m.c + ',' + a.toFixed(3) + ')';
      ctx.fillRect(x - m.r, m.y - m.r, m.r * 2, m.r * 2);
      if (m.k === 2 && s > .96) {
        var L = m.r * 4;
        ctx.fillStyle = 'rgba(' + m.c + ',' + (a * .35).toFixed(3) + ')';
        ctx.fillRect(x - L, m.y - .3, L * 2, .6); ctx.fillRect(x - .3, m.y - L, .6, L * 2);
      }
    }
    var dx = (t * 4) % W;
    ctx.drawImage(nubes, dx, 0, W, H); ctx.drawImage(nubes, dx - W, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    if (!quieto && visible) pedido = requestAnimationFrame(pintar);
  }
  function iniciar() { crear(); cancelAnimationFrame(pedido); pedido = requestAnimationFrame(pintar); }
  setTimeout(iniciar, 60);
  var espera;
  new ResizeObserver(function () { clearTimeout(espera); espera = setTimeout(iniciar, 200); }).observe(sec);
  new IntersectionObserver(function (e) {
    visible = e[0].isIntersecting; cancelAnimationFrame(pedido);
    if (visible) pedido = requestAnimationFrame(pintar);
  }).observe(sec);
})();

// ===== 2026-12-15 · Nada tapa el contenido al bajar: el «Desliza» se apaga en cuanto se empieza a
// bajar y, en el móvil, el logo de la esquina se oculta mientras se recorre el menú (vuelve arriba).
(function () {
  var intro = document.getElementById('intro');
  if (!intro) return;
  var raiz = document.documentElement, pedido = false;
  function mirar() {
    pedido = false;
    raiz.classList.toggle('ya-bajando', scrollY > 12);
    raiz.classList.toggle('marca-fuera', raiz.classList.contains('solo-cielo') && innerHeight > innerWidth && scrollY > intro.offsetHeight * .45);
  }
  addEventListener('scroll', function () { if (!pedido) { pedido = true; requestAnimationFrame(mirar); } }, { passive: true });
  addEventListener('resize', mirar);
  new MutationObserver(mirar).observe(raiz, { attributes: true, attributeFilter: ['class'] , subtree: false });
  mirar();
})();

// ===== 2026-12-16 · Pasos del menú de Navidad al estilo de la lámina de referencia: cada foto con
// su marco dorado distinto (corona de estrellas, octógono, óvalo, art déco, filigrana, medallón),
// número al lado, texto junto a la foto, zigzag izquierda/derecha unido por una estela de purpurina,
// y en el cielo del menú nebulosas de polvo dorado, dos constelaciones y esquinas art déco.
// Colores, letra y textos: los mismos de siempre (dorado sobre negro).
(function () {
  var NS = 'http://www.w3.org/2000/svg', ORO = '#f0cf86';
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function f(n) { return Math.round(n * 100) / 100; }
  function est(cx, cy, s) {   // estrella de cuatro puntas, de lados curvos
    return 'M' + f(cx) + ' ' + f(cy - s) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(cx + s) + ' ' + f(cy) +
      'Q' + f(cx) + ' ' + f(cy) + ' ' + f(cx) + ' ' + f(cy + s) + 'Q' + f(cx) + ' ' + f(cy) + ' ' + f(cx - s) + ' ' + f(cy) +
      'Q' + f(cx) + ' ' + f(cy) + ' ' + f(cx) + ' ' + f(cy - s) + 'Z';
  }
  function anillo(n, r, g, p, cx, cy, desfase) {
    var d = '';
    for (var k = 0; k < n; k++) {
      var a = k * 2 * Math.PI / n - Math.PI / 2 + (desfase || 0);
      d += est((cx || 50) + r * Math.cos(a), (cy || 50) + r * Math.sin(a), k % 2 ? p : g);
    }
    return '<path fill="' + ORO + '" stroke="none" d="' + d + '"/>';
  }
  function oct(h) { var s = h * .4142, c = 50; return 'M' + f(c - s) + ' ' + f(c - h) + 'H' + f(c + s) + 'L' + f(c + h) + ' ' + f(c - s) + 'V' + f(c + s) + 'L' + f(c + s) + ' ' + f(c + h) + 'H' + f(c - s) + 'L' + f(c - h) + ' ' + f(c + s) + 'V' + f(c - s) + 'Z'; }
  var L = '<g fill="none" stroke="' + ORO + '" vector-effect="non-scaling-stroke" ';
  var MARCOS = [
    // 1 · círculo con doble aro y corona de estrellas
    { forma: 'circulo', vb: '0 0 100 100', svg: L + 'stroke-width="1.2"><circle cx="50" cy="50" r="42.6"/></g>' + L + 'stroke-width=".6" opacity=".8"><circle cx="50" cy="50" r="45.2"/></g>' + anillo(16, 48.4, 3.4, 1.5) },
    // 2 · octógono de doble trazo con adornos en las puntas
    { forma: 'octogono', vb: '0 0 100 100', svg: L + 'stroke-width="1.2"><path d="' + oct(42.4) + '"/></g>' + L + 'stroke-width=".6" opacity=".8"><path d="' + oct(45.6) + '"/></g>' +
      anillo(8, 49.3, 2.6, 2.6, 50, 50, Math.PI / 8) + anillo(4, 49, 1.6, 1.6) },
    // 3 · óvalo vertical con doble aro y estrella arriba y abajo
    { forma: 'ovalo', vb: '0 0 100 125', svg: L + 'stroke-width="1.2"><ellipse cx="50" cy="62.5" rx="42.6" ry="53"/></g>' + L + 'stroke-width=".6" opacity=".8"><ellipse cx="50" cy="62.5" rx="45.4" ry="55.8"/></g>' +
      '<path fill="' + ORO + '" d="' + est(50, 3.4, 4.6) + est(50, 121.6, 4.6) + est(96.6, 62.5, 2) + est(3.4, 62.5, 2) + est(81, 16, 1.4) + est(19, 109, 1.4) + '"/>' },
    // 4 · marco art déco cuadrado, doble línea y esquinas escalonadas
    { forma: 'cuadro', vb: '0 0 100 100', svg: L + 'stroke-width="1.2"><rect x="7.4" y="7.4" width="85.2" height="85.2"/></g>' + L + 'stroke-width=".6" opacity=".8"><rect x="4.4" y="4.4" width="91.2" height="91.2"/>' +
      '<path d="M1 12V1H12M3 9V3H9M88 1H99V12M91 3H97V9M99 88V99H88M97 91V97H91M12 99H1V88M9 97H3V91"/></g>' +
      '<path fill="' + ORO + '" d="' + est(50, 4.4, 2.6) + est(50, 95.6, 2.6) + est(4.4, 50, 1.8) + est(95.6, 50, 1.8) + '"/>' },
    // 5 · círculo con aro de filigrana punteada y estrellitas
    { forma: 'circulo', vb: '0 0 100 100', svg: L + 'stroke-width="1.2"><circle cx="50" cy="50" r="42.6"/></g>' + L + 'stroke-width="1.4" stroke-linecap="round" stroke-dasharray=".1 3.2" opacity=".9"><circle cx="50" cy="50" r="45.4"/></g>' +
      L + 'stroke-width=".5" opacity=".6"><circle cx="50" cy="50" r="47.6"/></g>' + anillo(8, 48.6, 3.2, 3.2, 50, 50, Math.PI / 8) },
    // 6 · medallón: doble aro con cuatro estrellas grandes y cuatro pequeñas
    { forma: 'circulo', vb: '0 0 100 100', svg: L + 'stroke-width="1.2"><circle cx="50" cy="50" r="42.6"/></g>' + L + 'stroke-width=".6" opacity=".8"><circle cx="50" cy="50" r="46"/></g>' +
      anillo(8, 46, 5.4, 2.2) + anillo(24, 46, .7, .7, 50, 50, Math.PI / 24) }
  ];

  function marcar() {
    var pasos = document.querySelectorAll('#menus .mg-paso');
    pasos.forEach(function (paso, i) {
      var fig = paso.querySelector('.mg-foto');
      if (!fig || fig.querySelector('.mg-marco')) return;
      var m = MARCOS[0];   // el mismo marco (corona de estrellas) en todos los platos
      fig.classList.add('con-marco', 'marco-' + m.forma);
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'mg-marco'); svg.setAttribute('viewBox', m.vb); svg.setAttribute('aria-hidden', 'true');
      svg.innerHTML = m.svg;
      fig.appendChild(svg);
    });
    var gran = document.querySelector('#menus .menu-gran');
    if (gran && !gran.querySelector('.mg-cielo-deco')) gran.insertBefore(cielo(), gran.firstChild);
    var cont = document.querySelector('#menus .mg-pasos');
    if (cont && !cont.querySelector('.mg-estela')) {
      var e = document.createElementNS(NS, 'svg');
      e.setAttribute('class', 'mg-estela'); e.setAttribute('aria-hidden', 'true');
      cont.appendChild(e);   // al final, para no alterar el orden (nth-child) de los pasos
      if (window.ResizeObserver) new ResizeObserver(pedirEstela).observe(cont);
      cont.querySelectorAll('img').forEach(function (im) { im.addEventListener('load', pedirEstela); });
    }
    pedirEstela();
  }

  // ---- estela de purpurina que une las fotos ----
  var pedida = false;
  function pedirEstela() { if (!pedida) { pedida = true; requestAnimationFrame(estela); } }
  function azar(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function estela() {
    pedida = false;
    var cont = document.querySelector('#menus .mg-pasos'), svg = cont && cont.querySelector('.mg-estela');
    if (!svg) return;
    var base = cont.getBoundingClientRect(), W = cont.clientWidth, H = cont.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var fotos = [].map.call(cont.querySelectorAll('.mg-foto img'), function (im) {
      var r = im.getBoundingClientRect();
      return { x: r.left - base.left + r.width / 2, top: r.top - base.top, bot: r.bottom - base.top, w: r.width };
    });
    var d = '', movil = innerWidth <= 700;
    for (var i = 0; i + 1 < fotos.length; i++) {
      var a = fotos[i], b = fotos[i + 1];
      // Zigzag: sale del marco de una foto en diagonal hacia la siguiente y entra por arriba en ella.
      var lado = b.x > a.x ? 1 : -1, R = a.w * .62, cy = (a.top + a.bot) / 2;
      var sx = a.x + lado * R * .72, sy = cy + R * .72, ex = b.x, ey = (b.top + b.bot) / 2 - b.w * .62;
      if (movil) {   // en el móvil gira enseguida hacia la columna de la foto siguiente, por fuera del texto
        d += 'M' + f(sx) + ' ' + f(sy) + 'Q' + f(ex) + ' ' + f(sy) + ' ' + f(ex) + ' ' + f(sy + 70) + 'L' + f(ex) + ' ' + f(ey);
      } else {
        sx = a.x + lado * R * .4; sy = cy + R * .92;   // sale por abajo del marco, por debajo del texto
        d += 'M' + f(sx) + ' ' + f(sy) + 'C' + f(sx + lado * 25) + ' ' + f(sy + 110) + ' ' + f(ex - lado * 40) + ' ' + f(ey - 90) + ' ' + f(ex) + ' ' + f(ey);
      }
    }
    var h = '<defs><filter id="estelaBrillo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter></defs>' +
      '<path class="es-halo" d="' + d + '" filter="url(#estelaBrillo)"/>' +
      '<path class="es-hilo" d="' + d + '"/>' +
      '<path class="es-polvo" d="' + d + '"/>' +
      '<path class="es-polvo es-polvo2" d="' + d + '"/>';
    svg.innerHTML = h;
    // chispas que titilan repartidas a lo largo de la estela
    var camino = svg.querySelector('.es-hilo'), largo = camino.getTotalLength ? camino.getTotalLength() : 0, rnd = azar(7), chispas = '';
    var n = Math.min(160, Math.round(largo / 22));
    for (var k = 0; k < n; k++) {
      var p = camino.getPointAtLength(rnd() * largo), dx = (rnd() - .5) * (movil ? 10 : 26), dyy = (rnd() - .5) * (movil ? 10 : 26);
      var r = rnd() < .12 ? 2.6 + rnd() * 2.2 : .5 + rnd() * 1.1;
      var st = 'animation-delay:-' + f(rnd() * 4) + 's;animation-duration:' + f(2.2 + rnd() * 2.6) + 's';
      chispas += r > 2.5 ? '<path class="es-chispa" style="' + st + '" d="' + est(p.x + dx * .5, p.y + dyy * .5, r) + '"/>'
        : '<circle class="es-chispa" style="' + st + '" cx="' + f(p.x + dx) + '" cy="' + f(p.y + dyy) + '" r="' + f(r) + '"/>';
    }
    svg.insertAdjacentHTML('beforeend', chispas);
  }

  // ---- esquinas art déco (las nebulosas y constelaciones se quitaron el 2026-12-16) ----
  function cielo() {
    var c = document.createElement('div');
    c.className = 'mg-cielo-deco'; c.setAttribute('aria-hidden', 'true');
    // (las esquinas art déco se quitaron el 2026-12-16: la capa queda vacía por si se quiere decorar más adelante)
    return c;
  }

  function arrancar() { setTimeout(marcar, 60); }
  document.addEventListener('DOMContentLoaded', function () {
    arrancar();
    document.querySelectorAll('[data-degustacion]').forEach(function (caja) { new MutationObserver(arrancar).observe(caja, { childList: true }); });
  });
  addEventListener('load', pedirEstela);
  addEventListener('resize', pedirEstela);
  if (document.readyState !== 'loading') arrancar();
})();

// ===== 2026-12-16 · Fotos-estrella del menú degustación de Navidad (ver el mismo bloque al final de mix.css).
// Cada foto se ve como una estrella brillante; con el ratón se abre al pasar por encima (clic: visor).
// En el móvil, el primer toque abre la estrella y el segundo amplía la foto. Teclado: Tab la abre,
// Intro amplía, Esc cierra. No toca el aviso «Imágenes ilustrativas» ni el visor.
(function () {
  var NS = 'http://www.w3.org/2000/svg', ultimoPuntero = 'mouse', n = 0, y0 = scrollY;
  document.documentElement.classList.add('js-estrellas');
  function f(x) { return Math.round(x * 100) / 100; }
  function est(cx, cy, s, g) {   // estrella de cuatro puntas, lados curvos (g = grosor de la cintura)
    return 'M' + cx + ' ' + f(cy - s) + 'Q' + f(cx + g) + ' ' + f(cy - g) + ' ' + f(cx + s) + ' ' + cy +
      'Q' + f(cx + g) + ' ' + f(cy + g) + ' ' + cx + ' ' + f(cy + s) + 'Q' + f(cx - g) + ' ' + f(cy + g) + ' ' + f(cx - s) + ' ' + cy +
      'Q' + f(cx - g) + ' ' + f(cy - g) + ' ' + cx + ' ' + f(cy - s) + 'Z';
  }
  function aguja(l, w, giro) {   // dos rayos finos en cruz, como agujas de luz
    return '<path transform="rotate(' + giro + ' 50 50)" d="M50 ' + (50 - l) + 'L' + (50 + w) + ' 50L50 ' + (50 + l) + 'L' + (50 - w) + ' 50Z' +
      'M' + (50 - l) + ' 50L50 ' + (50 - w) + 'L' + (50 + l) + ' 50L50 ' + (50 + w) + 'Z"/>';
  }
  function astro() {
    var id = 'as' + (n++), s = document.createElement('span');
    s.className = 'mg-astro'; s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg xmlns="' + NS + '" viewBox="0 0 100 100"><defs>' +
      '<radialGradient id="' + id + 'h"><stop offset="0" stop-color="#ffe9bb" stop-opacity=".55"/><stop offset=".25" stop-color="#f0cf86" stop-opacity=".22"/>' +
      '<stop offset=".6" stop-color="#e3c07c" stop-opacity=".06"/><stop offset="1" stop-color="#e3c07c" stop-opacity="0"/></radialGradient>' +
      '<radialGradient id="' + id + 'n"><stop offset="0" stop-color="#fffdf6"/><stop offset=".45" stop-color="#fff4d6"/><stop offset="1" stop-color="#ffe9bb" stop-opacity="0"/></radialGradient>' +
      '<filter id="' + id + 'b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.8"/></filter></defs>' +
      '<circle cx="50" cy="50" r="50" fill="url(#' + id + 'h)"/>' +
      '<g class="as-rayo2" fill="#ffe9bb" opacity=".85">' + aguja(22, 1.1, 45) + '</g>' +
      '<g fill="#f0cf86" filter="url(#' + id + 'b)">' + aguja(47, 3.2, 0) + '</g>' +
      '<g fill="#fffaf0">' + aguja(45, 1.5, 0) + '</g>' +
      '<circle cx="50" cy="50" r="15" fill="url(#' + id + 'n)"/><circle cx="50" cy="50" r="2.8" fill="#fff"/></svg>';
    return s;
  }
  function preparar() {
    document.querySelectorAll('#menus .mg-foto').forEach(function (fig) {
      if (fig.querySelector('.mg-astro')) return;
      var img = fig.querySelector('img');
      fig.appendChild(astro());
      fig.style.setProperty('--dur', (2.8 + Math.random() * 1.8).toFixed(2) + 's');
      fig.style.setProperty('--del', '-' + (Math.random() * 3).toFixed(2) + 's');
      fig.tabIndex = 0;
      fig.setAttribute('role', 'button');
      fig.setAttribute('aria-label', 'Ver foto: ' + (img && img.alt || 'plato'));
      // con el ratón se abre al pasar por encima (además del :hover del CSS) y se cierra al salir
      fig.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { cerrarTodas(fig); fig.classList.add('abierta'); } });
      fig.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') fig.classList.remove('abierta'); });
    });
  }
  function cerrarTodas(salvo) {
    document.querySelectorAll('#menus .mg-foto.abierta').forEach(function (x) { if (x !== salvo) x.classList.remove('abierta'); });
  }
  document.addEventListener('pointerdown', function (e) { ultimoPuntero = e.pointerType || 'mouse'; }, true);
  document.addEventListener('click', function (e) {
    var fig = e.target.closest && e.target.closest('#menus .mg-foto');
    if (!fig) { if (!e.target.closest || !e.target.closest('.mix-visor')) cerrarTodas(); return; }
    if (ultimoPuntero !== 'mouse' && !fig.classList.contains('abierta')) {   // primer toque: abre la estrella
      e.preventDefault(); e.stopPropagation();
      cerrarTodas(fig); fig.classList.add('abierta'); y0 = scrollY;
    }
    // si no, el clic sigue y el visor de mix.js amplía la foto
  }, true);
  document.addEventListener('keydown', function (e) {
    var fig = e.target.closest && e.target.closest('#menus .mg-foto');
    if (e.key === 'Escape') { cerrarTodas(); if (fig) fig.blur(); return; }
    if (fig && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault(); ultimoPuntero = 'mouse';
      var img = fig.querySelector('img'); if (img) img.click();
    }
  });
  addEventListener('scroll', function () { if (Math.abs(scrollY - y0) > 80) { y0 = scrollY; cerrarTodas(); } }, { passive: true });
  function arrancar() { setTimeout(preparar, 80); }
  document.addEventListener('DOMContentLoaded', function () {
    arrancar();
    document.querySelectorAll('[data-degustacion]').forEach(function (caja) { new MutationObserver(arrancar).observe(caja, { childList: true }); });
  });
  if (document.readyState !== 'loading') arrancar();
})();

// ===== 2026-12-16 · Constelación entre los pasos del menú de Navidad (ver el mismo bloque al final de mix.css).
// Rectas de centro a centro (I→VI), rama III–V y cola tras el VI, estrellitas menores, máscara para no
// cruzar el texto, dibujo progresivo al bajar y tramos iluminados al abrir una foto.
(function () {
  var NS = 'http://www.w3.org/2000/svg', quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var pedida = false, vistos = {}, io = null;
  function f(n) { return Math.round(n * 10) / 10; }
  function azar(s) { return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
  function pedir() { if (!pedida) { pedida = true; requestAnimationFrame(dibujar); } }
  function dibujar() {
    pedida = false;
    var cont = document.querySelector('#menus .mg-pasos');
    if (!cont) return;
    var svg = cont.querySelector('.mg-cons');
    if (!svg) {
      svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'mg-cons'); svg.setAttribute('aria-hidden', 'true');
      cont.appendChild(svg);
      if (window.ResizeObserver) new ResizeObserver(pedir).observe(cont);
      cont.querySelectorAll('img').forEach(function (im) { im.addEventListener('load', pedir); });
      new MutationObserver(function (ms) {
        if (ms.some(function (m) { return m.target.classList && m.target.classList.contains('mg-foto'); })) iluminar();
      }).observe(cont, { subtree: true, attributes: true, attributeFilter: ['class'] });
      cont.addEventListener('pointerover', iluminar); cont.addEventListener('pointerout', function () { setTimeout(iluminar, 0); });
      cont.addEventListener('focusin', iluminar); cont.addEventListener('focusout', function () { setTimeout(iluminar, 0); });
    }
    var base = cont.getBoundingClientRect(), W = cont.clientWidth, H = cont.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    var pasos = [].slice.call(cont.querySelectorAll('.mg-paso'));
    var c = pasos.map(function (p) {
      var im = p.querySelector('.mg-foto img'); if (!im) return null;
      var r = im.getBoundingClientRect();
      return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2, w: r.width };
    });
    if (c.some(function (x) { return !x; }) || c.length < 2) return;
    // huecos del texto: la máscara tapa las líneas por detrás de los nombres y los platos
    var tapa = '';
    pasos.forEach(function (p) {
      p.querySelectorAll('.mg-paso-t, .mg-platos').forEach(function (t) {
        var r = t.getBoundingClientRect(), m = 10;
        tapa += '<rect x="' + f(r.left - base.left - m) + '" y="' + f(r.top - base.top - m) + '" width="' + f(r.width + 2 * m) + '" height="' + f(r.height + 2 * m) + '" rx="8" fill="#000"/>';
      });
    });
    // ---- 2026-12-16 (tarde) · Trazado de carta celeste clásica: rectas finas que paran justo antes de cada
    // estrella, nodos de estrellas menores en las puntas de la figura (cola de dos estrellas tras el VI) y
    // una rama III–V que cierra el cuerpo. Sin purpurina ni brillo: línea de atlas.
    var n = c.length, ult = c[n - 1], rnd = azar(11);
    var textos = [].map.call(cont.querySelectorAll('.mg-paso-t, .mg-platos'), function (t) { return t.getBoundingClientRect(); });
    var nota = document.querySelector('#menus .mg-ilustrativas');   // la cola no pisa «Imágenes ilustrativas»
    if (nota) { var rn = nota.getBoundingClientRect(); textos.push({ left: base.left + W / 2 - 160, right: base.left + W / 2 + 160, top: rn.top - 20, bottom: rn.bottom + 60 }); }
    function libre(x, y, fila) {
      var m = fila ? 6 : 12;
      if (x < 6 || x > W - 6 || y < 6 || y > H + 120) return false;
      if (c.some(function (p) { return Math.hypot(p.x - x, p.y - y) < p.w * (fila ? .6 : .8); })) return false;
      return !textos.some(function (r) { var X = x + base.left, Y = y + base.top; return X > r.left - m && X < r.right + m && Y > r.top - m && Y < r.bottom + m; });
    }
    // nodos: las seis estrellas de los pasos y las estrellas menores de la figura
    var nodos = c.map(function (p, i) { return { x: p.x, y: p.y, g: p.w * .17, k: i }; });
    function nodo(x, y, k, mag) { if (!libre(x, y)) return -1; nodos.push({ x: x, y: y, g: 5, k: k, menor: mag }); return nodos.length - 1; }
    var lado = ult.x > W / 2 ? -1 : 1;
    var c1 = nodo(ult.x + lado * ult.w * .8, ult.y + ult.w * .45, n - 1, 2.1);
    var c2 = c1 < 0 ? -1 : nodo(nodos[c1].x + lado * ult.w * .75, nodos[c1].y + ult.w * .08, n - 1, 1.5);
    var tramos = [];
    for (var i = 0; i + 1 < n; i++) tramos.push([i, i + 1, false]);
    if (n >= 5) tramos.push([2, 4, true]);
    if (c1 >= 0) tramos.push([n - 1, c1, true]);
    if (c2 >= 0) tramos.push([c1, c2, true]);
    var h = '<defs><mask id="consMascara" maskUnits="userSpaceOnUse" x="-50" y="-50" width="' + (W + 100) + '" height="' + (H + 200) + '">' +
      '<rect x="-50" y="-50" width="' + (W + 100) + '" height="' + (H + 200) + '" fill="#fff"/>' + tapa + '</mask></defs><g mask="url(#consMascara)">';
    function linea(ia, ib, rama) {
      var a = nodos[ia], b = nodos[ib], dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
      if (L < a.g + b.g + 24) return '';
      var k = rama && ib < n ? ib : a.k;
      return '<line class="cl' + (rama ? ' rama' : '') + '" pathLength="1" data-a="' + (ia < n ? ia : -1) + '" data-b="' + (ib < n ? ib : (a.k === n - 1 ? -1 : -1)) + '" data-k="' + k + '" ' +
        'x1="' + f(a.x + ux * a.g) + '" y1="' + f(a.y + uy * a.g) + '" x2="' + f(b.x - ux * b.g) + '" y2="' + f(b.y - uy * b.g) + '"/>';
    }
    var movil = innerWidth <= 700, puntos = [];
    if (!movil) {
      tramos.forEach(function (t) { h += linea(t[0], t[1], t[2]); });
    } else {
      // móvil: sin líneas cortadas por el texto; la figura se sugiere con estrellitas en fila
      tramos.forEach(function (t) {
        var a = nodos[t[0]], b = nodos[t[1]], aw = c[t[0]] ? c[t[0]].w : 0, bw = c[t[1]] ? c[t[1]].w : 0,
          L = Math.hypot(b.x - a.x, b.y - a.y), paso = t[2] ? 26 : 17;
        for (var d = aw * .62 + 6; d < L - (bw * .62 + 6); d += paso) puntos.push({ x: a.x + (b.x - a.x) * d / L, y: a.y + (b.y - a.y) * d / L, k: a.k, rama: t[2] });
      });
    }
    h += '</g>';
    // estrellas menores: los nodos de la figura y unas pocas sueltas de campo, nunca sobre el texto
    var menores = nodos.filter(function (p) { return p.menor; }).map(function (p, i) { return { x: p.x, y: p.y, r: p.menor, k: p.k, cruz: i === 0, nodo: true }; });
    var base0 = menores.length;
    for (var k = 0, intentos = 0; menores.length < base0 + 5 && intentos < 200; intentos++) {
      var t = tramos[k % tramos.length], a = nodos[t[0]], b = nodos[t[1]], s = .3 + rnd() * .4;
      var px = a.x + (b.x - a.x) * s, py = a.y + (b.y - a.y) * s, L = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      var ld = rnd() < .5 ? -1 : 1, dist = 26 + rnd() * 40;
      px += ld * dist * -(b.y - a.y) / L; py += ld * dist * (b.x - a.x) / L;
      if (libre(px, py)) { menores.push({ x: px, y: py, r: .7 + rnd() * .8, k: a.k }); k++; }
      else if (intentos % 6 === 5) k++;
    }
    puntos.forEach(function (p) {
      if (!libre(p.x, p.y, true)) return;
      h += '<circle class="menor punto' + (p.rama ? ' rama' : '') + '" data-k="' + p.k + '" style="--t:' + f(3 + rnd() * 4) + 's;--r:-' + f(rnd() * 4) + 's" cx="' + f(p.x) + '" cy="' + f(p.y) + '" r="' + (p.rama ? 1.1 : 1.6) + '"/>';
    });
    menores.forEach(function (m) {
      var st = 'style="--t:' + f(3 + rnd() * 4) + 's;--r:-' + f(rnd() * 4) + 's"', cls = 'menor' + (m.nodo ? ' nodo' : '');
      h += '<circle class="' + cls + '" data-k="' + m.k + '" ' + st + ' cx="' + f(m.x) + '" cy="' + f(m.y) + '" r="' + f(m.r) + '"/>';
      if (m.cruz) h += '<path class="' + cls + '" data-k="' + m.k + '" ' + st + ' d="M' + f(m.x) + ' ' + f(m.y - 5) + 'L' + f(m.x + .5) + ' ' + f(m.y) + 'L' + f(m.x) + ' ' + f(m.y + 5) + 'L' + f(m.x - .5) + ' ' + f(m.y) + 'ZM' + f(m.x - 5) + ' ' + f(m.y) + 'L' + f(m.x) + ' ' + f(m.y - .5) + 'L' + f(m.x + 5) + ' ' + f(m.y) + 'L' + f(m.x) + ' ' + f(m.y + .5) + 'Z"/>';
    });
    svg.innerHTML = h;
    // dibujo progresivo: cada tramo se traza cuando su estrella de salida entra en pantalla
    if (io) io.disconnect();
    function trazar(i) {
      vistos[i] = true;
      svg.querySelectorAll('[data-k="' + i + '"]').forEach(function (el, j) {
        el.style.setProperty('--d', (el.classList.contains('cl') && !el.classList.contains('rama') ? 0 : .9 + j * .1) + 's');
        el.classList.add('trazado');
      });
    }
    if (quieto || !window.IntersectionObserver) { pasos.forEach(function (p, i) { trazar(i); }); }
    else {
      Object.keys(vistos).forEach(function (i) { svg.querySelectorAll('[data-k="' + i + '"]').forEach(function (el) { el.classList.add('trazado'); el.style.setProperty('--d', '0s'); }); });
      io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { var i = pasos.indexOf(e.target); if (i >= 0 && !vistos[i]) trazar(i); } });
      }, { threshold: .35 });
      pasos.forEach(function (p) { io.observe(p); });
    }
    iluminar();
  }
  // al abrir una foto se iluminan los tramos que tocan su estrella, y un destello los recorre una vez
  var antes = '';
  function iluminar() {
    var cont = document.querySelector('#menus .mg-pasos'), svg = cont && cont.querySelector('.mg-cons');
    if (!svg) return;
    var pasos = [].slice.call(cont.querySelectorAll('.mg-paso')), abiertos = [];
    pasos.forEach(function (p, i) { var fg = p.querySelector('.mg-foto'); if (fg && (fg.matches('.abierta, :hover, :focus-visible'))) abiertos.push(i); });
    var clave = abiertos.join(',');
    svg.querySelectorAll('.cl').forEach(function (l) {
      var on = abiertos.indexOf(+l.getAttribute('data-a')) >= 0 || abiertos.indexOf(+l.getAttribute('data-b')) >= 0;
      l.classList.toggle('vivo', on);
    });
    if (clave === antes) return;
    antes = clave;
    svg.querySelectorAll('.destello').forEach(function (d) { d.remove(); });
    if (quieto) return;
    svg.querySelectorAll('.cl.vivo').forEach(function (l) {
      var a = abiertos.indexOf(+l.getAttribute('data-a')) >= 0, x1 = +l.getAttribute(a ? 'x1' : 'x2'), y1 = +l.getAttribute(a ? 'y1' : 'y2'),
        x2 = +l.getAttribute(a ? 'x2' : 'x1'), y2 = +l.getAttribute(a ? 'y2' : 'y1');
      var d = document.createElementNS(NS, 'circle'); d.setAttribute('class', 'destello'); d.setAttribute('r', '2');
      d.setAttribute('cx', x1); d.setAttribute('cy', y1); svg.appendChild(d);
      if (d.animate) d.animate([{ cx: x1, cy: y1, opacity: 0 }, { opacity: 1, offset: .15 }, { cx: x2, cy: y2, opacity: 0 }], { duration: 700, easing: 'ease-in-out', fill: 'forwards' })
        .onfinish = function () { d.remove(); };
      else d.remove();
    });
  }
  function arrancar() { setTimeout(pedir, 150); }
  document.addEventListener('DOMContentLoaded', function () {
    arrancar();
    document.querySelectorAll('[data-degustacion]').forEach(function (caja) { new MutationObserver(arrancar).observe(caja, { childList: true }); });
  });
  addEventListener('load', pedir);
  addEventListener('resize', pedir);
  if (document.readyState !== 'loading') arrancar();
})();
