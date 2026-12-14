# Juego infantil NFC — De Floriana

Minijuegos tranquilos para niños en el comedor de **De Floriana**. Se abren
acercando el móvil a un objeto NFC, sin instalar nada. Lleva la identidad de
la casa: paleta bosque/nuez/castaña/miel/crema/papel de la web, monograma DF
en la cabecera oscura, tipografía serif en los titulares y toques del jardín,
el huerto y la cocina vista.

**Marca dentro de los juegos (14-dic-2026):** el monograma DF aparece también
en una portada breve al abrir (1,6 s, se quita sola o al tocar), en el
divisor del menú, en el reverso dorado de las cartas de Parejas, grabado en
el borde de los platos de Mi plato (modelo y plato del niño), en una placa al
pie del árbol de Navidad y en un sello sobre la tarjeta de «¡Bravo!». Siempre
con los colores de la casa (bosque, miel, crema, castaña), sin tonos nuevos.

**Fondo de los juegos:** crema tostado (la crema de la casa con un velo
castaña), sin rayas, con el monograma DF grande y recto repartido al azar con poca opacidad.
Se genera al abrir en `#fondo-logos`; tamaño, separación y opacidad están en el
script, junto a «Logos DF del fondo».

**Siluetas en la portada:** en la portada oscura del logo, al abrir, aparecen
siluetas suaves y desenfocadas en miel de cosas que gustan a los niños
(globo, cometa, mariposa, helado, conejo, osito, caracol, avión de papel,
estrellas y nube). Están dentro de `#bienvenida`; para quitar una, borra su
línea `<svg class="sil">`. Los juegos en sí no llevan siluetas de fondo.

**Tipografía:** todo el juego usa DejaVu Serif, la letra del logotipo y de
la web. Se carga de `../fonts/` (los mismos `.woff2`/`.ttf` de la web), así
que el juego debe ir dentro de la web, en `juego-infantil/`. Si se sube
suelto en otro sitio, copia también la carpeta `fonts/` al lado de la del juego.

**Animaciones y efectos:** las tarjetas del menú entran escalonadas y sus
iconos «respiran», la de Navidad tiene un brillo que pasa; en Parejas las
cartas se reparten y se dan la vuelta en 3D, con un reflejo dorado en el
reverso; las opciones de Encuentra aparecen de una en una; cada acierto
(pareja, alimento, pieza del plato, adorno del árbol) suelta chispas y
estrellitas doradas; la estrella de progreso nueva salta; y la tarjeta de
«¡Bravo!» lleva rayos dorados girando detrás del sello. Todo con los colores
de la casa y desactivado si el móvil tiene activado «reducir movimiento».

**Iconos del menú y pie:** los cuatro juegos tienen iconos propios dibujados
en SVG con la paleta de la casa (árbol con estrella, cartas con el DF, lupa
con brote y plato con el DF y cubiertos), en vez de emoticonos. El pie del
menú dice «Con cariño del equipo De Floriana» y debajo enlaza a
restoratec.com con el logotipo de Restoratec (SVG incrustado) y «RESTORATEC»
en mayúsculas. En el móvil el menú se compacta para verse entero, pie incluido.

**Mi plato más real:** plato de porcelana sobre bajoplato dorado, la comida
con sombra de contacto (no parece pegatina) y los alimentos servidos en
cuencos de porcelana. Ya no hay «salsas» de solo color: ahora son naranja,
pera, kiwi y plátano, y la hoja se cambió por piña. En el móvil el menú
ocupa justo la pantalla: las tarjetas se estiran o encogen según el alto.

**Sin emoticonos decorativos:** los botones llevan iconos dibujados en SVG
(bombilla, flechas, pincel, chispa, borrador, visto, diana, ojo), los textos y
mensajes van sin emoticonos, el trofeo es una corona de laurel dorada y el
confeti son tiras, puntos, rombos y estrellas en los colores de la casa. Los
alimentos del juego siguen siendo emoticonos porque son las piezas. El menú
ya no tiene brillo que pasa ni iconos que se mueven. El logo de Restoratec es la R
como al principio, con un tono oscuro detrás casi imperceptible.

**Árbol de Navidad nuevo:** dibujado en SVG con volumen (tres pisos con
borde festoneado, luz por la izquierda, sombra entre pisos, textura de
agujas, guirnaldas de cuentas doradas y lucecitas que titilan), con un
tronco de madera acorde al dibujo, y gira muy despacio en 3D. Los adornos
están más repartidos por todo el árbol, y además lleva decoración fija:
piñas en las puntas, lazos rojos, bastones de caramelo, estrellitas doradas
y cuatro regalos envueltos al pie. En lo alto va una estrella grande de oro
tallada en facetas con el DF de De Floriana plano, en un solo color liso
(sigue siendo un adorno que se enciende en la secuencia). El pie del menú queda limpio: los logos DF del fondo no
aparecen detrás de «Con cariño…» ni de Restoratec.

**Sin conexión (sw.js):** la primera vez que alguien abre el juego con
internet, el navegador guarda en el móvil la página y las fuentes, sin que
el usuario tenga que instalar ni aceptar nada. A partir de ahí se abre al
instante aunque no haya conexión, y si hay internet se descarga en segundo
plano la versión nueva para la siguiente visita. Requiere https (GitHub
Pages lo es). Si cambias el juego, sube también `sw.js` cambiando su
`VERSION` (por ejemplo `floriana-juegos-v2`). El navegador puede borrar
lo guardado si el móvil pasa semanas sin abrir el juego; en ese caso
simplemente lo vuelve a descargar.

**Mi plato en una sola pantalla:** al entrar en Mi plato la página se ajusta
al alto del móvil y no hay que desplazar: cabecera reducida (y oculta en
móviles muy bajos), botones de Pista / Otro plato / Modo libre como iconos
en la barra de arriba, modelo y fichas en una franja, el plato ocupa el
espacio que queda y los alimentos van en dos filas abajo. Las piezas se
dibujan en proporción al tamaño del plato.

## Qué incluye

Cuatro juegos rejugables (tres de todo el año y un especial de Navidad), en castellano y con botones grandes, pensados para
que el niño esté entretenido el máximo tiempo posible: todos suben de nivel
poco a poco y, al terminar los niveles principales, siguen con niveles extra
sin fin práctico. Sin reloj, sin castigos por fallar y con celebración al
completar cada nivel.

1. **Parejas** — memoria de alimentos, del huerto a la mesa (6 niveles:
   3, 4, 6, 8, 10 y 12 parejas; después niveles extra de 12 parejas con
   alimentos nuevos cada vez, de una lista de 31). El reverso de las cartas
   es la zona oscura de la casa con una hoja dorada.
2. **Encuentra** — tocar el alimento que se pide, como en la cocina vista
   (8 niveles: de 4 a 12 opciones y de 5 a 10 rondas por nivel, con
   alimentos cada vez más parecidos haciendo de distracción; después
   niveles extra).
3. **Mi plato** — reto de copiar el plato modelo del cocinero: se muestra
   el modelo grande y claro y las fichas de lo que falta poner; el niño elige
   el alimento y toca en su plato dónde va. Los emoticonos de los alimentos
   son grandes en la paleta, en el modelo y en el plato, con fichas fáciles
   de tocar para dedos pequeños. 8 niveles (de 3 a 10 piezas,
   más alimentos de distracción en la paleta y puntería cada vez más fina;
   después niveles extra). Botón «Pista» que señala dónde va la siguiente
   pieza, y pista automática si se atasca. Como modo secundario queda el
   «Modo libre» de decorar sin reto, con «Sorpréndeme» y «Borrar».

4. **El árbol del jardín** — *especial de Navidad, de temporada*: las
   lucecitas y adornos del árbol del jardín se encienden en un orden y el
   niño lo repite tocándolos, como un «Simón dice» tranquilo y navideño.
   8 niveles (secuencia de 3 a 10 lucecitas, cada vez un poco más rápida,
   3 rondas por nivel; después niveles extra sin fin). Sin reloj ni
   castigos: si se equivoca se le anima, y con el botón «Ver otra vez»
   puede repasar la secuencia cuando quiera (también se repite sola si
   falla dos veces). En el menú aparece como tarjeta destacada oscura con
   insignia «Especial Navidad». Los 11 adornos del árbol (estrella dorada
   con gema, bolas de colores con capuchón dorado, campana, lazo, caramelo
   rayado y copo de nieve) están dibujados a medida en SVG, con volumen,
   brillo y borde dorado — nada de emoticonos — y al encenderse brillan
   con resplandor cálido para que se distinga bien el orden.

### Quitar el especial de Navidad tras las fiestas

En `index.html`, al principio del `<script>`, hay un interruptor claro:

```js
const ESPECIAL_NAVIDAD = true;
```

Ponlo a `false` y la tarjeta «El árbol del jardín» desaparece del menú;
los otros tres juegos quedan exactamente igual. Para volver a ponerlo la
siguiente Navidad, déjalo otra vez en `true`. No hay que borrar nada más.

Sin sonido (no hay altavoz ni audio: el juego es silencioso), sin anuncios,
sin enlaces externos, sin compras y sin datos personales. Todo va en un único
`index.html` (más las fuentes de la web) (unos 78 KB, logo incluido incrustado), sin dependencias: carga
al instante y, una vez abierto, sigue funcionando aunque se pierda la conexión.

## Cómo se enlaza desde el NFC

1. Sube `index.html` a tu alojamiento, por ejemplo
   `https://turestaurante.es/juego/` (o como subcarpeta de la web del cliente).
2. Graba esa URL en la etiqueta NFC como registro **URI/URL** con cualquier
   app de escritura NFC (NFC Tools, etc.). No hace falta nada más: al acercar
   el móvil, el sistema abre el navegador en esa dirección.
3. Consejo: usa una URL corta y estable; si cambias de alojamiento, solo
   tienes que regrabar la etiqueta o redirigir la URL antigua.

Para probarlo en local basta abrir `index.html` en el navegador del móvil o
servirlo con cualquier servidor estático (`python3 -m http.server`).

## Personalizar para otro restaurante

Todo está en `index.html`, comentado al principio del CSS:

- **Colores**: cambia las variables de `:root` (`--bosque`, `--nuez`,
  `--castana`, `--miel`, `--crema`, `--papel`, `--linea`…). Son las mismas
  variables que usa la web de De Floriana en su `estilo.css`, así que para
  otro cliente basta copiar las de su web.
- **Logo**: en la cabecera, la imagen con clase `logo-floriana` va incrustada
  como data URI (PNG pequeño en base64, unos 6 KB). El script la reutiliza
  como variable CSS `--df` para todos los monogramas de los juegos, así que
  basta cambiarla ahí. Sustitúyela por el logo
  del otro restaurante en claro si mantienes la cabecera oscura, o en oscuro
  si la pones clara.
- **Nombre y textos**: busca «De Floriana» y «EL RINCÓN DE LOS PEQUES» en el
  HTML; los subtítulos temáticos (jardín, huerto, cocina vista) están en el
  menú principal.
- **Alimentos**: la lista `ALIMENTOS` del JavaScript define los emoji y sus
  nombres (y `PARECIDOS`, las distracciones de Encuentra); la paleta del
  plato está en `HERRAMIENTAS` y los niveles en `MEM_PAREJAS`,
  `ENC_NIVELES` y `PLATO_NIVELES`.

No hay que tocar nada más: un solo archivo, listo para subir.
