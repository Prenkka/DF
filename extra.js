/* Piezas propias de Floriana: foto de portada opcional y hojas de castaño que caen (no hace falta tocarlo) */
(() => {
  const R = window.RESTAURANTE || {};
  const base = window.BASE || '';
  const hero = document.getElementById('inicio');
  const cab = document.querySelector('.cabecera');
  if (hero && R.portada && cab && !document.getElementById('intro')) {
    document.body.classList.add('fusion');
    const alt = () => cab.classList.toggle('arriba', window.scrollY < 40);
    alt(); addEventListener('scroll', alt, { passive: true });
  }
  // Si pones  portada: 'images/portada.jpg'  en datos.js, sustituye al dibujo del bosque
  if (hero && R.portada) {
    const img = new Image();
    img.onload = () => {
      const f = document.createElement('div');
      f.className = 'hero-foto';
      f.style.backgroundImage = `url(${base}${R.portada})`;
      hero.prepend(f);
      requestAnimationFrame(() => hero.classList.add('con-foto'));
    };
    img.src = base + R.portada;
  }
  const HOJAS = false; // hojas de castaño cayendo: true solo en otoño
  const caja = document.querySelector('.hojas');
  if (!HOJAS || !caja || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const colores = ['#b9822f', '#c9973f', '#a8743a', '#d0a24f', '#9a6a2e', '#8a8f5a'];
  const n = window.innerWidth < 700 ? 9 : 16;
  for (let i = 0; i < n; i++) {
    const h = document.createElement('span'); h.className = 'hoja-cae';
    const r = (a, b) => a + Math.random() * (b - a);
    h.style.cssText = `left:${r(0, 100)}%;--s:${r(18, 40).toFixed(0)}px;--c:${colores[i % colores.length]};--d:${r(13, 24).toFixed(1)}s;--r:${(-r(0, 22)).toFixed(1)}s;--x1:${r(-90, 90).toFixed(0)}px;--x2:${r(-140, 140).toFixed(0)}px;--g0:${r(0, 300).toFixed(0)}deg`;
    h.innerHTML = '<svg width="100%" height="100%"><use href="#hoja" width="100%" height="100%"/></svg>';
    caja.appendChild(h);
  }
})();

/* Entrada de la portada: negro -> logo -> "Eventos"; al bajar viajan a la esquina izquierda mientras sube el menú */
(() => {
  const intro = document.getElementById('intro');
  const cab = document.querySelector('.cabecera');
  const marca = cab && cab.querySelector('.marca-logo');
  if (!intro || !marca) return;
  const resto = [...cab.querySelectorAll('.cab-in > *')].filter((n) => n !== marca);
  const clon = marca.cloneNode(true);
  clon.removeAttribute('href'); clon.setAttribute('aria-hidden', 'true'); clon.classList.add('intro-marca');
  const sincro = () => { const a = marca.querySelector('.marca-evento'), b = clon.querySelector('.marca-evento'); if (a && b) b.textContent = a.textContent; };
  document.body.appendChild(clon);
  if (window.scrollY > 20) document.documentElement.classList.add('intro-saltada');
  let L, T, w0, h0, S0, x0, y0;
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const ease = (t) => (t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
  function medir() {
    clon.style.transform = 'none'; clon.style.visibility = 'hidden';
    marca.style.visibility = 'visible';
    const r = marca.getBoundingClientRect();
    L = r.left; T = r.top; w0 = r.width; h0 = r.height;
    intro.style.marginTop = -cab.offsetHeight + 'px';
    const alto = Math.min(window.innerHeight * .34, 280), ancho = window.innerWidth * .78;
    S0 = Math.min(alto / (marca.querySelector('img').getBoundingClientRect().height || 70), ancho / w0);
    x0 = (window.innerWidth - w0 * S0) / 2; y0 = (window.innerHeight - h0 * S0) / 2 - window.innerHeight * .04;
    clon.style.setProperty('--k', S0); clon.style.width = (w0 * S0) + 'px';
    sincro(); pinta();
  }
  function pinta() {
    const p = clamp(window.scrollY / (window.innerHeight * .8)), e = ease(p);
    const s = 1 + (1 / S0 - 1) * e, x = x0 + (L - x0) * e, y = y0 + (T - y0) * e;
    clon.style.transform = `translate(${x}px, ${y}px) scale(${s})`;
    // En la portada de solo cielo no hay cabecera: el logo se queda en la esquina.
    const fin = p >= 1 && !document.documentElement.classList.contains('solo-cielo');
    clon.style.visibility = fin ? 'hidden' : 'visible';
    marca.style.visibility = fin ? 'visible' : 'hidden';
    cab.style.background = `rgba(20, 23, 26, ${(.9 * e).toFixed(3)})`;
    cab.style.borderBottomColor = `rgba(227, 192, 124, ${(.22 * e).toFixed(3)})`;
    cab.style.backdropFilter = e > .05 ? '' : 'none';
    const o = clamp((p - .55) / .45);
    resto.forEach((n) => { n.style.opacity = o; n.style.pointerEvents = o < .9 ? 'none' : ''; });
    if (window.scrollY > 20) document.documentElement.classList.add('intro-saltada');
  }
  medir();
  window.addEventListener('scroll', pinta, { passive: true });
  window.addEventListener('resize', medir);
  window.addEventListener('load', medir);
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(sincro, 0); });
})();

/* Pestaña de novedad a la derecha: sale sola una vez por sesión y se pliega sola; el asa la abre y la cierra */
(() => {
  const R = window.RESTAURANTE || {};
  const pe = document.getElementById('pestana-novedad');
  if (!pe || !R.novedad) return;
  pe.hidden = false;
  const asa = pe.querySelector('.pestana-asa');
  let auto; /* sin plegado automático */
  const poner = (abierta) => { pe.classList.toggle('abierta', abierta); asa.setAttribute('aria-expanded', String(abierta)); };
  asa.addEventListener('click', () => { clearTimeout(auto); poner(!pe.classList.contains('abierta')); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pe.classList.contains('abierta')) poner(false); });
  pe.addEventListener('mouseenter', () => clearTimeout(auto));
  pe.addEventListener('focusin', () => clearTimeout(auto));
  // Abierta nada más cargar la página; el asa la pliega y la despliega
  requestAnimationFrame(() => requestAnimationFrame(() => poner(true)));
})();
