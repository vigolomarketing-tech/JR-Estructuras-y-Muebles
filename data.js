// CONFIG — JR Estructuras y Muebles (demo Vigolo Web Studio)
// Todo lo que cambia de un comercio a otro vive acá.
// Marcado con "PENDIENTE CLIENTE" lo que hay que confirmar con el dueño.

const CONFIG = {
  negocio: {
    nombre: "JR Estructuras y Muebles",
    corto: "JR",
    rubro: "Muebles de hierro y madera",
    localidad: "Avellaneda",
    eslogan: "Hierro y madera hechos a tu medida",
    lema: "Diseño y calidad",
  },

  contacto: {
    whatsapp: "5491176773923",
    mensajeWhatsapp: "¡Hola! Vi su web y quería consultar por un trabajo en hierro y madera.",
    telefono: "+54 9 11 7677-3923",
    instagram: "https://instagram.com/jrestructuras",
    instagramUser: "@jrestructuras",
    direccion: "Maipú 316, Avellaneda, Buenos Aires",
    mapsEmbed: "https://www.google.com/maps?q=Maipú+316,+Avellaneda,+Buenos+Aires&output=embed",
    mapsLink: "https://www.google.com/maps/search/?api=1&query=Maipú+316,+Avellaneda,+Buenos+Aires",
  },

  atencion: "Escribinos por WhatsApp todos los días", // PENDIENTE CLIENTE: confirmar horario real (en Instagram figura abierto las 24 hs)

  admin: { clave: "jr2026" }, // clave de la demo del panel

  categorias: ["Estanterías", "Góndolas comerciales", "Mostradores y recibidores", "Muebles para living"],

  // Opciones que aparecen como chips al abrir un producto
  opciones: [
    { nombre: "Medida", valores: ["La del catálogo", "A mi medida"] },
    { nombre: "Terminación", valores: ["Madera natural", "Madera oscura"] },
  ],

  productos: [
    {
      id: "gondolas",
      categoria: "Góndolas comerciales",
      nombre: "Góndolas comerciales",
      descripcion: "Estanterías comerciales en hierro y madera. Fabricamos todas las medidas.",
      precio: 140000,
      precioAntes: 170000,
      foto: "img/gondola.webp",
      destacado: true,
    },
    {
      id: "estanteria",
      categoria: "Estanterías",
      nombre: "Estantería en hierro y madera",
      descripcion: "Estante reforzado en hierro con tablas de pino. Se arma firme y aguanta peso.",
      precio: 140000,
      precioAntes: 150000,
      foto: "img/estante-cruz.webp",
    },
    {
      id: "mostrador",
      categoria: "Mostradores y recibidores",
      nombre: "Mostrador recibidor de madera barnizada",
      descripcion: "Mostrador en madera de pino con alzada, ideal para locales y recepciones.",
      precio: 350000, // PENDIENTE CLIENTE: en el catálogo figuraba un precio anterior de $ 4.500.000 (parece un error de tipeo), no se muestra
      precioAntes: null,
      foto: "img/mostrador-frente.webp",
    },
    {
      id: "bellagio",
      categoria: "Muebles para living",
      nombre: "Mueble para living modelo Bellagio",
      descripcion: "Estilo rústico con chapa de hierro pintada en epoxi negro y barniz poliuretánico.",
      precio: 140000,
      precioAntes: 180000,
      foto: "img/bellagio-cerrado.webp",
    },
  ],

  // Tiles de "Qué fabricamos" (foto, título, categoría para precargar en el formulario)
  fabricamos: [
    { titulo: "Estanterías", foto: "img/estante-cruz.webp", cat: "Estantería" },
    { titulo: "Góndolas para comercios", foto: "img/gondola.webp", cat: "Góndolas" },
    { titulo: "Mostradores y recibidores", foto: "img/mostrador-arriba.webp", cat: "Mostrador" },
    { titulo: "Muebles para el living", foto: "img/bellagio-abierto.webp", cat: "Mueble de living" },
  ],

  pasos: [
    { t: "Contanos tu idea", d: "Mandanos una foto, un dibujo o las medidas por WhatsApp. Si no sabés cómo explicarlo, lo vemos juntos." },
    { t: "Te pasamos el presupuesto", d: "Diseñamos a tu medida, te mostramos cómo va a quedar y te confirmamos precio y tiempos." },
    { t: "Fabricamos y te lo llevamos", d: "Lo hacemos en hierro y madera, lo terminamos con pintura epoxi y barniz, y te lo llevamos a domicilio." },
  ],

  valores: [
    { t: "Hierro y madera", d: "Estructura reforzada en hierro y tablas de pino bien terminadas." },
    { t: "Hechos a tu medida", d: "No hay medida estándar que te limite: fabricamos todas las medidas." },
    { t: "Terminación pro", d: "Pintura epoxi negra y barniz poliuretánico para que dure y se vea bien." },
    { t: "Servicio a domicilio", d: "Te lo llevamos a donde lo necesites." },
  ],

  seo: {
    titulo: "Muebles de hierro y madera en Avellaneda | JR Estructuras",
    descripcion: "Estanterías, góndolas, mostradores y muebles de hierro y madera a medida en Avellaneda. Pedí tu presupuesto por WhatsApp. Servicio a domicilio.",
  },
};
