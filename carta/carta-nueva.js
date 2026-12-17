/* 2026-12-16 · Carta nueva: intuitiva, sencilla y elegante (une la carta de los círculos con la lista).
   Lee los platos y categorías de datos.js (como siempre: para cambiar un plato, edita datos.js).
   · Cabecera: «Carta» como nombre de la sección, con el número de apartados y platos.
   · Círculos de apartados (como la carta anterior): al tocar uno, de él salen sus platos, cada uno
     con su foto redonda (images/platos/<id>.jpg; si no existe, un círculo con ✦) y la línea de
     nombre, puntos y precio; debajo la descripción y sus alérgenos. Un apartado abierto cada vez.
   · Barra fija bajo la cabecera con el apartado que estás viendo, para cambiar de uno a otro.
   · «Alérgenos»: marcas lo que no puedes tomar y los platos que lo llevan se apagan y lo indican.
   core.js no se toca. */
(() => {
  const R = window.RESTAURANTE || {};
  const raiz = document.documentElement;
  const L = () => (raiz.lang === 'en' ? 'en' : 'es');
  const T = (v) => (v == null ? '' : typeof v === 'object' ? (v[L()] ?? v.es ?? Object.values(v)[0] ?? '') : String(v));
  const money = (n) => new Intl.NumberFormat(L() === 'en' ? 'en-GB' : 'es-ES',
    { style: 'currency', currency: R.moneda || 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; };

  const TXT = {
    es: { cats: 'Categorías de la carta', alerg: 'Alérgenos', filtroAyuda: 'Marca lo que no puedes tomar y te indicamos los platos que lo llevan.',
      quitar: 'Quitar filtro', contiene: 'Contiene', aptos: (n, t) => n + ' de ' + t + ' platos sin lo que has marcado',
      rec: 'Recomendación de la casa', iva: 'Precios con IVA incluido',
      aviso: 'Si tienes alguna alergia o intolerancia, consúltanos: te informamos de cada plato y lo adaptamos si es posible.',
      platos: (n) => n + (n === 1 ? ' plato' : ' platos'), apartados: (n) => n + ' apartados', elige: 'Elige un apartado',
      ver: 'Ver los platos de', cartaDe: 'La carta de' },
    en: { cats: 'Menu categories', alerg: 'Allergens', filtroAyuda: 'Tick what you cannot eat and we will point out the dishes that contain it.',
      quitar: 'Clear filter', contiene: 'Contains', aptos: (n, t) => n + ' of ' + t + ' dishes without what you ticked',
      rec: 'House recommendation', iva: 'Prices include VAT',
      aviso: 'If you have any allergy or intolerance, please ask us: we will tell you about each dish and adapt it where possible.',
      platos: (n) => n + (n === 1 ? ' dish' : ' dishes'), apartados: (n) => n + ' sections', elige: 'Choose a section',
      ver: 'See the dishes of', cartaDe: 'The menu of' },
  };
  const tx = () => TXT[L()];

  // Mismos nombres e iconos que la carta de siempre (copiados de eventos/eventos.js; core.js no se toca).
  const ALG_NOMBRE = {
    gluten: { es: 'Gluten', en: 'Gluten' }, crustaceos: { es: 'Crustáceos', en: 'Crustaceans' }, huevos: { es: 'Huevo', en: 'Egg' },
    pescado: { es: 'Pescado', en: 'Fish' }, cacahuetes: { es: 'Cacahuetes', en: 'Peanuts' }, soja: { es: 'Soja', en: 'Soy' },
    lacteos: { es: 'Lácteos', en: 'Milk' }, frutos_secos: { es: 'Frutos secos', en: 'Nuts' }, apio: { es: 'Apio', en: 'Celery' },
    mostaza: { es: 'Mostaza', en: 'Mustard' }, sesamo: { es: 'Sésamo', en: 'Sesame' }, sulfitos: { es: 'Sulfitos', en: 'Sulphites' },
    altramuces: { es: 'Altramuces', en: 'Lupin' }, moluscos: { es: 'Moluscos', en: 'Molluscs' },
  };
  const ALG_ICONO = {
    gluten: '<path d="M16 30V9" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><ellipse cx="16" cy="5.4" rx="2.4" ry="3.8"/><path d="M16 12c-5 0-8-3-8-7 5 0 8 3 8 7zM16 12c5 0 8-3 8-7-5 0-8 3-8 7zM16 18c-5 0-8-3-8-7 5 0 8 3 8 7zM16 18c5 0 8-3 8-7-5 0-8 3-8 7zM16 24c-5 0-8-3-8-7 5 0 8 3 8 7zM16 24c5 0 8-3 8-7-5 0-8 3-8 7z"/>',
    crustaceos: '<path d="M22 8C12 4 5 11 7 19c1 4 4 7 9 8" stroke="currentColor" stroke-width="5.2" stroke-linecap="round" fill="none"/><path d="M11 24l-1 6 8-2 1-6z"/><path d="M23 7c2-3 5-4 8-3M24 10c3-1 5 0 7 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/>',
    huevos: '<path fill-rule="evenodd" d="M16 3C10.5 3 7 11 7 18a9 9 0 0018 0c0-7-3.5-15-9-15zm-4.5 15.5a1.2 1.2 0 011.2 1.2 3.6 3.6 0 003.6 3.6 1.2 1.2 0 010 2.4 6 6 0 01-6-6 1.2 1.2 0 011.2-1.2z"/>',
    pescado: '<path fill-rule="evenodd" d="M2 16c4-7 13-9 19-3l8-5v16l-8-5c-6 6-15 4-19-3zm6.5-2.5a1.5 1.5 0 103 0 1.5 1.5 0 10-3 0z"/>',
    cacahuetes: '<circle cx="11" cy="11" r="7.5"/><circle cx="21" cy="21" r="7.5"/>',
    soja: '<path d="M4 25C5 12 14 5 28 5c0 13-8 22-24 20z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="10.5" cy="19" r="2.7"/><circle cx="16" cy="14.5" r="2.7"/><circle cx="21.5" cy="10" r="2.7"/>',
    lacteos: '<path d="M8 4h16l-2 24H10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.8 12h14.4l-1.3 16H10.1z"/>',
    frutos_secos: '<circle cx="16" cy="17" r="12"/><path d="M12 4c1-2 3-2 4 0M20 4c-1-2-3-2-4 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    apio: '<path d="M16 29L8 11M16 29V8M16 29l8-18" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" fill="none"/><circle cx="7.5" cy="8" r="4"/><circle cx="16" cy="5" r="4"/><circle cx="24.5" cy="8" r="4"/>',
    mostaza: '<path fill-rule="evenodd" d="M13 2h6v5l3.5 3.5V28a2 2 0 01-2 2h-9a2 2 0 01-2-2V10.5L13 7zm-2.5 13h11v8h-11z"/>',
    sesamo: '<ellipse cx="9" cy="9" rx="2.6" ry="4.6" transform="rotate(-35 9 9)"/><ellipse cx="22" cy="8" rx="2.6" ry="4.6" transform="rotate(30 22 8)"/><ellipse cx="16" cy="16" rx="2.6" ry="4.6" transform="rotate(-70 16 16)"/><ellipse cx="7" cy="23" rx="2.6" ry="4.6" transform="rotate(25 7 23)"/><ellipse cx="24" cy="23" rx="2.6" ry="4.6" transform="rotate(-30 24 23)"/>',
    sulfitos: '<path d="M8 3h16c0 9-2.5 14-8 14S8 12 8 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.6 9h14.8c-.4 5.5-2.7 8-7.4 8s-7-2.5-7.4-8z"/><path d="M16 17v11M10 29h12" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',
    altramuces: '<path d="M16 29V7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><ellipse cx="11.5" cy="23" rx="4" ry="2.6" transform="rotate(-20 11.5 23)"/><ellipse cx="20.5" cy="20.5" rx="4" ry="2.6" transform="rotate(20 20.5 20.5)"/><ellipse cx="11.5" cy="16" rx="3.6" ry="2.4" transform="rotate(-20 11.5 16)"/><ellipse cx="20.5" cy="13.5" rx="3.6" ry="2.4" transform="rotate(20 20.5 13.5)"/>',
    moluscos: '<path d="M16 28L3 15C3 8 9 4 16 4s13 4 13 11z"/><path d="M11 28h10" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
  };
  const icono = (k) => {
    const s = el('span', 'cn-ico'); s.setAttribute('aria-hidden', 'true');
    s.innerHTML = '<svg viewBox="0 0 32 32" fill="currentColor">' + (ALG_ICONO[k] || '<circle cx="16" cy="16" r="6"/>') + '</svg>';
    return s;
  };

  const marcados = new Set();
  const PLATOS = () => (R.platos || []).filter((p) => p.visible !== false);
  let caja, abierta = null, animar = false;
  const base = window.BASE || '';

  // Foto redonda del plato: foto:'...' en datos.js o images/platos/<id>.jpg; si no hay, un círculo con ✦.
  const fotos = {};
  function fotoPlato(p) {
    const f = el('span', 'cn-foto es-vacio'); f.setAttribute('aria-hidden', 'true');
    f.appendChild(el('span', 'cn-foto-estrella', '✦'));
    const src = p.foto || (p.id && R.mediaAuto !== false ? 'images/platos/' + p.id + '.jpg' : '');
    if (!src || fotos[src] === false) return f;
    const img = new Image(); img.alt = ''; img.decoding = 'async';
    img.addEventListener('load', () => { fotos[src] = true; f.classList.remove('es-vacio'); f.replaceChildren(img); });
    img.addEventListener('error', () => { fotos[src] = false; });
    img.src = base + src;
    return f;
  }

  // Nombre de la sección en la cabecera de la página (hero): «Carta» con su resumen.
  function cabecera(cats) {
    const hero = document.querySelector('.pagina-carta .hero');
    if (!hero) return;
    hero.classList.add('cn-hero');
    const hin = hero.querySelector('.hero-in');
    if (!hin) return;
    let orn = hin.querySelector('.cn-hero-orn');
    if (!orn) { orn = el('p', 'cn-hero-orn'); orn.setAttribute('aria-hidden', 'true'); orn.innerHTML = '<i></i><span>✦</span><i></i>';
      const h1 = hin.querySelector('h1'); if (h1) h1.after(orn); }
    let datos = hin.querySelector('.cn-hero-datos');
    if (!datos) { datos = el('p', 'cn-hero-datos'); hin.appendChild(datos); }
    datos.textContent = tx().apartados(cats.length) + '  ·  ' + tx().platos(PLATOS().length) + '  ·  ' + tx().iva;
  }

  // Un color de la paleta de la marca para cada apartado (estilo.css › :root), de claro a oscuro.
  // --c es el fondo del círculo, --ct su letra y --ca el acento del apartado abierto sobre papel.
  const COLORES = [
    ['var(--linea)', 'var(--tinta)', 'var(--castana)'],
    ['var(--miel)', 'var(--tinta)', 'var(--castana)'],
    ['var(--erizo)', 'var(--tinta)', 'var(--castana)'],
    ['var(--castana)', 'var(--papel)', 'var(--castana)'],
    ['var(--musgo)', 'var(--papel)', 'var(--musgo)'],
    ['var(--nuez)', 'var(--miel)', 'var(--nuez)'],
    ['var(--bosque)', 'var(--miel)', 'var(--bosque)'],
  ];
  function colorDe(n, k) {
    const c = COLORES[k % COLORES.length];
    n.style.setProperty('--c', c[0]); n.style.setProperty('--ct', c[1]); n.style.setProperty('--ca', c[2]);
  }

  // Efecto 3D: la escena se inclina hacia el puntero (máx. ~12°) y vuelve suave a su sitio al salir.
  function inclinar(orbita, escena) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let pedido = 0, rx = 0, ry = 0;
    const poner = () => { pedido = 0; escena.style.setProperty('--rx', rx.toFixed(2) + 'deg'); escena.style.setProperty('--ry', ry.toFixed(2) + 'deg'); };
    orbita.addEventListener('pointermove', (e) => {
      const r = orbita.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      ry = x * 24; rx = -y * 24;
      if (!pedido) pedido = requestAnimationFrame(poner);
    });
    orbita.addEventListener('pointerleave', () => { rx = 0; ry = 0; if (!pedido) pedido = requestAnimationFrame(poner); });
  }

  function abrir(id, desplazar) {
    abierta = id; animar = true; pintar();
    if (desplazar) {
      const sec = caja.querySelector('.cn-cat');
      if (sec) setTimeout(() => sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }), 30);
    }
  }

  function pintar() {
    if (!caja) return;
    const t = tx();
    const cats = (R.categorias || []).filter((c) => PLATOS().some((p) => p.categoria === c.id));
    if (!abierta || !cats.some((c) => c.id === abierta)) abierta = cats[0] && cats[0].id;
    const usados = Object.keys(ALG_NOMBRE).filter((k) => PLATOS().some((p) => (p.alergenos || []).includes(k)));
    cabecera(cats);
    caja.textContent = '';

    // 1 · Círculos de apartados (la carta anterior)
    const cir = el('div', 'cn-circulos-caja');
    cir.appendChild(el('p', 'cn-elige', t.elige));
    // 2026-12-17 · Órbita: los círculos giran en anillo, concéntricos a un logo DF en 3D en el centro.
    // Anillos finos de fondo, el sello DF en relieve y la escena se inclina siguiendo el ratón o el dedo.
    const orbita = el('div', 'cn-orbita');
    const escena = el('div', 'cn-escena');
    for (let r = 1; r <= 3; r++) { const a = el('span', 'cn-anillo cn-anillo-' + r); a.setAttribute('aria-hidden', 'true'); escena.appendChild(a); }
    const sello = el('div', 'cn-sello'); sello.setAttribute('role', 'img'); sello.setAttribute('aria-label', 'De Floriana');
    sello.innerHTML = '<span class="cn-sello-brillo" aria-hidden="true"></span><span class="cn-sello-df" aria-hidden="true">' +
      '<span class="cn-sello-d">D</span><span class="cn-sello-raya"></span><span class="cn-sello-f">F</span></span>';
    escena.appendChild(sello);
    orbita.appendChild(escena);
    const panal = escena;
    cats.forEach((c, k) => {
      const fila = el('div', 'cn-pos');
      fila.style.setProperty('--a', (k * 360 / cats.length) + 'deg');
      panal.appendChild(fila);
      const n = PLATOS().filter((p) => p.categoria === c.id).length;
      const b = el('button', 'cn-circulo' + (c.id === abierta ? ' activa' : '')); b.type = 'button';
      colorDe(b, k);
      b.setAttribute('aria-pressed', c.id === abierta ? 'true' : 'false');
      b.setAttribute('aria-label', t.ver + ' ' + T(c.nombre) + ' (' + t.platos(n) + ')');
      b.append(el('span', 'cn-circulo-nombre', T(c.nombre)), el('span', 'cn-circulo-n', t.platos(n)), el('span', 'cn-circulo-mas', c.id === abierta ? '—' : '+'));
      b.addEventListener('click', () => abrir(c.id, true));
      fila.appendChild(b);
    });
    cir.appendChild(orbita);
    inclinar(orbita, escena);

    // 2 · Barra fija con el apartado que se está viendo
    const nav = el('nav', 'cn-nav'); nav.setAttribute('aria-label', t.cats);
    const navIn = el('div', 'cn-nav-in');
    cats.forEach((c) => {
      const a = el('button', 'cn-chip' + (c.id === abierta ? ' activa' : ''), T(c.nombre)); a.type = 'button';
      if (c.id === abierta) a.setAttribute('aria-current', 'true');
      a.addEventListener('click', () => abrir(c.id, true));
      navIn.appendChild(a);
    });
    nav.appendChild(navIn);

    const cuerpo = el('div', 'cn-in');

    // 3 · Filtro de alérgenos (plegado)
    const filtro = el('details', 'cn-filtro');
    if (marcados.size) filtro.open = true;
    const sum = el('summary'); sum.append(el('span', 'cn-filtro-t', t.alerg));
    if (marcados.size) sum.append(el('span', 'cn-filtro-n', String(marcados.size)));
    filtro.appendChild(sum);
    const panel = el('div', 'cn-filtro-panel');
    panel.appendChild(el('p', 'cn-filtro-ayuda', t.filtroAyuda));
    const lista = el('ul', 'cn-filtro-lista');
    usados.forEach((k) => {
      const li = el('li'); const b = el('button', 'cn-alg'); b.type = 'button';
      b.setAttribute('aria-pressed', marcados.has(k) ? 'true' : 'false');
      b.append(icono(k), el('span', null, T(ALG_NOMBRE[k])));
      b.addEventListener('click', () => { marcados.has(k) ? marcados.delete(k) : marcados.add(k); animar = false; pintar(); });
      li.appendChild(b); lista.appendChild(li);
    });
    panel.appendChild(lista);
    if (marcados.size) {
      const total = PLATOS().length;
      const aptos = PLATOS().filter((p) => !(p.alergenos || []).some((a) => marcados.has(a))).length;
      const pie = el('p', 'cn-filtro-pie'); pie.append(el('span', null, t.aptos(aptos, total)));
      const q = el('button', 'cn-quitar', t.quitar); q.type = 'button'; q.addEventListener('click', () => { marcados.clear(); animar = false; pintar(); });
      pie.appendChild(q); panel.appendChild(pie);
    }
    filtro.appendChild(panel);
    cuerpo.appendChild(filtro);

    // 4 · El apartado abierto: de su círculo salen los platos
    const i = cats.findIndex((c) => c.id === abierta);
    const c = cats[i];
    if (c) {
      const sec = el('section', 'cn-cat' + (animar ? ' sale' : '')); sec.id = 'cn-' + c.id;
      colorDe(sec, i); colorDe(cuerpo, i); colorDe(nav, i);
      const cab = el('header', 'cn-cat-cab');
      cab.append(el('p', 'cn-num', String(i + 1).padStart(2, '0') + ' / ' + String(cats.length).padStart(2, '0')), el('h2', null, T(c.nombre)));
      sec.appendChild(cab);
      const ul = el('ul', 'cn-platos');
      PLATOS().filter((p) => p.categoria === c.id).forEach((p, j) => {
        const algs = p.alergenos || [];
        const choca = algs.filter((a) => marcados.has(a));
        const li = el('li', 'cn-plato' + (p.destacado ? ' cn-rec' : '') + (choca.length ? ' cn-choca' : ''));
        li.style.setProperty('--j', j);
        li.appendChild(fotoPlato(p));
        const info = el('div', 'cn-info');
        const linea = el('div', 'cn-linea');
        const nom = el('h3', 'cn-nombre', T(p.nombre));
        if (p.destacado) { const e = el('span', 'cn-estrella', '✦'); e.title = t.rec; e.setAttribute('aria-label', t.rec); nom.prepend(e); }
        linea.append(nom, el('span', 'cn-puntos'), el('span', 'cn-precio', p.precioTexto ? T(p.precioTexto) : money(p.precio)));
        info.appendChild(linea);
        if (p.descripcion) info.appendChild(el('p', 'cn-desc', T(p.descripcion)));
        if (algs.length) {
          const fa = el('p', 'cn-algs');
          algs.forEach((a) => { const ic = icono(a); ic.removeAttribute('aria-hidden'); ic.setAttribute('role', 'img');
            ic.setAttribute('aria-label', T(ALG_NOMBRE[a] || a)); ic.title = T(ALG_NOMBRE[a] || a);
            if (marcados.has(a)) ic.classList.add('cn-ico-choca'); fa.appendChild(ic); });
          info.appendChild(fa);
        }
        if (choca.length) info.appendChild(el('p', 'cn-contiene', t.contiene + ': ' + choca.map((a) => T(ALG_NOMBRE[a]).toLowerCase()).join(', ')));
        li.appendChild(info);
        ul.appendChild(li);
      });
      sec.appendChild(ul);
      // Al final del apartado, paso al siguiente
      const sig = cats[i + 1];
      if (sig) { const b = el('button', 'cn-siguiente', T(sig.nombre) + ' →'); b.type = 'button'; b.addEventListener('click', () => abrir(sig.id, true)); sec.appendChild(b); }
      cuerpo.appendChild(sec);
    }

    const pieCarta = el('footer', 'cn-pie');
    const ley = el('p', 'cn-leyenda'); ley.append(el('span', 'cn-estrella', '✦'), document.createTextNode(' ' + t.rec + ' · ' + t.iva));
    pieCarta.append(ley, el('p', 'cn-aviso', t.aviso));
    cuerpo.appendChild(pieCarta);

    caja.append(cir, nav, cuerpo);
    animar = false;
    altoCabecera();
    const activa = nav.querySelector('.cn-chip.activa');
    if (activa) nav.scrollLeft = activa.offsetLeft - (nav.clientWidth - activa.offsetWidth) / 2;
  }

  // La barra queda justo debajo de la cabecera de la web.
  function altoCabecera() {
    const cab = document.querySelector('.cabecera');
    const alto = () => { if (cab) raiz.style.setProperty('--cn-cab', cab.offsetHeight + 'px'); };
    alto();
    if (cab && window.ResizeObserver && !altoCabecera.ro) { altoCabecera.ro = new ResizeObserver(alto); altoCabecera.ro.observe(cab); }
  }

  function iniciar() {
    caja = document.querySelector('[data-carta-nueva]');
    if (!caja) return;
    const h = (location.hash || '').replace('#cn-', '');
    if (h && (R.categorias || []).some((c) => c.id === h)) abierta = h;
    pintar();
    new MutationObserver(() => { animar = false; pintar(); }).observe(raiz, { attributes: true, attributeFilter: ['lang'] });
    // Al pasar de móvil a pantalla grande (o girar el móvil) el panal cambia de filas.
    const mq = matchMedia('(max-width: 699px)');
    if (mq.addEventListener) mq.addEventListener('change', () => { animar = false; pintar(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(iniciar, 0));
  else setTimeout(iniciar, 0);
})();
