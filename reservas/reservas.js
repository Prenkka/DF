/* MIX · pestaña de reservas.
   ============================================================
   CONFIGURACIÓN (único punto a tocar para conectar la base de datos):
   Pon aquí la URL de tu API que reciba la reserva por POST en JSON,
   por ejemplo: 'https://tu-servidor.example/api/reservas'
   De momento la reserva real es por teléfono (679 845 673) y este
   formulario es una propuesta/demo presentable para ofrecer al cliente;
   casi seguro no se llegará a conectar, así que no hace falta invertir
   en una integración real más allá de este punto de configuración.
   Si lo dejas vacío (''), el formulario funciona en MODO PRUEBA:
   guarda la solicitud en el navegador (localStorage) y avisa de que
   aún no está conectado, sin fingir una confirmación del restaurante.
   El esquema exacto del JSON está documentado en el README.
   ============================================================ */
var RESERVAS_ENDPOINT = '';

(function () {
  'use strict';

  var form = document.getElementById('form-reserva');
  if (!form) return;
  var erroresBox = document.getElementById('res-errores');
  var estado = document.getElementById('res-estado');
  var boton = document.getElementById('res-enviar');

  function campo(id) { return document.getElementById(id); }
  function hoyISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var dia = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + dia;
  }
  campo('res-fecha').min = hoyISO();

  /* Alérgenos: tarjetas seleccionables con contador de comensales por
     alérgeno (cuántos lo tienen, sin indicar quién). El contador nunca
     supera el número total de comensales de la reserva. */
  var tarjetasAlergenos = Array.prototype.slice.call(
    document.querySelectorAll('.res-alergeno'));
  function totalComensales() {
    var n = parseInt(campo('res-comensales').value, 10);
    return (Number.isInteger(n) && n >= 1 && n <= 50) ? n : 50;
  }
  function pintarAlergeno(tarjeta) {
    var cuenta = parseInt(tarjeta.getAttribute('data-comensales') || '0', 10);
    var activa = cuenta > 0;
    tarjeta.classList.toggle('activo', activa);
    tarjeta.querySelector('.res-alergeno-tarjeta')
      .setAttribute('aria-pressed', activa ? 'true' : 'false');
    var contador = tarjeta.querySelector('.res-contador');
    contador.hidden = !activa;
    contador.querySelector('.res-contador-num').textContent = cuenta;
    contador.querySelector('[data-paso="-1"]').disabled = cuenta < 1;
    contador.querySelector('[data-paso="1"]').disabled = cuenta >= totalComensales();
  }
  function fijarAlergeno(tarjeta, cuenta) {
    cuenta = Math.max(0, Math.min(cuenta, totalComensales()));
    tarjeta.setAttribute('data-comensales', cuenta);
    pintarAlergeno(tarjeta);
  }
  tarjetasAlergenos.forEach(function (tarjeta) {
    tarjeta.setAttribute('data-comensales', '0');
    tarjeta.querySelector('.res-alergeno-tarjeta')
      .addEventListener('click', function () {
        var cuenta = parseInt(tarjeta.getAttribute('data-comensales'), 10);
        fijarAlergeno(tarjeta, cuenta > 0 ? 0 : 1);
      });
    Array.prototype.forEach.call(
      tarjeta.querySelectorAll('.res-contador-btn'), function (btn) {
        btn.addEventListener('click', function () {
          var cuenta = parseInt(tarjeta.getAttribute('data-comensales'), 10);
          var nueva = cuenta + parseInt(btn.getAttribute('data-paso'), 10);
          // Al bajar de 1 se deselecciona la tarjeta.
          fijarAlergeno(tarjeta, nueva < 1 ? 0 : nueva);
        });
      });
    pintarAlergeno(tarjeta);
  });
  // Si baja el total de comensales, los contadores se ajustan a ese total.
  campo('res-comensales').addEventListener('input', function () {
    tarjetasAlergenos.forEach(function (tarjeta) {
      fijarAlergeno(tarjeta,
        parseInt(tarjeta.getAttribute('data-comensales'), 10));
    });
  });
  function recogerAlergenos() {
    return tarjetasAlergenos
      .filter(function (t) {
        return parseInt(t.getAttribute('data-comensales'), 10) > 0;
      })
      .map(function (t) {
        return {
          tipo: t.getAttribute('data-alergeno'),
          comensales: parseInt(t.getAttribute('data-comensales'), 10)
        };
      });
  }
  function reiniciarAlergenos() {
    tarjetasAlergenos.forEach(function (t) { fijarAlergeno(t, 0); });
  }

  function marcarError(id, mensaje) {
    var input = campo('res-' + id);
    var err = campo('err-' + id);
    if (err) { err.textContent = mensaje || ''; err.hidden = !mensaje; }
    if (input) {
      if (mensaje) input.setAttribute('aria-invalid', 'true');
      else input.removeAttribute('aria-invalid');
    }
    return mensaje;
  }

  function validar(datos) {
    var errores = [];
    function comprueba(id, mensaje) {
      marcarError(id, mensaje);
      if (mensaje) errores.push(mensaje);
    }
    comprueba('nombre', datos.nombre ? '' : 'Escribe tu nombre.');
    var digitos = datos.telefono.replace(/\D/g, '');
    comprueba('telefono', digitos.length >= 9 ? '' : 'Escribe un teléfono válido (al menos 9 dígitos).');
    comprueba('email', (!datos.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) ? '' : 'Ese correo no parece válido; revísalo o déjalo vacío.');
    comprueba('fecha', !datos.fecha ? 'Elige la fecha de la reserva.'
      : (datos.fecha < hoyISO() ? 'Esa fecha ya ha pasado; elige un día a partir de hoy.' : ''));
    comprueba('hora', datos.hora ? '' : 'Elige la hora a la que quieres venir.');
    comprueba('comensales', (Number.isInteger(datos.comensales) && datos.comensales >= 1 && datos.comensales <= 50)
      ? '' : 'Indica cuántos sois (entre 1 y 50; para grupos mayores, escríbenos desde Eventos).');
    var alergenosExceden = datos.alergenos.some(function (a) {
      return !(a.comensales >= 1) ||
        (Number.isInteger(datos.comensales) && a.comensales > datos.comensales);
    });
    var errAlergenos = campo('err-alergenos');
    var msgAlergenos = alergenosExceden
      ? 'El número de comensales con un alérgeno no puede superar el total de comensales de la reserva.' : '';
    if (errAlergenos) { errAlergenos.textContent = msgAlergenos; errAlergenos.hidden = !msgAlergenos; }
    if (msgAlergenos) errores.push(msgAlergenos);
    comprueba('consentimiento', datos.consentimientoPrivacidad ? '' : 'Marca la casilla de privacidad para poder gestionar tu reserva.');
    return errores;
  }

  function recoger() {
    var zona = form.querySelector('input[name="zona"]:checked');
    return {
      nombre: campo('res-nombre').value.trim(),
      telefono: campo('res-telefono').value.trim(),
      email: campo('res-email').value.trim(),
      fecha: campo('res-fecha').value,
      hora: campo('res-hora').value,
      comensales: parseInt(campo('res-comensales').value, 10),
      zona: zona ? zona.value : 'sin-preferencia',
      alergenos: recogerAlergenos(),
      alergenosOtros: campo('res-alergenos-otros').value.trim(),
      observaciones: campo('res-observaciones').value.trim(),
      consentimientoPrivacidad: campo('res-consentimiento').checked,
      origen: 'web',
      creadaEn: new Date().toISOString()
    };
  }

  function mostrarEstado(texto, esError) {
    estado.textContent = texto;
    estado.hidden = false;
    estado.classList.toggle('res-estado-error', !!esError);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    estado.hidden = true;
    var datos = recoger();
    var errores = validar(datos);
    if (errores.length) {
      erroresBox.innerHTML = '<p>Revisa esto antes de enviar:</p><ul>' +
        errores.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul>';
      erroresBox.hidden = false;
      erroresBox.focus();
      return;
    }
    erroresBox.hidden = true;

    if (!RESERVAS_ENDPOINT) {
      // Modo prueba: se guarda en este navegador, no llega al restaurante.
      try {
        var clave = 'floriana-reservas-prueba';
        var guardadas = JSON.parse(localStorage.getItem(clave) || '[]');
        guardadas.push(datos);
        localStorage.setItem(clave, JSON.stringify(guardadas));
      } catch (err) { /* sin almacenamiento: el aviso sigue siendo honesto */ }
      mostrarEstado('Solicitud registrada en modo prueba: el formulario aún no está conectado con el restaurante, así que esta reserva todavía no le ha llegado. De momento, las reservas se hacen por teléfono: 679 845 673.', false);
      form.reset();
      reiniciarAlergenos();
      return;
    }

    boton.disabled = true;
    boton.textContent = 'Enviando…';
    fetch(RESERVAS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(datos)
    }).then(function (resp) {
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      mostrarEstado('Solicitud enviada. El restaurante te confirmará la reserva por teléfono o correo; hasta esa confirmación la disponibilidad no está garantizada.', false);
      form.reset();
      reiniciarAlergenos();
    }).catch(function () {
      mostrarEstado('No se ha podido enviar la solicitud. Inténtalo de nuevo en un momento o llámanos por teléfono.', true);
    }).then(function () {
      boton.disabled = false;
      boton.textContent = 'Solicitar reserva';
    });
  });
})();
