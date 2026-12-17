/* 2026-12-16 · Estrellitas resplandecientes en el pie de TODAS las páginas.
   Las mismas lucecitas que se encienden y se apagan al azar del cielo de la portada, en dorado
   cálido y pocas (densidad 0,3), sobre la pizarra del pie. Si el pie ya tiene sus luces
   (la portada las pone con navidad.js) no se duplican. */
(function () {
  function iniciar() {
    var sec = document.querySelector('.pie');
    if (!sec || sec.querySelector('.luces-navidad')) return;
    var quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var azar = function (a, z) { return a + Math.random() * (z - a); };
    var tonos = ['255,250,235', '255,244,214', '255,232,180', '250,214,140'];
    sec.classList.add('pie-estrellas');
    var cv = document.createElement('canvas');
    cv.className = 'luces-navidad'; cv.setAttribute('aria-hidden', 'true');
    sec.prepend(cv);
    var ctx = cv.getContext('2d');
    var W = 0, H = 0, lista = [], visible = true, pedido = 0, espera;
    var destello = function (l, t) { l.inicio = t + azar(0.2, 4); l.dura = azar(0.18, 0.7); };
    function crear() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = sec.clientWidth; H = sec.clientHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(1400, (W * H) / 900) * 0.3), t = performance.now() / 1000;
      lista = [];
      for (var i = 0; i < n; i++) {
        var g = Math.random();
        var l = { x: Math.random() * W, y: Math.random() * H,
          r: g < 0.65 ? azar(0.7, 1.2) : g < 0.93 ? azar(1.2, 1.9) : azar(1.9, 2.7),
          tono: tonos[Math.floor(Math.random() * tonos.length)], fondo: Math.random() < 0.55 ? azar(0.12, 0.4) : 0 };
        destello(l, t - azar(0, 4)); lista.push(l);
      }
    }
    function brillo(l, t) {
      var p = (t - l.inicio) / l.dura;
      if (p < 0) return l.fondo;
      if (p > 1) { destello(l, t); return l.fondo; }
      var e = p < 0.15 ? p / 0.15 : Math.pow(1 - (p - 0.15) / 0.85, 2);
      return Math.max(l.fondo, e);
    }
    function pintar(ms) {
      var t = ms / 1000; ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < lista.length; i++) {
        var l = lista[i], a = quieto ? Math.max(l.fondo, 0.35) : brillo(l, t);
        if (a < 0.02) continue;
        ctx.fillStyle = 'rgba(' + l.tono + ',' + a + ')'; ctx.beginPath(); ctx.arc(l.x, l.y, l.r, 0, 6.2832); ctx.fill();
        if (a > 0.5) { ctx.fillStyle = 'rgba(' + l.tono + ',' + (a - 0.5) * 0.35 + ')'; ctx.beginPath(); ctx.arc(l.x, l.y, l.r * 2.6, 0, 6.2832); ctx.fill(); }
      }
      if (!quieto && visible) pedido = requestAnimationFrame(pintar);
    }
    var arrancar = function () { cancelAnimationFrame(pedido); pedido = requestAnimationFrame(pintar); };
    crear(); arrancar();
    new ResizeObserver(function () { clearTimeout(espera); espera = setTimeout(function () { crear(); arrancar(); }, 150); }).observe(sec);
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; if (visible) arrancar(); }).observe(sec);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();
})();
