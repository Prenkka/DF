/* 2026-12-14 · Espacios: monogramas DF como marca de agua, en composición ÁUREA.
   Cada zona lleva tres DF en jerarquía φ: uno grande, uno mediano (grande ÷ φ) y uno
   pequeño (grande ÷ φ²), con la intensidad también en proporción φ. Se colocan sobre las
   líneas áureas del ancho (14,6 % · 85,4 % · 76,4 %), el grande junto al título y los otros
   dos a los lados del texto de la foto; en las zonas alternas esos dos van en espejo.
   Nunca tocan textos, fotos ni botones: si uno no cabe, se reduce un paso φ o no se pone. */
(function () {
  var PHI = 1.618;
  var EVITAR = '.sobretitulo, h2, .esp-intro, .zona-partes, .zona-acciones, .zona-enlace, .carr-escena, .carr-texto, .carr-pie, .esp-grid';
  var PIEZAS = [ // tamaño en rem (letra), opacidad, x del centro (fracción del ancho), banda
    { t: 6.854, o: .144, x: .764, banda: 'cabeza' },
    { t: 6.854 / PHI, o: .144 / PHI, x: .146, banda: 'pie' },
    { t: 6.854 / PHI / PHI, o: .144 / PHI / PHI, x: .854, banda: 'pie' }
  ];
  // Caja de lo que se ve: en los textos, solo hasta donde llegan las letras (no el ancho del bloque)
  function caja(el, base) {
    var r = el.getBoundingClientRect();
    if (!el.classList.contains('carr-escena')) { var rg = document.createRange(); rg.selectNodeContents(el); var t = rg.getBoundingClientRect(); if (t.width) r = { left: Math.max(r.left, t.left), top: r.top, width: Math.min(r.right, t.right) - Math.max(r.left, t.left), height: r.height }; }
    return { x: r.left - base.left, y: r.top - base.top, w: r.width, h: r.height };
  }
  function choca(a, b) { return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y; }
  function colocar() {
    var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    document.querySelectorAll('.zona').forEach(function (zona) {
      var capa = zona.querySelector('.df-capa');
      if (!capa) { capa = document.createElement('div'); capa.className = 'df-capa'; capa.setAttribute('aria-hidden', 'true'); zona.insertBefore(capa, zona.firstChild); }
      capa.innerHTML = '';
      if (innerWidth < 900) return; // en pantallas estrechas no hay huecos: no se pone ninguno
      var base = zona.getBoundingClientRect(), W = base.width, m = rem * .618;
      var ocupado = Array.prototype.map.call(zona.querySelectorAll(EVITAR), function (el) {
        var c = caja(el, base);
        if (el.classList.contains('carr-escena')) { c.x = 0; c.w = W; } // las fotos laterales salen de su caja
        return { x: c.x - m, y: c.y - m, w: c.w + 2 * m, h: c.h + 2 * m };
      });
      var sob = zona.querySelector('.sobretitulo'), par = zona.querySelector('.zona-partes');
      var tex = zona.querySelector('.carr-texto'), pie = zona.querySelector('.carr-pie');
      var bandas = {
        cabeza: sob && par ? (function () { var a = caja(sob, base), b = caja(par, base); return { y0: a.y, y1: b.y + b.h }; })() : null,
        pie: tex ? { y0: caja(tex, base).y, y1: base.height } : null
      };
      var espejo = zona.classList.contains('zona-alt');
      PIEZAS.forEach(function (p) {
        var bd = bandas[p.banda]; if (!bd) return;
        for (var t = p.t * rem; t >= 1.618 * rem; t /= PHI) {
          var w = t * .9, h = t * 2;
          var cx = (espejo && p.banda === 'pie' ? 1 - p.x : p.x) * W, cy = (bd.y0 + bd.y1) / 2;
          var r = { x: cx - w / 2, y: cy - h / 2, w: w, h: h };
          if (r.x < m || r.x + w > W - m) continue;
          if (ocupado.some(function (o) { return choca(r, o); })) continue;
          ocupado.push(r);
          var s = document.createElement('span');
          s.className = 'df-marca'; s.textContent = 'D\nF';
          s.style.cssText = 'left:' + r.x + 'px;top:' + r.y + 'px;font-size:' + t + 'px;width:' + w + 'px;opacity:' + p.o.toFixed(3) + ';animation-delay:' + (-p.t).toFixed(1) + 's';
          capa.appendChild(s);
          break;
        }
      });
    });
  }
  var espera;
  function luego() { clearTimeout(espera); espera = setTimeout(colocar, 200); }
  if (document.readyState === 'complete') colocar(); else addEventListener('load', colocar);
  addEventListener('resize', luego);
  setTimeout(colocar, 1200);
})();
