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
    ['images/navidad/navidad-paso1-pizarra.jpg', 'Primer paso: los cuatro bocados en pequeñas raciones sobre pizarra natural'],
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
      '50,0 61.8,34.5 97.6,35.3 68.9,56.5 79.4,90.5 50,70 20.6,90.5 31.1,56.5 ' +
      '2.4,35.3 38.2,34.5"/></svg>' +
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
    var SILUETA = [[50, 0], [61.8, 34.5], [97.6, 35.3], [68.9, 56.5], [79.4, 90.5],
      [50, 70], [20.6, 90.5], [31.1, 56.5], [2.4, 35.3], [38.2, 34.5]];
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
      var puntos = SILUETA.map(function (p) {
        var x = rb.left - rs.left + rb.width * p[0] / 100;
        var y = rb.top - rs.top + rb.height * p[1] / 100;
        return (cx + (x - cx) * k).toFixed(1) + 'px ' +
          (cy + (y - cy) * k).toFixed(1) + 'px';
      }).join(', ');
      capasFondo().forEach(function (cv) {
        cv.style.clipPath = 'polygon(' + puntos + ')';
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

    // Estado inicial: cerrado, con la ventana-estrella y, a través de
    // ella, el fondo real del menú.
    contenido.hidden = true;
    seccion.classList.add('nav-cerrado');
    requestAnimationFrame(function () { recortarFondo(); });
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
        '<div class="nv-caja"><svg class="cielo-copas nv-copas" viewBox="0 0 80 136" aria-hidden="true">' + COPAS.replace(/cp([AB])/g, 'nv$1') + '</svg>' +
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
    fel.innerHTML = '<p class="cf-titulo"></p><span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span><p class="cf-sub"></p>';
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
      nav.querySelector('.nav-estrella-mini-nombre').textContent = en ? 'Christmas 2026' : 'Navidad 2026';
      nav.querySelector('.nav-estrella-mini-toca').textContent = en ? 'Tap the star to see the menu' : 'Toca la estrella para ver el menú';
      nav.setAttribute('aria-label', en ? 'Open the Christmas 2026 tasting menu' : 'Abrir el menú de Navidad 2026');
    }
    textos2();
    new MutationObserver(textos2).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    // Nochevieja: dos copas de trazo dorado brindando; al tocarlas se abre su menú (próximamente).
    var nv = document.createElement('button'); nv.type = 'button'; nv.className = 'cielo-nochevieja';
    nv.innerHTML = '<svg class="cielo-copas" viewBox="0 0 80 136" aria-hidden="true">' + COPAS + '</svg>' +
      '<span class="cn-texto"><span class="nav-estrella-mini-nombre"></span><span class="nav-estrella-mini-orn" aria-hidden="true"><i></i></span><span class="nav-estrella-mini-toca"></span></span>';
    nv.addEventListener('click', function () { abrirNochevieja(nv); });
    function textos3() {
      var en = raiz.lang === 'en';
      nv.querySelector('.nav-estrella-mini-nombre').textContent = en ? 'New Year\u2019s Eve 2026' : 'Nochevieja 2026';
      nv.querySelector('.nav-estrella-mini-toca').textContent = en ? 'Tap the glasses' : 'Toca las copas';
      nv.setAttribute('aria-label', en ? 'Open the New Year\u2019s Eve menu' : 'Abrir el menú especial de Nochevieja');
    }
    textos3();
    new MutationObserver(textos3).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    col.appendChild(fel); col.appendChild(nav); col.appendChild(nv); col.appendChild(b);
    caja.appendChild(col);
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
  function volar() {
    if (window.scrollY > 40) return;
    var estrella = document.querySelector('#menus .nav-estrella');
    var santa = estrella && estrella.querySelector('.nav-estrella-santa');
    var intro = document.getElementById('intro');
    if (!estrella || !intro) return;
    if (santa) santa.style.animation = 'none';   // el de dentro espera a que llegue este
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
    var th0 = Math.PI * .75, th1 = th0 - Math.PI * 3;                 // vuelta y media al logo: acaba abajo a la derecha
    var Q0 = enCirculo(th0), t0 = tangente(th0);
    var E = [-160, cy + R * .25];
    cubica(E, [E[0] + W * .18, E[1]], [Q0[0] - t0[0] * R * .75, Q0[1] - t0[1] * R * .75], Q0);
    var pasos = Math.round(3 * Math.PI * R / 1.5);
    for (var i = 0; i < pasos; i++) pts.push(enCirculo(th0 + (th1 - th0) * i / pasos));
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
    var marca = pts.length;
    var S1 = enEstrella(ph1), s1 = tangente(ph1), T = Sc, k = Rs * .5;
    cubica(S1, [S1[0] + s1[0] * k, S1[1] + s1[1] * k], [T[0] + k * .9, T[1] + k * .15], T);
    pts.push(T);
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
        if (santa) { santa.style.animation = 'none'; void santa.offsetWidth; santa.style.animation = ''; santa.style.animationDelay = '0s'; }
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
