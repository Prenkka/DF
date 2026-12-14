/* ResLab · motor común de las plantillas. No hace falta tocarlo: el contenido se edita en datos.js */
(() => {
  'use strict';
  const R = window.RESTAURANTE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  const UI = {
    es: { inicio: 'Inicio', volver: '← Volver al inicio', espacios: 'Espacios', reservasNav: 'Reservas', menusEventos: 'Menús', grandesEventos: 'Grandes eventos', evMenusSobre: 'Celebraciones', colaboradores: 'Colaboradores', abrirSubmenu: 'Ver opciones de Eventos', historia: 'Nuestra esencia', cocina: 'Cocina', carta: 'Carta', cartaCompleta: 'Carta completa', verCarta: 'Ver la carta', destacados: 'Platos destacados', degustacion: 'Menú degustación', novedad: 'Novedad', masInfo: 'Más información', maridaje: 'Maridaje', galeria: 'Galería', sala: 'La sala', contacto: 'Contacto', horario: 'Horario', direccion: 'Dónde estamos', abrirMapa: 'Abrir en el mapa', llamar: 'Llamar', reservar: 'Reservar mesa', reservas: 'Reserva tu mesa', fecha: 'Fecha', hora: 'Hora', personas: 'Comensales', nombre: 'Nombre', telefono: 'Teléfono', notas: 'Alergias o comentarios', enviarWa: 'Enviar por WhatsApp', enviarMail: 'Enviar por email', reservaOk: 'Se ha abierto tu mensaje. ¡Gracias, te confirmaremos enseguida!', recomendado: 'Recomendado', alergenos: 'Alérgenos', fotoAqui: 'Foto', videoAqui: 'Vídeo', hechoCon: 'Carta digital creada con ResLab', derechos: 'Todos los derechos reservados', avisoAlergenos: 'Consulta con el personal si tienes alguna alergia o intolerancia.', platos: 'platos', plato: 'plato', tocaVer: 'Toca para ver', tocaCerrar: 'Toca para cerrar' },
    en: { inicio: 'Home', volver: '← Back to home', espacios: 'Spaces', reservasNav: 'Bookings', menusEventos: 'Menus', grandesEventos: 'Large events', evMenusSobre: 'Celebrations', colaboradores: 'Partners', abrirSubmenu: 'Show Events options', historia: 'Our essence', cocina: 'Cuisine', carta: 'Menu', cartaCompleta: 'Full menu', verCarta: 'See the menu', destacados: 'Signature dishes', degustacion: 'Tasting menu', novedad: 'News', masInfo: 'More information', maridaje: 'Wine pairing', galeria: 'Gallery', sala: 'The dining room', contacto: 'Contact', horario: 'Opening hours', direccion: 'Find us', abrirMapa: 'Open in maps', llamar: 'Call', reservar: 'Book a table', reservas: 'Book your table', fecha: 'Date', hora: 'Time', personas: 'Guests', nombre: 'Name', telefono: 'Phone', notas: 'Allergies or notes', enviarWa: 'Send via WhatsApp', enviarMail: 'Send by email', reservaOk: 'Your message is ready to send. Thank you, we will confirm shortly!', recomendado: 'Recommended', alergenos: 'Allergens', fotoAqui: 'Photo', videoAqui: 'Video', hechoCon: 'Digital menu made with ResLab', derechos: 'All rights reserved', avisoAlergenos: 'Please tell our staff about any allergy or intolerance.', platos: 'dishes', plato: 'dish', tocaVer: 'Tap to view', tocaCerrar: 'Tap to close' },
  };
  const ALERGENOS = {
    gluten: { es: 'Gluten', en: 'Gluten' }, crustaceos: { es: 'Crustáceos', en: 'Crustaceans' }, huevos: { es: 'Huevo', en: 'Egg' },
    pescado: { es: 'Pescado', en: 'Fish' }, cacahuetes: { es: 'Cacahuetes', en: 'Peanuts' }, soja: { es: 'Soja', en: 'Soy' },
    lacteos: { es: 'Lácteos', en: 'Milk' }, frutos_secos: { es: 'Frutos secos', en: 'Nuts' }, apio: { es: 'Apio', en: 'Celery' },
    mostaza: { es: 'Mostaza', en: 'Mustard' }, sesamo: { es: 'Sésamo', en: 'Sesame' }, sulfitos: { es: 'Sulfitos', en: 'Sulphites' },
    altramuces: { es: 'Altramuces', en: 'Lupin' }, moluscos: { es: 'Moluscos', en: 'Molluscs' },
  };

  // Iconos en miniatura de los 14 alérgenos (dibujados a mano, color = el del texto)
  const ICONO = {
    gluten: '<path d="M16 30V9" stroke="currentColor" stroke-width="2" stroke-linecap="round" fill="none"/><ellipse cx="16" cy="5.4" rx="2.4" ry="3.8"/><path d="M16 12c-5 0-8-3-8-7 5 0 8 3 8 7zM16 12c5 0 8-3 8-7-5 0-8 3-8 7zM16 18c-5 0-8-3-8-7 5 0 8 3 8 7zM16 18c5 0 8-3 8-7-5 0-8 3-8 7zM16 24c-5 0-8-3-8-7 5 0 8 3 8 7zM16 24c5 0 8-3 8-7-5 0-8 3-8 7z"/>',
    crustaceos: '<path d="M22 8C12 4 5 11 7 19c1 4 4 7 9 8" stroke="currentColor" stroke-width="5.200" stroke-linecap="round" fill="none"/><path d="M11 24l-1 6 8-2 1-6z"/><path d="M10 8.500l2 4.500M6.800 14l4.800 1.500M7 20l4.500-1" stroke="var(--ico-bg)" stroke-width="1.300" stroke-linecap="round"/><path d="M23 7c2-3 5-4 8-3M24 10c3-1 5 0 7 2" stroke="currentColor" stroke-width="1.500" stroke-linecap="round" fill="none"/><circle cx="21" cy="9.500" r="1.200" fill="var(--ico-bg)"/>',
    huevos: '<path fill-rule="evenodd" d="M16 3C10.5 3 7 11 7 18a9 9 0 0018 0c0-7-3.500-15-9-15zm-4.500 15.500a1.200 1.200 0 011.200 1.200 3.600 3.600 0 003.600 3.600 1.200 1.200 0 010 2.400 6 6 0 01-6-6 1.200 1.200 0 011.200-1.200z"/>',
    pescado: '<path fill-rule="evenodd" d="M2 16c4-7 13-9 19-3l8-5v16l-8-5c-6 6-15 4-19-3zm6.500-2.500a1.500 1.500 0 103 0 1.500 1.500 0 10-3 0z"/>',
    cacahuetes: '<circle cx="11" cy="11" r="7.500"/><circle cx="21" cy="21" r="7.500"/><path d="M8 9l2 1M12 14l2 1M18 19l2 1M22 24l2 1" stroke="var(--ico-bg)" stroke-width="1.400" stroke-linecap="round"/>',
    soja: '<path d="M4 25C5 12 14 5 28 5c0 13-8 22-24 20z" fill="currentColor" fill-opacity=".28" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="10.500" cy="19" r="2.700"/><circle cx="16" cy="14.500" r="2.700"/><circle cx="21.500" cy="10" r="2.700"/>',
    lacteos: '<path d="M8 4h16l-2 24H10z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.800 12h14.400l-1.300 16H10.100z"/>',
    frutos_secos: '<circle cx="16" cy="17" r="12"/><path d="M16 5c-3 4 3 7 0 12s3 6 0 12" stroke="var(--ico-bg)" stroke-width="1.800" fill="none" stroke-linecap="round"/><path d="M12 4c1-2 3-2 4 0M20 4c-1-2-3-2-4 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>',
    apio: '<path d="M16 29L8 11M16 29V8M16 29l8-18" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" fill="none"/><circle cx="7.500" cy="8" r="4"/><circle cx="16" cy="5" r="4"/><circle cx="24.500" cy="8" r="4"/>',
    mostaza: '<path fill-rule="evenodd" d="M13 2h6v5l3.500 3.500V28a2 2 0 01-2 2h-9a2 2 0 01-2-2V10.500L13 7zm-2.500 13h11v8h-11z"/><path d="M13 2h6" stroke="currentColor" stroke-width="2"/>',
    sesamo: '<g><ellipse cx="9" cy="9" rx="2.600" ry="4.600" transform="rotate(-35 9 9)"/><ellipse cx="22" cy="8" rx="2.600" ry="4.600" transform="rotate(30 22 8)"/><ellipse cx="16" cy="16" rx="2.600" ry="4.600" transform="rotate(-70 16 16)"/><ellipse cx="7" cy="23" rx="2.600" ry="4.600" transform="rotate(25 7 23)"/><ellipse cx="24" cy="23" rx="2.600" ry="4.600" transform="rotate(-30 24 23)"/></g>',
    sulfitos: '<path d="M8 3h16c0 9-2.500 14-8 14S8 12 8 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M8.600 9h14.800c-.4 5.500-2.700 8-7.400 8s-7-2.500-7.400-8z"/><path d="M16 17v11M10 29h12" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>',
    altramuces: '<path d="M16 29V7" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><ellipse cx="11.500" cy="23" rx="4" ry="2.600" transform="rotate(-20 11.500 23)"/><ellipse cx="20.500" cy="20.500" rx="4" ry="2.600" transform="rotate(20 20.500 20.500)"/><ellipse cx="11.500" cy="16" rx="3.600" ry="2.400" transform="rotate(-20 11.500 16)"/><ellipse cx="20.500" cy="13.500" rx="3.600" ry="2.400" transform="rotate(20 20.500 13.500)"/><ellipse cx="12.500" cy="9.500" rx="3" ry="2" transform="rotate(-20 12.500 9.500)"/><ellipse cx="19.500" cy="7.500" rx="3" ry="2" transform="rotate(20 19.500 7.500)"/><circle cx="16" cy="4" r="2"/>',
    moluscos: '<path d="M16 28L3 15C3 8 9 4 16 4s13 4 13 11z"/><path d="M16 28L9 7M16 28V4M16 28l7-21M16 28L5 12M16 28l11-16" stroke="var(--ico-bg)" stroke-width="1.300" stroke-linecap="round"/><path d="M11 28h10" stroke="currentColor" stroke-width="2.400" stroke-linecap="round"/>',
  };
  function iconoAlergeno(k) {
    const s = el('span', 'alerg'); const nombre = T(ALERGENOS[k] || k);
    s.title = nombre; s.dataset.nombre = nombre;
    s.setAttribute('role', 'img'); s.setAttribute('aria-label', nombre);
    s.innerHTML = '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">' + (ICONO[k] || '<circle cx="16" cy="16" r="6"/>') + '</svg>';
    return s;
  }

  // Las páginas anidadas (carta/, eventos/) definen window.BASE = '../' para encontrar fotos y vídeos
  const BASE = window.BASE || '';
  const asset = (u) => (/^(https?:|\/|data:)/.test(u) ? u : BASE + u);

  const idiomas = R.idiomas && R.idiomas.length ? R.idiomas : ['es'];
  let lang = idiomas.includes(R.idiomaPorDefecto) ? R.idiomaPorDefecto : idiomas[0];
  try { const s = localStorage.getItem('reslab-idioma'); if (idiomas.includes(s)) lang = s; } catch { /* sin almacenamiento */ }
  let catActiva = null;
  let catAbierta = null; // acordeón de la carta: una clase abierta cada vez

  const T = (v) => (v == null ? '' : typeof v === 'object' ? (v[lang] ?? v[R.idiomaPorDefecto] ?? Object.values(v)[0] ?? '') : String(v));
  const TITULO0 = document.title; // título escrito en el HTML de cada página
  const ui = (k) => (UI[lang] && UI[lang][k]) || UI.es[k] || k;
  const get = (path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), R);
  const money = (n) => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : 'es-ES', { style: 'currency', currency: R.moneda || 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n);
  const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Vídeos 360° de los platos (videos/platos/<id>.mp4): solo se cargan
  // cuando el plato entra en pantalla y solo se reproducen mientras se
  // ven (ahorra datos y batería). Con movimiento reducido o ahorro de
  // datos no se autorreproducen: se muestra el póster (la foto del plato
  // si existe) con controles para verlo a mano si se quiere.
  const ahorroDatos = !!(navigator.connection && navigator.connection.saveData);
  const sinAutoplay = reduced || ahorroDatos;
  const io = 'IntersectionObserver' in window && !sinAutoplay
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) e.target.play().catch(() => {}); else e.target.pause(); }), { threshold: 0.4 })
    : null;
  const ioCarga = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => {
        if (!e.isIntersecting) return;
        ioCarga.unobserve(e.target);
        if (e.target._cargarVideo) e.target._cargarVideo();
      }), { rootMargin: '240px 0px', threshold: 0.01 })
    : null;

  function vacio(wrap, esVideo) {
    wrap.replaceChildren(el('div', 'media-vacio', esVideo ? '▶' : '✦'));
    wrap.classList.add('es-vacio');
    const t = el('span', 'media-vacio-txt', esVideo ? ui('videoAqui') : ui('fotoAqui'));
    wrap.appendChild(t);
  }

  function media(p, hueco) {
    // Foto/vídeo: o bien  foto:'...' / video:'...'  en el plato, o automático por id:
    // images/platos/<id>.jpg  y  videos/platos/<id>.mp4. Con hueco=true se deja el recuadro reservado hasta que exista el archivo.
    const auto = !p.foto && !p.video && p.id && R.mediaAuto !== false;
    const foto = p.foto || (auto ? `images/platos/${p.id}.jpg` : '');
    const video = p.video || (auto ? `videos/platos/${p.id}.mp4` : '');
    if (!foto && !video) return hueco ? huecoVacio() : null;
    const wrap = el('div', 'plato-media');
    const quita = () => { const li = wrap.closest('.plato'); wrap.remove(); if (li) li.classList.add('sin-media'); };
    const falla = (esVideo) => { if (hueco || !auto) vacio(wrap, esVideo); else quita(); };
    if (hueco) vacio(wrap, false);
    const ponFoto = () => {
      if (!foto) return falla(false);
      const img = new Image(); img.alt = T(p.nombre); img.loading = 'lazy';
      img.addEventListener('load', () => { wrap.classList.remove('es-vacio'); wrap.replaceChildren(img); });
      img.addEventListener('error', () => falla(false));
      img.src = asset(foto);
    };
    if (video) {
      const v = document.createElement('video');
      v.muted = true; v.defaultMuted = true; v.loop = true; v.playsInline = true; v.preload = 'none';
      v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
      if (foto) v.poster = asset(foto);
      v.setAttribute('aria-label', T(p.nombre));
      v.addEventListener('error', () => (auto ? ponFoto() : falla(true)), { once: true });
      if (sinAutoplay) {
        // Sin autorreproducción: al acercarse el plato a la pantalla se
        // comprueba con una petición HEAD (sin descargar el vídeo) si el
        // archivo existe; si existe se muestra el póster con controles y
        // no se descarga nada hasta pulsar reproducir. Si no existe, la
        // carta queda exactamente como estaba (foto o hueco).
        v.controls = true;
        wrap._cargarVideo = () => {
          const mostrar = () => { v.src = asset(video); wrap.classList.remove('es-vacio'); wrap.replaceChildren(v); };
          if (!window.fetch) return mostrar();
          fetch(asset(video), { method: 'HEAD' })
            .then((r) => (r.ok ? mostrar() : (auto ? ponFoto() : falla(true))))
            .catch(() => (auto ? ponFoto() : falla(true)));
        };
        if (ioCarga) ioCarga.observe(wrap); else wrap._cargarVideo();
      } else {
        // Carga diferida: ni se pide el archivo hasta que el plato está
        // a punto de entrar en pantalla. Si no existe, queda la foto.
        v.addEventListener('loadedmetadata', () => { wrap.classList.remove('es-vacio'); wrap.replaceChildren(v); if (io) io.observe(v); });
        wrap._cargarVideo = () => { v.preload = 'metadata'; v.src = asset(video); };
        if (ioCarga) ioCarga.observe(wrap); else wrap._cargarVideo();
      }
    } else ponFoto();
    return wrap;
  }
  function huecoVacio() { const w = el('div', 'plato-media'); vacio(w, false); return w; }

  // Al tocar un simbolito de alérgeno se ve su nombre; al tocar fuera, se oculta.
  document.addEventListener('click', (e) => {
    const ico = e.target.closest && e.target.closest('.alerg');
    $$('.alerg.muestra-nombre').forEach((n) => { if (n !== ico) n.classList.remove('muestra-nombre'); });
    if (ico) ico.classList.toggle('muestra-nombre');
  });

  function plato(p, hueco) {
    const li = el('li', 'plato' + (p.destacado ? ' es-destacado' : ''));
    const m = media(p, hueco);
    if (m) li.appendChild(m); else li.classList.add('sin-media');
    const info = el('div', 'plato-info');
    const linea = el('div', 'plato-linea');
    linea.append(el('h4', 'plato-nombre', T(p.nombre)), el('span', 'plato-puntos'), el('span', 'plato-precio', p.precioTexto ? T(p.precioTexto) : money(p.precio)));
    info.appendChild(linea);
    if (p.descripcion) info.appendChild(el('p', 'plato-desc', T(p.descripcion)));
    const etq = el('p', 'plato-etiquetas');
    if (p.destacado) etq.appendChild(el('span', 'etiqueta etiqueta-rec', ui('recomendado')));
    (p.alergenos || []).forEach((a) => etq.appendChild(ICONO[a] ? iconoAlergeno(a) : el('span', 'etiqueta', T(ALERGENOS[a] || a))));
    if (etq.children.length) info.appendChild(etq);
    li.appendChild(info);
    return li;
  }

  const platosDe = (cat) => (R.platos || []).filter((p) => p.categoria === cat && p.visible !== false);

  // Fases lunares: una luna por categoría (decorativo, sigue el scroll)
  const FASES = [-30, -55, -78, -100, 78, 55, 30];
  function luna(i, n, cls) {
    const k = n <= 1 ? 3 : Math.round(i * (FASES.length - 1) / (n - 1));
    const l = el('span', 'luna ' + (cls || '')); l.style.setProperty('--dx', FASES[k]); return l;
  }
  let lunasIO;
  function fasesLunares(cats) {
    const col = document.querySelector('[data-lunas-col]');
    if (!col) return;
    col.replaceChildren();
    const actual = el('p', 'luna-actual', T(cats[0] && cats[0].nombre)); actual.setAttribute('aria-hidden', 'true');
    cats.forEach((c, i) => {
      const a = el('a', 'luna-lado'); a.href = '#cat-' + c.id; a.setAttribute('aria-label', T(c.nombre));
      a.dataset.cat = c.id; a.dataset.nombre = T(c.nombre); a.appendChild(luna(i, cats.length)); a.appendChild(el('span', 'luna-nombre', T(c.nombre)));
      a.addEventListener('click', () => { catAbierta = c.id; aplicarAcordeon(); });
      col.appendChild(a);
    });
    col.appendChild(actual);
    if (lunasIO) lunasIO.disconnect();
    if (!('IntersectionObserver' in window)) return;
    lunasIO = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) col.querySelectorAll('.luna-lado').forEach((a) => { const on = a.dataset.cat === e.target.id.slice(4); a.classList.toggle('activa', on); if (on) actual.textContent = a.dataset.nombre; }); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    document.querySelectorAll('.cat').forEach((sec) => lunasIO.observe(sec));
    const first = col.querySelector('.luna-lado'); if (first) first.classList.add('activa');
  }

  // Acordeón de la carta: cada clase llega comprimida en una tarjeta-botón
  // y al pulsarla despliega sus platos. Una abierta cada vez; al cerrar una
  // se pausan sus vídeos 360° (la carga diferida ya espera a que el plato
  // entre en pantalla, así que nada se descarga con la clase cerrada).
  function aplicarAcordeon() {
    $$('.cat-acordeon').forEach((sec) => {
      const abierta = sec.dataset.cat === catAbierta;
      sec.classList.toggle('abierta', abierta);
      const boton = sec.querySelector('.cat-boton');
      if (boton) boton.setAttribute('aria-expanded', String(abierta));
      const pista = sec.querySelector('.cat-pista');
      if (pista) pista.textContent = abierta ? ui('tocaCerrar') : ui('tocaVer');
      if (!abierta) sec.querySelectorAll('video').forEach((v) => v.pause());
    });
    $$('.luna-lado').forEach((a) => a.classList.toggle('activa', a.dataset.cat === catAbierta));
    const actual = document.querySelector('.luna-actual');
    const enlace = catAbierta && document.querySelector('.luna-lado[data-cat="' + catAbierta + '"]');
    if (actual && enlace) actual.textContent = enlace.dataset.nombre;
  }

  function renderCarta() {
    $$('[data-carta]').forEach((box) => {
      const modo = box.dataset.carta;
      box.replaceChildren();
      const cats = (R.categorias || []).filter((c) => platosDe(c.id).length);
      if (!catActiva || !cats.some((c) => c.id === catActiva)) catActiva = cats[0] && cats[0].id;
      if (modo === 'pestanas') {
        const tabs = el('div', 'pestanas'); tabs.setAttribute('role', 'tablist');
        cats.forEach((c) => {
          const b = el('button', 'pestana' + (c.id === catActiva ? ' activa' : ''), T(c.nombre));
          b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(c.id === catActiva));
          b.addEventListener('click', () => { catActiva = c.id; renderCarta(); });
          tabs.appendChild(b);
        });
        box.appendChild(tabs);
      }
      if (modo !== 'pestanas') {
        // Si se llega con un enlace a una clase (#cat-ensaladas), esa viene abierta.
        const destino = (location.hash || '').replace('#cat-', '');
        if (cats.some((c) => c.id === destino)) catAbierta = destino;
        if (catAbierta && !cats.some((c) => c.id === catAbierta)) catAbierta = null;
      }
      cats.filter((c) => modo !== 'pestanas' || c.id === catActiva).forEach((c) => {
        const lista = platosDe(c.id);
        const sec = el('section', 'cat' + (modo === 'pestanas' ? '' : ' cat-acordeon'));
        sec.id = 'cat-' + c.id; sec.dataset.cat = c.id;
        const ul = el('ul', 'platos'); lista.forEach((p) => ul.appendChild(plato(p, box.hasAttribute('data-huecos'))));
        if (modo === 'pestanas') {
          const tit = el('h3', 'cat-titulo', T(c.nombre));
          if (box.hasAttribute('data-lunas')) tit.prepend(luna(cats.indexOf(c), cats.length, 'luna-mini'));
          sec.appendChild(tit);
          if (c.descripcion) sec.appendChild(el('p', 'cat-desc', T(c.descripcion)));
          sec.appendChild(ul); box.appendChild(sec);
          return;
        }
        // Círculo de la clase, sencillo: nombre, cuántos platos hay y un
        // + mínimo. La pista de toque queda solo para lectores de pantalla.
        const tit = el('h3', 'cat-cabecera');
        const boton = el('button', 'cat-boton'); boton.type = 'button';
        boton.id = 'cat-boton-' + c.id;
        boton.setAttribute('aria-expanded', String(catAbierta === c.id));
        boton.setAttribute('aria-controls', 'cat-panel-' + c.id);
        const textos = el('span', 'cat-textos');
        textos.appendChild(el('span', 'cat-nombre', T(c.nombre)));
        const meta = el('span', 'cat-meta',
          lista.length + ' ' + ui(lista.length === 1 ? 'plato' : 'platos'));
        textos.appendChild(meta);
        const pista = el('span', 'cat-pista', catAbierta === c.id ? ui('tocaCerrar') : ui('tocaVer'));
        const indicador = el('span', 'cat-indicador');
        indicador.setAttribute('aria-hidden', 'true');
        indicador.innerHTML = '<i></i><i></i>';
        boton.append(textos, pista, indicador);
        boton.addEventListener('click', () => {
          const antes = boton.getBoundingClientRect().top;
          catAbierta = catAbierta === c.id ? null : c.id;
          aplicarAcordeon();
          // Si al cerrarse la clase de arriba el botón saltaría, se
          // compensa el desplazamiento para que quede bajo el dedo.
          if (!reduced) {
            const despues = boton.getBoundingClientRect().top;
            if (Math.abs(despues - antes) > 2) window.scrollBy(0, despues - antes);
          }
        });
        tit.appendChild(boton); sec.appendChild(tit);
        const panel = el('div', 'cat-panel'); panel.id = 'cat-panel-' + c.id;
        panel.setAttribute('role', 'region'); panel.setAttribute('aria-labelledby', boton.id);
        const dentro = el('div', 'cat-panel-in');
        if (c.descripcion) dentro.appendChild(el('p', 'cat-desc', T(c.descripcion)));
        dentro.appendChild(ul); panel.appendChild(dentro); sec.appendChild(panel);
        if (catAbierta === c.id) sec.classList.add('abierta');
        box.appendChild(sec);
      });
      if (box.hasAttribute('data-leyenda')) {
        // Leyenda completa: los 14 alérgenos, aunque algún plato no lo use.
        const usados = Object.keys(ALERGENOS).filter((k) => ICONO[k]);
        if (usados.length) {
          const lg = el('div', 'leyenda-alerg'); lg.appendChild(el('p', 'leyenda-t', ui('alergenos')));
          const ul = el('ul'); usados.forEach((k) => { const li = el('li'); li.append(iconoAlergeno(k), el('span', null, T(ALERGENOS[k]))); ul.appendChild(li); });
          lg.appendChild(ul); box.appendChild(lg);
        }
      }
      box.appendChild(el('p', 'aviso-alergenos', ui('avisoAlergenos')));
      if (box.hasAttribute('data-lunas')) fasesLunares(cats);
      aplicarAcordeon();
    });
    $$('[data-categorias]').forEach((nav) => {
      nav.replaceChildren();
      (R.categorias || []).filter((c) => platosDe(c.id).length).forEach((c) => {
        const a = el('a', 'chip', T(c.nombre)); a.href = '#cat-' + c.id; nav.appendChild(a);
      });
    });
    $$('[data-destacados]').forEach((ul) => {
      ul.replaceChildren();
      (R.platos || []).filter((p) => p.destacado && p.visible !== false).slice(0, Number(ul.dataset.max) || 4).forEach((p) => ul.appendChild(plato(p)));
    });
  }

  // Menú degustación "de lámina": título, edición, pasos con varios platos, precio, notas y teléfono
  function orn() { const o = el('div', 'mg-orn'); o.appendChild(el('i')); return o; }
  function menuGran(m) {
    const a = el('article', 'menu-gran');
    const cab = el('header', 'mg-cab');
    if (m.etiqueta) cab.appendChild(el('p', 'mg-etiqueta', T(m.etiqueta)));
    cab.appendChild(el('h3', 'mg-nombre', T(m.nombre)));
    if (m.edicion) cab.appendChild(el('p', 'mg-edicion', T(m.edicion)));
    a.append(cab, orn());
    const pasos = el('div', 'mg-pasos');
    m.pasos.forEach((p) => {
      const d = el('section', 'mg-paso'); d.appendChild(el('h4', 'mg-paso-t', T(p.titulo)));
      const ul = el('ul', 'mg-platos'); (p.platos || []).forEach((x) => ul.appendChild(el('li', null, T(x)))); d.appendChild(ul); pasos.appendChild(d);
    });
    a.appendChild(pasos);
    const pr = el('div', 'mg-precio'); pr.append(el('span', 'mg-pvp', T(m.precioEtiqueta) || ''), el('strong', null, money(m.precio)), el('span', 'mg-iva', T(m.precioNota) || ''));
    a.append(orn(), pr);
    if (m.notas && m.notas.length) { const n = el('div', 'mg-notas'); m.notas.forEach((x) => n.appendChild(el('p', null, T(x)))); a.appendChild(n); }
    if (m.reserva) {
      const r = el('div', 'mg-reserva'); r.appendChild(el('p', 'mg-reserva-t', T(m.reserva.texto)));
      const l = el('a', 'mg-tel', m.reserva.tel); l.href = 'tel:' + m.reserva.tel.replace(/\s+/g, ''); r.appendChild(l); a.appendChild(r);
    }
    return a;
  }

  function renderDegustacion() {
    $$('[data-degustacion]').forEach((box) => {
      box.replaceChildren();
      (R.degustacion || []).forEach((m) => {
        if (m.pasos) { box.appendChild(menuGran(m)); return; }
        const a = el('article', 'menu-deg');
        const cab = el('div', 'menu-deg-cab'); cab.append(el('h3', 'menu-deg-nombre', T(m.nombre)), el('p', 'menu-deg-precio', money(m.precio)));
        const ol = el('ol', 'menu-deg-pases'); (m.pases || []).forEach((p, i) => { const li = el('li'); li.append(el('span', 'pase-n', String(i + 1).padStart(2, '0')), el('span', null, T(p))); ol.appendChild(li); });
        a.append(cab, ol);
        if (m.maridaje) a.appendChild(el('p', 'menu-deg-maridaje', ui('maridaje') + ' · ' + money(m.maridaje)));
        box.appendChild(a);
      });
    });
  }

  // Novedad destacada (por ejemplo las jornadas gastronómicas): datos.js > novedad. Para ocultarla: novedad: null
  function renderNovedad() {
    const n = R.novedad;
    $$('[data-novedad]').forEach((box) => {
      box.replaceChildren();
      if (!n) return;
      box.appendChild(el('p', 'pn-etiqueta', T(n.etiqueta) || ui('novedad')));
      box.appendChild(el('p', 'pn-texto', T(n.aviso)));
      if (n.enlace) { const a = el('a', 'pn-enlace', T(n.boton) || ui('masInfo')); a.href = n.enlace; box.appendChild(a); }
    });
  }

  function renderGaleria() {
    $$('[data-galeria]').forEach((box) => {
      box.replaceChildren();
      (R.galeria || []).forEach((g) => {
        const src = typeof g === 'string' ? g : g.src; const alt = typeof g === 'string' ? '' : T(g.alt);
        const f = el('figure', 'foto'); const img = document.createElement('img');
        img.src = asset(src); img.alt = alt; img.loading = 'lazy';
        img.addEventListener('error', () => { f.classList.add('es-vacio'); img.remove(); f.appendChild(el('div', 'media-vacio', '✦')); });
        f.appendChild(img); box.appendChild(f);
      });
    });
  }

  function renderListas() {
    $$('[data-lista]').forEach((ul) => { ul.replaceChildren(); (get(ul.dataset.lista) || []).forEach((v) => ul.appendChild(el('li', null, T(v)))); });
  }

  function renderHorario() {
    $$('[data-horario]').forEach((dl) => {
      dl.replaceChildren();
      (R.horario || []).forEach((h) => { const d = el('div', 'hora-fila'); d.append(el('dt', null, T(h.dia)), el('dd', null, T(h.horas))); dl.appendChild(d); });
    });
  }

  function renderIdiomas() {
    $$('[data-idiomas]').forEach((box) => {
      box.replaceChildren();
      if (idiomas.length < 2) return;
      idiomas.forEach((l) => {
        const b = el('button', 'idioma' + (l === lang ? ' activo' : ''), l.toUpperCase());
        b.type = 'button'; b.setAttribute('aria-pressed', String(l === lang)); b.setAttribute('aria-label', l);
        b.addEventListener('click', () => { lang = l; try { localStorage.setItem('reslab-idioma', l); } catch { /* ok */ } render(); });
        box.appendChild(b);
      });
    });
  }

  function bindings() {
    document.documentElement.lang = lang;
    // Páginas interiores: «Carta · De Floriana», «Espacios · De Floriana»…; portada: nombre · lema
    const sec = TITULO0.endsWith(' · De Floriana') ? TITULO0.split(' · ')[0] : '';
    const secUi = { Carta: 'carta', Espacios: 'espacios', Reservas: 'reservasNav' }[sec];
    document.title = sec ? (secUi ? ui(secUi) : sec) + ' · ' + T(R.nombre) : T(R.nombre) + (R.lema ? ' · ' + T(R.lema) : '');
    $$('[data-bind]').forEach((e) => { e.textContent = T(get(e.dataset.bind)); });
    $$('[data-ui]').forEach((e) => { e.textContent = ui(e.dataset.ui); });
    $$('[data-ui-label]').forEach((e) => { e.setAttribute('aria-label', ui(e.dataset.uiLabel)); });
    $$('[data-ph]').forEach((e) => { e.placeholder = ui(e.dataset.ph); });
    $$('[data-year]').forEach((e) => { e.textContent = new Date().getFullYear(); });
    const digits = (s) => String(s || '').replace(/[^\d]/g, '');
    const telHref = (t) => { const d = String(t).replace(/[^+\d]/g, ''); return 'tel:' + (d.startsWith('+') ? d : '+34' + d); };
    const dir = [R.direccion, R.ciudad].filter(Boolean).join(', ');
    const links = {
      tel: R.telefono && telHref(R.telefono),
      tel2: R.telefono2 && telHref(R.telefono2),
      mail2: R.email2 && 'mailto:' + R.email2,
      whatsapp: R.whatsapp && 'https://wa.me/' + digits(R.whatsapp),
      mail: R.email && 'mailto:' + R.email,
      mapa: R.mapa || (dir && 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(dir)),
      instagram: R.redes && R.redes.instagram, facebook: R.redes && R.redes.facebook,
    };
    $$('[data-link]').forEach((a) => { const h = links[a.dataset.link]; if (h) { a.href = h; a.hidden = false; } else a.hidden = true; });
    $$('[data-minimapa]').forEach((f) => {
      const src = R.mapaEmbed || (dir && 'https://www.google.com/maps?q=' + encodeURIComponent(dir) + '&output=embed');
      if (src) { f.src = src; f.closest('.minimapa').hidden = false; } else f.closest('.minimapa').hidden = true;
    });
    $$('[data-show-if]').forEach((e) => { const v = get(e.dataset.showIf); e.hidden = !(Array.isArray(v) ? v.length : v); });
  }

  function reservas() {
    const f = $('#form-reserva'); if (!f) return;
    f.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(f));
      const txt = lang === 'en'
        ? `Hello, I would like to book a table for ${d.personas} on ${d.fecha} at ${d.hora}. Name: ${d.nombre}.${d.telefono ? ' Phone: ' + d.telefono + '.' : ''}${d.notas ? ' Notes: ' + d.notas : ''}`
        : `Hola, quiero reservar mesa para ${d.personas} el ${d.fecha} a las ${d.hora}. Nombre: ${d.nombre}.${d.telefono ? ' Teléfono: ' + d.telefono + '.' : ''}${d.notas ? ' Comentarios: ' + d.notas : ''}`;
      const url = R.whatsapp ? 'https://wa.me/' + String(R.whatsapp).replace(/[^\d]/g, '') + '?text=' + encodeURIComponent(txt)
        : 'mailto:' + (R.email || '') + '?subject=' + encodeURIComponent(T(R.nombre) + ' · ' + ui('reservar')) + '&body=' + encodeURIComponent(txt);
      window.open(url, '_blank', 'noopener');
      const ok = $('#reserva-ok'); if (ok) { ok.hidden = false; ok.textContent = ui('reservaOk'); }
    });
    const hoy = new Date().toISOString().slice(0, 10); const fi = f.elements.fecha; if (fi) fi.min = hoy;
    const bt = $('[data-ui="enviarWa"]'); if (bt && !R.whatsapp) bt.dataset.ui = 'enviarMail';
  }

  function menuMovil() {
    const b = $('[data-menu-btn]'); if (!b) return;
    b.addEventListener('click', () => { const o = document.body.classList.toggle('nav-abierto'); b.setAttribute('aria-expanded', String(o)); });
    $$('.nav a').forEach((a) => a.addEventListener('click', () => { document.body.classList.remove('nav-abierto'); b.setAttribute('aria-expanded', 'false'); }));
    // Submenú desplegable de Eventos (Espacios, Menús para eventos, Colaboradores)
    $$('.nav-grupo').forEach((g) => {
      const sb = g.querySelector('.nav-sub-btn'); if (!sb) return;
      const pon = (o) => { g.classList.toggle('abierto', o); sb.setAttribute('aria-expanded', String(o)); };
      sb.addEventListener('click', (e) => { e.stopPropagation(); pon(!g.classList.contains('abierto')); });
      document.addEventListener('click', (e) => { if (!g.contains(e.target)) pon(false); });
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') pon(false); });
    });
  }

  function render() { bindings(); renderIdiomas(); renderCarta(); renderDegustacion(); renderNovedad(); renderGaleria(); renderHorario(); renderListas(); }
  document.addEventListener('DOMContentLoaded', () => { render(); reservas(); menuMovil(); document.body.classList.add('js'); });
})();
