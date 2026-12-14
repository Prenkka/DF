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
    if (tipos) { tipos.replaceChildren(); (E.tipos || []).forEach((x) => { const c = el('article', 'tipo'); c.append(el('svg'), el('h3', null, T(x.nombre)), el('p', null, T(x.texto))); c.firstChild.remove(); tipos.appendChild(c); }); }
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
    es: { entrantes: 'Entrantes para compartir', segundo: 'Segundo, a elegir', pescado: 'Pescado', carne: 'Carne', o: 'o', postre: 'Postre', porPersona: 'por persona · IVA incluido', incluye: 'Incluyen', segundos: 'Cómo servimos el segundo', infantil: 'Menú infantil', llamar: 'Llamar al' },
    en: { entrantes: 'Starters to share', segundo: 'Main course, to choose', pescado: 'Fish', carne: 'Meat', o: 'or', postre: 'Dessert', porPersona: 'per person · VAT included', incluye: 'Included', segundos: 'How we serve the main course', infantil: "Children's menu", llamar: 'Call' },
  };
  let menuActivo = 0;
  const euros = (n) => (typeof n === 'number' ? n.toLocaleString(L() === 'en' ? 'en-GB' : 'es-ES') + ' €' : T(n));
  function pintarMenu() {
    const M = E.menus; const caja = document.getElementById('evm-menu'); if (!M || !caja) return;
    const t = TM[L()] || TM.es; const lista = M.lista || []; const m = lista[menuActivo]; if (!m) return;
    caja.replaceChildren();
    const cab = el('header', 'evm-cab');
    cab.append(el('h3', 'evm-nombre', T(m.nombre)));
    const pr = el('p', 'evm-precio'); pr.append(el('span', 'evm-importe', euros(m.precio)), el('span', 'evm-pp', t.porPersona)); cab.appendChild(pr);
    caja.appendChild(cab);
    const cuerpo = el('div', 'evm-cuerpo');
    const b1 = el('div', 'evm-bloque evm-entrantes'); b1.appendChild(el('h4', null, t.entrantes));
    const ul = el('ul'); (m.entrantes || []).forEach((x) => ul.appendChild(el('li', null, T(x)))); b1.appendChild(ul);
    const b2 = el('div', 'evm-bloque evm-segundo'); b2.appendChild(el('h4', null, t.segundo));
    const op = (k, v) => { const d = el('div', 'evm-opcion'); d.append(el('span', 'evm-etq', t[k]), el('p', null, T(v))); return d; };
    if (m.pescado) b2.appendChild(op('pescado', m.pescado));
    if (m.pescado && m.carne) b2.appendChild(el('div', 'evm-o', t.o));
    if (m.carne) b2.appendChild(op('carne', m.carne));
    const b3 = el('div', 'evm-bloque evm-postre'); b3.append(el('h4', null, t.postre), el('p', null, T(m.postre)));
    cuerpo.append(b1, b2, b3); caja.appendChild(cuerpo);
    caja.setAttribute('aria-labelledby', 'evm-tab-' + menuActivo);
    document.querySelectorAll('.evm-tab').forEach((b, i) => { const on = i === menuActivo; b.classList.toggle('activo', on); b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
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
          const n = M.lista.length; let j = null;
          if (e.key === 'ArrowRight') j = (i + 1) % n; if (e.key === 'ArrowLeft') j = (i - 1 + n) % n;
          if (j != null) { e.preventDefault(); menuActivo = j; pintarMenu(); tabs.children[j].focus(); }
        });
        tabs.appendChild(b);
      });
    }
    pintarMenu();
    const inc = document.getElementById('evm-incluye');
    if (inc) { inc.replaceChildren(); if (M.incluye) { inc.append(el('strong', null, t.incluye + ': '), document.createTextNode(T(M.incluye))); } }
    const sg = document.getElementById('evm-segundos');
    if (sg) { sg.replaceChildren(); if ((M.segundos || []).length) { sg.appendChild(el('h4', null, t.segundos)); const ol = el('ol'); M.segundos.forEach((x) => ol.appendChild(el('li', null, T(x)))); sg.appendChild(ol); } else sg.hidden = true; }
    const inf = document.getElementById('evm-infantil'); const I = M.infantil;
    if (inf) { inf.replaceChildren(); if (I) { const h = el('h4'); h.append(document.createTextNode(t.infantil), el('span', 'evm-infantil-precio', euros(I.precio))); inf.appendChild(h); const ul = el('ul'); (I.platos || []).forEach((x) => ul.appendChild(el('li', null, T(x)))); inf.appendChild(ul); if (I.nota) inf.appendChild(el('p', 'evm-nota', T(I.nota))); } else inf.hidden = true; }
    const pie = document.getElementById('evm-pie');
    if (pie) {
      pie.replaceChildren();
      (M.notas || []).forEach((x) => pie.appendChild(el('p', 'evm-nota', T(x))));
      const C = M.contacto;
      if (C && C.tel) {
        const a = el('a', 'boton boton-lleno evm-llamar', t.llamar + ' ' + C.tel); a.href = 'tel:' + String(C.tel).replace(/[^+\d]/g, '');
        pie.appendChild(a);
        if (C.nombre || C.cargo) pie.appendChild(el('p', 'evm-firma', [C.nombre, T(C.cargo)].filter(Boolean).join(' · ')));
        if (C.email) { const m = el('a', 'evm-mail', C.email); m.href = 'mailto:' + C.email; const p = el('p', 'evm-firma'); p.appendChild(m); pie.appendChild(p); }
      }
    }
  }
  window.addEventListener('DOMContentLoaded', () => setTimeout(pintarMenus, 0));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(pintarMenus, 0); });
  window.addEventListener('DOMContentLoaded', () => setTimeout(pintar, 0));
  document.addEventListener('click', (e) => { if (e.target.closest && e.target.closest('.idioma')) setTimeout(pintar, 0); });
})();
