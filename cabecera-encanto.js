/* ===== 2026-12-17 · CABECERA ENCANTADA de Inicio (estilos en cabecera-encanto.css) =====
   · Telón: un hilo de oro se traza y la fachada se abre desde él.
   · El sol respira; los ventanales se encienden de derecha a izquierda y un destello fino pasa de cristal en cristal.
   · Canvas ligero: hojas de castaño y arce que caen girando, y polvo dorado que sube con la luz.
     El ratón levanta una brisa suave; la luz sigue al cursor. Parallax de la foto al hacer scroll.
   · Tarjeta: el título se escribe letra a letra, la raya se traza y un brillo cruza el marco.
   Pausa fuera de pantalla y en pestaña oculta. prefers-reduced-motion: todo quieto.
   Vanilla, sin librerías. No toca el transform de .mix-revela (todo va en capas interiores). */
(function () {
  'use strict';
  var arte = document.querySelector('#lugar .lugar-arte');
  if (!arte) return;
  var raiz = document.documentElement;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conRaton = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var tarjeta = arte.parentElement.querySelector(':scope > div:last-child');
  function en() { return (raiz.lang || '').slice(0, 2) === 'en'; }
  function el(tag, cls, padre) { var e = document.createElement(tag); if (cls) e.className = cls; if (padre) padre.appendChild(e); return e; }

  function montar() {
    if (arte.classList.contains('cab-on')) return;
    if (!arte.classList.contains('con-foto')) { setTimeout(montar, 120); return; }

    /* ---------- capas ---------- */
    var escena = el('div', 'cab-escena'); escena.setAttribute('aria-hidden', 'true');
    var par = el('div', 'cab-par', escena);
    var foto = el('div', 'cab-foto', par);
    var sol = el('span', 'cab-sol', foto);
    // centros y tamaños de los ventanales, en píxeles de la foto original (1456 × 1104); de derecha a izquierda
    var FW = 1456, FH = 1104;
    var VENT = [
      [1100, 421, 80, 38], [988, 407, 80, 42], [852, 382, 90, 50], [700, 352, 90, 60],
      [1020, 570, 110, 78], [880, 557, 120, 82], [717, 543, 145, 92], [574, 532, 72, 95]
    ];
    var ventanas = VENT.map(function (v, i) {
      var s = el('span', 'cab-ventana', foto);
      s.style.setProperty('--vd', (2.0 + i * 0.236).toFixed(3) + 's');
      return s;
    });
    var destello = el('span', 'cab-destello', foto);
    var luz = el('div', 'cab-luz', escena);
    arte.insertBefore(escena, arte.firstChild);

    var hilo = el('span', 'cab-hilo', arte); hilo.setAttribute('aria-hidden', 'true');
    var lienzo = quieto ? null : el('canvas', 'cab-lienzo', arte);
    if (lienzo) lienzo.setAttribute('aria-hidden', 'true');
    var esq = el('div', 'cab-esquinas', arte); esq.setAttribute('aria-hidden', 'true');
    ['e1', 'e2', 'e3', 'e4'].forEach(function (k) { el('span', 'cab-esq ' + k, esq); });
    var r1 = el('p', 'cab-rotulo r1', esq), r2 = el('p', 'cab-rotulo r2', esq);
    function rotulos() {
      r1.textContent = en() ? 'Way of St James' : 'Camino de Santiago';
      r2.textContent = en() ? '42° 32′ N · 6° 31′ W' : '42° 32′ N · 6° 31′ O';
    }
    rotulos();
    new MutationObserver(rotulos).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    arte.classList.add('cab-on');

    /* ---------- colocar sol y ventanales sobre la foto (background cover) ---------- */
    function colocar() {
      var w = foto.clientWidth, h = foto.clientHeight; if (!w || !h) return;
      var pos = getComputedStyle(foto).backgroundPosition.split(' ');
      var px = parseFloat(pos[0]) / 100, py = parseFloat(pos[1] || '50%') / 100;
      if (isNaN(px)) px = .5; if (isNaN(py)) py = .38;
      var k = Math.max(w / FW, h / FH), ox = (w - FW * k) * px, oy = (h - FH * k) * py;
      VENT.forEach(function (v, i) {
        var s = ventanas[i].style;
        s.left = (ox + v[0] * k) + 'px'; s.top = (oy + v[1] * k) + 'px';
        s.setProperty('--vw', (v[2] * k) + 'px'); s.setProperty('--vh', (v[3] * k) + 'px');
      });
      sol.style.left = (ox + 1440 * k) + 'px'; sol.style.top = (oy + 470 * k) + 'px';
      foto.dataset.k = k; foto.dataset.ox = ox; foto.dataset.oy = oy;
    }
    colocar();
    addEventListener('resize', colocar, { passive: true });

    /* ---------- el telón se abre al verla ---------- */
    var visible = false, oculta = document.hidden;
    function estado() { arte.classList.toggle('cab-pausa', !visible || oculta); if (visible && !oculta && lienzo) arrancar(); }
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        visible = es[0].isIntersecting;
        if (visible) requestAnimationFrame(function () { requestAnimationFrame(function () { arte.classList.add('cab-viva'); }); });
        estado();
      }, { threshold: 0.05 }).observe(arte);
    } else { visible = true; arte.classList.add('cab-viva'); }
    document.addEventListener('visibilitychange', function () { oculta = document.hidden; estado(); });

    if (quieto) return;

    /* ---------- destello que pasa de un ventanal a otro ---------- */
    var dI = 0;
    setInterval(function () {
      if (!visible || oculta || !arte.classList.contains('cab-viva')) return;
      var v = ventanas[dI % ventanas.length]; dI += 3; // salta para no ir en orden
      destello.style.left = parseFloat(v.style.left) + parseFloat(v.style.getPropertyValue('--vw')) * .236 + 'px';
      destello.style.top = parseFloat(v.style.top) - parseFloat(v.style.getPropertyValue('--vh')) * .236 + 'px';
      destello.classList.remove('cab-brilla'); void destello.offsetWidth; destello.classList.add('cab-brilla');
    }, 4236);

    /* ---------- parallax (scroll) y profundidad (ratón) ---------- */
    var mxN = 0, myN = 0, pend = false;
    function mover() {
      pend = false;
      var r = arte.getBoundingClientRect(), h = r.height || 1;
      var y = Math.max(-h * .07, Math.min(h * .07, -r.top * .2));
      par.style.setProperty('--cab-y', y.toFixed(1) + 'px');
      par.style.setProperty('--cab-x', (mxN * -10).toFixed(1) + 'px');
    }
    function pedir() { if (!pend) { pend = true; requestAnimationFrame(mover); } }
    addEventListener('scroll', function () { if (visible) pedir(); }, { passive: true });
    mover();

    var brisa = 0, ultX = null;
    if (conRaton) {
      arte.addEventListener('pointermove', function (e) {
        var r = arte.getBoundingClientRect();
        var fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        luz.style.setProperty('--mx', (fx * 100).toFixed(1) + '%');
        luz.style.setProperty('--my', (fy * 100).toFixed(1) + '%');
        mxN = fx - .5; myN = fy - .5;
        if (ultX !== null) brisa = Math.max(-60, Math.min(60, brisa + (e.clientX - ultX) * .5));
        ultX = e.clientX;
        arte.classList.add('cab-raton'); pedir();
      });
      arte.addEventListener('pointerleave', function () { arte.classList.remove('cab-raton'); ultX = null; mxN = 0; pedir(); });
    }

    /* ---------- canvas: hojas que caen y polvo dorado ---------- */
    var ctx = lienzo.getContext('2d'), W = 0, H = 0, dpr = 1, hojas = [], motas = [], corriendo = false, tAnt = 0;
    var COLORES = [[185, 130, 47], [122, 82, 48], [227, 192, 124], [160, 92, 40], [122, 82, 48]];
    var movil = innerWidth < 700;
    function medir() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = arte.clientWidth; H = arte.clientHeight;
      lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
      movil = W < 700;
    }
    function nuevaHoja(arriba) {
      var c = COLORES[(Math.random() * COLORES.length) | 0];
      return {
        x: Math.random() * W * 1.1 - W * .05, y: arriba ? -30 - Math.random() * H * .3 : Math.random() * H * .7,
        s: (movil ? 7 : 9) + Math.random() * (movil ? 7 : 11),
        vy: 14 + Math.random() * 22, amp: 18 + Math.random() * 34, f: .35 + Math.random() * .5, fase: Math.random() * 6.28,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * 1.2, giro: Math.random() * 6.28, vg: 1 + Math.random() * 2.2,
        tipo: Math.random() < .55 ? 0 : 1, c: c, a: .62 + Math.random() * .3, vx: 0
      };
    }
    function nuevaMota(abajo) {
      return { x: W * (.45 + Math.random() * .6), y: abajo ? H * (.5 + Math.random() * .4) : Math.random() * H * .8,
        r: .6 + Math.random() * 1.4, vy: 6 + Math.random() * 10, fase: Math.random() * 6.28, vida: Math.random() };
    }
    function poblar() {
      var nh = movil ? 7 : 13, nm = movil ? 14 : 28;
      hojas = []; motas = [];
      for (var i = 0; i < nh; i++) hojas.push(nuevaHoja(false));
      for (var j = 0; j < nm; j++) motas.push(nuevaMota(false));
    }
    // hoja de castaño: lanceolada y aserrada; arce: cinco puntas
    function dibujaHoja(h) {
      var s = h.s, c = h.c;
      ctx.beginPath();
      if (h.tipo === 0) {
        ctx.moveTo(0, -s);
        for (var i = 1; i <= 6; i++) { var t = i / 6, yy = -s + t * 2 * s, ww = Math.sin(t * Math.PI) * s * .34; ctx.lineTo(ww * (i % 2 ? 1.12 : .94), yy - s * .06); }
        ctx.lineTo(0, s);
        for (var k = 6; k >= 1; k--) { var t2 = k / 6, y2 = -s + t2 * 2 * s, w2 = Math.sin(t2 * Math.PI) * s * .34; ctx.lineTo(-w2 * (k % 2 ? 1.12 : .94), y2 - s * .06); }
      } else {
        // hoja ovalada (abedul / haya): dos curvas suaves y punta fina
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * .62, -s * .55, s * .58, s * .45, 0, s * .82);
        ctx.bezierCurveTo(-s * .58, s * .45, -s * .62, -s * .55, 0, -s);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + h.a + ')';
      ctx.fill();
      ctx.strokeStyle = 'rgba(43,29,18,' + (h.a * .45) + ')'; ctx.lineWidth = .6; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -s * .85); ctx.lineTo(0, s * (h.tipo ? 1.18 : 1.25));
      ctx.strokeStyle = 'rgba(248,238,220,' + (h.a * .45) + ')'; ctx.lineWidth = .5; ctx.stroke();
    }
    function cuadro(t) {
      if (!corriendo) return;
      var dt = Math.min(.05, (t - (tAnt || t)) / 1000); tAnt = t;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      brisa *= .97;
      var fondo = H * .9;
      // polvo dorado: sube despacio y parpadea
      for (var j = 0; j < motas.length; j++) {
        var m = motas[j]; m.y -= m.vy * dt; m.fase += dt * 1.3; m.x += Math.sin(m.fase) * 4 * dt + brisa * dt * .2;
        if (m.y < -10) motas[j] = m = nuevaMota(true);
        var al = (.25 + .45 * (.5 + .5 * Math.sin(m.fase * 1.7))) * Math.min(1, (fondo - m.y) / (H * .2));
        if (al <= 0) continue;
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r * 2.618, 0, 6.283);
        ctx.fillStyle = 'rgba(227,192,124,' + (al * .18).toFixed(3) + ')'; ctx.fill();
        ctx.beginPath(); ctx.arc(m.x, m.y, m.r, 0, 6.283);
        ctx.fillStyle = 'rgba(248,238,220,' + al.toFixed(3) + ')'; ctx.fill();
      }
      // hojas: caída lenta con vaivén y giro en 3D (el ancho sigue a un coseno)
      for (var i = 0; i < hojas.length; i++) {
        var h = hojas[i];
        h.fase += dt * h.f; h.rot += h.vr * dt; h.giro += h.vg * dt;
        h.vx += (brisa * (20 / h.s) - h.vx) * Math.min(1, dt * 1.5);
        h.y += h.vy * dt * (.8 + .4 * Math.abs(Math.sin(h.fase)));
        var x = h.x + Math.sin(h.fase) * h.amp; h.x += h.vx * dt;
        if (h.y > H + 30 || h.x < -80 || h.x > W + 80) { hojas[i] = nuevaHoja(true); continue; }
        var desv = h.y > fondo * .78 ? Math.max(0, 1 - (h.y - fondo * .78) / (H * .25)) : 1;
        ctx.save(); ctx.globalAlpha = desv;
        ctx.translate(x, h.y); ctx.rotate(h.rot + Math.sin(h.fase) * .5);
        ctx.scale(Math.max(.12, Math.abs(Math.cos(h.giro))), 1);
        dibujaHoja(h);
        ctx.restore();
      }
      requestAnimationFrame(cuadro);
    }
    function arrancar() {
      if (corriendo) return;
      corriendo = true; tAnt = 0; requestAnimationFrame(cuadro);
    }
    var estadoBase = estado;
    estado = function () {
      estadoBase();
      if (!visible || oculta) corriendo = false;
    };
    // el canvas aparece cuando el telón ya se ha abierto
    lienzo.style.opacity = '0'; lienzo.style.transition = 'opacity 2.618s ease';
    (function esperarTelon() {
      if (arte.classList.contains('cab-viva')) setTimeout(function () { lienzo.style.opacity = '1'; }, 1618);
      else setTimeout(esperarTelon, 200);
    })();
    medir(); poblar();
    var rT = null;
    addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { var oW = W; medir(); if (Math.abs(oW - W) > 40) poblar(); }, 200); }, { passive: true });
    estado();
  }

  /* ---------- tarjeta: título letra a letra ---------- */
  function tituloLetras() {
    if (!tarjeta) return;
    var h2 = tarjeta.querySelector('h2'); if (!h2) return;
    tarjeta.classList.add('cab-tarjeta');
    if (!quieto && !tarjeta.querySelector('.cab-brillo')) { var b = el('span', 'cab-brillo'); b.setAttribute('aria-hidden', 'true'); tarjeta.insertBefore(b, tarjeta.firstChild); }
    if (quieto) { tarjeta.classList.add('cab-escrito'); return; }
    function partir() {
      if (h2.querySelector('.cab-letras')) return;
      var txt = h2.textContent.trim(); if (!txt) return;
      h2.setAttribute('aria-label', txt);
      var caja = document.createElement('span'); caja.className = 'cab-letras'; caja.setAttribute('aria-hidden', 'true');
      var n = 0;
      txt.split(/\s+/).forEach(function (pal, wi) {
        if (wi) caja.appendChild(document.createTextNode(' '));
        var p = el('span', 'cab-pal', caja);
        for (var i = 0; i < pal.length; i++) { var l = el('span', 'cab-l', p); l.textContent = pal[i]; l.style.setProperty('--i', n++); }
      });
      h2.textContent = ''; h2.appendChild(caja);
    }
    partir();
    new MutationObserver(partir).observe(h2, { childList: true });
    var escribir = function () { tarjeta.classList.add('cab-escrito'); };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { io.disconnect(); setTimeout(escribir, 600); } }, { threshold: 0.3 });
      io.observe(tarjeta);
    } else escribir();
  }

  function iniciar() { montar(); tituloLetras(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
