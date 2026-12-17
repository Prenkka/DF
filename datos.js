/* ===================================================================
   FLORIANA · carta digital con página de presentación
   Edita SOLO este archivo para cambiar el contenido de la web.
   TODO lo marcado como (EJEMPLO) son datos de relleno: cámbialos por los reales.
   Los textos con idiomas se escriben así:  { es: '...', en: '...' }

   ESCALABLE: en "secciones" se activan o desactivan los apartados.
   Hoy: presentación + carta + contacto. Más adelante basta con poner
   galeria: [...] con fotos, o destacado: true en los platos que quieras.
   =================================================================== */
// 2026-12-16 · Fin de la Navidad: UNA sola fecha para toda la web. Desde ese día se apagan solos
// el tema navideño, el pueblo dorado de la cabecera y las felicitaciones de la portada.
// Lo que hay que revisar a mano ese día está en README.md › «Después de Navidad».
var FIN_NAVIDAD = '2027-01-07';

window.RESTAURANTE = {
  finNavidad: FIN_NAVIDAD,
  idiomas: ['es', 'en'],
  idiomaPorDefecto: 'es',
  moneda: 'EUR',

  nombre: 'De Floriana',
  lema: { es: 'Cocina de autor entre castaños', en: 'Signature cuisine among chestnut trees' },
  intro: {
    es: 'Un pequeño restaurante en el corazón del bosque, donde la cocina sigue el ritmo de las estaciones. (EJEMPLO: sustituir por la presentación real)',
    en: 'A small restaurant in the heart of the woods, where the cooking follows the rhythm of the seasons. (SAMPLE: replace with the real introduction)',
  },
  portada: 'images/portada.jpg',   // foto de portada: sustituye al dibujo del bosque (borra la línea para volver al dibujo)

  // Pestaña "Eventos": enlaza con la web anidada de la carpeta eventos/
  eventos: {
    nombre: { es: 'Eventos', en: 'Events' },
    titulo: { es: 'Celebraciones entre castaños', en: 'Celebrations among chestnut trees' },
    texto: {
      es: 'Un jardín trasero muy amplio, un chiringuito en contenedor para las barras libres y un comedor grande con su propia cocina de eventos. Celebramos bodas, reuniones y comidas de empresa a medida, entre naturaleza y sin prisas.',
      en: 'A large back garden, a container chiringuito for open bars and a spacious dining room with its own events kitchen. Weddings, gatherings and company meals, tailor-made, surrounded by nature and unhurried.',
    },
    tipos: [
      { nombre: { es: 'Celebraciones familiares', en: 'Family celebrations' }, texto: { es: 'Cumpleaños, comuniones y reuniones, con menú cerrado.', en: 'Birthdays, communions and gatherings, with a set menu.' } },
      { nombre: { es: 'Bodas e íntimos', en: 'Weddings & intimate events' }, texto: { es: 'Ceremonias pequeñas y banquetes con vistas al bosque.', en: 'Small ceremonies and banquets with views of the woods.' } },
      { nombre: { es: 'Empresas y grupos', en: 'Companies & groups' }, texto: { es: 'Comidas de equipo y encuentros, con sala reservada.', en: 'Team lunches and meetings, with a private room.' } },
      { nombre: { es: 'Cenas temáticas', en: 'Themed dinners' }, texto: { es: 'Cenas de temporada: la castaña, la caza, el vino.', en: 'Seasonal dinners: chestnut, game, wine.' } },
    ],
    // ─────────────────────────────────────────────────────────────────
    // MENÚS PARA EVENTOS (página Eventos › «Menús para eventos»)
    // Cada menú es un bloque { ... } dentro de "lista". Para cambiar un plato,
    // edita su texto; para cambiar el precio, el número de "precio";
    // para quitar un menú, borra su bloque; para añadir otro, copia uno entero.
    // Los textos admiten idiomas así: { es: '...', en: '...' } (si solo hay
    // texto, sale igual en los dos idiomas).
    // ─────────────────────────────────────────────────────────────────
    menus: {
      intro: { es: 'Cuatro entrantes para compartir, que hacen de primero y permiten probar cuatro elaboraciones distintas; un segundo de pescado o de carne, y un postre. Los menús son intercambiables: combina platos de distintos menús hasta dar con el tuyo y te lo presupuestamos.', en: 'Four starters to share, served as the first course so you can try four different dishes; a fish or meat main course, and a dessert. The menus are interchangeable: mix dishes from different menus until you find yours and we will give you a quote.' },
      lista: [
        {
          nombre: { es: 'Menú 1', en: 'Menu 1' }, precio: 60,
          entrantes: [
            { es: 'Dúo de croquetas (marisco y cecina-manzana)', en: 'Croquette duo (seafood, and cecina with apple)' },
            { es: 'Salpicón de mariscos y rape con vinagreta de mango y alga codium', en: 'Seafood and monkfish salpicón with mango and codium seaweed vinaigrette' },
            { es: 'Risotto de pesto genovese, velo de panceta ahumada y rúcula', en: 'Genovese pesto risotto with a veil of smoked pancetta and rocket' },
            { es: 'Lasañitas de mariscos y moluscos sobre crema de lubrigante', en: 'Little seafood and shellfish lasagnes on lobster cream' },
          ],
          pescado: { es: 'San Pedro en tempura de algas y verduritas thai', en: 'John Dory in seaweed tempura with Thai vegetables' },
          carne: { es: 'Meloso de ternera albardado en panceta ibérica, sobre cremoso de Idiazábal y chips de verduras', en: 'Tender veal wrapped in Iberian pancetta, on creamy Idiazábal with vegetable crisps' },
          postre: { es: 'Cheesecake de sobao pasiego con frutos rojos y helado de tomillo limonero', en: 'Sobao pasiego cheesecake with red berries and lemon thyme ice cream' },
          // Alérgenos del menú (salen como iconos al pie). PROVISIONAL: deducidos de los nombres de los platos, confirmar con cocina.
          alergenos: ['gluten', 'crustaceos', 'huevos', 'pescado', 'lacteos', 'frutos_secos', 'moluscos'],
        },
        {
          nombre: { es: 'Menú 2', en: 'Menu 2' }, precio: 65,
          entrantes: [
            { es: 'Lacón braseado con pimientos caramelizados / cecina de vacuno con foie, pipas y dulce de membrillo', en: 'Braised lacón with caramelised peppers / beef cecina with foie, sunflower seeds and quince paste' },
            { es: 'Canelón de gelatina de algas con ensaladilla rusa de gambas al ajillo', en: 'Seaweed jelly cannelloni with garlic prawn Russian salad' },
            { es: 'Risotto de nécoras con espuma de erizo de mar', en: 'Velvet crab risotto with sea urchin foam' },
            { es: 'Salteado de chipirones, zamburiñas y gambones sobre patata brava', en: 'Sautéed baby squid, queen scallops and king prawns on patatas bravas' },
          ],
          pescado: { es: 'Corvina en costra de gamba de cristal con salsa de chalota y teriyaki', en: 'Meagre in a glass shrimp crust with shallot and teriyaki sauce' },
          carne: { es: 'Cachopín de solomillo ibérico sobre patatas baby salteadas y salsa de 7 pimientas', en: 'Little Iberian tenderloin cachopo on sautéed baby potatoes with seven-pepper sauce' },
          postre: { es: 'Brownie de chocolate y nueces con helado de macadamia', en: 'Chocolate and walnut brownie with macadamia ice cream' },
          alergenos: ['gluten', 'crustaceos', 'huevos', 'pescado', 'soja', 'lacteos', 'frutos_secos', 'moluscos'],
        },
        {
          nombre: { es: 'Menú 3', en: 'Menu 3' }, precio: 70,
          entrantes: [
            { es: 'Dúo de croquetas (marisco y cecina-manzana)', en: 'Croquette duo (seafood, and cecina with apple)' },
            { es: 'Salpicón de rape y mariscos con vinagreta de erizo de mar, alga codium y helado de tomate, AOVE y albahaca', en: 'Monkfish and seafood salpicón with sea urchin and codium vinaigrette, tomato ice cream, extra virgin olive oil and basil' },
            { es: 'Arroz negro de chipirones, zamburiñas y alioli de plancton', en: 'Black rice with baby squid, queen scallops and plankton aioli' },
            { es: 'Gambón al horno con ajo y perejil', en: 'Oven-baked king prawn with garlic and parsley' },
          ],
          pescado: { es: 'Bacalao en tempura de aceituna, algas y tomate deshidratado sobre pisto de chipirones', en: 'Cod in olive, seaweed and sun-dried tomato tempura on baby squid pisto' },
          carne: { es: 'Presa ibérica, patata provenzal, chips de boniato y su puré', en: 'Iberian presa, Provençal potatoes, sweet potato crisps and purée' },
          postre: { es: 'Tatin de reineta con helado de vainilla y frutos rojos', en: 'Reinette apple tatin with vanilla ice cream and red berries' },
          alergenos: ['gluten', 'crustaceos', 'huevos', 'pescado', 'lacteos', 'moluscos'],
        },
        {
          nombre: { es: 'Menú 4', en: 'Menu 4' }, precio: 75,
          entrantes: [
            { es: 'Terrina de foie de elaboración propia con caviar de oporto', en: 'House-made foie terrine with port caviar' },
            { es: 'Salteado de pulpo, vieira y langostinos sobre patata panadera', en: 'Sautéed octopus, scallop and prawns on baker’s potatoes' },
            { es: 'Arroz de pulpo y papada con alioli de togarashi', en: 'Octopus and pork jowl rice with togarashi aioli' },
            { es: 'Vieira gratinada con holandesa de algas (individual)', en: 'Gratinated scallop with seaweed hollandaise (individual)' },
          ],
          pescado: { es: 'Rodaballo sobre verdurita y salsa donostiarra', en: 'Turbot on vegetables with donostiarra sauce' },
          carne: { es: 'Lechazo asado con patata al romero y pimientos', en: 'Roast suckling lamb with rosemary potatoes and peppers' },
          postre: { es: 'Torrija caramelizada con leche de coco, toffee y helado de galleta', en: 'Caramelised torrija with coconut milk, toffee and biscuit ice cream' },
          alergenos: ['gluten', 'crustaceos', 'huevos', 'pescado', 'lacteos', 'sesamo', 'sulfitos', 'moluscos'],
        },
        {
          nombre: { es: 'Menú 5', en: 'Menu 5' }, precio: 85,
          entrantes: [
            { es: 'Jamón ibérico con pan de cristal, tomate y alioli', en: 'Iberian ham with crystal bread, tomato and aioli' },
            { es: 'Salpicón de carabineros y pulpo con vinagreta de erizo de mar', en: 'Scarlet prawn and octopus salpicón with sea urchin vinaigrette' },
            { es: 'Arroz meloso de bogavante', en: 'Creamy lobster rice' },
            { es: 'Gambones a la sal o vieira gratinada (individual)', en: 'Salt-baked king prawns or gratinated scallop (individual)' },
          ],
          pescado: { es: 'Rape sobre patata a la importancia y salsa de sus raspas al azafrán', en: 'Monkfish on patatas a la importancia with a saffron sauce from its bones' },
          carne: { es: 'Solomillo de añojo con ligera de mostaza y patata panadera', en: 'Yearling beef tenderloin with a light mustard sauce and baker’s potatoes' },
          postre: { es: 'Coulant de chocolate con coulis de frambuesa y helado de mandarina', en: 'Chocolate coulant with raspberry coulis and mandarin ice cream' },
          alergenos: ['gluten', 'crustaceos', 'huevos', 'pescado', 'lacteos', 'mostaza', 'moluscos'],
        },
      ],
      // Lo que incluyen todos los menús
      incluye: { es: 'Vino crianza tinto y blanco, aguas minerales, cafés e infusiones y licores caseros.', en: 'Aged red and white wine, mineral water, coffees and teas, and house liqueurs.' },
      // Tres maneras de servir el segundo
      segundos: [
        { es: 'Segundo único para todos los comensales (salvo excepciones mínimas y determinadas).', en: 'One main course for all guests (with a few specific exceptions).' },
        { es: 'Segundos a elegir por cada comensal, comunicados con al menos 4 días de antelación; nosotros los ubicamos en la mesa durante el servicio.', en: 'Each guest chooses their main course, notified at least 4 days in advance; we place them at the table during service.' },
        { es: 'Media ración de pescado y media de carne para todos, con un suplemento de 15 € por persona sobre el precio del menú.', en: 'Half a portion of fish and half of meat for everyone, with a supplement of €15 per person on the menu price.' },
      ],
      infantil: {
        precio: 25,
        platos: [{ es: 'Degustación de fritos y embutidos', en: 'Tasting of fried bites and cured meats' }, { es: 'San Jacobo de pollo relleno de jamón y queso con patatas', en: 'Chicken cordon bleu stuffed with ham and cheese, with chips' }, { es: 'Copa de helado', en: 'Ice cream sundae' }],
        nota: { es: 'Lo personalizamos a vuestro gusto.', en: 'We tailor it to your taste.' },
      },
      notas: [{ es: 'Precios por persona, IVA incluido.', en: 'Prices per person, VAT included.' }, { es: 'Consulta otras opciones de mariscos y de vinos.', en: 'Ask about other seafood and wine options.' }],
      contacto: { nombre: 'Jose de la Riva', cargo: { es: 'Director de Eventos', en: 'Events Director' }, tel: '679 845 673', email: 'josedelarivazorrilla@gmail.com' },
    },
    proximos: [
      { fecha: { es: '(EJEMPLO) 15 de noviembre', en: '(SAMPLE) 15 November' }, nombre: { es: 'Cena de la castaña', en: 'Chestnut dinner' }, texto: { es: 'Menú de cinco pases con maridaje.', en: 'Five-course menu with pairing.' } },
      { fecha: { es: '(EJEMPLO) 13 de diciembre', en: '(SAMPLE) 13 December' }, nombre: { es: 'Cena de Navidad', en: 'Christmas dinner' }, texto: { es: 'Menú especial, plazas limitadas.', en: 'Special menu, limited seats.' } },
    ],
    contacto: { es: 'Cuéntanos tu evento y te preparamos una propuesta.', en: 'Tell us about your event and we will prepare a proposal.' },
  },

  // Apartados visibles de la web. Para ampliar la web en el futuro, actívalos aquí.
  secciones: { historia: true, destacados: true },

  // «Nuestra esencia»: texto editable aquí (historia.texto y historia.pilares).
  historia: {
    titulo: { es: 'Un lugar entre castaños', en: 'A place among chestnut trees' },
    texto: {
      es: 'En el restaurante De Floriana ofrecemos Menús Degustación temporales, utilizando productos locales y de proximidad, sin olvidar la fusión con productos de otros mundos que imprimen a nuestra cocina un carácter y equilibrio entre vanguardia y tradición.',
      en: 'At De Floriana we offer seasonal Tasting Menus, using local, nearby produce, without forgetting the fusion with ingredients from other worlds that gives our cooking its character and its balance between the avant-garde and tradition.',
    },
    pilares: [
      { es: 'Menús degustación de temporada', en: 'Seasonal tasting menus' },
      { es: 'Producto local y de proximidad', en: 'Local, nearby produce' },
      { es: 'Vanguardia y tradición', en: 'Avant-garde and tradition' },
    ],
  },

  // «Inicio» (apartado #lugar de la portada, 16-dic-2026): ubicación, el pueblo, los peregrinos y la naturaleza.
  // El texto anterior de «Nuestra esencia» sigue arriba, en historia.texto, por si se quiere recuperar.
  inicio: {
    sobre: { es: 'Molinaseca · El Bierzo', en: 'Molinaseca · El Bierzo' },
    // 2026-12-17 · título más actual para la cabecera (antes «Un lugar entre castaños» / «A place among chestnut trees»)
    titulo: { es: 'Cocina de El Bierzo, en pleno Camino', en: 'Bierzo cooking, right on the Way' },
    texto: {
      es: 'De Floriana está en Molinaseca, en plena comarca de El Bierzo (León), a pocos minutos de Ponferrada. Un rincón tranquilo entre montañas, castaños y el río Meruelo, a un paso del Camino de Santiago.',
      en: 'De Floriana is in Molinaseca, in the heart of El Bierzo (León), a few minutes from Ponferrada. A quiet corner among mountains, chestnut trees and the Meruelo river, just off the Way of St James.',
    },
    // Cada tema lleva una foto: images/inicio/<foto>.jpg (proporción 1,618 : 1, unos 1600 × 989 px).
    // Mientras no exista la foto se ve un hueco enmarcado con su nombre.
    temas: [
      { foto: 'ubicacion', titulo: { es: 'Dónde estamos', en: 'Where we are' },
        texto: { es: 'Nos encontrarás en la Avda. Manuel Fraga s/n de Molinaseca, en el corazón de El Bierzo (León). Ponferrada queda a pocos minutos en coche y la autovía del Noroeste, muy cerca, nos une con León, Galicia y Asturias.', en: 'You will find us on Avda. Manuel Fraga s/n in Molinaseca, in the heart of El Bierzo (León). Ponferrada is a few minutes away by car, and the nearby A-6 motorway links us with León, Galicia and Asturias.' },
        texto2: { es: 'Quien llega caminando lo hace por el mismo Camino de Santiago, que atraviesa el pueblo de punta a punta. Venir a comer aquí es también una excusa para pasear por sus calles y asomarse al río.', en: 'Those who arrive on foot come along the Way of St James itself, which crosses the village from end to end. Coming here for a meal is also an excuse to stroll its streets and look out over the river.' } },
      { foto: 'pueblo', titulo: { es: 'El pueblo', en: 'The village' },
        texto: { es: 'Molinaseca es Conjunto Histórico y forma parte de los Pueblos más Bonitos de España. Sus casas de piedra y pizarra, con galerías de madera de castaño, se asoman a la Calle Real, flanqueada por casonas blasonadas que recuerdan su pasado señorial.', en: 'Molinaseca is a listed historic village and one of the Most Beautiful Villages in Spain. Its stone and slate houses, with chestnut-wood galleries, line the Calle Real, flanked by noble houses with coats of arms that recall its stately past.' },
        texto2: { es: 'A la entrada, el santuario de la Virgen de las Angustias vigila el valle. En verano, la playa fluvial del Meruelo se llena de vida y el pueblo entero sale a la orilla del río.', en: 'At the entrance, the sanctuary of the Virgen de las Angustias watches over the valley. In summer, the Meruelo river beach comes alive and the whole village gathers on the riverbank.' } },
      { foto: 'peregrinos', titulo: { es: 'Los peregrinos', en: 'The pilgrims' },
        texto: { es: 'El Camino Francés baja de los Montes de León y entra en Molinaseca por el Puente de los Peregrinos, de piedra y con varios arcos sobre el Meruelo. Es una de las estampas más fotografiadas de todo el Camino.', en: 'The French Way comes down from the Montes de León and enters Molinaseca over the Pilgrims’ Bridge, a stone bridge with several arches over the Meruelo. It is one of the most photographed views of the whole Way.' },
        texto2: { es: 'Desde hace siglos, aquí se descansa antes de seguir hacia Ponferrada. En nuestra mesa el peregrino siempre tiene sitio: una buena comida de temporada para recuperar fuerzas y seguir caminando.', en: 'For centuries, walkers have rested here before heading on to Ponferrada. There is always a place for pilgrims at our table: a good seasonal meal to regain strength and keep walking.' } },
      { foto: 'naturaleza', titulo: { es: 'La naturaleza', en: 'Nature' },
        texto: { es: 'Sotos de castaños centenarios, montañas, viñedos y el agua limpia del Meruelo. El paisaje de El Bierzo cambia de color con cada estación, y nuestra cocina cambia con él: lo que da el campo cercano es lo que llega a la mesa.', en: 'Centuries-old chestnut groves, mountains, vineyards and the clear waters of the Meruelo. The landscape of El Bierzo changes colour with every season, and our cooking changes with it: what the nearby land gives is what reaches the table.' },
        texto2: { es: 'Muy cerca hay rutas a pie como la de las Puentes de Malpaso y, a poca distancia, Las Médulas, Patrimonio de la Humanidad. Buen plan para antes o después de sentarse a comer.', en: 'Close by there are walking trails such as the Puentes de Malpaso route and, a short drive away, Las Médulas, a World Heritage Site. A good plan before or after sitting down to eat.' } },
    ],
    // 2026-12-17 · Bloques nuevos de Inicio (sustituyen a «El pueblo» y «Los peregrinos»)
    joya: {
      sobre: { es: 'Molinaseca · El Bierzo', en: 'Molinaseca · El Bierzo' },
      titulo: { es: 'Joya del Camino', en: 'Jewel of the Way' },
      texto: { es: 'Molinaseca es piedra, pizarra y madera de castaño. Sus casas blasonadas y sus galerías se asoman a la Calle Real, el río Meruelo corre bajo un puente medieval y las montañas de El Bierzo cierran el valle. Un pueblo pequeño, señorial y tranquilo, de los que invitan a quedarse.', en: 'Molinaseca is stone, slate and chestnut wood. Its houses with coats of arms and wooden galleries line the Calle Real, the Meruelo river flows under a medieval bridge and the mountains of El Bierzo close the valley. A small, stately and peaceful village, the kind that makes you want to stay.' },
      datos: [
        { cifra: '1975', texto: { es: 'Conjunto Histórico-Artístico', en: 'Historic-Artistic Site' } },
        { cifra: '2021', texto: { es: 'Uno de los Pueblos más Bonitos de España', en: 'One of the Most Beautiful Villages in Spain' } },
        { cifra: { es: 's. XII', en: '12th c.' }, texto: { es: 'Puente de los Peregrinos sobre el Meruelo', en: 'Pilgrims’ Bridge over the Meruelo' } },
      ],
    },
    camino: {
      sobre: { es: 'Camino Francés', en: 'French Way' },
      titulo: { es: 'Justo en el Camino de Santiago', en: 'Right on the Way of St James' },
      texto: { es: 'Los peregrinos bajan de los Montes de León, desde la Cruz de Ferro y El Acebo, y entran en Molinaseca cruzando el Puente de los Peregrinos. El Camino atraviesa el pueblo de punta a punta y pasa a unos pasos de nuestra puerta.', en: 'Pilgrims come down from the Montes de León, from the Cruz de Ferro and El Acebo, and enter Molinaseca over the Pilgrims’ Bridge. The Way crosses the village from end to end and passes a few steps from our door.' },
      texto2: { es: 'Aquí se descansa desde hace siglos antes de seguir hacia Ponferrada. En nuestra mesa el peregrino siempre tiene sitio: cocina de temporada para recuperar fuerzas y seguir caminando.', en: 'Walkers have rested here for centuries before heading on to Ponferrada. There is always a place for pilgrims at our table: seasonal cooking to regain strength and keep walking.' },
      aqui: { es: 'Estás aquí', en: 'You are here' },
      santiago: { es: 'Santiago · unos 210 km', en: 'Santiago · about 210 km' },
    },
    // Franja de fotos al final del apartado: images/inicio/paisaje-1.jpg, paisaje-2.jpg, paisaje-3.jpg
    franja: { es: 'Molinaseca en imágenes', en: 'Molinaseca in pictures' },
  },

  telefono: '679 845 673',
  telefono2: '987 453 146',
  whatsapp: '+34 679 845 673', // 2026-12-16 · WhatsApp = el móvil
  email: 'deflorianaeventos@gmail.com',
  email2: 'josedelarivazorrilla@gmail.com',
  // 2026-12-16 · PULIDO UI: títulos de la sección Contacto de la portada
  tituloContacto: { es: 'Cómo llegar', en: 'Getting here' },
  sobreHorario: { es: 'Te esperamos', en: 'We look forward to seeing you' },
  direccion: 'Avda. Manuel Fraga s/n',
  ciudad: '24413 Molinaseca, León',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('De Floriana, Avenida Fraga Iribarne, 24413 Molinaseca, León'),
  mapaEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('Avenida Fraga Iribarne, 24413 Molinaseca, León') + '&output=embed', // minimapa: pega aquí la URL de inserción de Google Maps si quieres fijar el punto exacto; si queda vacío, el minimapa busca direccion + ciudad
  redes: { instagram: 'https://www.instagram.com/deflorianaeventos/', facebook: 'https://www.facebook.com/eventosdefloriana/' },

  // 2026-12-16 · horario indicado por el cliente: miércoles a sábado comidas y cenas, domingo solo comidas, lunes y martes cerrado.
  // Horas confirmadas por el cliente el 2026-12-17: 13:00–15:00 y 20:00–22:30.
  horario: [
    { dia: { es: 'Miércoles a sábado', en: 'Wednesday to Saturday' }, horas: '13:00 – 15:00 · 20:00 – 22:30' },
    { dia: { es: 'Domingo', en: 'Sunday' }, horas: { es: '13:00 – 15:00 · solo comidas', en: '13:00 – 15:00 · lunch only' } },
    { dia: { es: 'Lunes y martes', en: 'Monday and Tuesday' }, horas: { es: 'Cerrado', en: 'Closed' } },
  ],

  // Pestaña de novedad (a la derecha de la portada). Para ocultarla: novedad: null
  novedad: null,
  /* Para volver a mostrarla, cambia la línea de arriba por este bloque:
  novedad: {
    etiqueta: { es: 'Novedad', en: 'News' },
    aviso: { es: 'Ya está disponible el nuevo menú de las Jornadas Gastronómicas 2026', en: 'The new Gastronomic Days 2026 menu is now available' },
    enlace: 'eventos/',   // pon aquí la página o el PDF del menú de las jornadas
    boton: { es: 'Ver el menú', en: 'See the menu' },
  },
  */

  // Menú degustación (opcional). Déjalo en [] para ocultar el apartado.
  // Temática del apartado del menú: 'navidad' = cortina de luces doradas que titilan (navidad.js + navidad.css).
  // Para volver al eclipse de siempre, borra esta línea o ponla así:  tema: '',
  // (2026-12-16) Se apaga sola a partir de FIN_NAVIDAD, arriba del todo.
  tema: new Date() < new Date(FIN_NAVIDAD + 'T00:00:00') ? 'navidad' : '',

  degustacion: [
    { etiqueta: { es: 'Menú degustación', en: 'Tasting menu' },
      nombre: { es: 'Navidad 2026', en: 'Christmas 2026' },
      precio: 48, precioEtiqueta: { es: 'PVP', en: 'Price' }, precioNota: { es: 'IVA incluido', en: 'VAT included' },
      notas: [
        { es: 'Agua Km 0 incluida en el menú.', en: 'Local (Km 0) water included in the menu.' },
        { es: 'Contamos con disponibilidad de platos alternativos, así como adaptados para celíacos y diferentes alergias.', en: 'Alternative dishes are available, as well as dishes adapted for coeliacs and different allergies.' },
        { es: 'Menús infantiles.', en: "Children's menus." },
      ],
      reserva: { texto: { es: 'Teléfono de reservas', en: 'Bookings' }, tel: '679 845 673' },
      pasos: [
      { titulo: { es: 'Primer paso', en: 'First course' }, platos: [
        { es: 'Croqueta de Mejillón Bravo', en: 'Spicy mussel croquette' },
        { es: 'Cremita de Nécoras y Lemon Grass', en: 'Velvet crab and lemongrass cream' },
        { es: 'Crujiente de Alga, Tartar de Atún y Salicornia en Tempura', en: 'Seaweed crisp, tuna tartare and samphire tempura' },
        { es: 'Brioche de Cangrejo, Salmón, Tártara y Rúcula', en: 'Crab and salmon brioche with tartare sauce and rocket' }
      ] },
      { titulo: { es: 'Segundo paso', en: 'Second course' }, platos: [
        { es: 'Raviolí de Puerro y Perrotxicos, Crema de Foie y Trufa', en: 'Leek and St George’s mushroom ravioli, foie and truffle cream' }
      ] },
      { titulo: { es: 'Tercer paso', en: 'Third course' }, platos: [
        { es: 'Rodaballo a la Brasa en Pil Pil de Carabineros', en: 'Embered turbot in scarlet prawn pil pil' }
      ] },
      { titulo: { es: 'Cuarto paso', en: 'Fourth course' }, platos: [
        { es: 'Sorbete de Mojito de Granada', en: 'Pomegranate mojito sorbet' }
      ] },
      { titulo: { es: 'Quinto paso', en: 'Fifth course' }, platos: [
        { es: 'Brocheta de Ternera y Guanciale a la Carbonara sobre Patata Pavé', en: 'Beef and guanciale skewer alla carbonara on potato pavé' }
      ] },
      { titulo: { es: 'Sexto paso', en: 'Sixth course' }, platos: [
        { es: 'Torrija de Panetone con Helado de Turrón de Jijona y sus Natillas', en: 'Panettone torrija with Jijona nougat ice cream and custard' }
      ] },
      ] },
  ],

  galeria: [
    'images/espacios/hero-comedor.jpg',
    'images/espacios/espacios-pared-piedra.jpg',
    'images/espacios/lounge-sobremesa.jpg',
    'images/espacios/cocina-vista.jpg',
    'images/espacios/filosofia-mesa-jardin.jpg',
    'images/espacios/espacios-luz-natural.jpg',
    'images/espacios/detalle-servicio.jpg',
    'images/espacios/ambiente-lampara.jpg',
    'images/espacios/detalle-rincon.jpg',
  ], // fotos del restaurante (mix): se muestran solas en la galería

  categorias: [
    { id: 'compartir', nombre: { es: 'Para compartir', en: 'To share' } },
    { id: 'ensaladas', nombre: { es: 'Ensaladas', en: 'Salads' } },
    { id: 'panes', nombre: { es: 'Panes y burgers con guarnición', en: 'Breads & burgers with sides' } },
    { id: 'arroces', nombre: { es: 'Arroces y fideuá', en: 'Rice & fideuà' } },
    { id: 'clasicos', nombre: { es: 'Clásicos', en: 'Classics' } },
    { id: 'brasas', nombre: { es: 'Brasas', en: 'From the embers' } },
    { id: 'postres', nombre: { es: 'Postres', en: 'Desserts' } },
  ],

  // Cada plato admite: foto: 'images/x.jpg'  y/o  video: 'videos/x.mp4'  (opcional). precioTexto sustituye al precio (p. ej. 'S/M').
  platos: [
    { id: 'cremita-del-dia', categoria: 'compartir', nombre: { es: 'Cremita del día' }, precio: 11.9, alergenos: ['apio', 'lacteos'] },
    { id: 'duo-croquetas', categoria: 'compartir', nombre: { es: 'Dúo de croquetas' }, descripcion: { es: 'Cecina y manzana / marisco' }, precio: 15.9, alergenos: ['gluten', 'lacteos', 'huevos', 'crustaceos', 'moluscos'] },
    { id: 'zamburinas', categoria: 'compartir', nombre: { es: 'Zamburiñas a la beurre blanc de alga codium' }, precio: 18, alergenos: ['moluscos', 'lacteos', 'sulfitos'] },
    { id: 'rusa-gambon', categoria: 'compartir', nombre: { es: 'Nuestra rusa de gambón con bonito de temporada a la brasa' }, precio: 17.9, destacado: true, alergenos: ['huevos', 'crustaceos', 'pescado'] },
    { id: 'tiradito', categoria: 'compartir', nombre: { es: 'Tiradito de pez limón' }, descripcion: { es: 'Aguachile de aguacate, piña y mango' }, precio: 17.9, alergenos: ['pescado'] },
    { id: 'alcachofa-brasa', categoria: 'compartir', nombre: { es: 'Alcachofa a la brasa' }, descripcion: { es: 'Aligot de patata trufada / guanciale / yema curada en sal' }, precio: 17.9, alergenos: ['lacteos', 'huevos'] },
    { id: 'cecina-premium', categoria: 'compartir', nombre: { es: 'Cecina premium con lascas de foie o parmesano' }, precio: 25, alergenos: ['lacteos'] },
    { id: 'patata-panadera', categoria: 'compartir', nombre: { es: 'Patata panadera' }, descripcion: { es: 'Gambones al ajillo / gambas de cristal y huevos rotos' }, precio: 18, alergenos: ['crustaceos', 'huevos'] },
    { id: 'berenjena-tempura', categoria: 'compartir', nombre: { es: 'Berenjena china tempurizada' }, descripcion: { es: 'Rúcula, burratina, miel y ralladura de lima' }, precio: 18, alergenos: ['gluten', 'lacteos', 'huevos'] },
    { id: 'ensalada-caprese', categoria: 'ensaladas', nombre: { es: 'Ensalada caprese' }, descripcion: { es: 'Cherrys braseados / pesto de piñones / kalamata / aire de Bloody Mary' }, precio: 17.9, alergenos: ['lacteos', 'frutos_secos', 'apio', 'sulfitos'] },
    { id: 'ensalada-cesar', categoria: 'ensaladas', nombre: { es: 'Ensalada César' }, descripcion: { es: 'Pollo cajún / picatostes especiados' }, precio: 17.9, alergenos: ['gluten', 'huevos', 'lacteos', 'pescado', 'mostaza'] },
    { id: 'sandwich-pollo', categoria: 'panes', nombre: { es: 'Sándwich de pollo panko marinado' }, descripcion: { es: 'Salsa tonkatsu, tiras de col y aguacate' }, precio: 18, alergenos: ['gluten', 'huevos', 'soja', 'sesamo'] },
    { id: 'burguer', categoria: 'panes', nombre: { es: 'Burguer completa de vaca madurada y queso ahumado' }, descripcion: { es: 'Pan de cristal' }, precio: 18, alergenos: ['gluten', 'lacteos', 'huevos', 'mostaza', 'sesamo'] },
    { id: 'brioche-carrillera', categoria: 'panes', nombre: { es: 'Brioche de carrillera' }, descripcion: { es: 'Cebolla encurtida en lima / salsa currywurst (2 uds.)' }, precio: 18, alergenos: ['gluten', 'lacteos', 'huevos', 'mostaza', 'sulfitos', 'apio'] },
    { id: 'tacos', categoria: 'panes', nombre: { es: 'Degustación de tacos' }, descripcion: { es: 'Cochinita pibil / taco nori de salmón y aguacate / tartar de txuleta y huevo de codorniz (2 de cada)' }, precio: 19, alergenos: ['gluten', 'pescado', 'huevos', 'soja', 'sesamo'] },
    { id: 'risotto-pesto', categoria: 'arroces', nombre: { es: 'Risotto de pesto genovese' }, descripcion: { es: 'Lascas de papada ibérica / rúcula frita' }, precio: 21, alergenos: ['lacteos', 'frutos_secos', 'apio', 'sulfitos'] },
    { id: 'fideua', categoria: 'arroces', nombre: { es: 'Fideuá a la llauna con pulpo' }, descripcion: { es: 'Alioli de lechuga de mar' }, precio: 23, destacado: true, alergenos: ['gluten', 'moluscos', 'crustaceos', 'huevos', 'pescado'] },
    { id: 'arroz-solomillo', categoria: 'arroces', nombre: { es: 'Arroz de solomillo ibérico y alcachofa a la brasa' }, precio: 23, alergenos: ['apio', 'sulfitos'] },
    { id: 'meloso-ternera', categoria: 'clasicos', nombre: { es: 'Meloso de ternera alabardada con bacon' }, descripcion: { es: 'Cremoso de patata / chips de verduras' }, precio: 23, alergenos: ['lacteos', 'apio', 'sulfitos'] },
    { id: 'lasana-mariscos', categoria: 'clasicos', nombre: { es: 'Lasaña de mariscos y moluscos' }, descripcion: { es: 'Crema de bogavante / crujiente de spaguetti de mar' }, precio: 23, alergenos: ['gluten', 'crustaceos', 'moluscos', 'lacteos', 'huevos', 'pescado', 'apio'] },
    { id: 'salteado-chipirones', categoria: 'clasicos', nombre: { es: 'Salteado de chipirones, gambones y pulpo' }, descripcion: { es: 'Patata panadera / crema de nécoras' }, precio: 25, alergenos: ['moluscos', 'crustaceos', 'apio', 'sulfitos'] },
    { id: 'pescado-del-dia', categoria: 'brasas', nombre: { es: 'Pescado del día a la brasa con guarnición' }, precioTexto: { es: 'S/M', en: 'Market price' }, alergenos: ['pescado'] },
    { id: 'solomillo-anojo', categoria: 'brasas', nombre: { es: 'Solomillo de añojo' }, descripcion: { es: 'Salsa de mostaza / patatas provenzal' }, precio: 28, destacado: true, alergenos: ['mostaza', 'lacteos', 'sulfitos'] },
    { id: 'cortes-ibericos', categoria: 'brasas', nombre: { es: 'Degustación de cortes ibéricos a la brasa' }, descripcion: { es: 'Con patata al romero, miel y mostaza' }, precio: 25, destacado: true, alergenos: ['mostaza', 'sulfitos'] },
    { id: 'costilla-angus', categoria: 'brasas', nombre: { es: 'Costilla de Black Angus a baja temperatura' }, descripcion: { es: 'Salsa yakiniku / patatas panadera al tajín' }, precio: 23, alergenos: ['soja', 'gluten', 'sesamo', 'sulfitos'] },
    { id: 'chuleta-simmental', categoria: 'brasas', nombre: { es: 'Chuleta de vaca Simmental madurada' }, descripcion: { es: 'Con patatas de sartén y pimientos de Padrón (ver pesos)' }, precioTexto: { es: '60 €/kg' }, alergenos: ['sulfitos'] },
    { id: 'brownie', categoria: 'postres', nombre: { es: 'Brownie de nueces' }, descripcion: { es: 'Helado de frambuesa / frutos del bosque' }, precio: 6, alergenos: ['gluten', 'huevos', 'lacteos', 'frutos_secos', 'soja'] },
    { id: 'torrija-coco', categoria: 'postres', nombre: { es: 'Torrija de leche de coco' }, descripcion: { es: 'Natillas / helado de nuez de macadamia' }, precio: 6, alergenos: ['gluten', 'huevos', 'lacteos', 'frutos_secos'] },
    { id: 'coulant', categoria: 'postres', nombre: { es: 'Coulant de chocolate' }, descripcion: { es: 'Coulis de frambuesa / helado de mandarina' }, precio: 7, alergenos: ['gluten', 'huevos', 'lacteos', 'soja'] },
    { id: 'tartaleta-lotus', categoria: 'postres', nombre: { es: 'Tartaleta de Lotus' }, descripcion: { es: 'Con acaí, frutas y helado de nata' }, precio: 6, alergenos: ['gluten', 'lacteos', 'huevos', 'soja'] },
  ],
};
