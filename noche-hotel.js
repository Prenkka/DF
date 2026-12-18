/* ===== 2026-12-18 · LUCES DEL HOTEL DE NOCHE en la cabecera de Inicio (estilos en noche-hotel.css) =====
   Petición del cliente: cuando en Molinaseca es de noche (clase mom-noche que pone cabecera-momento.js),
   se encienden las ventanas del edificio con luz cálida, como si hubiera gente dentro.
   · Cada cristal se dibuja con su forma real sobre la foto (coordenadas de fachada-atardecer.jpg, 1456 × 1104)
     y se ilumina con «color-dodge»: los marcos siguen oscuros y el cristal brilla.
   · Halo suave alrededor y reflejo de la luz del comedor sobre el césped.
   · Vida dentro: de vez en cuando una habitación de arriba apaga la luz y otra la enciende.
   · En Navidad (html.con-pueblo, hasta el 7 de enero): guirnalda de bombillas bajo el toldo.
   Al atardecer y al amanecer las luces se ven a medias; de día, apagadas. Para probar: index.html?momento=noche */
(function () {
  'use strict';
  var lugar = document.getElementById('lugar');
  if (!lugar) return;
  var NS = 'http://www.w3.org/2000/svg', FW = 1456, FH = 1104;
  var quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // cristales: [x1,y1, x2,y2, ...] en píxeles de la foto. a = buhardillas (habitaciones), p = primera planta, b = comedor
  var VENTANAS = [
    { g: 'a', p: [656,330, 690,322, 690,378, 656,374] },
    { g: 'a', p: [704,322, 740,330, 740,384, 704,380] },
    { g: 'a', p: [809,368, 848,358, 848,402, 809,400] },
    { g: 'a', p: [858,357, 897,364, 897,409, 858,404] },
    { g: 'a', p: [942,392, 990,383, 990,426, 942,426] },
    { g: 'a', p: [996,383, 1030,390, 1030,431, 996,428] },
    { g: 'a', p: [1060,413, 1112,404, 1112,440, 1060,442] },
    { g: 'a', p: [1118,404, 1146,410, 1146,438, 1118,440] },
    { g: 'p', p: [528,484, 609,490, 609,579, 528,577] },
    { g: 'p', p: [646,496, 744,503, 744,588, 646,586] },
    { g: 'p', p: [750,504, 790,507, 790,591, 750,589] },
    { g: 'p', p: [820,514, 858,516, 858,597, 820,596] },
    { g: 'p', p: [862,516, 940,522, 940,602, 862,598] },
    { g: 'p', p: [966,530, 1034,535, 1034,607, 966,604] },
    { g: 'p', p: [1038,535, 1074,538, 1074,609, 1038,607] },
    { g: 'b', p: [422,700, 482,690, 482,842, 422,832] },
    { g: 'b', p: [488,680, 688,680, 688,834, 488,846] },
    { g: 'b', p: [714,682, 893,684, 893,824, 714,830] },
    { g: 'b', p: [914,686, 1072,688, 1072,808, 914,818] },
    { g: 'b', p: [1088,690, 1200,692, 1200,802, 1088,806] }
  ];
  // reflejo de la luz del comedor sobre el césped
  var SUELO = [
    [488,846, 688,834, 760,960, 470,990], [714,830, 893,824, 1010,935, 760,950], [914,818, 1072,808, 1200,900, 1020,920]
  ];
  // guirnalda: tramos entre los postes del toldo, con su comba
  var POSTES = [556, 690, 900, 1076, 1128], Y_TOLDO = function (x) { return 676 + (x - 556) * 0.018; };

  function nodo(tag, at, padre) {
    var e = document.createElementNS(NS, tag);
    for (var k in at) e.setAttribute(k, at[k]);
    if (padre) padre.appendChild(e);
    return e;
  }
  function puntos(a) { var s = []; for (var i = 0; i < a.length; i += 2) s.push(a[i] + ',' + a[i + 1]); return s.join(' '); }

  function montar(intento) {
    var par = lugar.querySelector('.cab-par'), foto = par && par.querySelector('.cab-foto'), tinte = par && par.querySelector('.cab-tinte');
    if (!foto || !tinte) { if ((intento || 0) < 60) setTimeout(function () { montar((intento || 0) + 1); }, 150); return; }
    if (par.querySelector('.cab-noche')) return;

    // dos capas: los cristales se mezclan con «color-dodge» y los halos con «screen» (la mezcla va en la capa entera)
    var capa = document.createElement('div'); capa.className = 'cab-noche nh-capa-cristal'; capa.setAttribute('aria-hidden', 'true');
    var capa2 = document.createElement('div'); capa2.className = 'cab-noche nh-capa-halo'; capa2.setAttribute('aria-hidden', 'true');
    var svg = nodo('svg', { viewBox: '0 0 ' + FW + ' ' + FH, preserveAspectRatio: 'none', focusable: 'false' }, capa);
    var svg2 = nodo('svg', { viewBox: '0 0 ' + FW + ' ' + FH, preserveAspectRatio: 'none', focusable: 'false' }, capa2);
    var defs = nodo('defs', {}, svg);
    var gr = nodo('radialGradient', { id: 'nh-luz', cx: '50%', cy: '55%', r: '90%' }, defs);
    nodo('stop', { offset: '0', 'stop-color': '#f2e6d0' }, gr);
    nodo('stop', { offset: '.5', 'stop-color': '#e3c07c' }, gr);
    nodo('stop', { offset: '1', 'stop-color': '#b9822f' }, gr);
    var f1 = nodo('filter', { id: 'nh-suave', x: '-10%', y: '-10%', width: '120%', height: '120%' }, defs);
    nodo('feGaussianBlur', { stdDeviation: '1.6' }, f1);
    var f2 = nodo('filter', { id: 'nh-halo', x: '-60%', y: '-60%', width: '220%', height: '220%' }, defs);
    nodo('feGaussianBlur', { stdDeviation: '16' }, f2);
    var f3 = nodo('filter', { id: 'nh-suelo', x: '-30%', y: '-30%', width: '160%', height: '160%' }, defs);
    nodo('feGaussianBlur', { stdDeviation: '26' }, f3);

    var gSuelo = nodo('g', { class: 'nh-suelo', filter: 'url(#nh-suelo)' }, svg2);
    SUELO.forEach(function (p) { nodo('polygon', { points: puntos(p) }, gSuelo); });
    var gHalo = nodo('g', { class: 'nh-halo', filter: 'url(#nh-halo)' }, svg2);
    var gCristal = nodo('g', { class: 'nh-cristal', filter: 'url(#nh-suave)' }, svg);
    var arriba = [];
    VENTANAS.forEach(function (v, i) {
      var pts = puntos(v.p);
      var h = nodo('polygon', { points: pts, class: 'nh-' + v.g }, gHalo);
      var c = nodo('polygon', { points: pts, class: 'nh-' + v.g, fill: 'url(#nh-luz)' }, gCristal);
      c.style.setProperty('--nd', (i * 0.146).toFixed(3) + 's'); h.style.setProperty('--nd', (i * 0.146).toFixed(3) + 's');
      if (v.g === 'a') arriba.push([c, h]);
    });

    // guirnalda navideña bajo el toldo
    var gGuir = nodo('g', { class: 'nh-guirnalda' }, svg2);
    for (var t = 0; t < POSTES.length - 1; t++) {
      var x0 = POSTES[t], x1 = POSTES[t + 1], y0 = Y_TOLDO(x0), y1 = Y_TOLDO(x1), comba = 10 + (x1 - x0) * 0.04;
      var n = Math.max(5, Math.round((x1 - x0) / 15));
      nodo('path', { d: 'M' + x0 + ' ' + y0 + ' Q' + (x0 + x1) / 2 + ' ' + ((y0 + y1) / 2 + comba * 2) + ' ' + x1 + ' ' + y1, class: 'nh-cable' }, gGuir);
      for (var j = 1; j < n; j++) {
        var u = j / n, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1;
        var y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * ((y0 + y1) / 2 + comba * 2) + u * u * y1;
        var b = nodo('circle', { cx: x.toFixed(1), cy: (y + 2).toFixed(1), r: (j % 3 ? 3 : 3.8) }, gGuir);
        b.style.setProperty('--bd', (-Math.random() * 4.236).toFixed(2) + 's');
      }
    }

    var tras = par.querySelector('.cab-cielo') || tinte;
    par.insertBefore(capa, tras.nextSibling); par.insertBefore(capa2, capa.nextSibling);

    // la capa ocupa lo mismo que la foto «cover» (misma posición de fondo)
    function colocar() {
      var w = foto.clientWidth, hh = foto.clientHeight; if (!w || !hh) return;
      var pos = getComputedStyle(foto).backgroundPosition.split(' ');
      var px = parseFloat(pos[0]) / 100, py = parseFloat(pos[1] || '50%') / 100;
      if (isNaN(px)) px = .5; if (isNaN(py)) py = .38;
      var k = Math.max(w / FW, hh / FH);
      [svg, svg2].forEach(function (g) {
        g.style.width = FW * k + 'px'; g.style.height = FH * k + 'px';
        g.style.left = (w - FW * k) * px + 'px'; g.style.top = (hh - FH * k) * py + 'px';
      });
    }
    colocar();
    addEventListener('resize', colocar, { passive: true });
    if ('ResizeObserver' in window) new ResizeObserver(colocar).observe(foto);
    else [300, 1000, 3000].forEach(function (t) { setTimeout(colocar, t); });

    // vida en las habitaciones: una luz se apaga y, al rato, otra se enciende (nunca más de dos apagadas)
    if (quieto) return;
    var apagadas = [];
    setInterval(function () {
      if (!lugar.classList.contains('mom-noche') || document.hidden) return;
      if (apagadas.length >= 2 || (apagadas.length && Math.random() < .5)) {
        var v = apagadas.shift(); v[0].classList.remove('nh-off'); v[1].classList.remove('nh-off');
      } else {
        var libres = arriba.filter(function (v) { return apagadas.indexOf(v) < 0; });
        var e = libres[Math.floor(Math.random() * libres.length)];
        e[0].classList.add('nh-off'); e[1].classList.add('nh-off'); apagadas.push(e);
      }
    }, 9708);
  }
  montar(0);
})();
