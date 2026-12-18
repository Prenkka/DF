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

  // 2026-12-17 (2) · Un dibujo de línea para cada apartado, con el trazo fino de los dibujos de la web
  // (pez y filete de eventos). Cada uno tiene su gesto al pasar el ratón o tocarlo (carta-nueva.css › Emblemas):
  // compartir: los tenedores se acercan · ensaladas: las hojas se mecen · panes: la tapa de la burger sube ·
  // arroces: sale vapor de la paella · clásicos: se levanta la campana · brasas: las llamas avivan · postres: la cereza bota.
  const CAPAS_LOGO = 14;
  const EMBLEMA = {
    compartir: '<svg viewBox="0 0 64 64"><ellipse cx="32" cy="38" rx="20" ry="8"/><ellipse cx="32" cy="36.5" rx="13" ry="4.6" class="fino"/>' +
      '<circle cx="27" cy="35.5" r="2.4"/><circle cx="34" cy="34.5" r="2.4"/><circle cx="37" cy="38" r="2.4"/><circle cx="29.5" cy="39" r="2"/>' +
      '<g class="m-izq"><path d="M10 14v9c0 2.5 1.5 4 3.5 4s3.5-1.5 3.5-4v-9M13.5 14v9M13.5 27v18"/></g>' +
      '<g class="m-der"><path d="M50.5 45V27M50.5 27c-3.5 0-4.5-4.5-4.5-7.5S47.5 13 50.5 13s4.5 3.5 4.5 6.5-1 7.5-4.5 7.5"/></g></svg>',
    ensaladas: '<svg viewBox="0 0 64 64"><path d="M10 34h44c0 11-9.5 18-22 18S10 45 10 34Z"/><path d="M24 52h16" class="fino"/>' +
      '<g class="m-hoja h1"><path d="M22 34c-6-4-7-11-3-16 5 3 7 10 3 16Z"/><path d="M22 34c-2-5-2.5-9-3-16" class="fino"/></g>' +
      '<g class="m-hoja h2"><path d="M32 34c-3-7-1-15 4-19 3 5 2 13-4 19Z"/><path d="M32 34c1-6 2.5-12 4-19" class="fino"/></g>' +
      '<g class="m-hoja h3"><path d="M41 34c1-6 6-10 12-10-1 6-6 10-12 10Z"/></g><circle cx="27" cy="31" r="2.6" class="m-tomate"/></svg>',
    panes: '<svg viewBox="0 0 64 64"><g class="m-tapa"><path d="M14 30c0-9 8-14 18-14s18 5 18 14Z"/><path d="M24 22l1 1M32 20l1 1M40 22l1 1" class="fino"/></g>' +
      '<path d="M13 34c4 3 8-2 12 1s8-2 12 1 8-2 12-1"/><path d="M14 38.5h36" class="fino"/><rect x="14" y="41" width="36" height="5" rx="2.5"/>' +
      '<path d="M15 49h34c0 3-2 5-5 5H20c-3 0-5-2-5-5Z"/></svg>',
    arroces: '<svg viewBox="0 0 64 64"><path d="M4 40h8M52 40h8"/><path d="M12 38c0 6 9 10 20 10s20-4 20-10"/><ellipse cx="32" cy="38" rx="20" ry="6"/>' +
      '<path d="M22 37l3-1M30 39l3-1M39 36.5l3 1M26 40.5l2 .5M37 40l2-.5" class="fino"/><circle cx="34" cy="36" r="1.6" class="lleno"/>' +
      '<g class="m-vapor"><path d="M24 28c-3-3 3-5 0-9s3-5 0-8"/><path d="M32 27c-3-3 3-5 0-9s3-5 0-8"/><path d="M40 28c-3-3 3-5 0-9s3-5 0-8"/></g></svg>',
    clasicos: '<svg viewBox="0 0 64 64"><path d="M8 46h48"/><path d="M12 50h40" class="fino"/>' +
      '<g class="m-campana"><path d="M12 44c0-11 9-19 20-19s20 8 20 19Z"/><path d="M32 25v-3M29 22h6"/><path d="M19 38c1-5 4-8 8-9.5" class="fino"/></g>' +
      '<g class="m-dentro"><ellipse cx="32" cy="43" rx="9" ry="2.6" class="fino"/></g></svg>',
    brasas: '<svg viewBox="0 0 64 64"><path d="M10 44h44M10 50h44" /><path d="M16 44v6M26 44v6M38 44v6M48 44v6" class="fino"/>' +
      '<g class="m-llama l1"><path d="M22 42c-5-3-5-9-1-13 0 3 2 4 3 4 0-5 2-8 5-10-1 5 4 8 4 13 0 3-2 5-4 6"/></g>' +
      '<g class="m-llama l2"><path d="M36 42c-3-2-3-6 0-9 0 2 1.5 3 2.5 3 0-3 1.5-5 3.5-6-.5 3 3 5 3 8.5 0 2-1.5 3-3 3.5"/></g>' +
      '<circle cx="18" cy="20" r="1" class="lleno m-chispa c1"/><circle cx="44" cy="16" r="1" class="lleno m-chispa c2"/></svg>',
    postres: '<svg viewBox="0 0 64 64"><path d="M10 50h44"/><path d="M16 50V34l32-8v24"/><path d="M16 34l32-8M16 41l32-7" class="fino"/>' +
      '<path d="M16 34c3 3 6-1 9 1.5s6-1.5 9 0 6-2 9 0 4-3 5-4" class="fino"/>' +
      '<g class="m-cereza"><circle cx="34" cy="20" r="4"/><path d="M34 16c1-4 4-6 8-7" class="fino"/></g></svg>',
    _: '<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="16"/><path d="M32 22v24M20 34h24" class="fino"/></svg>',
  };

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

  // 2026-12-18 (3) · Fondo artístico tras los medallones: un grabado de castaños en línea de oro muy
  // tenue sobre el papel, de la misma familia que el pueblo dibujado de la cabecera. Dos ramas de
  // castaño (hojas dentadas con sus nervios, erizos abiertos y castañas) entran por los lados y, abajo,
  // la línea de los montes del Bierzo con castaños y casitas con humo. Se dibuja una vez y se reutiliza.
  let GRABADO = null;
  function grabadoFondo() {
    if (!GRABADO) {
      let s = 7; // azar con semilla: siempre el mismo dibujo
      const az = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      const f = (n) => n.toFixed(1);
      // Hoja de castaño: lanceolada, dentada como sierra y con nervios rectos que acaban en cada diente.
      const hoja = (x, y, a, L, W, cur) => {
        const n = 13, ar = [], ab = [], ner = [];
        W *= .66; // hoja larga y estrecha, como la del castaño
        const pt = (t, lado, extra) => {
          const w = W * Math.pow(Math.sin(Math.PI * Math.min(t, 1)), .8) + extra;
          return [t * L, lado * w + cur * L * t * t];
        };
        for (let k = 0; k <= n; k++) {
          const t = k / n, tm = (k + .7) / n;
          [[ar, -1], [ab, 1]].forEach(([lst, lado]) => {
            lst.push(pt(t, lado, 0));
            if (k < n && k > 0) lst.push(pt(tm, lado, W * .26 * Math.sin(Math.PI * tm)));
          });
          if (k > 0 && k < n) {
            const m = pt(t - .05, 0, 0), d1 = pt(tm, -1, W * .1 * Math.sin(Math.PI * tm)), d2 = pt(tm, 1, W * .1 * Math.sin(Math.PI * tm));
            ner.push('M' + f(m[0]) + ' ' + f(m[1]) + 'L' + f(d1[0]) + ' ' + f(d1[1]) + 'M' + f(m[0]) + ' ' + f(m[1]) + 'L' + f(d2[0]) + ' ' + f(d2[1]));
          }
        }
        const borde = 'M0 0' + ar.map((p) => 'L' + f(p[0]) + ' ' + f(p[1])).join('') + ab.reverse().map((p) => 'L' + f(p[0]) + ' ' + f(p[1])).join('') + 'Z';
        let medio = 'M' + f(-L * .12) + ' 0';
        for (let k = 1; k <= 8; k++) { const p = pt(k / 8, 0, 0); medio += 'L' + f(p[0]) + ' ' + f(p[1]); }
        return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + f(a) + ')"><path class="cn-gr-hoja" d="' + borde + '"/>' +
          '<path class="cn-gr-nervio" d="' + medio + ner.join('') + '"/></g>';
      };
      // Erizo abierto: la cáscara redonda partida en tres valvas, púas finas alrededor y dos castañas dentro.
      const erizo = (x, y, r, a) => {
        let p = '';
        for (let k = 0; k < 72; k++) {
          const t = k / 72 * Math.PI * 2;
          const r1 = r * (1 + az() * .06), r2 = r * (1.34 + az() * .3), d = (az() - .5) * .3;
          p += 'M' + f(Math.cos(t) * r1) + ' ' + f(Math.sin(t) * r1) + 'L' + f(Math.cos(t + d) * r2) + ' ' + f(Math.sin(t + d) * r2);
        }
        // tres valvas: arcos con una pequeña abertura entre ellos
        let v = '';
        [-.5, 1.6, 3.7].forEach((t0) => {
          const t1 = t0 + 1.82;
          v += 'M' + f(Math.cos(t0) * r) + ' ' + f(Math.sin(t0) * r) + 'A' + r + ' ' + r + ' 0 0 1 ' + f(Math.cos(t1) * r) + ' ' + f(Math.sin(t1) * r) +
            'Q' + f(Math.cos(t1 + .14) * r * .55) + ' ' + f(Math.sin(t1 + .14) * r * .55) + ' 0 0';
        });
        const cast = (cx, cy, e, g) => '<g transform="translate(' + f(cx) + ' ' + f(cy) + ') rotate(' + g + ') scale(' + f(e) + ')">' +
          '<path class="cn-gr-castana" d="M0 -14C9 -14 15 -4 14 5 13 11 8 14 0 14 -8 14 -13 11 -14 5 -15 -4 -9 -14 0 -14Z"/>' +
          '<path class="cn-gr-nervio" d="M-9 8C-3 5 3 5 9 8M-1 -14L0 -17"/></g>';
        return '<g transform="translate(' + f(x) + ' ' + f(y) + ') rotate(' + a + ')">' +
          '<path class="cn-gr-pua" d="' + p + '"/><path class="cn-gr-valva" d="' + v + '"/>' +
          cast(-r * .3, -r * .05, r / 30, -16) + cast(r * .32, r * .02, r / 32, 18) + '</g>';
      };
      // Rama de castaño: un tallo curvo (Bézier) del que salen ramitas; al final de cada una, un manojo
      // de hojas y, a veces, un erizo colgado de su rabillo. Todo arranca del propio tallo.
      const bz = (P, t) => [0, 1].map((i) => (1 - t) ** 3 * P[0][i] + 3 * (1 - t) ** 2 * t * P[1][i] + 3 * (1 - t) * t * t * P[2][i] + t ** 3 * P[3][i]);
      const rama = (P, ramitas) => {
        let d = 'M' + P[0].join(' ') + 'C' + P.slice(1).map((q) => q.join(' ')).join(' '), dib = '';
        ramitas.forEach(({ t, dx, dy, hojas, er }) => {
          const [x0, y0] = t >= 1 ? P[3] : bz(P, t), x1 = x0 + dx, y1 = y0 + dy;
          if (t < 1) d += 'M' + f(x0) + ' ' + f(y0) + 'Q' + f(x0 + dx * .5 - dy * .18) + ' ' + f(y0 + dy * .5 + dx * .18) + ' ' + f(x1) + ' ' + f(y1);
          hojas.forEach((h) => { dib += hoja(x1, y1, ...h); });
          if (er) {
            const [r, ang, lr] = er, ex = x1 + Math.cos(ang * Math.PI / 180) * lr, ey = y1 + Math.sin(ang * Math.PI / 180) * lr;
            d += 'M' + f(x1) + ' ' + f(y1) + 'L' + f(ex) + ' ' + f(ey);
            dib += erizo(ex + Math.cos(ang * Math.PI / 180) * r, ey + Math.sin(ang * Math.PI / 180) * r, r, ang + 90);
          }
        });
        return '<path class="cn-gr-tallo" d="' + d + '"/>' + dib;
      };
      const estrella = (x, y, r) => '<path class="cn-gr-astro" d="M' + x + ' ' + (y - r) + 'Q' + x + ' ' + y + ' ' + (x + r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y + r) +
        'Q' + x + ' ' + y + ' ' + (x - r) + ' ' + y + 'Q' + x + ' ' + y + ' ' + x + ' ' + (y - r) + 'Z"/>';
      const izq = '<svg class="cn-gr cn-gr-izq" viewBox="0 0 600 520" aria-hidden="true" focusable="false"><g class="cn-gr-rama">' +
        rama([[-20, 90], [170, 50], [330, 330], [540, 350]], [
          { t: .2, dx: 46, dy: -22, hojas: [[-40, 110, 26, .06], [-2, 120, 26, -.05], [-80, 85, 20, .05]] },
          { t: .36, dx: 30, dy: 70, hojas: [[70, 110, 26, -.06], [30, 90, 22, .05]], er: [30, 115, 26] },
          { t: .55, dx: 70, dy: -40, hojas: [[-30, 115, 26, .06], [10, 105, 24, -.05], [50, 80, 19, .06]], er: [24, -60, 18] },
          { t: .78, dx: 30, dy: 50, hojas: [[60, 95, 22, -.05], [20, 80, 19, .05]] },
          { t: 1, dx: 0, dy: 0, hojas: [[-8, 100, 24, .05], [26, 85, 20, -.06], [-44, 70, 17, .05]] }]) +
        '</g>' + estrella(470, 150, 7) + estrella(70, 330, 5) + estrella(560, 460, 4) + '</svg>';
      const der = '<svg class="cn-gr cn-gr-der" viewBox="0 0 600 520" aria-hidden="true" focusable="false"><g class="cn-gr-rama">' +
        rama([[620, 470], [450, 480], [330, 190], [130, 170]], [
          { t: .18, dx: -40, dy: 40, hojas: [[150, 105, 24, -.05], [185, 115, 25, .05], [115, 80, 19, -.05]], er: [28, 95, 20] },
          { t: .4, dx: -70, dy: 30, hojas: [[165, 110, 25, .06], [200, 95, 22, -.05], [125, 80, 18, .05]] },
          { t: .6, dx: 20, dy: -60, hojas: [[-80, 100, 23, .05], [-120, 85, 20, -.06]], er: [22, -20, 16] },
          { t: .8, dx: -30, dy: 50, hojas: [[110, 90, 21, -.05], [150, 80, 19, .05]] },
          { t: 1, dx: 0, dy: 0, hojas: [[188, 95, 23, -.05], [155, 80, 19, .06], [222, 70, 17, -.05]] }]) +
        '</g>' + estrella(140, 380, 6) + estrella(520, 110, 5) + estrella(40, 470, 4) + '</svg>';
      // Abajo, los montes del Bierzo: dos líneas de sierra, castaños de copa redonda y casitas con humo.
      let monte1 = 'M0 120', monte2 = 'M0 135';
      for (let x = 0; x <= 1600; x += 40) {
        monte1 += 'L' + x + ' ' + f(112 - 26 * Math.sin(x / 260) - 12 * Math.sin(x / 97 + 1));
        monte2 += 'L' + x + ' ' + f(138 - 14 * Math.sin(x / 190 + 2) - 6 * Math.sin(x / 61));
      }
      const castano = (x, y, r) => {
        // Copa redonda de festones (como los castaños de la cabecera) y tronco que se abre en dos ramas.
        const cy = y - r * 1.55, n = 11;
        let c = '';
        for (let k = 0; k <= n; k++) {
          const t = Math.PI * (.62 + k / n * 1.76), tm = Math.PI * (.62 + (k - .5) / n * 1.76);
          const px = x + Math.cos(t) * r, py = cy + Math.sin(t) * r * .9;
          c += k ? 'Q' + f(x + Math.cos(tm) * r * 1.3) + ' ' + f(cy + Math.sin(tm) * r * 1.17) + ' ' + f(px) + ' ' + f(py) : 'M' + f(px) + ' ' + f(py);
        }
        return '<path class="cn-gr-arbol" d="' + c + 'M' + f(x - r * .14) + ' ' + y + 'C' + f(x - r * .08) + ' ' + f(y - r * .4) + ' ' + f(x - r * .1) + ' ' + f(y - r * .6) + ' ' + f(x - r * .36) + ' ' + f(cy + r * .82) +
          'M' + f(x + r * .14) + ' ' + y + 'C' + f(x + r * .08) + ' ' + f(y - r * .4) + ' ' + f(x + r * .1) + ' ' + f(y - r * .6) + ' ' + f(x + r * .36) + ' ' + f(cy + r * .82) +
          'M' + f(x) + ' ' + f(y - r * .55) + 'L' + f(x) + ' ' + f(cy + r * .3) + '"/>';
      };
      const casa = (x, y, w) => '<path class="cn-gr-arbol" d="M' + x + ' ' + y + 'V' + (y - w * .6) + 'L' + (x + w / 2) + ' ' + (y - w) + 'L' + (x + w) + ' ' + (y - w * .6) + 'V' + y +
        'M' + (x + w * .4) + ' ' + y + 'V' + (y - w * .3) + 'H' + (x + w * .6) + 'V' + y + 'M' + (x + w * .72) + ' ' + (y - w * .78) + 'V' + (y - w * 1.02) + 'H' + (x + w * .84) + 'V' + (y - w * .68) + '"/>' +
        '<path class="cn-gr-humo" d="M' + (x + w * .78) + ' ' + (y - w * 1.1) + 'c-6 -8 8 -12 2 -22s8 -12 4 -22"/>';
      const valle = '<svg class="cn-gr cn-gr-valle" viewBox="0 0 1600 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">' +
        '<path class="cn-gr-monte" d="' + monte1 + '"/><path class="cn-gr-monte cn-gr-monte2" d="' + monte2 + '"/>' +
        [[90, 128, 16], [130, 132, 11], [300, 140, 13], [520, 136, 15], [560, 138, 10], [1040, 140, 14], [1240, 132, 17], [1282, 136, 11], [1500, 130, 15], [1540, 134, 10]]
          .map((a) => castano(...a)).join('') +
        casa(205, 140, 22) + casa(236, 141, 16) + casa(1130, 140, 20) + casa(1385, 134, 18) +
        '<path class="cn-gr-monte cn-gr-monte2" d="M0 152H1600"/></svg>';
      GRABADO = izq + der + valle;
    }
    const g = el('div', 'cn-grabado'); g.setAttribute('aria-hidden', 'true');
    g.innerHTML = GRABADO;
    return g;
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
    cir.appendChild(grabadoFondo());
    cir.appendChild(el('p', 'cn-elige', t.elige));
    // 2026-12-17 · Órbita: los círculos giran en anillo, concéntricos a un logo DF en 3D en el centro.
    // Anillos finos de fondo, el sello DF en relieve y la escena se inclina siguiendo el ratón o el dedo.
    const orbita = el('div', 'cn-orbita');
    const escena = el('div', 'cn-escena');
    for (let r = 1; r <= 3; r++) { const a = el('span', 'cn-anillo cn-anillo-' + r); a.setAttribute('aria-hidden', 'true'); escena.appendChild(a); }
    // 2026-12-17 (2) · Logo DF de verdad en 3D y sin fondo: la misma letra repetida en capas a distinta
    // profundidad (translateZ), las de detrás más oscuras, la de delante en oro. Gira despacio y con el ratón.
    const sello = el('div', 'cn-sello cn-logo3d'); sello.setAttribute('role', 'img'); sello.setAttribute('aria-label', 'De Floriana');
    let capas = '';
    for (let i = CAPAS_LOGO - 1; i >= 0; i--) {
      capas += '<span class="cn-capa' + (i === 0 ? ' cn-capa-frente' : '') + '" style="--i:' + i + '" aria-hidden="true">' +
        '<span class="cn-sello-d">D</span><span class="cn-sello-raya"></span><span class="cn-sello-f">F</span></span>';
    }
    sello.innerHTML = '<span class="cn-logo-giro">' + capas + '</span><span class="cn-logo-sombra" aria-hidden="true"></span>';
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
      b.classList.add('cn-emb-' + c.id);
      // 2026-12-18 · Medallón: doble filete dorado, el nombre escrito siguiendo el borde de arriba,
      // los platos en el de abajo y el dibujo del apartado en el centro (como un sello o una vajilla fina).
      b.classList.add('cn-medallon');
      const nom = T(c.nombre).toUpperCase();
      const fs = Math.min(7.4, 168 / (nom.length * .8)).toFixed(2);
      const id = 'cn-arco-' + c.id + '-' + k;
      const med = el('span', 'cn-med'); med.setAttribute('aria-hidden', 'true');
      med.innerHTML = '<svg class="cn-med-aro" viewBox="0 0 100 100">' +
        '<defs><path id="' + id + 'a" d="M 14.93 70.25 A 40.5 40.5 0 1 1 85.07 70.25"/><path id="' + id + 'b" d="M 13 50 A 37 37 0 0 0 87 50"/></defs>' +
        '<circle cx="50" cy="50" r="48.6" class="cn-med-f1"/><circle cx="50" cy="50" r="46.6" class="cn-med-f2"/>' +
        '<circle cx="50" cy="50" r="31" class="cn-med-f3"/><circle cx="50" cy="50" r="31" class="cn-med-banda"/>' +
        '<g class="cn-med-letras"><text style="font-size:' + fs + 'px"><textPath href="#' + id + 'a" startOffset="50%" text-anchor="middle">' + nom + '</textPath></text>' +
        '<text class="cn-med-n"><textPath href="#' + id + 'b" startOffset="50%" text-anchor="middle">✦  ' + t.platos(n).toUpperCase() + '  ✦</textPath></text></g>' +
        '<path d="M 7 50 h 4 M 89 50 h 4" class="cn-med-f2"/></svg>' +
        '<span class="cn-emblema">' + (EMBLEMA[c.id] || EMBLEMA._) + '</span>';
      b.append(med);
      // Al tocar en el móvil también se anima (en escritorio basta con pasar el ratón)
      b.addEventListener('pointerdown', () => { b.classList.remove('juega'); void b.offsetWidth; b.classList.add('juega'); });
      b.addEventListener('click', () => abrir(c.id, true));
      fila.appendChild(b);
    });
    cir.appendChild(orbita);
    // 2026-12-18 · El logo y la órbita quedan quietos (sin inclinación con el ratón).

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
