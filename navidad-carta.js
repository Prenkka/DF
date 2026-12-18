/* ===== 2026-12-17 · MENÚ DE NAVIDAD COMO CARTA CELESTE ANTIGUA (estilos en navidad-carta.css) =====
   Dibuja en SVG un planisferio grabado en oro detrás del menú de Navidad. La lámina acompaña a la pantalla
   mientras se recorre el menú y el planisferio gira muy despacio con el scroll, como una carta celeste. */
(function () {
  'use strict';
  var menus = document.getElementById('menus');
  if (!menus) return;
  var NS = 'http://www.w3.org/2000/svg';
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var capa = document.createElement('div'); capa.className = 'carta-celeste'; capa.setAttribute('aria-hidden', 'true');
  var cielo = menus.querySelector('.menus-cielo');
  if (cielo && cielo.nextSibling) menus.insertBefore(capa, cielo.nextSibling); else menus.insertBefore(capa, menus.firstChild);

  function n(tag, at, padre) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (padre) padre.appendChild(e); return e; }
  var giro = null, W = 0, H = 0;

  // rosa de los vientos: estrella de 8 puntas (4 largas macizas, 4 cortas huecas) con dos anillos
  function rosa(g, x, y, r) {
    var rg = n('g', { 'class': 'cc-rosa', transform: 'translate(' + x + ',' + y + ')' }, g);
    n('circle', { 'class': 'cc-l', r: r * .62 }, rg); n('circle', { 'class': 'cc-l', r: r * .5 }, rg);
    for (var i = 0; i < 8; i++) {
      var a = i * Math.PI / 4, largo = i % 2 === 0, L = largo ? r : r * .62, w = largo ? r * .13 : r * .1;
      var px = Math.sin(a) * L, py = -Math.cos(a) * L, qx = Math.cos(a) * w, qy = Math.sin(a) * w;
      n('path', { 'class': largo ? 'cc-p' : 'cc-p2', d: 'M0 0L' + qx.toFixed(2) + ' ' + qy.toFixed(2) + 'L' + px.toFixed(2) + ' ' + py.toFixed(2) + 'Z' }, rg);
      n('path', { 'class': largo ? 'cc-p2' : 'cc-p2', d: 'M0 0L' + (-qx).toFixed(2) + ' ' + (-qy).toFixed(2) + 'L' + px.toFixed(2) + ' ' + py.toFixed(2) + 'Z' }, rg);
    }
    n('circle', { 'class': 'cc-p', r: r * .06 }, rg);
  }
  // filigrana de esquina: volutas finas (sx, sy orientan la esquina)
  function filigrana(g, x, y, s, sx, sy) {
    var f = n('g', { transform: 'translate(' + x + ',' + y + ') scale(' + (sx * s) + ',' + (sy * s) + ')' }, g);
    n('path', { 'class': 'cc-l cc-fili', d: 'M0 0H60M0 0V60M8 8C30 8 34 22 24 26C16 29 14 20 20 18M8 8C8 30 22 34 26 24C29 16 20 14 18 20M14 14L32 32M40 4C48 4 52 10 48 14M4 40C4 48 10 52 14 48' }, f);
  }

  function dibujar() {
    W = innerWidth; H = innerHeight;
    var movil = W < 700, m = movil ? 10 : 22, m2 = m + (movil ? 5 : 8);
    var svg = n('svg', { viewBox: '0 0 ' + W + ' ' + H, preserveAspectRatio: 'xMidYMid slice' }); // 2026-12-18 · «slice» y no «none»: en el móvil 100vh no coincide con innerHeight y el círculo salía ovalado
    // doble filete
    n('rect', { 'class': 'cc-l cc-marco', x: m, y: m, width: W - 2 * m, height: H - 2 * m }, svg);
    n('rect', { 'class': 'cc-l cc-marco2', x: m2, y: m2, width: W - 2 * m2, height: H - 2 * m2 }, svg);
    // esquinas: filigrana y rosas de los vientos
    var fs = movil ? .5 : .8;
    filigrana(svg, m2, m2, fs, 1, 1); filigrana(svg, W - m2, m2, fs, -1, 1);
    filigrana(svg, m2, H - m2, fs, 1, -1); filigrana(svg, W - m2, H - m2, fs, -1, -1);
    var rr = movil ? 20 : 34, ro = movil ? 46 : 92;
    if (!movil || W > 360) { var rt = ro + (movil ? 8 : 96); rosa(svg, ro, rt, rr); rosa(svg, W - ro, rt, rr); rosa(svg, ro, H - ro, rr); rosa(svg, W - ro, H - ro, rr); }
    // planisferio: anillo graduado, círculos de declinación y meridianos
    var cx = W / 2, cy = H / 2, R = Math.min(W * (movil ? .47 : .44), H * .47);
    giro = n('g', { 'class': 'cc-giro', transform: 'rotate(0 ' + cx + ' ' + cy + ')' }, svg);
    n('circle', { 'class': 'cc-l cc-anillo', cx: cx, cy: cy, r: R }, giro);
    n('circle', { 'class': 'cc-l cc-anillo', cx: cx, cy: cy, r: R * .94 }, giro);
    [.78, .6, .42, .24].forEach(function (k) { n('circle', { 'class': 'cc-l cc-circ', cx: cx, cy: cy, r: R * k }, giro); });
    for (var d = 0; d < 360; d += 5) {
      var a = d * Math.PI / 180, s = Math.sin(a), c = -Math.cos(a), largo = d % 15 === 0;
      n('line', { 'class': 'cc-l cc-tick', x1: cx + s * R * .94, y1: cy + c * R * .94, x2: cx + s * R * (largo ? .975 : .955), y2: cy + c * R * (largo ? .975 : .955) }, giro);
      if (d % 15 === 0) {
        n('line', { 'class': 'cc-l cc-merid', x1: cx + s * R * .06, y1: cy + c * R * .06, x2: cx + s * R * .94, y2: cy + c * R * .94 }, giro);
        if (!movil || d % 30 === 0) {
          var t = n('text', { 'class': 'cc-grado', x: cx + s * R * 1.035, y: cy + c * R * 1.035, 'text-anchor': 'middle', 'dominant-baseline': 'middle',
            transform: 'rotate(' + d + ' ' + (cx + s * R * 1.035) + ' ' + (cy + c * R * 1.035) + ')' }, giro);
          t.textContent = String(d);
        }
      }
    }
    // ejes principales, un poco más marcados
    n('line', { 'class': 'cc-l cc-circ', x1: cx - R * .94, y1: cy, x2: cx + R * .94, y2: cy }, giro);
    n('line', { 'class': 'cc-l cc-circ', x1: cx, y1: cy - R * .94, x2: cx, y2: cy + R * .94 }, giro);
    capa.innerHTML = ''; capa.appendChild(svg);
    colocar();
  }

  var pend = false, top0 = 0, alto = 0;
  function medir() { var r = menus.getBoundingClientRect(); top0 = r.top + scrollY; alto = menus.offsetHeight; }
  function colocar() {
    pend = false;
    var y = Math.max(0, Math.min(alto - H, scrollY - top0));
    capa.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
    if (giro && !quieto) {
      var p = Math.max(0, Math.min(1, (scrollY - top0) / Math.max(1, alto - H)));
      giro.setAttribute('transform', 'rotate(' + (p * 60).toFixed(2) + ' ' + W / 2 + ' ' + H / 2 + ')');
    }
  }
  function pedir() { if (!pend) { pend = true; requestAnimationFrame(colocar); } }
  medir(); dibujar();
  addEventListener('scroll', pedir, { passive: true });
  var rT; addEventListener('resize', function () { clearTimeout(rT); rT = setTimeout(function () { medir(); dibujar(); }, 200); });
  addEventListener('load', function () { medir(); colocar(); });
  if ('ResizeObserver' in window) new ResizeObserver(function () { medir(); pedir(); }).observe(menus);
  requestAnimationFrame(function () { capa.classList.add('visible'); });
})();
