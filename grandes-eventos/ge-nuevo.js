/* ===== 2026-12-18 · GRANDES EVENTOS REESTRUCTURADO =====
   Solo lo carga grandes-eventos/index.html (estilos en ge-nuevo.css).
   1. Pestañas de los 4 menús cerrados.
   2. Menú a medida por pasos (1 Cocktail … 7 Bodega), con «Siguiente» y una ✓ en cada paso hecho.
   3. Tiras de fotos con flechas.
   4. Presupuesto ORIENTATIVO que se calcula solo con lo que se marca en la página (barra fija abajo).
      Los precios salen de los data-pr del HTML: si cambia un precio, se cambia solo en el HTML.
   Lo elegido se guarda en el navegador del visitante (localStorage) para que no se pierda al recargar. */
(function () {
  'use strict';
  var raiz = document.querySelector('main.ge'); if (!raiz) return;
  document.documentElement.classList.add('gx-js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var en = function () { return (document.documentElement.lang || '').slice(0, 2) === 'en'; };

  /* ---------- Textos que escribe este archivo (ES / EN) ---------- */
  var T = {
    presu: ['Presupuesto orientativo', 'Estimated budget'], presuCorto: ['Presupuesto', 'Budget'],
    vacio: ['Elegid un menú o cread el vuestro', 'Choose a menu or build your own'],
    detalle: ['Ver detalle', 'Details'], cerrar: ['Cerrar', 'Close'],
    invitados: ['Invitados', 'Guests'], adultos: ['Adultos', 'Adults'], ninos: ['Niños', 'Children'], prof: ['Profesionales', 'Professionals'],
    modo: ['Menú', 'Menu'], medida: ['A medida', 'Bespoke'],
    desglose: ['Desglose', 'Breakdown'], total: ['Total aproximado', 'Approximate total'],
    cocktail: ['Cocktail', 'Cocktail'], elementos: ['elementos', 'items'], elemento: ['elemento', 'item'],
    entrante: ['Entrante', 'Starter'], sorbete: ['Sorbete', 'Sorbet'], principal: ['Principal', 'Main course'], postre: ['Postre', 'Dessert'],
    bodega: ['Bodega', 'Wine & drinks'], barra: ['Barra libre', 'Open bar'], horas: ['Horas extra de barra', 'Extra bar hours'],
    dj: ['DJ', 'DJ'], djhoras: ['Horas extra de DJ', 'Extra DJ hours'], recena: ['Recena', 'Late-night snack'],
    infantil: ['Menú infantil', "Children's menu"], profesional: ['Menús profesionales', 'Staff menus'],
    pieza: ['pieza', 'piece'], piezas: ['piezas', 'pieces'], incluido: ['incluido', 'included'],
    falta: ['Para un presupuesto completo falta: ', 'For a complete budget, add: '],
    aviso: ['Cálculo orientativo con los precios de esta página (IVA incluido). Lo que va «por pax» se calcula sobre los adultos. No incluye SGAE/AGEDI ni alojamiento. El presupuesto definitivo os lo confirma nuestro equipo.',
      'An estimate based on the prices on this page (VAT included). Per-guest items are calculated on adults. SGAE/AGEDI fees and rooms are not included. Our team will confirm the final quote.'],
    whatsapp: ['Enviar por WhatsApp', 'Send by WhatsApp'], llamar: ['Llamar', 'Call'], vaciar: ['Empezar de nuevo', 'Start again'],
    recenaMin: ['La recena es para un mínimo de 50 comensales.', 'The late-night snack is for at least 50 guests.'],
    sig: ['Siguiente', 'Next'], ant: ['Anterior', 'Back'], verPresu: ['Ver el presupuesto', 'See the budget'],
    lleno: ['completo', 'complete'], elegidos: ['elegidos', 'chosen'],
    incluidaMenu: ['· incluida en el menú', '· included in the menu'], incluidoMenu: ['· incluido en el menú', '· included in the menu'],
    hola: ['Hola, estamos preparando nuestra boda y nos gustaría pedir presupuesto en De Floriana Eventos.', 'Hello, we are planning our wedding and would like a quote from De Floriana Eventos.'],
    fotosAnt: ['Fotos anteriores', 'Previous photos'], fotosSig: ['Más fotos', 'More photos']
  };
  function t(k) { return T[k] ? T[k][en() ? 1 : 0] : k; }
  function euros(n) { var s = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, en() ? ',' : '.'); return en() ? '€' + s : s + ' €'; }
  function nombre(inp) { var p = inp.closest('label'); var s = p && p.querySelector('.ge-plato'); return s ? s.textContent.replace(/\s+/g, ' ').trim() : (inp.dataset.nombre || ''); }

  /* ---------- 1 · Pestañas genéricas (teclado: flechas, Inicio, Fin) ---------- */
  function pestanas(lista, alCambiar) {
    var bs = $$('[role="tab"]', lista);
    function abrir(b, foco) {
      bs.forEach(function (x) {
        var on = x === b, p = document.getElementById(x.getAttribute('aria-controls'));
        x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1;
        if (p) p.classList.toggle('gx-activo', on);
      });
      if (foco) b.focus();
      if (alCambiar) alCambiar(b);
    }
    bs.forEach(function (b, i) {
      b.addEventListener('click', function () { abrir(b); });
      b.addEventListener('keydown', function (e) {
        var j = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: bs.length - 1 }[e.key];
        if (j === undefined) return; e.preventDefault(); abrir(bs[(j + bs.length) % bs.length], true);
      });
    });
    abrir(bs.filter(function (b) { return b.getAttribute('aria-selected') === 'true'; })[0] || bs[0]);
    return { abrir: abrir, botones: bs };
  }
  var tabsMenu = pestanas($('.gx-pestanas-menu'));
  var listaPasos = $('.gx-pasos');
  var tabsPaso = pestanas(listaPasos, function (b) {
    // que el paso activo se vea en la tira deslizable del móvil
    var l = listaPasos; if (l.scrollWidth > l.clientWidth) l.scrollTo({ left: b.offsetLeft - l.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  });

  /* «Anterior / Siguiente» al pie de cada paso */
  var pasos = tabsPaso.botones;
  pasos.forEach(function (b, i) {
    var panel = document.getElementById(b.getAttribute('aria-controls'));
    var pie = document.createElement('div'); pie.className = 'gx-sig-paso';
    function boton(texto, fn) { var x = document.createElement('button'); x.type = 'button'; x.addEventListener('click', fn); x.dataset.txt = texto; pie.appendChild(x); return x; }
    if (i > 0) boton('ant', function () { ir(i - 1); }).dataset.dest = i - 1;
    if (i < pasos.length - 1) boton('sig', function () { ir(i + 1); }).dataset.dest = i + 1;
    else boton('verPresu', function () { abrirPanel(true); });
    panel.appendChild(pie);
  });
  function ir(i) { tabsPaso.abrir(pasos[i]); var top = listaPasos.getBoundingClientRect().top + scrollY - innerHeight * 0.236; if (scrollY > top) scrollTo({ top: top, behavior: 'smooth' }); }
  function textosPie() {
    $$('.gx-sig-paso button').forEach(function (x) {
      var d = x.dataset.dest, n = d !== undefined ? pasos[d].textContent.replace(/^\d+/, '').trim() : '';
      x.textContent = x.dataset.txt === 'sig' ? t('sig') + ': ' + n + ' →' : x.dataset.txt === 'ant' ? '← ' + n : t('verPresu') + ' →';
    });
  }

  /* Enlaces con # a un paso o a un menú: abren su pestaña (también los antiguos) */
  var ALIAS = { 'barra-libre': 'fiesta', 'barras': 'fiesta' };
  function porHash(h) {
    h = (h || '').replace('#', ''); if (!h) return;
    if (ALIAS[h]) { var s = document.getElementById(ALIAS[h]); if (s) s.scrollIntoView(); return; }
    var b = $('[role="tab"][aria-controls="' + h + '"]'); if (!b) return;
    (b.closest('.gx-pasos') ? tabsPaso : tabsMenu).abrir(b);
    setTimeout(function () { (b.closest('.gx-pasos') ? listaPasos : b).scrollIntoView({ block: 'start' }); }, 0);
  }
  porHash(location.hash);
  addEventListener('hashchange', function () { porHash(location.hash); });

  /* ---------- 2 · Tiras de fotos con flechas ---------- */
  $$('.gx-tira').forEach(function (tira) {
    var caja = tira.parentNode;
    function flecha(lado) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gx-flecha gx-flecha-' + lado; b.innerHTML = '<span></span>';
      b.dataset.lbl = lado === 'izq' ? 'fotosAnt' : 'fotosSig';
      b.addEventListener('click', function () { tira.scrollBy({ left: (lado === 'izq' ? -1 : 1) * tira.clientWidth * 0.75, behavior: 'smooth' }); });
      caja.appendChild(b); return b;
    }
    var iz = flecha('izq'), de = flecha('der');
    function ver() { iz.disabled = tira.scrollLeft < 4; de.disabled = tira.scrollLeft + tira.clientWidth > tira.scrollWidth - 4; }
    tira.addEventListener('scroll', ver, { passive: true }); addEventListener('resize', ver); ver();
    new MutationObserver(ver).observe(caja.closest('.gx-paso') || caja, { attributes: true, attributeFilter: ['class'] });
  });

  /* ---------- 3 · Estado del presupuesto ---------- */
  var CLAVE = 'gx-presu-v1';
  var E = { adultos: 120, ninos: 0, prof: 0, horas: 0, djhoras: 0, modo: null, menu: null };
  var entradas = $$('main.ge input[type="checkbox"], main.ge input[type="radio"]');
  try {
    var g = JSON.parse(localStorage.getItem(CLAVE) || 'null');
    if (g) {
      ['adultos', 'ninos', 'prof', 'horas', 'djhoras', 'modo', 'menu'].forEach(function (k) { if (k in g) E[k] = g[k]; });
      (g.marcas || []).forEach(function (i) { if (entradas[i]) entradas[i].checked = true; });
    }
  } catch (e) {}
  function guardar() {
    try {
      var m = []; entradas.forEach(function (x, i) { if (x.checked) m.push(i); });
      localStorage.setItem(CLAVE, JSON.stringify({ adultos: E.adultos, ninos: E.ninos, prof: E.prof, horas: E.horas, djhoras: E.djhoras, modo: E.modo, menu: E.menu, marcas: m }));
    } catch (e) {}
  }
  var sel = function (n) { return $$('main.ge input[name="' + n + '"]:checked'); };
  var menuEl = function () { return E.menu && document.getElementById(E.menu); };

  /* Elegir un menú cerrado */
  $$('.gx-elegir-menu').forEach(function (b) {
    b.addEventListener('click', function () {
      var id = b.closest('.ge-menu').id;
      if (E.modo === 'menu' && E.menu === id) { E.modo = null; E.menu = null; }
      else { E.modo = 'menu'; E.menu = id; mostrarBarra(true); }
      todo();
    });
  });

  /* Platos: un segundo toque en un plato ya elegido lo quita (radios) */
  $$('main.ge input[type="radio"]').forEach(function (r) {
    var antes = false;
    r.addEventListener('pointerdown', function () { antes = r.checked; });
    r.closest('label').addEventListener('click', function (e) {
      if (e.target !== r) return;
      if (antes) { r.checked = false; antes = false; cambio(r); }
    });
  });
  var DE_MEDIDA = ['entrante', 'sorbete', 'principal', 'postre', 'bodega'];
  function cambio(x) {
    if (DE_MEDIDA.indexOf(x.name) > -1 && x.checked) E.modo = 'medida';
    if (x.name === 'cocktail' && x.checked && !E.modo) E.modo = 'medida';
    if (x.checked) mostrarBarra(true);
    todo();
  }
  raiz.addEventListener('change', function (e) { if (e.target.matches('input')) cambio(e.target); });

  /* Contadores − n + (en las tarjetas y en el panel; todos los del mismo nombre van a la vez) */
  var LIM = { adultos: [1, 999], ninos: [0, 300], prof: [0, 50], horas: [0, 12], djhoras: [0, 12] };
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.gx-contador button'); if (!b) return;
    var k = b.closest('.gx-contador').dataset.gxContador, paso = +b.dataset.paso * (k === 'adultos' ? 5 : 1);
    E[k] = Math.min(LIM[k][1], Math.max(LIM[k][0], E[k] + paso));
    if ((k === 'horas' || k === 'djhoras') && E[k] > 0) { var c = $('input[name="' + (k === 'horas' ? 'barra' : 'dj') + '"]'); if (c && !c.disabled) c.checked = true; }
    todo();
  });

  /* ---------- 4 · Cálculo ---------- */
  function calcular() {
    var A = E.adultos, L = [], base = 0, falta = [], m = menuEl();
    function linea(eti, det, imp, sub) { L.push({ eti: eti, det: det, imp: imp, sub: sub }); }
    function pax(pr, n) { return euros(pr) + ' × ' + (n === undefined ? A : n); }
    var coc = sel('cocktail');
    if (E.modo === 'menu' && m) {
      base = +m.dataset.pr;
      linea(nombreMenu(m), coc.length ? coc.length + ' ' + t(coc.length === 1 ? 'elemento' : 'elementos') + ' · ' + pax(base) : pax(base), base * A);
    } else if (E.modo === 'medida') {
      if (coc.length) { base += 45; linea(t('cocktail'), coc.length + ' ' + t(coc.length === 1 ? 'elemento' : 'elementos') + ' · ' + pax(45), 45 * A); } else falta.push(['cocktail', t('cocktail')]);
      [['entrante', 'entrantes'], ['sorbete', 'sorbetes'], ['principal', 'principales'], ['postre', 'postres']].forEach(function (p) {
        var x = sel(p[0])[0];
        if (x) { var pr = +x.dataset.pr; base += pr; linea(t(p[0]), nombre(x) + ' · ' + pax(pr), pr * A, 1); } else falta.push([p[1], t(p[0])]);
      });
      if (sel('bodega').length) { base += 18; linea(t('bodega'), pax(18), 18 * A); } else falta.push(['bodega', t('bodega')]);
      if (sel('barra').length) { base += 20; linea(t('barra'), pax(20), 20 * A); } else falta.push(['fiesta', t('barra')]);
    }
    sel('show').forEach(function (x) {
      var pr = +x.dataset.pr;
      if (x.dataset.ud === 'pieza') { var n = Math.max(1, Math.ceil(A / 100)); linea(nombre(x), n + ' ' + t(n > 1 ? 'piezas' : 'pieza') + ' × ' + euros(pr), pr * n, 1); }
      else linea(nombre(x), pax(pr), pr * A, 1);
    });
    if (E.horas) linea(t('horas'), E.horas + ' × ' + euros(200), E.horas * 200);
    var djIncl = E.modo === 'menu' && m && m.dataset.dj;
    if (sel('dj').length && !djIncl) linea(t('dj'), '3 h', 300);
    if (E.djhoras) linea(t('djhoras'), E.djhoras + ' × ' + euros(100), E.djhoras * 100);
    var rec = sel('recena');
    if (rec.length) linea(t('recena'), rec.length + '/3 · ' + pax(15), 15 * A);
    sel('extra').forEach(function (x) {
      var pr = +x.dataset.pr, nom = (x.closest('.gx-tarjeta') && x.closest('.gx-tarjeta').querySelector('h3').textContent) || x.dataset.nombre;
      if (x.dataset.ud === 'fijo') linea(nom, '', pr); else linea(nom, pax(pr), pr * A);
    });
    if (E.ninos) linea(t('infantil'), pax(35, E.ninos), 35 * E.ninos);
    if (E.prof) linea(t('profesional'), pax(35, E.prof), 35 * E.prof);
    var total = L.reduce(function (s, l) { return s + l.imp; }, 0);
    return { lineas: L, total: total, base: base, falta: falta, recenaPoca: rec.length && A < 50 };
  }
  function nombreMenu(m) { var h = m.querySelector('h3'); return h ? h.textContent : ''; }

  /* ---------- 5 · Barra fija y panel ---------- */
  var caja = document.createElement('aside');
  caja.className = 'gx-presu'; caja.id = 'gx-presupuesto'; caja.setAttribute('aria-live', 'polite');
  caja.innerHTML =
    '<div class="gx-presu-panel" id="gx-presu-panel"><div class="gx-presu-panel-in">' +
      '<div><h3 data-t="invitados"></h3>' +
        '<div class="gx-contador" data-gx-contador="adultos"><span data-t="adultos"></span><button type="button" data-paso="-1" aria-label="−5">−</button><output></output><button type="button" data-paso="1" aria-label="+5">+</button></div>' +
        '<div class="gx-contador" data-gx-contador="ninos"><span data-t="ninos"></span><button type="button" data-paso="-1" aria-label="−1">−</button><output></output><button type="button" data-paso="1" aria-label="+1">+</button></div>' +
        '<div class="gx-contador" data-gx-contador="prof"><span data-t="prof"></span><button type="button" data-paso="-1" aria-label="−1">−</button><output></output><button type="button" data-paso="1" aria-label="+1">+</button></div>' +
        '<h3 data-t="modo" style="margin-top:var(--e2)"></h3><div class="gx-modo"></div>' +
      '</div>' +
      '<div><h3 data-t="desglose"></h3><ul class="gx-lineas"></ul><p class="gx-falta" hidden></p><p class="gx-aviso"></p>' +
        '<div class="gx-acciones"><a class="boton boton-lleno gx-wa" target="_blank" rel="noopener"></a><a class="boton gx-tel" href="tel:+34679845673"></a><button type="button" class="gx-vaciar"></button></div>' +
      '</div>' +
    '</div></div>' +
    '<div class="gx-presu-barra"><div class="gx-presu-txt"><span class="gx-presu-eti"></span><span class="gx-presu-res"></span></div>' +
      '<span class="gx-presu-total"></span><button type="button" class="boton gx-presu-btn" aria-expanded="false" aria-controls="gx-presu-panel"></button></div>';
  document.body.appendChild(caja);
  var btn = $('.gx-presu-btn', caja);
  function abrirPanel(si) {
    mostrarBarra(true);
    caja.classList.toggle('gx-abierto', si); btn.setAttribute('aria-expanded', si); btn.textContent = t(si ? 'cerrar' : 'detalle');
  }
  btn.addEventListener('click', function () { abrirPanel(!caja.classList.contains('gx-abierto')); });
  $$('[data-gx-abrir]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); abrirPanel(true); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && caja.classList.contains('gx-abierto')) { abrirPanel(false); btn.focus(); } });
  $('.gx-vaciar', caja).addEventListener('click', function () {
    entradas.forEach(function (x) { x.checked = false; });
    E.modo = null; E.menu = null; E.ninos = 0; E.prof = 0; E.horas = 0; E.djhoras = 0; todo();
  });
  $('.gx-modo', caja).addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.menu) { E.modo = 'menu'; E.menu = b.dataset.menu; } else E.modo = 'medida';
    todo();
  });
  $('.gx-falta', caja).addEventListener('click', function (e) {
    var a = e.target.closest('a[data-ir]'); if (!a) return; e.preventDefault(); abrirPanel(false);
    var b = $('[role="tab"][aria-controls="' + a.dataset.ir + '"]');
    if (b) { tabsPaso.abrir(b); listaPasos.scrollIntoView({ behavior: 'smooth' }); } else document.getElementById(a.dataset.ir).scrollIntoView({ behavior: 'smooth' });
  });

  /* La barra aparece al dejar atrás la cabecera (o al elegir algo) */
  var barraVista = false, hero = $('.ge .hero');
  function mostrarBarra(si) {
    if (si && !barraVista) { barraVista = true; caja.classList.add('gx-ve'); document.body.classList.add('gx-con-barra'); }
  }
  function alScroll() { if (hero && hero.getBoundingClientRect().bottom < innerHeight * 0.382) mostrarBarra(true); }
  addEventListener('scroll', alScroll, { passive: true }); alScroll();

  /* ---------- 6 · Pintar todo ---------- */
  function todo() {
    var m = menuEl();
    if (E.modo === 'menu' && !m) E.modo = null;
    /* límites: cocktail (10, o los del menú elegido) y recena (3) */
    var limCoc = E.modo === 'menu' && m ? +m.dataset.el : 10;
    [['cocktail', limCoc], ['recena', 3]].forEach(function (p) {
      var todos = $$('main.ge input[name="' + p[0] + '"]'), n = todos.filter(function (x) { return x.checked; }).length;
      if (n > p[1]) { todos.filter(function (x) { return x.checked; }).slice(p[1]).forEach(function (x) { x.checked = false; }); n = p[1]; }
      todos.forEach(function (x) { x.disabled = !x.checked && n >= p[1]; });
      if (p[0] === 'cocktail') {
        var c = $('[data-gx-cuenta="cocktail"]'); c.textContent = n + ' / ' + p[1] + ' ' + t('elegidos'); c.classList.toggle('gx-lleno', n >= p[1]);
      }
    });
    if (sel('recena').length && !E.modo) E.modo = 'medida';
    /* en modo menú la barra libre (y el DJ del Brutal) van incluidos */
    var barra = $('input[name="barra"]'), dj = $('input[name="dj"]');
    var barraIncl = E.modo === 'menu' && m, djIncl = barraIncl && m.dataset.dj;
    barra.disabled = !!barraIncl; if (barraIncl) barra.checked = false;
    dj.disabled = !!djIncl; if (djIncl) dj.checked = false;
    barra.parentNode.querySelector('span').textContent = barraIncl ? (en() ? 'Included' : 'Incluida') + ' (' + m.dataset.horas + ' h)' : (en() ? 'Add' : 'Añadir');
    dj.parentNode.querySelector('span').textContent = djIncl ? (en() ? 'Included' : 'Incluido') : (en() ? 'Add' : 'Añadir');
    $$('.gx-interruptor input[name="extra"], #bodega .gx-interruptor input').forEach(function (x) {
      var s = x.parentNode.querySelector('span'); if (x.name === 'bodega') s.textContent = en() ? 'Include the wine & drinks' : 'Incluir la bodega'; else s.textContent = en() ? 'Add' : 'Añadir';
    });
    /* pestañas y botones de menú */
    $$('.gx-pestanas-menu [role="tab"]').forEach(function (b) { b.classList.toggle('gx-calc', E.modo === 'menu' && E.menu === b.getAttribute('aria-controls')); });
    $$('.gx-elegir-menu').forEach(function (b) {
      var on = E.modo === 'menu' && E.menu === b.closest('.ge-menu').id;
      b.setAttribute('aria-pressed', on);
      b.textContent = on ? (en() ? '✓ In your budget' : '✓ En vuestro presupuesto') : (en() ? 'Use this menu for the budget' : 'Calcular con este menú');
    });
    /* pasos hechos */
    var hecho = { cocktail: sel('cocktail').length, showcooking: sel('show').length, entrantes: sel('entrante').length, sorbetes: sel('sorbete').length,
      principales: sel('principal').length, postres: sel('postre').length, bodega: sel('bodega').length };
    pasos.forEach(function (b) { b.classList.toggle('gx-hecho', !!hecho[b.getAttribute('aria-controls')]); });
    /* contadores */
    $$('.gx-contador').forEach(function (c) { var o = c.querySelector('output'); if (o) o.textContent = E[c.dataset.gxContador]; });
    /* panel */
    var r = calcular();
    $$('[data-t]', caja).forEach(function (x) { x.textContent = t(x.dataset.t); });
    $('.gx-presu-eti', caja).textContent = matchMedia('(max-width: 699px)').matches ? t('presuCorto') : t('presu');
    var res = $('.gx-presu-res', caja), tot = $('.gx-presu-total', caja);
    if (!r.lineas.length) { res.textContent = t('vacio'); tot.textContent = ''; }
    else {
      var modo = E.modo === 'menu' && m ? (m.dataset.gxMenu ? nombreMenu(m) : '') : E.modo === 'medida' ? t('medida') : '';
      res.textContent = [modo, r.base ? euros(r.base) + ' / ' + (en() ? 'adult' : 'adulto') : '', E.adultos + ' ' + t('adultos').toLowerCase() + (E.ninos ? ' + ' + E.ninos + ' ' + t('ninos').toLowerCase() : '')].filter(Boolean).join(' · ');
      tot.innerHTML = '<small>≈</small>' + euros(r.total);
    }
    var modoCaja = $('.gx-modo', caja); modoCaja.innerHTML = '';
    tabsMenu.botones.forEach(function (b) {
      var x = document.createElement('button'); x.type = 'button'; x.dataset.menu = b.getAttribute('aria-controls');
      x.textContent = b.querySelector('.gx-pest-nom').textContent + ' · ' + b.querySelector('.gx-pest-pr').textContent;
      x.setAttribute('aria-pressed', E.modo === 'menu' && E.menu === x.dataset.menu); modoCaja.appendChild(x);
    });
    var xm = document.createElement('button'); xm.type = 'button'; xm.textContent = t('medida'); xm.setAttribute('aria-pressed', E.modo === 'medida'); modoCaja.appendChild(xm);
    var ul = $('.gx-lineas', caja); ul.innerHTML = '';
    r.lineas.forEach(function (l) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      var et = l.eti.length > 56 ? l.eti.slice(0, 54).replace(/[\s,(]+\S*$/, '') + '…' : l.eti; a.textContent = et + (l.det ? ' — ' + l.det : ''); b.textContent = euros(l.imp); li.appendChild(a); li.appendChild(b); ul.appendChild(li);
    });
    if (r.lineas.length) { var s = document.createElement('li'); s.className = 'gx-suma'; s.innerHTML = '<span></span><span></span>'; s.firstChild.textContent = t('total'); s.lastChild.textContent = '≈ ' + euros(r.total); ul.appendChild(s); }
    var f = $('.gx-falta', caja);
    var avisos = [];
    if (E.modo === 'medida' && r.falta.length) avisos.push(t('falta') + r.falta.map(function (x) { return '<a href="#' + x[0] + '" data-ir="' + x[0] + '">' + x[1].toLowerCase() + '</a>'; }).join(', ') + '.');
    if (r.recenaPoca) avisos.push(t('recenaMin'));
    f.hidden = !avisos.length; f.innerHTML = avisos.join(' ');
    $('.gx-aviso', caja).textContent = t('aviso');
    $('.gx-tel', caja).textContent = t('llamar');
    $('.gx-vaciar', caja).textContent = t('vaciar');
    var wa = $('.gx-wa', caja); wa.textContent = t('whatsapp');
    var R = window.RESTAURANTE || {}, num = String(R.whatsapp || '+34 679 845 673').replace(/[^\d]/g, '');
    var msj = [t('hola'), '', t('adultos') + ': ' + E.adultos + (E.ninos ? ' · ' + t('ninos') + ': ' + E.ninos : '') + (E.prof ? ' · ' + t('prof') + ': ' + E.prof : '')];
    r.lineas.forEach(function (l) { msj.push('· ' + l.eti + (l.det ? ' — ' + l.det : '')); });
    sel('cocktail').forEach(function (x, i) { if (!i) msj.push('', t('cocktail') + ':'); msj.push('  - ' + nombre(x)); });
    sel('recena').forEach(function (x, i) { if (!i) msj.push('', t('recena') + ':'); msj.push('  - ' + nombre(x)); });
    if (r.lineas.length) msj.push('', t('total') + ': ≈ ' + euros(r.total));
    wa.href = 'https://wa.me/' + num + '?text=' + encodeURIComponent(msj.join('\n'));
    btn.textContent = t(caja.classList.contains('gx-abierto') ? 'cerrar' : 'detalle');
    $$('.gx-flecha').forEach(function (b) { b.setAttribute('aria-label', t(b.dataset.lbl)); });
    textosPie();
    guardar();
  }
  todo();
  if (E.modo) mostrarBarra(true);
  new MutationObserver(function () { setTimeout(todo, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
