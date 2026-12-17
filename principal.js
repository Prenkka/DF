/* 2026-12-16 · Página principal (lo que se ve al pulsar «Ir a la web»), con aire de casa de lujo:
   · «Un lugar entre castaños» con una foto grande del comedor en lugar del dibujo de hojas.
   · La galería deja de ser una cuadrícula: un pase de fotos grande, una cada vez, con fundido
     lento y un zoom muy suave; puntitos dorados y flechas finas para pasar. Al tocar, se amplía.
   Estilos en principal.css. Solo afecta a index.html. */
(function () {
  if (!document.getElementById('lugar')) return;
  var quieto = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- foto de «Nuestra esencia» ----
  function fotoLugar() {
    var arte = document.querySelector('#lugar .lugar-arte');
    if (!arte || arte.classList.contains('con-foto')) return;
    var g = (window.RESTAURANTE && RESTAURANTE.galeria) || (window.R && R.galeria) || [];
    var src = 'images/espacios/hero-comedor.jpg';
    if (g.length) src = typeof g[0] === 'string' ? g[0] : g[0].src;
    arte.classList.add('con-foto');
    arte.style.backgroundImage = 'url("' + src + '")';
  }

  // ---- pase de fotos de la galería ----
  var temporizador = null;
  function pase() {
    var box = document.querySelector('#galeria [data-galeria]');
    if (!box) return;
    var imgs = [].slice.call(box.querySelectorAll('img'));
    var viejo = document.querySelector('#galeria .gp');
    if (viejo) viejo.remove();
    clearInterval(temporizador);
    if (!imgs.length) return;
    box.classList.add('gp-oculta');

    var gp = document.createElement('div');
    gp.className = 'gp';
    gp.setAttribute('role', 'region'); gp.setAttribute('aria-roledescription', 'carrusel'); gp.setAttribute('aria-label', 'Fotos del restaurante');
    var marco = document.createElement('div'); marco.className = 'gp-marco';
    imgs.forEach(function (im, i) {
      var f = document.createElement('figure'); f.className = 'foto gp-foto' + (i === 0 ? ' activa' : '');
      var c = document.createElement('img'); c.src = im.getAttribute('src'); c.alt = im.alt || ''; c.loading = i < 2 ? 'eager' : 'lazy'; c.decoding = 'async';
      f.appendChild(c); marco.appendChild(f);
    });
    var prev = document.createElement('button'); prev.type = 'button'; prev.className = 'gp-flecha gp-prev'; prev.setAttribute('aria-label', 'Foto anterior');
    var next = document.createElement('button'); next.type = 'button'; next.className = 'gp-flecha gp-next'; next.setAttribute('aria-label', 'Foto siguiente');
    marco.append(prev, next);
    var puntos = document.createElement('div'); puntos.className = 'gp-puntos';
    imgs.forEach(function (_, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gp-punto' + (i === 0 ? ' activo' : '');
      b.setAttribute('aria-label', 'Foto ' + (i + 1) + ' de ' + imgs.length);
      b.addEventListener('click', function () { ir(i); reiniciar(); });
      puntos.appendChild(b);
    });
    gp.append(marco, puntos);
    box.parentNode.insertBefore(gp, box.nextSibling);

    var fotos = marco.querySelectorAll('.gp-foto'), bots = puntos.querySelectorAll('.gp-punto'), actual = 0;
    function ir(n) {
      n = (n + fotos.length) % fotos.length;
      if (n === actual) return;
      fotos[actual].classList.remove('activa'); bots[actual].classList.remove('activo');
      actual = n;
      // reinicia el zoom suave de la que entra
      var f = fotos[actual]; f.classList.remove('activa'); void f.offsetWidth; f.classList.add('activa');
      bots[actual].classList.add('activo');
      var sig = fotos[(actual + 1) % fotos.length].querySelector('img'); if (sig) sig.loading = 'eager';
    }
    function reiniciar() { clearInterval(temporizador); if (!quieto) temporizador = setInterval(function () { ir(actual + 1); }, 6500); }
    prev.addEventListener('click', function () { ir(actual - 1); reiniciar(); });
    next.addEventListener('click', function () { ir(actual + 1); reiniciar(); });
    gp.addEventListener('mouseenter', function () { clearInterval(temporizador); });
    gp.addEventListener('mouseleave', reiniciar);
    // deslizar con el dedo
    var x0 = null;
    marco.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    marco.addEventListener('touchend', function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { ir(actual + (dx < 0 ? 1 : -1)); reiniciar(); }
    });
    reiniciar();
  }

  function todo() { fotoLugar(); pase(); }
  function empezar() {
    todo();
    var box = document.querySelector('#galeria [data-galeria]');
    if (box) new MutationObserver(function () { setTimeout(pase, 30); }).observe(box, { childList: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(empezar, 50); });
  else setTimeout(empezar, 50);
})();
