/* ===================================================================
   FLORIANA · carta digital con página de presentación
   Edita SOLO este archivo para cambiar el contenido de la web.
   TODO lo marcado como (EJEMPLO) son datos de relleno: cámbialos por los reales.
   Los textos con idiomas se escriben así:  { es: '...', en: '...' }

   ESCALABLE: en "secciones" se activan o desactivan los apartados.
   Hoy: presentación + carta + contacto. Más adelante basta con poner
   galeria: [...] con fotos, o destacado: true en los platos que quieras.
   =================================================================== */
window.RESTAURANTE = {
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
      intro: 'Cuatro entrantes para compartir, que hacen de primero y permiten probar cuatro elaboraciones distintas; un segundo de pescado o de carne, y un postre. Los menús son intercambiables: combina platos de distintos menús hasta dar con el tuyo y te lo presupuestamos.',
      lista: [
        {
          nombre: 'Menú 1', precio: 60,
          entrantes: [
            'Dúo de croquetas (marisco y cecina-manzana)',
            'Salpicón de mariscos y rape con vinagreta de mango y alga codium',
            'Risotto de pesto genovese, velo de panceta ahumada y rúcula',
            'Lasañitas de mariscos y moluscos sobre crema de lubrigante',
          ],
          pescado: 'San Pedro en tempura de algas y verduritas thai',
          carne: 'Meloso de ternera albardado en panceta ibérica, sobre cremoso de Idiazábal y chips de verduras',
          postre: 'Cheesecake de sobao pasiego con frutos rojos y helado de tomillo limonero',
        },
        {
          nombre: 'Menú 2', precio: 65,
          entrantes: [
            'Lacón braseado con pimientos caramelizados / cecina de vacuno con foie, pipas y dulce de membrillo',
            'Canelón de gelatina de algas con ensaladilla rusa de gambas al ajillo',
            'Risotto de nécoras con espuma de erizo de mar',
            'Salteado de chipirones, zamburiñas y gambones sobre patata brava',
          ],
          pescado: 'Corvina en costra de gamba de cristal con salsa de chalota y teriyaki',
          carne: 'Cachopín de solomillo ibérico sobre patatas baby salteadas y salsa de 7 pimientas',
          postre: 'Brownie de chocolate y nueces con helado de macadamia',
        },
        {
          nombre: 'Menú 3', precio: 70,
          entrantes: [
            'Dúo de croquetas (marisco y cecina-manzana)',
            'Salpicón de rape y mariscos con vinagreta de erizo de mar, alga codium y helado de tomate, AOVE y albahaca',
            'Arroz negro de chipirones, zamburiñas y alioli de plancton',
            'Gambón al horno con ajo y perejil',
          ],
          pescado: 'Bacalao en tempura de aceituna, algas y tomate deshidratado sobre pisto de chipirones',
          carne: 'Presa ibérica, patata provenzal, chips de boniato y su puré',
          postre: 'Tatin de reineta con helado de vainilla y frutos rojos',
        },
        {
          nombre: 'Menú 4', precio: 75,
          entrantes: [
            'Terrina de foie de elaboración propia con caviar de oporto',
            'Salteado de pulpo, vieira y langostinos sobre patata panadera',
            'Arroz de pulpo y papada con alioli de togarashi',
            'Vieira gratinada con holandesa de algas (individual)',
          ],
          pescado: 'Rodaballo sobre verdurita y salsa donostiarra',
          carne: 'Lechazo asado con patata al romero y pimientos',
          postre: 'Torrija caramelizada con leche de coco, toffee y helado de galleta',
        },
        {
          nombre: 'Menú 5', precio: 85,
          entrantes: [
            'Jamón ibérico con pan de cristal, tomate y alioli',
            'Salpicón de carabineros y pulpo con vinagreta de erizo de mar',
            'Arroz meloso de bogavante',
            'Gambones a la sal o vieira gratinada (individual)',
          ],
          pescado: 'Rape sobre patata a la importancia y salsa de sus raspas al azafrán',
          carne: 'Solomillo de añojo con ligera de mostaza y patata panadera',
          postre: 'Coulant de chocolate con coulis de frambuesa y helado de mandarina',
        },
      ],
      // Lo que incluyen todos los menús
      incluye: 'Vino crianza tinto y blanco, aguas minerales, cafés e infusiones y licores caseros.',
      // Tres maneras de servir el segundo
      segundos: [
        'Segundo único para todos los comensales (salvo excepciones mínimas y determinadas).',
        'Segundos a elegir por cada comensal, comunicados con al menos 4 días de antelación; nosotros los ubicamos en la mesa durante el servicio.',
        'Media ración de pescado y media de carne para todos, con un suplemento de 15 € por persona sobre el precio del menú.',
      ],
      infantil: {
        precio: 25,
        platos: ['Degustación de fritos y embutidos', 'San Jacobo de pollo relleno de jamón y queso con patatas', 'Copa de helado'],
        nota: 'Lo personalizamos a vuestro gusto.',
      },
      notas: ['Precios por persona, IVA incluido.', 'Consulta otras opciones de mariscos y de vinos.'],
      contacto: { nombre: 'Jose de la Riva', cargo: 'Director de Eventos', tel: '679 845 673', email: 'josedelarivazorrilla@gmail.com' },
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

  telefono: '679 845 673',
  telefono2: '987 453 146',
  whatsapp: '',
  email: 'deflorianaeventos@gmail.com',
  email2: 'josedelarivazorrilla@gmail.com',
  direccion: 'Avda. Manuel Fraga s/n',
  ciudad: '24413 Molinaseca, León',
  mapa: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('De Floriana, Avenida Fraga Iribarne, 24413 Molinaseca, León'),
  mapaEmbed: 'https://www.google.com/maps?q=' + encodeURIComponent('Avenida Fraga Iribarne, 24413 Molinaseca, León') + '&output=embed', // minimapa: pega aquí la URL de inserción de Google Maps si quieres fijar el punto exacto; si queda vacío, el minimapa busca direccion + ciudad
  redes: { instagram: 'https://www.instagram.com/deflorianaeventos/', facebook: 'https://www.facebook.com/eventosdefloriana/' },

  horario: [
    { dia: { es: 'Lunes a viernes', en: 'Monday to Friday' }, horas: '13:00 – 16:00 · 20:00 – 23:00' },
    { dia: { es: 'Sábado y domingo', en: 'Saturday and Sunday' }, horas: '13:00 – 23:30' },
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
  tema: 'navidad',

  degustacion: [
    { etiqueta: { es: 'Menú de Floriana Eventos', en: 'Floriana Eventos menu' },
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
