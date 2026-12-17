/* 2026-12-16 · Pueblo navideño en la cabecera de todas las páginas hasta que acabe la Navidad.
   El dibujo del pueblo (images/pueblo-navidad.svg) queda de fondo, tenue y en dorado, detrás del
   logo y del menú de la barra de arriba, como en la foto que mandó el cliente.
   Se quita solo a partir de la fecha FIN_NAVIDAD de datos.js (2026-12-16: antes era una fecha
   propia aquí; ahora toda la web usa la misma). Si datos.js no está, vale el 7-ene-2027. */
(function () {
  var yo = document.currentScript && document.currentScript.src;
  var base = yo ? yo.replace(/navidad-web\.js.*$/, '') : '';
  function poner() {
    var R = window.RESTAURANTE || {};
    var FIN = new Date((R.finNavidad || '2027-01-07') + 'T00:00:00');
    if (new Date() >= FIN) return;
    document.querySelectorAll('.cabecera').forEach(function (cab) {
      if (cab.querySelector('.cab-pueblo')) return;
      var d = document.createElement('div');
      d.className = 'cab-pueblo'; d.setAttribute('aria-hidden', 'true');
      d.innerHTML = '<img src="' + base + 'images/pueblo-navidad.svg" alt="" decoding="async">';
      cab.insertBefore(d, cab.firstChild);
    });
    document.documentElement.classList.add('con-pueblo');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', poner); else poner();
})();
