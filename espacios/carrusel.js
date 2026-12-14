/* 2026-12-14 · Espacios: carrusel FLOTANTE en cada zona.
   Toma la rejilla .esp-grid de cada .zona y la convierte en un carrusel 3D: la foto del
   centro flota suavemente y las vecinas quedan a los lados, más pequeñas y giradas.
   Se maneja con flechas, puntos, teclas ← →, deslizando (dedo o ratón) o pulsando una
   foto lateral; avanza sola cada 6 s y se detiene al pasar el ratón o al tocarlo.
   Sin JavaScript se sigue viendo la rejilla. */
(function () {
  var reducido = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PASO = 6180;
  document.querySelectorAll('.zona .esp-grid').forEach(function (rejilla) {
    var fotos = Array.prototype.slice.call(rejilla.children);
    var n = fotos.length;
    if (n < 2) return;
    var titulo = rejilla.closest('.zona').querySelector('h2');
    var carr = document.createElement('div');
    carr.className = 'carr';
    carr.setAttribute('role', 'region');
    carr.setAttribute('aria-roledescription', 'carrusel');
    carr.setAttribute('aria-label', titulo ? titulo.textContent : 'Fotos');
    carr.tabIndex = 0;
    rejilla.parentNode.insertBefore(carr, rejilla);
    var escena = document.createElement('div'); escena.className = 'carr-escena';
    rejilla.className = 'carr-pista';
    escena.appendChild(rejilla); carr.appendChild(escena);

    var textos = [];
    fotos.forEach(function (f, i) {
      f.className = 'carr-foto';
      f.setAttribute('role', 'group');
      f.setAttribute('aria-roledescription', 'foto');
      f.setAttribute('aria-label', (i + 1) + ' de ' + n);
      var img = f.querySelector('img');
      var cap = f.querySelector('figcaption');
      textos.push(cap ? cap.innerHTML : '');
      var flota = document.createElement('div'); flota.className = 'carr-flota';
      flota.style.animationDelay = (-i * 1.3) + 's';
      if (img) { img.loading = 'eager'; img.draggable = false; flota.appendChild(img); }
      f.insertBefore(flota, f.firstChild);
      f.addEventListener('click', function () { if (i !== actual) { ir(i); parar(); } });
    });

    function flecha(clase, texto, etiqueta) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'carr-flecha ' + clase; b.setAttribute('aria-label', etiqueta);
      b.innerHTML = '<span aria-hidden="true">' + texto + '</span>';
      escena.appendChild(b); return b;
    }
    var ant = flecha('carr-ant', '‹', 'Foto anterior');
    var sig = flecha('carr-sig', '›', 'Foto siguiente');

    var texto = document.createElement('div'); texto.className = 'carr-texto'; texto.setAttribute('aria-live', 'polite');
    carr.appendChild(texto);
    var pie = document.createElement('div'); pie.className = 'carr-pie';
    var puntos = document.createElement('div'); puntos.className = 'carr-puntos';
    var cuenta = document.createElement('p'); cuenta.className = 'carr-cuenta';
    fotos.forEach(function (f, i) {
      var p = document.createElement('button');
      p.type = 'button'; p.className = 'carr-punto';
      var t = f.querySelector('h3');
      p.setAttribute('aria-label', 'Ver ' + (t ? t.textContent : 'foto ' + (i + 1)));
      p.addEventListener('click', function () { ir(i); parar(); });
      puntos.appendChild(p);
    });
    pie.appendChild(puntos); pie.appendChild(cuenta); carr.appendChild(pie);

    var actual = 0;
    function colocar() {
      fotos.forEach(function (f, i) {
        var d = i - actual;
        if (d > n / 2) d -= n;
        if (d < -n / 2) d += n;
        var a = Math.abs(d);
        f.style.setProperty('--d', d);
        f.style.setProperty('--a', a);
        f.style.zIndex = 10 - a;
        f.classList.toggle('activa', d === 0);
        f.classList.toggle('oculta', a > 2);
        f.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
      });
      puntos.querySelectorAll('.carr-punto').forEach(function (p, k) {
        p.classList.toggle('activo', k === actual);
        if (k === actual) p.setAttribute('aria-current', 'true'); else p.removeAttribute('aria-current');
      });
      cuenta.textContent = (actual + 1) + ' / ' + n;
      texto.classList.add('cambia');
      setTimeout(function () { texto.innerHTML = textos[actual]; texto.classList.remove('cambia'); }, reducido ? 0 : 382);
    }
    function ir(i) { actual = (i + n) % n; colocar(); }
    ant.addEventListener('click', function () { ir(actual - 1); parar(); });
    sig.addEventListener('click', function () { ir(actual + 1); parar(); });
    carr.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); ir(actual - 1); parar(); }
      if (e.key === 'ArrowRight') { e.preventDefault(); ir(actual + 1); parar(); }
    });

    // Deslizar con el dedo o arrastrar con el ratón
    var x0 = null;
    escena.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
    escena.addEventListener('pointerup', function (e) {
      if (x0 === null) return;
      var dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { ir(actual + (dx < 0 ? 1 : -1)); parar(); }
    });
    escena.addEventListener('pointercancel', function () { x0 = null; });

    // Avance automático, solo cuando el carrusel se ve y nadie lo está usando
    var reloj = null, visible = false, encima = false, quieto = false;
    function arrancar() {
      clearInterval(reloj); reloj = null;
      if (reducido || quieto || encima || !visible) return;
      reloj = setInterval(function () { ir(actual + 1); }, PASO);
    }
    function parar() { quieto = true; clearInterval(reloj); reloj = null; setTimeout(function () { quieto = false; arrancar(); }, PASO * 2); }
    carr.addEventListener('mouseenter', function () { encima = true; arrancar(); });
    carr.addEventListener('mouseleave', function () { encima = false; arrancar(); });
    carr.addEventListener('focusin', function () { encima = true; arrancar(); });
    carr.addEventListener('focusout', function () { encima = false; arrancar(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; arrancar(); }, { threshold: .382 }).observe(carr);
    }
    texto.innerHTML = textos[0];
    colocar();
  });
})();
