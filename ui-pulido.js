/* 2026-12-16 · PULIDO UI: mide la cabecera para que los índices fijos queden justo debajo */
(function () {
  var c = document.querySelector('.cabecera');
  if (!c) return;
  function f() { document.documentElement.style.setProperty('--alto-cab', c.offsetHeight + 'px'); }
  f();
  addEventListener('resize', f);
  addEventListener('load', f);
  c.addEventListener('transitionend', f);
})();

/* Inicio: si la foto aún no existe, se oculta su marco (aparece sola al subir el archivo) */
document.querySelectorAll('.it-foto').forEach(function (fig) {
  var img = fig.querySelector('img');
  if (!img) { fig.classList.add('it-sin-foto'); return; }
  var prueba = new Image();
  prueba.onerror = function () { fig.classList.add('it-sin-foto'); };
  prueba.src = img.getAttribute('src');
});

/* Espacios: un solo sello DF por zona (se queda el más grande) */
(function () {
  function uno(capa) {
    var m = [].slice.call(capa.querySelectorAll('.df-marca'));
    if (m.length < 2) return;
    m.sort(function (a, b) { return b.offsetHeight * b.offsetWidth - a.offsetHeight * a.offsetWidth; });
    m.forEach(function (e, i) { e.style.display = i ? 'none' : ''; });
  }
  function todo() { document.querySelectorAll('.df-capa').forEach(uno); }
  if (!document.querySelector('.zona')) return;
  new MutationObserver(function () { clearTimeout(todo.t); todo.t = setTimeout(todo, 60); })
    .observe(document.body, { childList: true, subtree: true });
  addEventListener('load', todo);
})();

/* ===== 2026-12-16 · tercera tanda: web más dinámica ===== */

/* Visor: anterior/siguiente, flechas del teclado, deslizar y contador (amplía .mix-visor de mix.js) */
(function () {
  var visor = document.querySelector('.mix-visor'); if (!visor) return;
  var img = visor.querySelector('img'), grupo = [], i = 0;
  var pie = document.createElement('p'); pie.className = 'ui-visor-pie'; visor.appendChild(pie);
  ['ant', 'sig'].forEach(function (k) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'ui-visor-' + k;
    b.setAttribute('aria-label', k === 'ant' ? 'Foto anterior' : 'Foto siguiente');
    b.addEventListener('click', function (e) { e.stopPropagation(); ir(k === 'ant' ? -1 : 1); });
    visor.appendChild(b);
  });
  function ir(d) {
    var n = grupo.length; if (!n || (d && n < 2)) return;
    i = (i + d + n) % n; var g = grupo[i];
    img.src = g.currentSrc || g.src; img.alt = g.alt || '';
    pie.textContent = (g.alt || '').replace(/\s*\(\d+\)$/, '') + (n > 1 ? '  ·  ' + (i + 1) + ' / ' + n : '');
  }
  document.addEventListener('click', function (e) {
    var g = e.target.closest('.ge-foto img, .esp-card img, .galeria .foto img'); if (!g) return;
    var caja = g.closest('.ge-galeria, .esp-grid, .gp-marco, [data-galeria]') || document;
    grupo = [].slice.call(caja.querySelectorAll('img')).filter(function (x, k, a) { return a.findIndex(function (y) { return y.src === x.src; }) === k; });
    i = Math.max(0, grupo.findIndex(function (x) { return x.src === g.src; })); ir(0);
    visor.classList.toggle('ui-visor-varias', grupo.length > 1);
  });
  document.addEventListener('keydown', function (e) { if (visor.hidden) return; if (e.key === 'ArrowLeft') ir(-1); if (e.key === 'ArrowRight') ir(1); });
  var x0 = null;
  visor.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  visor.addEventListener('touchend', function (e) {
    if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 48) { e.preventDefault(); ir(dx < 0 ? 1 : -1); }
  });
})();

/* Índices fijos: marca la sección en pantalla y centra su enlace en la tira */
(function () {
  var nav = document.querySelector('.ge-indice, .zonas-nav'); if (!nav || !('IntersectionObserver' in window)) return;
  var tira = nav.matches('.ge-indice') ? nav : nav.querySelector('.seccion-in');
  var links = [].slice.call(nav.querySelectorAll('a[href^="#"]')), mapa = new Map();
  var suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  links.forEach(function (a) { var s = document.getElementById(a.getAttribute('href').slice(1)); if (s) mapa.set(s, a); });
  function marcar(a) {
    links.forEach(function (x) { var si = x === a; x.classList.toggle('ui-actual', si); if (si) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); });
    if (a && tira.scrollWidth > tira.clientWidth) {
      var izq = a.getBoundingClientRect().left - tira.getBoundingClientRect().left + tira.scrollLeft;
      tira.scrollTo({ left: izq - (tira.clientWidth - a.offsetWidth) / 2, behavior: suave ? 'smooth' : 'auto' });
    }
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) marcar(mapa.get(e.target)); }); },
    { rootMargin: '-38.2% 0px -61.8% 0px' });
  mapa.forEach(function (_, s) { io.observe(s); });
})();

/* Aparición suave al hacer scroll (usa .mix-revela de mix.css) */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var sel = ['#lugar .it-fila', '#lugar .ij-fotos', '#lugar .ij-joya .ij-texto', '#lugar .ij-camino .ij-texto', '#lugar .ij-foto-camino', '#lugar .ij-ficha', '#destacados .seccion-in > *', '#galeria .seccion-in', '#contacto .contacto-in > div',
    '.ge-bloque .ge-cab', '.ge-bloque .ge-texto', '.ge-galeria',
    '.zona .seccion-in > :is(.sobretitulo, h2, .esp-intro, .zona-partes, .zona-acciones, .zona-hotel)',
    '.ev-apartado .seccion-in > :not(.colab-grid)', '.colab-hotel', '.res-datos > li', '.res-horario'].join(',');
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) {
    if (!e.isIntersecting) return; e.target.classList.add('visible'); io.unobserve(e.target); }); },
    { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll(sel).forEach(function (el) {
    if (el.classList.contains('mix-revela') || el.closest('#intro, #menus, .hero, .esp-grid, [class*="diag-"], .ev-menus')) return;
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.classList.add('mix-revela'); io.observe(el);
  });
})();

/* «Llamar» flotante: aparece al dejar atrás el hero */
(function () {
  var b = document.querySelector('.llamar-flotante'); if (!b) return;
  var h = document.querySelector('.hero');
  function ver() { b.classList.toggle('ui-oculto', !!h && h.getBoundingClientRect().bottom > 0); }
  ver(); addEventListener('scroll', ver, { passive: true });
})();

/* Volver arriba (páginas largas, no en la portada) */
(function () {
  if (document.getElementById('intro')) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'ui-arriba';
  b.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'Volver arriba');
  b.innerHTML = '<span aria-hidden="true"></span>'; document.body.appendChild(b);
  var suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  b.addEventListener('click', function () { scrollTo({ top: 0, behavior: suave ? 'smooth' : 'auto' }); });
  function ver() { b.classList.toggle('ui-arriba-ve', document.documentElement.scrollHeight > innerHeight * 3 && scrollY > innerHeight * 1.618); }
  ver(); addEventListener('scroll', ver, { passive: true });
})();

/* ===== 2026-12-16 · Inglés para los textos escritos en el HTML (diccionario en ingles.js) =====
   Cambia texto, alt, aria-label y title cuando la página pasa a EN y los devuelve al volver a ES. */
(function () {
  var D = window.INGLES; if (!D) return;
  var orig = new WeakMap(), attrs = ['alt', 'aria-label', 'title'];
  function norm(t) { return t.replace(/\s+/g, ' ').trim(); }
  function tr(es, at) {
    var k = norm(es); if (!k) return null;
    if (at && D['@' + k]) return D['@' + k];
    if (D[k]) return D[k];
    var m = k.match(/^(.*) \((\d+)\)$/); if (m && D[m[1]]) return D[m[1]] + ' (' + m[2] + ')';
    return null;
  }
  function gestionado(el) { return el.closest && el.closest('[data-bind], [data-ui], script, style, svg'); }
  function aplicar() {
    var en = (document.documentElement.lang || '').slice(0, 2) === 'en';
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT), n;
    while ((n = w.nextNode())) {
      if (!n.parentElement || gestionado(n.parentElement)) continue;
      if (!orig.has(n)) { if (!tr(n.nodeValue)) continue; orig.set(n, n.nodeValue); }
      var es = orig.get(n);
      if (en) { var lead = es.match(/^\s*/)[0], tail = es.match(/\s*$/)[0]; n.nodeValue = lead + tr(es) + tail; }
      else n.nodeValue = es;
    }
    document.querySelectorAll('[alt], [aria-label], [title]').forEach(function (el) {
      if (el.hasAttribute('data-ui-label')) return;
      var o = orig.get(el) || {};
      attrs.forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        if (!(a in o)) { if (!tr(el.getAttribute(a), 1)) return; o[a] = el.getAttribute(a); }
        el.setAttribute(a, en ? tr(o[a], 1) : o[a]);
      });
      orig.set(el, o);
    });
  }
  aplicar();
  new MutationObserver(aplicar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();

/* 2026-12-17 · Inicio: la línea del Camino se dibuja al llegar a ella */
(function () {
  var r = document.querySelector('.ij-ruta');
  if (!r || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (r.getBoundingClientRect().top < innerHeight) return;
  r.classList.add('ij-espera');
  var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { r.classList.remove('ij-espera'); io.disconnect(); } }, { threshold: 0.4 });
  io.observe(r);
})();

/* 2026-12-17 · Portada: menú superior con un solo punto de corte, igual al bajar que al subir
   (el mismo en que extra.js deja el logo en su esquina: 80 % del alto de la ventana) */
(function () {
  if (!document.getElementById('intro')) return;
  var h = document.documentElement; h.classList.add('ui-con-intro');
  /* 2026-12-17 (2): el punto es el final del menú de Navidad (donde empieza #lugar, bajo la tira del pueblo):
     por encima, en la portada y en el menú de Navidad, el menú superior se oculta; al llegar a Inicio aparece.
     En la portada de solo cielo (antes de «ir a la web») no aparece. */
  var lugar = document.getElementById('lugar'), cab = document.querySelector('.cabecera');
  function mira() {
    var ok = false;
    if (lugar && !h.classList.contains('solo-cielo') && lugar.getClientRects().length) {
      ok = lugar.getBoundingClientRect().top <= (cab ? cab.offsetHeight : 0) + 2;
    }
    h.classList.toggle('ui-cab-llena', ok);
  }
  new MutationObserver(mira).observe(h, { attributes: true, attributeFilter: ['class'] });
  mira(); addEventListener('scroll', mira, { passive: true }); addEventListener('resize', mira);
})();
