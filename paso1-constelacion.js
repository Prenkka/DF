/* ===== 2026-12-17 · PRIMER PASO EN MINI CONSTELACIÓN (Whimsy Injector) · estilos en paso1-constelacion.css =====
   · Los cuatro platos del primer paso del menú de Navidad se vuelven un asterismo: cada plato es una
     estrellita con su nombre (el texto sale tal cual de .mg-platos li, así que sigue el idioma), unidas por
     hilos de oro que se trazan al aparecer y por las que corre una chispa de vez en cuando.
   · Ratón encima / foco / primer toque: la foto del plato se abre en un medallón con corona de estrellas.
   · Clic / Intro / segundo toque: visor propio con el VÍDEO del plato (videos/navidad/paso1-*.mp4).
     Si un vídeo falta o falla, se ve la foto con un ken-burns lento, sin avisos.
   · No toca mix.js ni sus observadores: decora la lista ya pintada y se vuelve a montar cuando core.js
     la repinta (cambio de idioma). Para quitarlo todo, borra las dos líneas de index.html. */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg', raiz = document.documentElement;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var V = '?v=20261217a';
  var PLATOS = ['croqueta', 'cremita', 'crujiente', 'brioche'].map(function (id) {
    return { id: id, foto: 'images/navidad/paso1-' + id + '.jpg' + V, video: 'videos/navidad/paso1-' + id + '.mp4' + V };
  });
  var DX = [.85, 2.55, 1.3, 2.85];   // posición de cada estrellita en el margen (rem): dibuja el asterismo
  var ROMANO = ['I', 'II', 'III', 'IV'];
  var ultimo = 'mouse', y0 = 0;
  var st = { paso: null, ul: null, svg: null, med: null, activo: -1, ro: null, io: null };

  function en() { return (raiz.lang || '').slice(0, 2) === 'en'; }
  function T(es, en_) { return en() ? en_ : es; }
  function f(n) { return Math.round(n * 10) / 10; }
  function base() { return window.BASE || ''; }
  function el(tag, cls, padre) { var e = document.createElement(tag); if (cls) e.className = cls; if (padre) padre.appendChild(e); return e; }
  // estrella de cuatro puntas de lados curvos (como las agujas de luz de las estrellas grandes)
  function est(cx, cy, s, g) {
    return 'M' + cx + ' ' + f(cy - s) + 'Q' + f(cx + g) + ' ' + f(cy - g) + ' ' + f(cx + s) + ' ' + cy +
      'Q' + f(cx + g) + ' ' + f(cy + g) + ' ' + cx + ' ' + f(cy + s) + 'Q' + f(cx - g) + ' ' + f(cy + g) + ' ' + f(cx - s) + ' ' + cy +
      'Q' + f(cx - g) + ' ' + f(cy - g) + ' ' + cx + ' ' + f(cy - s) + 'Z';
  }
  var ASTRO = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
    '<path class="p1-rayo2" d="' + est(20, 20, 9, .9) + '" transform="rotate(45 20 20)"/>' +
    '<path class="p1-rayo" d="' + est(20, 20, 19, 1.7) + '"/>' +
    '<circle class="p1-nucleo" cx="20" cy="20" r="2.4"/></svg>';
  function anillo(n, R, s, g, fase) {
    var d = '';
    for (var i = 0; i < n; i++) { var a = fase + i * 2 * Math.PI / n; d += est(f(50 + R * Math.cos(a)), f(50 + R * Math.sin(a)), s, g); }
    return d;
  }
  var CORONA = '<svg class="p1-corona" viewBox="0 0 100 100" aria-hidden="true" focusable="false">' +
    '<circle cx="50" cy="50" r="45.6" fill="none" stroke="#f0cf86" stroke-width=".9"/>' +
    '<circle cx="50" cy="50" r="48.4" fill="none" stroke="#f0cf86" stroke-width="1.3" stroke-linecap="round" stroke-dasharray=".1 2.9" opacity=".85"/>' +
    '<path fill="#f0cf86" d="' + anillo(8, 48.4, 3.4, .55, Math.PI / 8) + '"/>' +
    '<path fill="#fffaf0" d="' + est(50, 1.6, 5.6, .8) + '"/></svg>';

  /* ---------------- 1 · la mini constelación sobre la lista ---------------- */
  function nombres() { return st.ul ? [].map.call(st.ul.querySelectorAll('.p1-nombre'), function (n) { return n.textContent; }) : []; }
  function etiquetas() {
    if (!st.ul) return;
    st.ul.querySelectorAll('.p1-estrella').forEach(function (b) {
      b.setAttribute('aria-label', b.querySelector('.p1-nombre').textContent + T('. Ver foto y vídeo', '. View photo and video'));
    });
  }
  function montar() {
    var paso = document.querySelector('#menus .mg-pasos > .mg-paso');
    var ul = paso && paso.querySelector(':scope > .mg-platos');
    if (!ul || ul.classList.contains('p1-cons')) return;
    var lis = ul.querySelectorAll(':scope > li');
    if (lis.length !== PLATOS.length) return;
    lis.forEach(function (li, i) {
      var nombre = li.textContent.trim();
      li.textContent = '';
      li.className = 'p1-item';
      li.style.setProperty('--dx', DX[i] + 'rem');
      li.style.setProperty('--i', i);
      var b = el('button', 'p1-estrella', li); b.type = 'button'; b.setAttribute('data-i', i);
      var a = el('span', 'p1-astro', b); a.innerHTML = ASTRO;
      a.style.setProperty('--dur', (2.6 + ((i * 7) % 5) * .45).toFixed(2) + 's');
      a.style.setProperty('--del', '-' + (i * 1.3).toFixed(1) + 's');
      el('span', 'p1-nombre', b).textContent = nombre;
    });
    ul.classList.add('p1-cons');
    paso.classList.add('p1-paso');
    // capa de hilos y medallón: hermanos de la lista dentro del paso (fuera de lo que vigila mix.js)
    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', 'p1-hilos'); svg.setAttribute('aria-hidden', 'true'); svg.setAttribute('focusable', 'false');
    paso.appendChild(svg);
    var med = el('span', 'p1-medallon', paso); med.setAttribute('aria-hidden', 'true');
    med.innerHTML = '<span class="p1-med-foto"><img alt="" decoding="async"></span>' + CORONA;
    st.paso = paso; st.ul = ul; st.svg = svg; st.med = med; st.activo = -1;
    etiquetas();
    eventos();
    if (window.ResizeObserver) { if (st.ro) st.ro.disconnect(); st.ro = new ResizeObserver(pedir); st.ro.observe(ul); st.ro.observe(paso); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(pedir);
    if (st.io) st.io.disconnect();
    if (quieto || !window.IntersectionObserver) visto();
    else {
      st.io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { visto(); st.io.disconnect(); } }, { threshold: .45 });
      st.io.observe(ul);
    }
    pedir();
  }
  function visto() {
    if (!st.paso) return;
    st.paso.classList.add('p1-visto');
    // las fotos se piden ya, para que el medallón abra sin espera
    PLATOS.forEach(function (p) { var im = new Image(); im.decoding = 'async'; im.src = base() + p.foto; });
  }
  var pedido = false;
  function pedir() { if (!pedido) { pedido = true; requestAnimationFrame(dibujar); } }
  function centros() {
    var pr = st.paso.getBoundingClientRect();
    // medidas sin transformaciones (la estrellita puede estar encogida mientras entra o crecida si está activa)
    return { pr: pr, c: [].map.call(st.ul.querySelectorAll('.p1-astro'), function (a) {
      var r = a.offsetParent.getBoundingClientRect();
      return { x: r.left - pr.left + a.offsetLeft, y: r.top - pr.top + a.offsetTop, r: a.offsetWidth / 2 };
    }) };
  }
  function dibujar() {
    pedido = false;
    if (!st.paso || !st.paso.isConnected) return;
    var m = centros(), c = m.c, W = m.pr.width, H = m.pr.height;
    if (c.length !== 4 || !c[0].r || !W) return;
    st.svg.setAttribute('viewBox', '0 0 ' + f(W) + ' ' + f(H));
    function linea(a, b, cls, k) {
      var A = c[a], B = c[b], dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, gA = A.r * .55 + 3, gB = B.r * .55 + 3;
      return '<line class="' + cls + '" pathLength="1" style="--k:' + k + '" x1="' + f(A.x + ux * gA) + '" y1="' + f(A.y + uy * gA) +
        '" x2="' + f(B.x - ux * gB) + '" y2="' + f(B.y - uy * gB) + '"/>';
    }
    var h = linea(0, 1, 'p1-l', 0) + linea(1, 2, 'p1-l', 1) + linea(2, 3, 'p1-l', 2) + linea(1, 3, 'p1-l p1-rama', 3);
    // chispa: recorre el asterismo de la primera estrella a la última
    h += '<path class="p1-chispa" pathLength="1" d="M' + c.map(function (p) { return f(p.x) + ' ' + f(p.y); }).join('L') + '"/>';
    // polvo de estrellas: cuatro motas fijas junto a los tramos, nunca sobre el texto (quedan en el margen)
    [[0, 1, .5, -1], [1, 2, .4, 1], [2, 3, .62, -1], [1, 3, .5, 1]].forEach(function (q, j) {
      var A = c[q[0]], B = c[q[1]], L = Math.hypot(B.x - A.x, B.y - A.y) || 1, x = A.x + (B.x - A.x) * q[2], y = A.y + (B.y - A.y) * q[2];
      x += q[3] * 11 * -(B.y - A.y) / L; y += q[3] * 11 * (B.x - A.x) / L;
      x = Math.max(c[0].r * .4, Math.min(x, (st.ul.getBoundingClientRect().left - m.pr.left) + parseFloat(getComputedStyle(st.ul.querySelector('.p1-estrella')).paddingLeft) - 8));
      h += '<circle class="p1-polvo" style="--k:' + j + '" cx="' + f(x) + '" cy="' + f(y) + '" r="' + (j % 2 ? .8 : 1.15) + '"/>';
    });
    h += '<line class="p1-hilo" x1="0" y1="0" x2="0" y2="0"/>';
    st.svg.innerHTML = h;
    if (st.activo >= 0) colocar(st.activo, true);
  }

  /* ---------------- 2 · medallón con la foto ---------------- */
  function colocar(i, sinTrans) {
    var med = st.med, m = centros(), A = m.c[i]; if (!A) return;
    var M = med.offsetWidth || 150, ur = st.ul.getBoundingClientRect(), pr = m.pr;
    var gap = M * .16, left = ur.right - pr.left + gap;
    var maxL = innerWidth - 10 - M - pr.left;   // nunca se sale de la pantalla
    if (left > maxL) left = maxL;
    var top = A.y - M / 2;
    if (sinTrans) med.classList.add('p1-sin-trans');
    med.style.left = f(left) + 'px'; med.style.top = f(top) + 'px';
    if (sinTrans) { void med.offsetWidth; med.classList.remove('p1-sin-trans'); }
    // hilo de oro desde la estrellita hasta el borde del medallón
    var hilo = st.svg.querySelector('.p1-hilo');
    if (hilo) {
      // sale del final de la columna de texto (no cruza los nombres) y llega al borde del medallón
      var x1 = ur.right - pr.left + 6, x2 = left + M * .06;
      hilo.setAttribute('x1', f(x1)); hilo.setAttribute('y1', f(A.y));
      hilo.setAttribute('x2', f(x2)); hilo.setAttribute('y2', f(A.y));
      hilo.classList.toggle('on', x2 - x1 > 10);
    }
  }
  function abrirMed(i) {
    if (!st.med || i < 0) return;
    var img = st.med.querySelector('img'), src = base() + PLATOS[i].foto;
    if (img.getAttribute('src') !== src) {
      img.setAttribute('src', src);
      if (!quieto && st.med.classList.contains('abierto') && img.animate) img.animate([{ opacity: .2, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.16,1,.3,1)' });
    }
    var primero = !st.med.classList.contains('abierto');
    st.activo = i;
    st.ul.querySelectorAll('.p1-item').forEach(function (li, j) { li.classList.toggle('activo', j === i); });
    colocar(i, primero);
    st.med.classList.add('abierto');
    st.paso.classList.add('p1-con-med');
    st.svg.querySelectorAll('.p1-l').forEach(function (l, j) {
      var t = [[0, 1], [1, 2], [2, 3], [1, 3]][j]; l.classList.toggle('vivo', t[0] === i || t[1] === i);
    });
    y0 = scrollY;
  }
  var cierre = 0;
  function cerrarMed() {
    clearTimeout(cierre);
    if (!st.med || st.activo < 0) return;
    st.activo = -1;
    st.med.classList.remove('abierto');
    st.paso.classList.remove('p1-con-med');
    st.ul.querySelectorAll('.p1-item.activo').forEach(function (li) { li.classList.remove('activo'); });
    st.svg.querySelectorAll('.vivo, .p1-hilo.on').forEach(function (l) { l.classList.remove('vivo', 'on'); });
  }
  function cerrarLuego() { clearTimeout(cierre); cierre = setTimeout(cerrarMed, 160); }

  function eventos() {
    var ul = st.ul, med = st.med;
    ul.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      var b = e.target.closest('.p1-estrella'); if (!b) return;
      clearTimeout(cierre); abrirMed(+b.getAttribute('data-i'));
    });
    ul.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') cerrarLuego(); });
    med.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') clearTimeout(cierre); });
    med.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') cerrarLuego(); });
    ul.addEventListener('focusin', function (e) {
      var b = e.target.closest('.p1-estrella');
      if (b && b.matches(':focus-visible')) { clearTimeout(cierre); abrirMed(+b.getAttribute('data-i')); }
    });
    ul.addEventListener('focusout', function () { setTimeout(function () { if (!ul.contains(document.activeElement) && !visor.abierto) cerrarMed(); }, 0); });
    ul.addEventListener('click', function (e) {
      var b = e.target.closest('.p1-estrella'); if (!b) return;
      var i = +b.getAttribute('data-i');
      if ((ultimo === 'touch' || ultimo === 'pen') && st.activo !== i) { abrirMed(i); return; }   // primer toque: medallón
      abrirVisor(i, b);
    });
    med.addEventListener('click', function () { if (st.activo >= 0) abrirVisor(st.activo, st.ul.querySelector('.p1-estrella[data-i="' + st.activo + '"]')); });
  }
  document.addEventListener('pointerdown', function (e) {
    ultimo = e.pointerType || 'mouse';
    if (st.med && st.activo >= 0 && !visor.abierto && !(e.target.closest && e.target.closest('.p1-cons, .p1-medallon'))) cerrarMed();
  }, true);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Enter' || e.key === ' ') ultimo = 'kbd';
    if (e.key === 'Escape' && !visor.abierto) cerrarMed();
  }, true);
  addEventListener('scroll', function () { if (st.activo >= 0 && !visor.abierto && Math.abs(scrollY - y0) > 90) cerrarMed(); }, { passive: true });
  addEventListener('resize', pedir);

  /* ---------------- 3 · visor de vídeo ---------------- */
  var visor = { abierto: false, i: 0, nodo: null, origen: null, x: 0, y: 0 };
  function cielo() {   // campo de estrellas fijo (semilla), algunas titilan
    var s = 7, rnd = function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }, h = '';
    for (var k = 0; k < 110; k++) {
      var x = f(rnd() * 1000), y = f(rnd() * 1000), r = rnd() < .08 ? 1.6 + rnd() : .4 + rnd() * .8, tit = rnd() < .28;
      h += '<circle cx="' + x + '" cy="' + y + '" r="' + f(r) + '"' + (tit ? ' class="t" style="--d:' + f(2.4 + rnd() * 4) + 's;--r:-' + f(rnd() * 5) + 's"' : '') + ' opacity="' + f(.25 + rnd() * .6) + '"/>';
    }
    h += '<path class="t" style="--d:5.2s;--r:-1s" d="' + est(148, 212, 9, .7) + est(868, 166, 6, .55) + est(812, 842, 8, .65) + est(96, 780, 5, .5) + '"/>';
    return '<svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">' + h + '</svg>';
  }
  var MAPA = [[16, 34], [72, 12], [124, 38], [182, 16]];   // el mismo asterismo, en pequeño, para navegar
  function construir() {
    var v = el('div', 'p1v', document.body);
    v.hidden = true;
    v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-labelledby', 'p1v-titulo');
    var esq = '<svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="' + est(20, 20, 19, 1.6) + '"/><path opacity=".7" transform="rotate(45 20 20)" d="' + est(20, 20, 8, .8) + '"/></svg>';
    var lineasMapa = '';
    for (var k = 0; k + 1 < MAPA.length; k++) lineasMapa += '<line x1="' + MAPA[k][0] + '" y1="' + MAPA[k][1] + '" x2="' + MAPA[k + 1][0] + '" y2="' + MAPA[k + 1][1] + '"/>';
    lineasMapa += '<line class="rama" x1="' + MAPA[1][0] + '" y1="' + MAPA[1][1] + '" x2="' + MAPA[3][0] + '" y2="' + MAPA[3][1] + '"/>';
    v.innerHTML =
      '<div class="p1v-cielo" aria-hidden="true">' + cielo() + '</div>' +
      '<button type="button" class="p1v-cerrar"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 5L19 19M19 5L5 19"/></svg></button>' +
      '<div class="p1v-escena">' +
        '<button type="button" class="p1v-flecha p1v-ant"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 4L7 12L15 20"/></svg></button>' +
        '<figure class="p1v-marco">' +
          '<div class="p1v-lienzo"><img class="p1v-foto" alt="" decoding="async"><video class="p1v-video" muted playsinline loop preload="auto" disablepictureinpicture></video></div>' +
          '<span class="p1v-filo" aria-hidden="true"></span>' +
          '<i class="p1v-esq e1" aria-hidden="true">' + esq + '</i><i class="p1v-esq e2" aria-hidden="true">' + esq + '</i>' +
          '<i class="p1v-esq e3" aria-hidden="true">' + esq + '</i><i class="p1v-esq e4" aria-hidden="true">' + esq + '</i>' +
          '<span class="p1v-progreso" aria-hidden="true"><span></span></span>' +
        '</figure>' +
        '<button type="button" class="p1v-flecha p1v-sig"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 4L17 12L9 20"/></svg></button>' +
      '</div>' +
      '<div class="p1v-pie">' +
        '<p class="p1v-paso"><span class="p1v-paso-t"></span><span class="p1v-sep" aria-hidden="true"></span><span class="p1v-num"></span></p>' +
        '<h2 class="p1v-titulo" id="p1v-titulo"></h2>' +
        '<div class="p1v-mapa"><svg viewBox="0 0 198 50" aria-hidden="true" focusable="false">' + lineasMapa + '</svg>' +
          MAPA.map(function (p, j) { return '<button type="button" class="p1v-punto" data-i="' + j + '" style="left:' + f(p[0] / 198 * 100) + '%;top:' + f(p[1] / 50 * 100) + '%"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false"><path d="' + est(20, 20, 19, 2) + '"/></svg></button>'; }).join('') +
        '</div>' +
        '<p class="p1v-pista" aria-hidden="true"></p>' +
      '</div>' +
      '<p class="p1v-vivo" aria-live="polite"></p>';
    visor.nodo = v;
    var video = v.querySelector('video'), marco = v.querySelector('.p1v-marco'), barra = v.querySelector('.p1v-progreso span');
    if (quieto) { video.controls = true; video.loop = true; }
    video.addEventListener('error', function () { if (visor.abierto) { marco.classList.remove('con-video'); marco.classList.add('sin-video'); } });
    video.addEventListener('loadeddata', function () { marco.classList.remove('sin-video'); marco.classList.add('con-video'); });
    video.addEventListener('timeupdate', function () { if (video.duration) barra.style.transform = 'scaleX(' + (video.currentTime / video.duration).toFixed(3) + ')'; });
    v.querySelector('.p1v-cerrar').addEventListener('click', cerrarVisor);
    v.querySelector('.p1v-ant').addEventListener('click', function () { ir(visor.i - 1, -1); });
    v.querySelector('.p1v-sig').addEventListener('click', function () { ir(visor.i + 1, 1); });
    v.querySelectorAll('.p1v-punto').forEach(function (b) { b.addEventListener('click', function () { var j = +b.getAttribute('data-i'); if (j !== visor.i) ir(j, j > visor.i ? 1 : -1); }); });
    // clic fuera del marco y de los controles: cierra
    v.addEventListener('click', function (e) { if (!e.target.closest('.p1v-marco, button, .p1v-pie p, .p1v-titulo')) cerrarVisor(); });
    v.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); cerrarVisor(); return; }
      if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); ir(visor.i - 1, -1); return; }
      if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); ir(visor.i + 1, 1); return; }
      if (e.key === 'Tab') {   // foco atrapado dentro del visor
        var fs = [].filter.call(v.querySelectorAll('button, video[controls]'), function (x) { return x.offsetParent !== null; });
        if (!fs.length) return;
        var i = fs.indexOf(document.activeElement);
        e.preventDefault();
        fs[(i + (e.shiftKey ? -1 : 1) + fs.length) % fs.length].focus();
      }
    });
    // deslizar en el móvil
    var tx = null, ty = 0;
    v.addEventListener('touchstart', function (e) { var t = e.changedTouches[0]; tx = t.clientX; ty = t.clientY; }, { passive: true });
    v.addEventListener('touchend', function (e) {
      if (tx === null) return;
      var t = e.changedTouches[0], dx = t.clientX - tx, dy = t.clientY - ty; tx = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.3) ir(visor.i + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
    }, { passive: true });
    return v;
  }
  function textosVisor() {
    var v = visor.nodo; if (!v) return;
    v.setAttribute('aria-label', T('Vídeos del primer paso', 'First course videos'));
    v.querySelector('.p1v-cerrar').setAttribute('aria-label', T('Cerrar', 'Close'));
    v.querySelector('.p1v-ant').setAttribute('aria-label', T('Plato anterior', 'Previous dish'));
    v.querySelector('.p1v-sig').setAttribute('aria-label', T('Plato siguiente', 'Next dish'));
    var ns = nombres();
    v.querySelectorAll('.p1v-punto').forEach(function (b, j) { b.setAttribute('aria-label', T('Ir a: ', 'Go to: ') + (ns[j] || '')); });
    var tit = st.paso && st.paso.querySelector('.mg-paso-t');
    v.querySelector('.p1v-paso-t').textContent = tit ? tit.textContent : T('Primer paso', 'First course');
    var tactil = matchMedia('(hover: none)').matches;
    v.querySelector('.p1v-pista').textContent = tactil ? T('Desliza para ver el siguiente', 'Swipe for the next dish') : T('Flechas para pasar · Esc para cerrar', 'Arrow keys to browse · Esc to close');
  }
  function poner(i, dir) {
    var v = visor.nodo, p = PLATOS[i], ns = nombres(), nombre = ns[i] || '';
    var video = v.querySelector('video'), foto = v.querySelector('.p1v-foto'), marco = v.querySelector('.p1v-marco');
    visor.i = i;
    marco.classList.remove('sin-video', 'con-video');
    v.querySelector('.p1v-progreso span').style.transform = 'scaleX(0)';
    foto.src = base() + p.foto; foto.alt = nombre;
    video.poster = base() + p.foto;
    video.setAttribute('aria-label', T('Vídeo: ', 'Video: ') + nombre);
    video.src = base() + p.video;
    video.load();
    if (!quieto) { var pr = video.play(); if (pr && pr.catch) pr.catch(function () {}); }
    v.querySelector('.p1v-titulo').textContent = nombre;
    v.querySelector('.p1v-num').textContent = ROMANO[i] + ' / ' + ROMANO[PLATOS.length - 1];
    v.querySelectorAll('.p1v-punto').forEach(function (b, j) { if (j === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    v.querySelector('.p1v-mapa').style.setProperty('--x', f(MAPA[i][0] / 198 * 100) + '%');
    v.querySelector('.p1v-mapa').style.setProperty('--y', f(MAPA[i][1] / 50 * 100) + '%');
    v.querySelector('.p1v-vivo').textContent = (i + 1) + T(' de ', ' of ') + PLATOS.length + ': ' + nombre;
    if (dir && !quieto) {
      var lz = v.querySelector('.p1v-lienzo'), tt = v.querySelector('.p1v-titulo');
      if (lz.animate) {
        lz.animate([{ opacity: 0, transform: 'translateX(' + dir * 7 + '%) scale(.97)', filter: 'blur(6px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }], { duration: 640, easing: 'cubic-bezier(.16,1,.3,1)' });
        tt.animate([{ opacity: 0, transform: 'translateY(.5em)', letterSpacing: '.12em' }, { opacity: 1, transform: 'none', letterSpacing: '.02em' }], { duration: 700, easing: 'cubic-bezier(.16,1,.3,1)' });
      }
    }
  }
  function ir(i, dir) { poner((i + PLATOS.length) % PLATOS.length, dir); }
  var barraAncho = 0;
  function abrirVisor(i, desde) {
    var v = visor.nodo || construir();
    textosVisor();
    visor.origen = desde || document.activeElement;
    var r = desde && desde.querySelector('.p1-astro') ? desde.querySelector('.p1-astro').getBoundingClientRect() : null;
    visor.x = r ? r.left + r.width / 2 : innerWidth / 2; visor.y = r ? r.top + r.height / 2 : innerHeight / 2;
    cerrarMed();
    visor.abierto = true;
    // sin barra de desplazamiento detrás, y sin salto: se compensa su ancho
    barraAncho = innerWidth - raiz.clientWidth;
    document.body.style.overflow = 'hidden';
    if (barraAncho > 0) document.body.style.paddingRight = barraAncho + 'px';
    v.hidden = false;
    poner(i, 0);
    v.classList.remove('saliendo'); void v.offsetWidth; v.classList.add('entra');
    if (!quieto && v.animate) {
      var R = Math.hypot(Math.max(visor.x, innerWidth - visor.x), Math.max(visor.y, innerHeight - visor.y)) + 20;
      v.animate([{ clipPath: 'circle(0px at ' + f(visor.x) + 'px ' + f(visor.y) + 'px)' }, { clipPath: 'circle(' + f(R) + 'px at ' + f(visor.x) + 'px ' + f(visor.y) + 'px)' }],
        { duration: 900, easing: 'cubic-bezier(.7,0,.2,1)' });
    }
    setTimeout(function () { var c = v.querySelector('.p1v-cerrar'); if (visor.abierto && c) c.focus({ preventScroll: true }); }, 30);
  }
  function cerrarVisor() {
    var v = visor.nodo; if (!v || !visor.abierto) return;
    visor.abierto = false;
    var video = v.querySelector('video');
    function fin() {
      if (visor.abierto) return;
      v.hidden = true; v.classList.remove('entra', 'saliendo');
      video.pause(); video.removeAttribute('src'); video.load();
      document.body.style.overflow = ''; document.body.style.paddingRight = '';
    }
    v.classList.add('saliendo');
    // el foco vuelve a la estrellita del plato que se estaba viendo (o a la que abrió el visor)
    var vuelta = st.ul && st.ul.querySelector('.p1-estrella[data-i="' + visor.i + '"]');
    if (!vuelta || !vuelta.isConnected) vuelta = visor.origen && visor.origen.isConnected ? visor.origen : null;
    if (vuelta) {
      var r = vuelta.querySelector('.p1-astro') ? vuelta.querySelector('.p1-astro').getBoundingClientRect() : null;
      if (r) { visor.x = r.left + r.width / 2; visor.y = r.top + r.height / 2; }
    }
    if (!quieto && v.animate) {
      var R = Math.hypot(Math.max(visor.x, innerWidth - visor.x), Math.max(visor.y, innerHeight - visor.y)) + 20;
      var an = v.animate([{ clipPath: 'circle(' + f(R) + 'px at ' + f(visor.x) + 'px ' + f(visor.y) + 'px)' }, { clipPath: 'circle(0px at ' + f(visor.x) + 'px ' + f(visor.y) + 'px)' }],
        { duration: 620, easing: 'cubic-bezier(.6,0,.3,1)' });
      an.onfinish = fin;
    } else fin();
    if (vuelta) vuelta.focus({ preventScroll: true });
  }

  /* ---------------- 4 · arranque y repintados ---------------- */
  new MutationObserver(function () { etiquetas(); if (visor.nodo) textosVisor(); }).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
  function arrancar() { montar(); }
  function vigilar() {
    document.querySelectorAll('[data-degustacion]').forEach(function (caja) {
      // core.js vacía y repinta la caja (p. ej. al cambiar de idioma): se vuelve a montar la constelación
      new MutationObserver(function () { if (visor.abierto) cerrarVisor(); cerrarMed(); st.paso = null; montar(); }).observe(caja, { childList: true });
    });
    arrancar();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', vigilar); else vigilar();
  addEventListener('load', pedir);
})();
