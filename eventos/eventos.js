/* Apartado Eventos de Floriana: pinta los tipos de evento y los próximos eventos desde datos.js (no hace falta tocarlo) */
(() => {
  const R = window.RESTAURANTE || {}; const E = R.eventos || {};
  const L = () => document.documentElement.lang || R.idiomaPorDefecto || 'es';
  const T = (v) => (v && typeof v === 'object' ? (v[L()] ?? v[R.idiomaPorDefecto] ?? Object.values(v)[0] ?? '') : v || '');
  const TXT = { es: { proximos: 'Próximos eventos', volver: '← Volver al inicio', ninguno: 'Pronto anunciaremos nuevas fechas.' }, en: { proximos: 'Upcoming events', volver: '← Back to home', ninguno: 'New dates coming soon.' } };
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  function pintar() {
    const t = TXT[L()] || TXT.es;
    document.querySelectorAll('[data-ui="proximos"]').forEach((n) => { n.textContent = t.proximos; });
    document.querySelectorAll('[data-ui="volver"]').forEach((n) => { n.textContent = t.volver; });
    const tipos = document.getElementById('tipos');
    // 2026-12-16 · Cada tipo lleva arriba un hueco para su foto. Pon la foto en images/pendientes/evento-tipo-1.jpg … -4.jpg
    // (o indica otra ruta en datos.js › eventos.tipos[n].foto) y sale sola en lugar del hueco.
    if (tipos) { tipos.replaceChildren(); (E.tipos || []).forEach((x, i) => {
      const c = el('article', 'tipo tipo-con-foto'); const fig = el('div', 'tipo-foto'); const hueco = el('div', 'esp-hueco tipo-hueco'); hueco.appendChild(el('span', null, L() === 'en' ? 'Photo coming soon' : 'Foto próximamente')); hueco.setAttribute('aria-hidden', 'true'); fig.appendChild(hueco);
      const src = x.foto || ('../images/pendientes/evento-tipo-' + (i + 1) + '.jpg'); const prueba = new Image();
      prueba.onload = () => { const img = el('img'); img.src = src; img.alt = T(x.nombre); img.loading = 'lazy'; hueco.replaceWith(img); }; prueba.src = src;
      const tx = el('div', 'tipo-texto'); tx.append(el('h3', null, T(x.nombre)), el('p', null, T(x.texto)));
      c.append(fig, tx); tipos.appendChild(c); }); }
    const ul = document.getElementById('lista-proximos');
    if (ul) {
      ul.replaceChildren();
      const lista = E.proximos || [];
      if (!lista.length) ul.appendChild(el('li', 'prox-vacio', t.ninguno));
      lista.forEach((x) => { const li = el('li', 'prox'); const d = el('div', 'prox-fecha', T(x.fecha)); const b = el('div'); b.append(el('h3', null, T(x.nombre)), el('p', null, T(x.texto))); li.append(d, b); ul.appendChild(li); });
    }
  }
  // ── Menús para eventos (datos.js › eventos.menus) ──
  const TM = {
    es: { entrantes: 'Entrantes para compartir', segundo: 'Segundo · elige uno', pescado: 'Pescado', carne: 'Carne', o: 'o', postre: 'Postre', porPersona: 'por persona · IVA incluido', incluye: 'Incluyen', segundos: 'Cómo servimos el segundo', infantil: 'Menú infantil', infantilTab: 'Infantil', ninos: 'Para los niños', platos: 'El menú', llamar: 'Llamar al' },
    en: { entrantes: 'Starters to share', segundo: 'Main course · choose one', pescado: 'Fish', carne: 'Meat', o: 'or', postre: 'Dessert', porPersona: 'per person · VAT included', incluye: 'Included', segundos: 'How we serve the main course', infantil: "Children's menu", infantilTab: 'Children', ninos: 'For the little ones', platos: 'The menu', llamar: 'Call' },
  };
  // 2026-12-16 · Alérgenos al pie de cada menú (datos.js › eventos.menus.lista[n].alergenos).
  // Copia de los mismos iconos de la carta (core.js no se toca).
  const ALG_NOMBRE = {
    gluten: { es: 'Gluten', en: 'Gluten' }, crustaceos: { es: 'Crustáceos', en: 'Crustaceans' }, huevos: { es: 'Huevo', en: 'Egg' },
    pescado: { es: 'Pescado', en: 'Fish' }, cacahuetes: { es: 'Cacahuetes', en: 'Peanuts' }, soja: { es: 'Soja', en: 'Soy' },
    lacteos: { es: 'Lácteos', en: 'Milk' }, frutos_secos: { es: 'Frutos secos', en: 'Nuts' }, apio: { es: 'Apio', en: 'Celery' },
    mostaza: { es: 'Mostaza', en: 'Mustard' }, sesamo: { es: 'Sésamo', en: 'Sesame' }, sulfitos: { es: 'Sulfitos', en: 'Sulphites' },
    altramuces: { es: 'Altramuces', en: 'Lupin' }, moluscos: { es: 'Moluscos', en: 'Molluscs' },
  };

  // Iconos en miniatura de los 14 alérgenos (dibujados a mano, color = el del texto)
  const ALG_ICONO = {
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
  const ALG_TXT = { es: { t: 'Alérgenos', aviso: 'Si tienes alguna alergia o intolerancia, avísanos y adaptamos el menú.' }, en: { t: 'Allergens', aviso: 'Tell us about any allergy or intolerance and we will adapt the menu.' } };
  function pieAlergenos(lista) {
    const tx = ALG_TXT[L()] || ALG_TXT.es; const pie = el('footer', 'evm-alergenos'); pie.appendChild(el('h4', null, tx.t));
    const ul = el('ul');
    lista.forEach((k) => { const n = T(ALG_NOMBRE[k] || k); const li = el('li'); const ic = el('span', 'alerg'); ic.setAttribute('aria-hidden', 'true');
      ic.innerHTML = '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">' + (ALG_ICONO[k] || '<circle cx="16" cy="16" r="6"/>') + '</svg>';
      li.append(ic, el('span', 'evm-alerg-n', n)); ul.appendChild(li); });
    pie.append(ul, el('p', 'evm-alerg-aviso', tx.aviso)); return pie;
  }
  let menuActivo = 0;
  const euros = (n) => (typeof n === 'number' ? n.toLocaleString(L() === 'en' ? 'en-GB' : 'es-ES') + ' €' : T(n));
  function pintarMenu() {
    const M = E.menus; const caja = document.getElementById('evm-menu'); if (!M || !caja) return;
    const t = TM[L()] || TM.es; const lista = M.lista || [];
    caja.replaceChildren();
    caja.classList.toggle('evm-menu-ninos', menuActivo === lista.length);
    if (menuActivo === lista.length && M.infantil) { pintarInfantil(caja, M.infantil, t); marcarTabs(); return; }
    const m = lista[menuActivo]; if (!m) return;
    const cab = el('header', 'evm-cab');
    cab.append(el('h3', 'evm-nombre', T(m.nombre)));
    const pr = el('p', 'evm-precio'); pr.append(el('span', 'evm-importe', euros(m.precio)), el('span', 'evm-pp', t.porPersona)); cab.appendChild(pr);
    caja.appendChild(cab);
    const cuerpo = el('div', 'evm-cuerpo');
    const b1 = el('div', 'evm-bloque evm-entrantes'); b1.appendChild(el('h4', null, t.entrantes));
    const ul = el('ul'); (m.entrantes || []).forEach((x) => ul.appendChild(el('li', null, T(x)))); b1.appendChild(ul);
    const b2 = el('div', 'evm-bloque evm-segundo'); b2.appendChild(el('h4', null, t.segundo));
    // 2026-12-16 · El segundo se elige: dos tarjetas con un dibujito (pez / filete) en vez de las palabras, y una «o» en medio.
    const ICONO = {
      pescado: '<svg viewBox="0 0 48 24" aria-hidden="true" focusable="false"><path d="M4 12C12 3.5 27 3.5 35 12 27 20.5 12 20.5 4 12Z"/><path d="M35 12 45 5.5 43 12 45 18.5Z"/><circle cx="11.5" cy="10.5" r="1.2" class="lleno"/><path d="M20 7.5c2 3 2 6 0 9"/></svg>',
      carne: '<svg viewBox="0 0 48 32" aria-hidden="true" focusable="false"><path d="M9 10C11 3.5 24 2.5 32 6 41 10 43.5 19.5 38 25.5 32.5 30.5 18 30 12 26 5.5 22 6.5 15.5 9 10Z"/><path d="M13 22.5C9.5 19 10.5 13.5 13 10.5"/><circle cx="25" cy="15.5" r="3.6"/></svg>',
    };
    const op = (k, v) => { const d = el('div', 'evm-opcion evm-opcion-' + k); const ic = el('span', 'evm-icono'); ic.innerHTML = ICONO[k]; d.append(ic, el('span', 'solo-lector', t[k] + ': '), el('p', null, T(v))); return d; };
    const elige = el('div', 'evm-eleccion');
    if (m.pescado) elige.appendChild(op('pescado', m.pescado));
    if (m.pescado && m.carne) { const o = el('div', 'evm-o'); o.appendChild(el('span', null, t.o)); elige.appendChild(o); }
    if (m.carne) elige.appendChild(op('carne', m.carne));
    b2.appendChild(elige);
    // 2026-12-16 · «Cómo servimos el segundo», plegado en un desplegable bajo las dos opciones.
    if ((M.segundos || []).length) {
      const d = el('details', 'evm-desplegable'); const sm = el('summary'); sm.append(el('span', null, t.segundos), el('i', 'evm-flecha')); sm.lastChild.setAttribute('aria-hidden', 'true'); d.appendChild(sm);
      const ol = el('ol'); M.segundos.forEach((x) => ol.appendChild(el('li', null, T(x)))); d.appendChild(ol); b2.appendChild(d);
    }
    const b3 = el('div', 'evm-bloque evm-postre'); b3.append(el('h4', null, t.postre), el('p', null, T(m.postre)));
    cuerpo.append(b1, b2, b3); caja.appendChild(cuerpo);
    if ((m.alergenos || []).length) caja.appendChild(pieAlergenos(m.alergenos));
    marcarTabs();
  }
  function marcarTabs() {
    document.getElementById('evm-menu').setAttribute('aria-labelledby', 'evm-tab-' + menuActivo);
    document.querySelectorAll('.evm-tab').forEach((b, i) => { const on = i === menuActivo; b.classList.toggle('activo', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
  }
  // 2026-12-16 · El menú infantil se ve como una pestaña más, distinguida (estrellita y tono propio).
  function pintarInfantil(caja, I, t) {
    const cab = el('header', 'evm-cab'); const nom = el('h3', 'evm-nombre'); nom.append(el('span', 'evm-ninos-etq', t.ninos), document.createTextNode(t.infantil)); cab.appendChild(nom);
    const pr = el('p', 'evm-precio'); pr.append(el('span', 'evm-importe', euros(I.precio)), el('span', 'evm-pp', t.porPersona)); cab.appendChild(pr); caja.appendChild(cab);
    const cuerpo = el('div', 'evm-cuerpo'); const b = el('div', 'evm-bloque'); b.appendChild(el('h4', null, t.platos));
    const ul = el('ul'); (I.platos || []).forEach((x) => ul.appendChild(el('li', null, T(x)))); b.appendChild(ul);
    if (I.nota) b.appendChild(el('p', 'evm-nota', T(I.nota)));
    cuerpo.appendChild(b); caja.appendChild(cuerpo);
  }
  function pintarMenus() {
    const M = E.menus; const sec = document.getElementById('menus-eventos'); if (!sec) return;
    if (!M || !(M.lista || []).length) { sec.hidden = true; return; }
    const t = TM[L()] || TM.es;
    const intro = document.getElementById('evm-intro'); if (intro) intro.textContent = T(M.intro);
    const tabs = document.getElementById('evm-pestanas');
    if (tabs) {
      tabs.replaceChildren();
      M.lista.forEach((m, i) => {
        const b = el('button', 'evm-tab'); b.type = 'button'; b.id = 'evm-tab-' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'evm-menu');
        b.append(el('span', 'evm-tab-nombre', T(m.nombre)), el('span', 'evm-tab-precio', euros(m.precio)));
        b.addEventListener('click', () => { menuActivo = i; pintarMenu(); });
        b.addEventListener('keydown', (e) => {
          const n = M.lista.length + (M.infantil ? 1 : 0); let j = null;
          if (e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
          if (j != null) { e.preventDefault(); menuActivo = j; pintarMenu(); tabs.children[j].focus(); }
        });
        tabs.appendChild(b);
      });
      if (M.infantil) {
        const i = M.lista.length; const b = el('button', 'evm-tab evm-tab-ninos'); b.type = 'button'; b.id = 'evm-tab-' + i; b.setAttribute('role', 'tab'); b.setAttribute('aria-controls', 'evm-menu');
        b.append(el('span', 'evm-tab-nombre', t.infantilTab), el('span', 'evm-tab-precio', euros(M.infantil.precio)));
        b.addEventListener('click', () => { menuActivo = i; pintarMenu(); });
        b.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); menuActivo = i - 1; pintarMenu(); tabs.children[i - 1].focus(); } if (e.key === 'ArrowRight') { e.preventDefault(); menuActivo = 0; pintarMenu(); tabs.children[0].focus(); } });
        tabs.appendChild(b);
      }
    }
    pintarMenu();
    const inc = document.getElementById('evm-incluye');
    if (inc) { inc.replaceChildren(); if (M.incluye) { inc.append(el('strong', null, t.incluye + ': '), document.createTextNode(T(M.incluye))); } }
    const ext = document.querySelector('#menus-eventos .evm-extras'); if (ext) ext.hidden = true;
    const pie = document.getElementById('evm-pie');
    if (pie) {
      pie.replaceChildren();
      (M.notas || []).forEach((x) => pie.appendChild(el('p', 'evm-nota', T(x))));
      const C = M.contacto;
      if (C && C.tel) {
        const a = el('a', 'boton boton-lleno evm-llamar', t.llamar + ' ' + C.tel); a.href = 'tel:' + String(C.tel).replace(/[^+\d]/g, '');
        pie.appendChild(a);
        // 2026-12-16 · Sin nombre/cargo ni email bajo el botón (a petición).
      }
    }
  }
  window.addEventListener('DOMContentLoaded', () => setTimeout(pintarMenus, 0));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(pintarMenus, 0); });
  window.addEventListener('DOMContentLoaded', () => setTimeout(pintar, 0));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(pintar, 0); });
})();
