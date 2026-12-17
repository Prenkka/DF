/* ===== 2026-12-17 · CABECERA DE INICIO SEGÚN LA HORA DE MOLINASECA (estilos en cabecera-momento.css) =====
   Calcula la salida y la puesta de sol de Molinaseca (42,54 N · 6,52 O) para el día de hoy y pone en #lugar
   la clase del momento: mom-noche, mom-amanecer, mom-manana, mom-mediodia, mom-tarde o mom-atardecer.
   Se revisa cada minuto. Para probar: ?momento=noche en la dirección. */
(function () {
  'use strict';
  var lugar = document.getElementById('lugar');
  if (!lugar) return;
  var LAT = 42.54, LON = -6.52, RAD = Math.PI / 180;
  var NOMBRES = {
    noche: ['Noche', 'Night'], amanecer: ['Amanecer', 'Dawn'], manana: ['Mañana', 'Morning'],
    mediodia: ['Mediodía', 'Midday'], tarde: ['Tarde', 'Afternoon'], atardecer: ['Atardecer', 'Sunset']
  };
  var forzado = (location.search.match(/[?&]momento=([a-z]+)/) || [])[1];
  if (forzado && !NOMBRES[forzado]) forzado = null;
  function en() { return (document.documentElement.lang || '').slice(0, 2) === 'en'; }

  // salida, mediodía y puesta de sol en horas UTC (aproximación NOAA, error de pocos minutos)
  function sol(d) {
    var ini = Date.UTC(d.getUTCFullYear(), 0, 0), n = Math.floor((d - ini) / 864e5);
    var dec = 23.44 * Math.sin(2 * Math.PI * (284 + n) / 365) * RAD;
    var B = 2 * Math.PI * (n - 81) / 364, eot = 9.87 * Math.sin(2 * B) - 7.53 * Math.cos(B) - 1.5 * Math.sin(B);
    var mediodia = 12 - LON / 15 - eot / 60;
    var c = (Math.sin(-0.833 * RAD) - Math.sin(LAT * RAD) * Math.sin(dec)) / (Math.cos(LAT * RAD) * Math.cos(dec));
    var h0 = Math.acos(Math.max(-1, Math.min(1, c))) / RAD / 15;
    return { sale: mediodia - h0, noon: mediodia, pone: mediodia + h0 };
  }
  function momento(d) {
    if (forzado) return forzado;
    var s = sol(d), h = d.getUTCHours() + d.getUTCMinutes() / 60;
    if (h < s.sale - .75 || h >= s.pone + .75) return 'noche';
    if (h < s.sale + 1) return 'amanecer';
    if (h < s.noon - 1.5) return 'manana';
    if (h < s.noon + 2) return 'mediodia';
    if (h < s.pone - 1) return 'tarde';
    return 'atardecer';
  }
  function horaLocal(d) {
    try { return new Intl.DateTimeFormat('es-ES', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' }).format(d); }
    catch (e) { return ''; }
  }

  var chip = null, actual = null;
  function pintar() {
    var d = new Date(), m = momento(d);
    if (m !== actual) {
      Object.keys(NOMBRES).forEach(function (k) { lugar.classList.toggle('mom-' + k, k === m); });
      actual = m;
    }
    if (chip) {
      var hora = forzado ? '' : ' · ' + horaLocal(d);
      chip.innerHTML = '<i aria-hidden="true"></i>' + (en() ? 'Now in Molinaseca' : 'Ahora en Molinaseca') + ' · <b>' + NOMBRES[m][en() ? 1 : 0] + '</b>' + hora;
    }
  }

  // capas: tinte y cielo dentro de la foto (cuando cabecera-encanto.js la haya montado), suelo y «ahora»
  function montar(intento) {
    var par = lugar.querySelector('.cab-par'), arte = lugar.querySelector('.lugar-arte');
    if (!par && (intento || 0) < 40) { setTimeout(function () { montar((intento || 0) + 1); }, 100); return; }
    var base = par || arte;
    if (base && !base.querySelector('.cab-tinte')) {
      var foto = base.querySelector('.cab-foto');
      var t = document.createElement('div'); t.className = 'cab-tinte';
      var c = document.createElement('div'); c.className = 'cab-cielo'; c.setAttribute('aria-hidden', 'true');
      for (var i = 0; i < 46; i++) {
        var e = document.createElement('span');
        e.style.left = (Math.random() * 100).toFixed(2) + '%'; e.style.top = (Math.random() * 100).toFixed(2) + '%';
        e.style.animationDelay = (-Math.random() * 4.236).toFixed(2) + 's';
        if (Math.random() < .2) { e.style.width = e.style.height = '3px'; }
        c.appendChild(e);
      }
      if (foto && foto.nextSibling) { base.insertBefore(t, foto.nextSibling); base.insertBefore(c, t.nextSibling); }
      else { base.appendChild(t); base.appendChild(c); }
    }
    if (arte && !arte.querySelector('.cab-suelo')) { var s = document.createElement('div'); s.className = 'cab-suelo'; arte.appendChild(s); }
    var tarjeta = lugar.querySelector('.lugar-in > div:last-child');
    if (tarjeta) {
      tarjeta.classList.add('cab-tarjeta');
      if (!tarjeta.querySelector('.cab-ahora')) {
        chip = document.createElement('p'); chip.className = 'cab-ahora'; chip.setAttribute('aria-live', 'off');
        tarjeta.insertBefore(chip, tarjeta.firstChild);
      }
    }
    pintar();
  }
  pintar(); montar(0);
  setInterval(pintar, 60000);
  new MutationObserver(pintar).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  // la tarjeta ya no tiene marco: el brillo dorado sobra
})();
