# De Floriana · mix de las dos versiones

Mezcla de la web que ya tenías en GitHub (repo público `prenkka/floriana`,
carpeta `Floriana/`, publicada en https://prenkka.github.io/floriana/Floriana/)
con la primera versión hecha a partir de tus 9 fotos. **Predomina tu diseño**:
tu identidad (marrón tostado, crema y miel, DejaVu Serif, logo), tu estructura
y tu stack HTML/CSS/JS plano con el contenido en `datos.js`.

## Qué se ha conservado tal cual de tu versión

- **La parte superior completa**: cabecera, intro animada y arranque de la
  página, sin sustituirla por la otra versión.
- **La carta y los menús íntegros**: menú degustación «Navidad 2026» y carta
  completa (`carta/`) con los mismos platos, precios y textos. En `datos.js`
  no se ha tocado ni una línea de `degustacion`, `categorias` ni `platos`.
- Páginas `carta/` y `eventos/`, `core.js`, `extra.js`, `navidad.*`,
  `estilo.css`, fuentes y logos: intactos.

## Qué se ha incorporado de la otra versión

- Las **9 fotos** ya optimizadas en `images/espacios/`, asignadas por contexto.
- Sección **«Espacios entre madera y jardín»** con comedor, sala de piedra,
  porche, cocina vista, la mesa, luz natural, detalle y ambiente, con visor
  al hacer clic. Estuvo en la portada y ahora vive en su propia pestaña,
  `espacios/` (ver revisión al final); la galería sigue en la portada.
- **Galería activada** en `datos.js` con las 9 fotos (antes estaba vacía).
- Sección de espacios en la página de **eventos**: porche + huecos del jardín,
  chiringuito, zona de eventos, comedor y cocina de eventos.
- Textos de «Un lugar entre castaños» y de eventos sustituidos por descripciones
  reales (antes eran `(EJEMPLO)`): jardín trasero amplio, chiringuito contenedor
  para barras libres, comedor amplio con cocina de eventos, ambiente chill y
  minimalista. Contacto, horarios y demás datos de ejemplo quedan como estaban:
  revísalos en `datos.js`.
- Archivos nuevos: `mix.css` y `mix.js` (usan tus variables de color; no tocan
  `core.js`/`extra.js`).

## Fotos pendientes: solo subirlas

Guárdalas en `images/pendientes/` con estos nombres exactos y **aparecerán
solas** en su hueco, sin tocar código (si no existen, se ve «Foto próximamente»):

| Archivo | Dónde aparece |
| --- | --- |
| `images/pendientes/zona-trasera-1.jpg` | Espacios y eventos: jardín trasero |
| `images/pendientes/eventos-1.jpg` | Espacios y eventos: zona de eventos |
| `images/pendientes/chiringuito-1.jpg` | Espacios y eventos: chiringuito contenedor |
| `images/pendientes/comedor-eventos-1.jpg` | Espacios y eventos: comedor amplio |
| `images/pendientes/cocina-eventos-1.jpg` | Espacios y eventos: cocina grande |
| `images/pendientes/fachada.jpg` | Espacios: la fachada |

Orientación recomendada: horizontal, unos 1600 px de ancho.

Las fotos de **platos** ya tenían sistema propio en tu versión y sigue igual:
`images/platos/<id>.jpg` (lista de nombres en `images/platos/LEEME.txt`);
al subirla, el plato sale con foto en la carta automáticamente.

## Cómo integrarlo en tu repo (sin push desde aquí)

Esta carpeta equivale a la carpeta `Floriana/` de tu repo. Para integrarla:

1. Copia todo el contenido de esta carpeta sobre `Floriana/` en tu repo local
   (sustituye `index.html`, `datos.js`, `eventos/index.html` y
   `carta/index.html` —esta solo gana el enlace «Espacios» en la navegación,
   sin `mix.css`— y añade `espacios/`, `mix.css`, `mix.js`,
   `images/espacios/`, `images/navidad/` e `images/pendientes/`).
2. Revisa en local abriendo `index.html` (o con un servidor estático).
3. Cuando te convenza, haz tú el commit y el push como siempre.

Nada se ha subido a GitHub desde aquí.

## Revisión tras tu corrección (colores y visuales originales)

- **Colores originales restaurados**: `mix.css` ya no introduce tonos nuevos;
  las secciones añadidas usan solo tus variables de `estilo.css`
  (`--bosque`, `--bosque-2`, `--nuez`, `--castana`, `--erizo`, `--miel`,
  `--crema`, `--papel`, `--tinta`, `--suave`, `--linea`) y los colores de
  `navidad.css` (`--oro`, `--oro-claro`).
- **Visuales del menú restauradas**: retirado el enlace a `mix.css` de
  `carta/index.html` y cualquier efecto añadido sobre el menú/carta; quedan
  tal como estaban en tu versión, con el contenido íntegro.
- **Transición parte superior → Navidad 2026**: fundido suave en `mix.css`
  desde el `#120c07` con el que termina tu intro, pasando por tus marrones
  `--bosque`/`--nuez`, hasta el negro del menú «Navidad 2026», sin corte
  brusco y con el resplandor cálido original de la intro.

## Revisión: imágenes del menú Navidad y pestaña de espacios

- **Imágenes provisionales del menú «Navidad 2026»**: junto a cada paso se
  muestra una imagen generada como boceto, solo para hacerse una idea de la
  disposición. Están en `images/navidad/` con nombre claro por paso:
  `navidad-paso1-pizarra.jpg` (los cuatro bocados sobre pizarra natural),
  `navidad-paso2-ravioli.jpg`, `navidad-paso3-rodaballo.jpg`,
  `navidad-paso4-sorbete.jpg` (rojo, medio líquido, en copa de champán de
  culo estrecho), `navidad-paso5-brocheta.jpg` y
  `navidad-paso6-torrija.jpg`. **Para poner la foto real basta sustituir el
  archivo con el mismo nombre** (horizontal, unos 1200 px de ancho); no hay
  que tocar código. El contenido del menú (platos, precios y textos) y sus
  visuales/colores no se han tocado: las imágenes se insertan desde
  `mix.js`/`mix.css` usando tus colores originales.
- **Espacios en su propia pestaña**: la sección de espacios ya no está en la
  portada; vive en `espacios/` siguiendo el patrón de `carta/` y `eventos/`,
  con tu diseño y navegación. El enlace «Espacios» de la portada, la carta y
  eventos apunta a esa página. Allí están también los huecos automáticos de
  `images/pendientes/` (jardín trasero, eventos, chiringuito, comedor y
  cocina de eventos y fachada).

## Revisión: pestaña de reservas

Nueva pestaña **Reservas** (`reservas/`), la última de la navegación en todas
las páginas (portada, carta, eventos, espacios y la propia reservas), con tu
diseño y colores. Formulario simple, solo lo necesario: nombre, teléfono,
correo (opcional), fecha, hora, comensales, zona preferida (sin preferencia /
comedor / jardín-terraza), alérgenos e intolerancias (los 14 habituales +
«otros»), observaciones y consentimiento de privacidad. No promete
disponibilidad: es una solicitud que el restaurante confirma.

### Conectar las reservas a tu base de datos

La web es estática, así que el formulario envía la reserva por **POST en JSON**
a la URL que pongas en **un único sitio**: `RESERVAS_ENDPOINT`, al principio
de `reservas/reservas.js`.

```js
var RESERVAS_ENDPOINT = 'https://tu-servidor.example/api/reservas';
```

Tu API solo tiene que aceptar ese POST, guardar el JSON en tu base de datos y
responder con un código 2xx si todo va bien (cualquier otro código muestra un
error al cliente y no pierde lo escrito). Esquema exacto que se envía:

| Campo | Tipo | Ejemplo | Notas |
| --- | --- | --- | --- |
| `nombre` | string | `"Ana García"` | Obligatorio |
| `telefono` | string | `"612345678"` | Obligatorio, mínimo 9 dígitos |
| `email` | string | `"ana@example.com"` | Puede venir vacío `""` |
| `fecha` | string | `"2026-12-20"` | `AAAA-MM-DD`, nunca pasada |
| `hora` | string | `"21:00"` | `HH:MM` |
| `comensales` | number | `4` | Entero entre 1 y 50 |
| `zona` | string | `"comedor"` | `sin-preferencia`, `comedor` o `jardin-terraza` |
| `alergenos` | object[] | `[{"tipo":"gluten","comensales":2}]` | Puede venir `[]`; cada elemento indica el alérgeno y **cuántos comensales** lo tienen (sin decir quién), nunca más que `comensales` |
| `alergenosOtros` | string | `"sin cilantro"` | Puede venir vacío |
| `observaciones` | string | `"Trona, por favor"` | Puede venir vacío |
| `consentimientoPrivacidad` | boolean | `true` | Siempre `true` (si no, no se envía) |
| `origen` | string | `"web"` | Fijo |
| `creadaEn` | string | `"2026-12-13T18:52:37.304Z"` | Fecha/hora de envío en ISO 8601 UTC |

Valores posibles de `alergenos[].tipo`: `gluten`, `crustaceos`, `huevos`, `pescado`,
`cacahuetes`, `soja`, `lacteos`, `frutos-secos`, `apio`, `mostaza`, `sesamo`,
`sulfitos`, `altramuces`, `moluscos`.

Ejemplo completo:

```json
{
  "nombre": "Ana García",
  "telefono": "612345678",
  "email": "ana@example.com",
  "fecha": "2026-12-20",
  "hora": "21:00",
  "comensales": 4,
  "zona": "comedor",
  "alergenos": [
    { "tipo": "gluten", "comensales": 2 },
    { "tipo": "lacteos", "comensales": 1 }
  ],
  "alergenosOtros": "",
  "observaciones": "Trona, por favor",
  "consentimientoPrivacidad": true,
  "origen": "web",
  "creadaEn": "2026-12-13T18:52:37.304Z"
}
```

**Mientras `RESERVAS_ENDPOINT` esté vacío** el formulario funciona en modo
prueba: guarda la solicitud en el navegador del visitante
(`localStorage`, clave `floriana-reservas-prueba`) y le avisa con honestidad de
que aún no está conectado y la reserva no ha llegado al restaurante. No finge
ninguna confirmación.

## Revisión: reserva por teléfono de momento

De momento **las reservas se hacen por teléfono**: la pestaña `reservas/`
lo dice bien visible al principio, con botón de llamada al **679 845 673**
(el teléfono de reservas que ya constaba en el menú «Navidad 2026» de
`datos.js`).

El formulario queda debajo, presentado como «Reserva online, próximamente»:
es una **propuesta/demo presentable para ofrecer al cliente**, pero casi
seguro que no se llegará a hacer, así que no hace falta invertir en una
integración real de base de datos más allá del punto de configuración ya
dejado (`RESERVAS_ENDPOINT` en `reservas/reservas.js`, esquema JSON arriba).
Mientras no se conecte, funciona en modo prueba honesto y remite al
teléfono; no finge que la reserva online ya funciona.

## Revisión: alérgenos con contador de comensales

La parte de alérgenos del formulario ya no son casillas sueltas: es una
rejilla compacta de tarjetas con icono (SVG en línea, colores originales),
una por alérgeno. Al tocar una tarjeta se selecciona y aparece un contador
`− / +` para indicar **cuántos comensales** tienen esa alergia o
intolerancia, sin indicar qué cliente es. El contador nunca supera el
número total de comensales de la reserva (si ese total baja, los contadores
se ajustan solos) y la validación lo comprueba también al enviar.

En el JSON, `alergenos` pasa a ser una lista de objetos
`{ "tipo": "gluten", "comensales": 2 }` (esquema actualizado arriba).

## Revisión: apertura del menú Navidad 2026

El menú degustación de Navidad ya no se abre directamente en la portada.
Cerrado, la estrella es **literalmente una ventana grande con forma
perfecta de estrella** (sin estirar en ningún eje), desplazada hacia
la izquierda y asomando desde ese lado: parte de ella queda fuera de
pantalla por la izquierda y el resto entra en la composición, con
borde dorado fino. A través de ella se ve el mismo fondo luminoso
real del menú —las lucecitas que centellean, los adornos y la nieve
de `navidad.js`, recortados con la forma de la estrella desde
`mix.js`—, no una imitación; fuera de la estrella no hay luces. El
único texto visible en estado cerrado es «Menú degustación · Navidad
2026 · Seis pasos», en el espacio libre junto a la estrella (a su
derecha; debajo en móvil). Papá Noel en su trineo, en la misma
silueta dorada luminosa del menú y pequeñito, cruza de vez en cuando
por el centro de la zona visible, recortado por su forma (pasa unos segundos y luego la estrella
queda tranquila; con `prefers-reduced-motion` no hay paso animado). Al
pulsarla, la estrella se expande y se funde con la noche y se despliega el
menú completo tal como estaba (luces, guirnaldas, nieve, logo dorado,
pasos en zigzag, Papá Noel e imágenes provisionales por paso), sin tocar
platos, precios ni textos. Al final del menú hay un botón discreto
«Cerrar el menú» para volver a la estrella.

Es un botón real con `aria-expanded` (teclado y lectores de pantalla),
respeta `prefers-reduced-motion` (apertura sin animación y sin paso de
Papá Noel) y no bloquea el resto de la página: quien no lo abra puede
seguir navegando. Al pulsar, la ventana crece —el recorte del fondo se
expande con la estrella— hasta fundirse con la noche del menú abierto.
Todo está en `mix.js`/`mix.css`, con los colores originales; no se han
tocado `navidad.js`, `navidad.css` ni `datos.js` (de `core.js` solo se
ha tocado la carga de vídeos de plato, ver la revisión siguiente).

## Revisión: vídeos 360° de los platos (preparado, sin vídeos aún)

La carta fija podrá pasar a vídeos dinámicos cortos del plato girando
360° sin tocar código, igual que las fotos: basta subir el vídeo a
`videos/platos/<id>.mp4`, con el mismo `id` que la foto
`images/platos/<id>.jpg` (lista completa de nombres en
`videos/platos/LEEME.txt` y en `images/platos/LEEME.txt`). Al subirlo,
el plato muestra el vídeo automáticamente en su hueco de la carta (y en
destacados de la portada); mientras no exista, la carta se ve
exactamente como ahora.

Cómo se reproduce:

- Bucle, silenciado, `playsinline`, sin controles.
- La foto del plato (`images/platos/<id>.jpg`), si existe, hace de
  póster/portada del vídeo y de respaldo si el vídeo falla.
- Carga diferida: el archivo ni se pide hasta que el plato está a punto
  de entrar en pantalla; se reproduce solo mientras se ve y se pausa al
  salir, para no penalizar la carga ni gastar datos.
- Con `prefers-reduced-motion` o ahorro de datos activado no se
  autorreproduce: se muestra el póster con controles y el vídeo no se
  descarga hasta pulsar reproducir.
- Si el vídeo no existe o falla, queda la foto o el hueco actual.

Formato recomendado para un 360° ligero:

- MP4 (H.264), sin pista de audio, vertical 800 × 1000 px (4:5, como el
  hueco de la carta) o 720 × 900 px.
- Duración de una vuelta completa: 4–8 segundos, con el primer y el
  último fotograma coincidiendo para que el bucle no salte.
- Peso objetivo: menos de 1 MB por plato (ideal 300–700 KB; bitrate
  aproximado de 600 kbps a 1 Mbps). Con 30 platos, la carga diferida
  hace que solo se descarguen los que se van viendo.

La lógica está en la función `media()` de `core.js` (es el único cambio
en ese archivo; platos, precios, textos y diseño/colores de la carta no
se han tocado).

## Revisión: simbolitos de alérgenos en la carta

Cada plato de `carta/` muestra junto a su descripción una fila discreta
de simbolitos con sus alérgenos, tomados tal cual del campo `alergenos`
de cada plato en `datos.js` (sin inventar ni cambiar ninguno; si un
plato no tuviera alérgenos, no se muestra nada). Son los iconos SVG de
la casa en el estilo oscuro/cobre de la carta, los mismos que las
miniaturas de reservas. Cada simbolito lleva su nombre accesible
(`title` y `aria-label`, en el idioma activo) y al tocarlo o pasar por
encima se ve qué alérgeno es. Al final de la carta hay una leyenda con
los 14 alérgenos (icono + nombre) y el aviso de consultar con el
personal. Al cambiar de idioma la carta se repinta y los nombres se
actualizan. Convive con los vídeos 360°: el simbolito va en la fila de
etiquetas del plato, junto al hueco de foto/vídeo.

## Revisión: Espacios orientado a eventos (bodas incluidas)

La pestaña `espacios/` está ahora pensada para quien quiere organizar
un evento, sea una boda o cualquier celebración (todo junto, sin
separar bodas de eventos): se han suprimido los espacios secundarios o
genéricos (cocina vista, detalle de servicio, ambiente, mesa suelta) y
el protagonismo es para el jardín trasero amplio, la sala de eventos,
el chiringuito contenedor para barras libres, el comedor amplio, la
cocina grande de eventos y la llegada/fachada, con sus huecos
automáticos de `images/pendientes/` intactos. Debajo quedan cuatro
fotos actuales que venden el sitio para celebrar (comedor acristalado,
sala de piedra, porche y mesas al jardín). Textos breves de eventos,
bodas incluidas, sin prometer aforos ni servicios no confirmados. La galería de la
portada no cambia y no se ha borrado ninguna foto del paquete.

## Revisión: estrella a la izquierda, fundido a la esencia y carta en tonalidad original

La estrella del menú Navidad es grande, con **forma perfecta** (sin
alargar) y está **hacia la izquierda, asomando** desde ese lado, con
parte fuera de pantalla. Papá Noel, pequeñito, aparece por el centro
de la zona visible. Al pulsarla se despliega el menú completo.

Entre la zona negra del menú Navidad y «Nuestra esencia» ya no hay
corte: el negro se funde poco a poco por los marrones originales
(bosque, nuez, musgo, línea) hasta el papel de la esencia.

La carta (`carta/`) deja la tonalidad negro/cobre del evento pasado
y pasa a la **tonalidad original del restaurante** (papel, crema,
tinta, castaña, erizo, miel, bosque y nuez), porque es la parte que
perdura. Solo cambia el color: platos, precios, textos, simbolitos
de alérgenos con su leyenda, lunas de acceso y huecos de foto/vídeo
360° quedan como estaban. El menú Navidad conserva su noche negra
de temporada.

## Revisión: silueta navideña en las fotos del menú degustación

Corrección final del usuario: nada de antenas/cuernas ni de
estrella en las fotos de los pasos del menú degustación. Cada foto
va como foto flotante sencilla en su forma original de
bóveda/semibóveda (arco), con borde fino dorado, un pequeño
brillo/resplandor cálido alrededor y flotación muy sutil
(`prefers-reduced-motion` la apaga).

La carta permanente queda limpia: círculos sencillos y
profesionales, sin silueta navideña (se retiró la clase
`carta-navidad` y su regla de `estilo.css`).

## Revisión: «Nuestra esencia»

La sección antes llamada «Nuestra historia» pasa a **«Nuestra
esencia»** (en inglés, **«Our essence»**) en título, navegación y
botón de acceso; el ancla interna sigue siendo `#lugar`.

Su texto habla de la orientación eco del hotel, el cuidado del
medio ambiente y el respeto por la tierra y el lugar, con el jardín,
la luz natural y la cocina vista como parte de la experiencia. Solo
se afirman hechos conocidos o formulaciones generales (hotel eco
friendly, jardín amplio, cocina vista, agua Km 0); no se inventan
certificaciones, medidas concretas ni el nombre del lugar.

Para editarlo: `historia.texto` e `historia.pilares` en `datos.js`
(castellano e inglés). Ahí puede el cliente precisar medidas eco
concretas y el lugar cuando los confirme.

## Revisión: franja superior sin líneas rotas y muérdago en el degustación

- **Parte superior**: los dos hilos de lucecitas ya no llevan cable.
  El cable finísimo nacía fuera de pantalla y en el móvil se veía
  como líneas rotas pegadas al borde superior, cruzando idioma y
  menú. Ahora son solo dos arcos de bombillas cálidas que cuelgan
  por debajo de la cabecera, a cada lado, sin cruzar el logo ni los
  controles (`adornos()` en `navidad.js`).
- **Muérdago**: cada foto de paso del menú degustación de Navidad va
  en redondel/círculo flotante con brillo cálido, abrazada por una
  corona de muérdago en **círculo completo, estilo vectorial dorado**
  (line-art SVG de trazo fino con hojitas y bayitas en línea dorada,
  sin rellenos verdes; bloque `.mg-foto::after` en `mix.css`). La
  carta permanente queda limpia. **Para quitarla tras Navidad basta
  borrar ese bloque de `mix.css`** (y, si se quiere, devolver la foto
  a su forma de bóveda; si se retira toda la temática, seguir el
  procedimiento de `navidad.js`).

## Revisión: muérdago más fino y brillos en el borde

- La corona de muérdago del menú degustación se teje ahora con
  **muchos hilos dorados muy finitos** entrelazados (ocho vueltas
  onduladas de trazo 0.5, hojitas y bayitas en línea fina), para que
  no se note ningún trazo gordo (`.mg-foto::after` en `mix.css`).
- **Brillos sobre el trazo del borde** de cada redondel: destellos
  dorados de cuatro puntas, como las estrellitas del fondo nocturno
  pero un poquito más grandes, repartidos por la corona con
  parpadeo suave (`.mg-foto::before`, animación `mg-brillos`; con
  `prefers-reduced-motion` quedan estáticos).
- Para quitarlo tras Navidad basta borrar los bloques
  `.mg-foto::after` y `.mg-foto::before` de `mix.css`.

## Revisión: muérdago realista en trazo capilar

- La corona se redibuja como **muérdago de verdad**: doce ramitas
  que se bifurcan en círculo completo, con hojas ovaladas opuestas
  y racimos de bayas blancas redondas, en vez de un aro abstracto.
- Todo el trazo baja a **capilar** (0,25–0,42 en el SVG de 400,
  menos de medio píxel en pantalla móvil): bordado dorado delicado,
  nada de aro grueso. Se mantienen los brillos sobre el borde.

## Revisión 2026-12-14: dirección en el pie, minimapa y fotos del degustación sin decoración

- **Dirección en el pie** de la portada y de carta, espacios, eventos y
  reservas, bajo el nombre, enlazada al mapa y leyendo `direccion`/`ciudad`
  de `datos.js`.
- **Minimapa** en la sección de contacto, bajo dirección y horario:
  iframe de Google Maps con tono sepia suave y borde fino. Busca
  `direccion + ciudad` de `datos.js`; para fijar el punto exacto, pegar la
  URL de inserción en `mapaEmbed`. Con la dirección de ejemplo buscará esa
  calle de relleno: al poner la real, minimapa, contacto y pie se
  actualizan a la vez.
- **Fotos del menú degustación**: fuera la corona de muérdago, los brillos
  y la flotación (no gustaban). Quedan en redondel limpio, más pequeño
  (15,5 rem), con aro dorado finísimo separado por un respiro y sombra
  suave. Las imágenes provisionales y sus nombres de archivo no cambian.

## Revisión 2026-12-14 (2): sin líneas arriba y Eventos solo en su pestaña

- Fuera los dos arcos de bombillas de la parte superior de la entrada: en el
  móvil se leían como líneas. Queda solo el cielo de lucecitas, la nieve
  ligera y los destellos, sin nada colgando sobre el logo.
- Eventos no está en la página principal: se quitó el rótulo «Eventos» bajo
  el logo de la entrada/cabecera. En la principal solo queda el enlace
  «Eventos» del menú superior, que abre la página separada `eventos/`
  (su propio apartado, como un subdominio al publicar).

Corrección a la revisión anterior: el «Eventos» bajo el logo forma parte del
logo y se queda. Lo que va en otra pestaña es el enlace «Eventos» del menú
superior: abre `eventos/` con `target="_blank"`, como un segundo subdominio,
sin sacar al visitante de la página principal.

## Revisión 2026-12-16: marca (Brand Guardian)

- **Logotipo:** «DF» y debajo solo «EVENTOS». En los textos se escribe «De Floriana Eventos» (eventos) y «De Floriana» (restaurante).
- **Colores oficiales** (bloque «REVISIÓN DE MARCA» al final de `estilo.css`): pizarra `#14171a` como único oscuro, un solo dorado (miel) con variante clara `--oro`, brillo `--oro-claro` y variante oscura erizo. Los dorados sueltos de `mix.css` y `navidad.css` ya usan esas variables.
- **Contraste:** los rótulos pequeños sobre crema o papel van en castaña (antes ocre, que se leía mal). Ningún texto por debajo de `--t-s`.
- **Portada de Navidad:** «FELICES FIESTAS» ya va en DejaVu Serif (antes Monoton). Bajo el menú sale «Imágenes ilustrativas» mientras las fotos sean bocetos: con las fotos reales, pon `FOTOS_NAVIDAD_REALES = true` en `mix.js`.

### Después de Navidad

Una sola fecha en `datos.js` (`FIN_NAVIDAD = '2027-01-07'`). Ese día se apagan solos el tema navideño, el pueblo dorado de la cabecera, el «Felices fiestas» que estalla y la felicitación de la portada. Hay que revisar a mano:

1. El menú degustación «Navidad 2026» en `datos.js › degustacion` (poner el nuevo o dejarlo en `[]`).
2. La descripción de `index.html` (línea `<meta name="description">`), que menciona el «Menú degustación Navidad 2026».
3. La portada de cielo estrellado con la estrella de Navidad y la de Nochevieja (`mix.js` / `mix.css`): decidir qué se queda.
