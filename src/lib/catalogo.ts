export type Variante = {
  /** Identificador en el carrito y el pedido. No cambiarlo: hay carritos guardados con él. */
  id: string;
  nombre: string;
  /** Producto de Dropi de esta opción. Sin él se pide el del producto y la opción va en las notas. */
  dropiId?: number;
  /** Foto de esta opción; debe estar también en `imagenes`. */
  imagen?: string;
};
export type Variantes = { etiqueta: "Color" | "Talla"; opciones: Variante[] };

export type Producto = {
  slug: string;
  dropiId: number;
  nombre: string;
  resumen: string;
  descripcion: string;
  precio: number;
  beneficios: string[];
  incluye: string[];
  garantia: string;
  invima?: string;
  categoria: (typeof SECCIONES)[number];
  /** Opciones que el cliente elige antes de comprar (color, talla). Todas valen lo mismo. */
  variantes?: Variantes;
  /** Fotos del producto; la primera es la principal. */
  imagenes: string[];
  /** Fuera de la tienda (no se muestra ni se puede pedir), p. ej. mientras se confirma su registro INVIMA. */
  oculto?: boolean;
};

const CATALOGO: Producto[] = [
  {
    slug: "picadora-manual-de-presion",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2181739,
    nombre: "Picadora manual de presión",
    resumen: "Pica cebolla, ajo, verduras y frutos secos en segundos, sin electricidad.",
    descripcion:
      "Presiona la tapa unas cuantas veces y listo: cuchillas en acero inoxidable que pican de forma pareja sin llorar con la cebolla. Compacta, fácil de desarmar y de lavar. Ideal para cocinar más rápido todos los días.",
    precio: 59900,
    beneficios: [
      "Ahorra tiempo en la cocina",
      "No necesita electricidad ni baterías",
      "Cuchillas de acero inoxidable",
      "Se desarma y lava fácil",
    ],
    incluye: ["1 picadora manual de presión"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    // Foto del proveedor en Dropi. Reemplazar por fotos propias cuando estén listas.
    imagenes: [
      "/productos/picadora-manual-de-presion.webp",
      "/productos/dropi/2181739-fd9617afd7.webp",
      "/productos/dropi/2181739-359d3ab73b.webp",
      "/productos/dropi/2181739-656a5a1aa0.webp",
    ],
  },
  // Productos agregados el 2026-11-09. Costo en Dropi en el comentario de cada uno.
  // Fotos del proveedor en Dropi; reemplazar por fotos propias cuando estén listas.
  {
    // Dropi: $30.000
    slug: "filtro-purificador-de-agua-para-grifo",
    dropiId: 2293682,
    nombre: "Filtro purificador de agua para grifo",
    resumen: "Se instala en la llave de la cocina y filtra el agua que usas para tomar y cocinar.",
    descripcion:
      "Ajústalo a la salida de tu grifo y ten agua filtrada al instante, sin instalaciones complicadas. Ayuda a reducir impurezas, sedimentos y el sabor a cloro del agua de la llave.",
    precio: 49900,
    beneficios: [
      "Agua filtrada directo de la llave",
      "Se instala en minutos, sin herramientas especiales",
      "Menos sabor a cloro",
      "Ahorras en agua embotellada",
    ],
    incluye: ["1 filtro purificador para grifo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/filtro-purificador-de-agua-para-grifo.webp",
      "/productos/dropi/2293682-cf3e4da5ac.webp",
      "/productos/dropi/2293682-f65a9c6404.webp",
      "/productos/dropi/2293682-691a4c21ef.webp",
      "/productos/dropi/2293682-ee78a422a6.webp",
      "/productos/dropi/2293682-d0416615df.webp",
    ],
  },
  {
    // Dropi: $20.900
    slug: "papel-para-air-fryer-x200",
    dropiId: 309788,
    nombre: "Papel para air fryer x200",
    resumen: "200 hojas cuadradas para cocinar en tu freidora de aire sin que se ensucie la canasta.",
    descripcion:
      "Pon una hoja en la canasta antes de cocinar: los alimentos no se pegan y la grasa no queda en la freidora. Al terminar, botas el papel y la canasta queda casi limpia.",
    precio: 39900,
    beneficios: [
      "La comida no se pega",
      "Lavas la canasta mucho menos",
      "200 hojas para muchos usos",
      "Sirve también para horno",
    ],
    incluye: ["Paquete de 200 hojas cuadradas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/papel-para-air-fryer-x200.webp",
      "/productos/dropi/309788-ac344dd77f.webp",
      "/productos/dropi/309788-881e39cdb7.webp",
      "/productos/dropi/309788-746f08182f.webp",
      "/productos/dropi/309788-fd90e3eda0.webp",
      "/productos/dropi/309788-b30b96db7c.webp",
    ],
  },
  {
    // Dropi: $33.000
    slug: "sarten-3-puestos-panqueques",
    dropiId: 1414251,
    nombre: "Sartén de 3 puestos para panqueques",
    resumen: "Haz tres panqueques, huevos o arepas al mismo tiempo, con revestimiento antiadherente.",
    descripcion:
      "Tres moldes redondos en una sola sartén para preparar el desayuno de toda la familia más rápido. Su revestimiento antiadherente evita que se pegue la comida y facilita lavarla.",
    precio: 59900,
    beneficios: [
      "Tres porciones a la vez",
      "Revestimiento antiadherente",
      "Porciones del mismo tamaño",
      "Ideal para desayunos",
    ],
    incluye: ["1 sartén de 3 puestos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/sarten-3-puestos-panqueques.webp",
      "/productos/dropi/1414251-0fdec3f451.webp",
      "/productos/dropi/1414251-318f0a4aaf.webp",
      "/productos/dropi/1414251-41f6b1d107.webp",
      "/productos/dropi/1414251-e729e88615.webp",
    ],
  },
  {
    // Dropi: $45.000
    slug: "contenedor-de-alimentos",
    dropiId: 1846655,
    nombre: "Contenedor de alimentos",
    resumen: "Guarda granos, cereales y alimentos secos ordenados y protegidos en tu cocina.",
    descripcion:
      "Mantén la despensa organizada y los alimentos lejos de la humedad y los insectos. Sirve para granos, cereales, pastas, harinas o comida de mascota: ves de un vistazo cuánto te queda y sirves sin regar. Se lava con agua y jabón suave.",
    precio: 79900,
    beneficios: [
      "Despensa ordenada",
      "Protege los alimentos secos",
      "Sirves fácil y sin regar",
      "Ocupa poco espacio",
    ],
    incluye: ["1 contenedor de alimentos (referencia TM1020-2)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/contenedor-de-alimentos.webp",
      "/productos/dropi/1846655-bace9aed91.webp",
    ],
  },
  {
    // Dropi: $30.000
    slug: "dispensador-aceite-y-vinagre-x2",
    dropiId: 743117,
    nombre: "Dispensador de aceite y vinagre x2",
    resumen: "Dos dispensadores para servir aceite de oliva y vinagre en la medida justa.",
    descripcion:
      "Juego de dos dispensadores de vidrio de 500 ml con boquilla que controla la salida, para servir aceite y vinagre sin derrames y sin gastar de más. También puedes agregarles hierbas o especias para darles sabor. Se ven bien en la mesa o junto a la estufa y se rellenan fácil.",
    precio: 49900,
    beneficios: [
      "Sirves la cantidad justa",
      "Sin goteos en la mesa",
      "Fáciles de rellenar",
      "Vienen dos en el paquete",
    ],
    incluye: ["2 dispensadores"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/dispensador-aceite-y-vinagre-x2.webp",
      "/productos/dropi/743117-de0884597f.webp",
      "/productos/galeria/dispensador-aceite-y-vinagre-x2-2.webp",
      "/productos/galeria/dispensador-aceite-y-vinagre-x2-1.webp",
    ],
  },
  {
    // Dropi: $34.900
    slug: "calentador-de-taza-electrico",
    dropiId: 1965208,
    nombre: "Calentador de taza eléctrico",
    resumen: "Mantiene caliente tu café, té o chocolate mientras trabajas o estudias.",
    descripcion:
      "Pon tu taza encima y la bebida se mantiene tibia por más tiempo, sin volver al microondas. Tiene tres niveles de temperatura (55, 65 y 75 °C) y apagado automático. Funciona con tazas de fondo plano en cerámica, vidrio o metal y ocupa poco espacio en el escritorio.",
    precio: 64900,
    beneficios: [
      "Tu bebida caliente por más tiempo",
      "Sin volver al microondas",
      "Compacto para el escritorio",
      "Fácil de usar",
    ],
    incluye: ["1 calentador de taza eléctrico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/calentador-de-taza-electrico.webp",
      "/productos/dropi/1965208-8cc8c01589.webp",
      "/productos/dropi/1965208-6d71f9cf42.webp",
      "/productos/dropi/1965208-e9525dea69.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "afilador-de-cuchillos-electrico",
    dropiId: 2135318,
    nombre: "Afilador de cuchillos eléctrico",
    resumen: "Deja tus cuchillos de cocina con filo de nuevo en pocos segundos.",
    descripcion:
      "Pasa el cuchillo por la ranura y el afilador hace el trabajo, sin agua ni aceite. Se alimenta por USB (5 V, 2 A), mide 23,5 x 9 x 6,5 cm y se guarda en cualquier cajón. Cortar carne, verduras y frutas vuelve a ser fácil; úsalo despacio y lejos de los niños.",
    precio: 44900,
    beneficios: [
      "Filo en segundos",
      "Sin experiencia previa",
      "Cortes más fáciles y seguros",
      "Tus cuchillos duran más",
    ],
    incluye: ["1 afilador de cuchillos eléctrico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/afilador-de-cuchillos-electrico.webp",
      "/productos/dropi/2135318-c4f3c21962.webp",
      "/productos/dropi/2135318-296eb21ea3.webp",
      "/productos/dropi/2135318-6b61e2b34f.webp",
      "/productos/dropi/2135318-60abcdb192.webp",
      "/productos/dropi/2135318-0825c0b9a6.webp",
    ],
  },
  {
    // Dropi: $24.000
    slug: "molino-de-cafe-manual",
    dropiId: 2188720,
    nombre: "Molino de café manual",
    resumen: "Muele tu café en grano justo antes de prepararlo, sin electricidad.",
    descripcion:
      "El café recién molido tiene más aroma y sabor. Gira la manivela y muele solo la cantidad que necesitas; la rosca interior te permite ajustar la molienda de fina a gruesa según tu cafetera. Es compacto y liviano, práctico para la casa o para llevar de viaje.",
    precio: 41900,
    beneficios: [
      "Café con más aroma",
      "No necesita electricidad",
      "Mueles solo lo que vas a usar",
      "Fácil de limpiar",
    ],
    incluye: ["1 molino de café manual"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/molino-de-cafe-manual.webp",
      "/productos/dropi/2188720-8e96888869.webp",
      "/productos/dropi/2188720-77e512d520.webp",
      "/productos/dropi/2188720-34b7132b17.webp",
      "/productos/dropi/2188720-9bc7b9c647.webp",
      "/productos/dropi/2188720-a79fcd4ed6.webp",
    ],
  },
  {
    // Dropi: $43.000
    slug: "caldero-arrocera-29-cm",
    dropiId: 2315632,
    nombre: "Caldero arrocera de 29 cm",
    resumen: "Caldero número 10 para el arroz y las preparaciones de toda la familia.",
    descripcion:
      "Caldero de aluminio fundido con tapa y asas laterales, de 29 cm de diámetro, 10 cm de alto y 5,5 litros de capacidad. Es el tamaño ideal para arroz, sopas, sudados y guisos para toda la familia, y la tapa ayuda a conservar el calor durante la cocción.",
    precio: 79900,
    beneficios: [
      "Tamaño familiar (olla número 10)",
      "Para arroz, sudados y guisos",
      "Reparte bien el calor",
      "Resistente para el uso diario",
    ],
    incluye: ["1 caldero de 29 cm"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/caldero-arrocera-29-cm.webp",
      "/productos/galeria/caldero-arrocera-29-cm-1.webp",
      "/productos/dropi/2315632-3599508c9f.webp",
      "/productos/galeria/caldero-arrocera-29-cm-2.webp",
    ],
  },
  {
    // Dropi: $44.000
    slug: "cafetera-moka-12-tazas",
    dropiId: 2314884,
    nombre: "Cafetera moka de 12 tazas",
    resumen: "Cafetera italiana en acero inoxidable para preparar hasta 12 tazas en la estufa.",
    descripcion:
      "Prepara café fuerte y aromático al estilo italiano, directo en tu estufa y sin filtros de papel. Es de acero inoxidable brillante, con mango resistente al calor, tapa abatible y válvula de seguridad. Rinde 12 tazas pequeñas, se desarma para lavarla y viene en caja de presentación.",
    precio: 69900,
    beneficios: [
      "Hasta 12 tazas por preparación",
      "Acero inoxidable",
      "Sin filtros de papel",
      "Funciona en la estufa",
    ],
    incluye: ["1 cafetera moka de 12 tazas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/cafetera-moka-12-tazas.webp",
      "/productos/dropi/2314884-5b6fe7c1b4.webp",
      "/productos/dropi/2314884-9cac14c8e6.webp",
      "/productos/dropi/2314884-de35af0178.webp",
    ],
  },
  // Belleza, agregados el 2026-11-09. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $30.000
    slug: "cepillo-secador-5-en-1",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2220207,
    nombre: "Cepillo secador 5 en 1",
    resumen: "Seca, alisa y da volumen a tu cabello en un solo paso.",
    descripcion:
      "Un cepillo que sopla aire caliente mientras peinas: secas y alisas al mismo tiempo, con menos frizz y en menos tiempo que con secador y plancha por separado.",
    precio: 59900,
    beneficios: [
      "Seca y alisa a la vez",
      "Menos frizz",
      "Ahorra tiempo en las mañanas",
      "Fácil de usar en casa",
    ],
    incluye: ["1 cepillo secador 5 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/cepillo-secador-5-en-1.webp",
      "/productos/dropi/2220207-e968da7fc0.webp",
      "/productos/dropi/2220207-f50a5fead2.webp",
      "/productos/dropi/2220207-ed4f37c8d6.webp",
    ],
  },
  {
    // Dropi: $18.400
    slug: "cepillo-secador-voluminizador",
    dropiId: 91887,
    nombre: "Cepillo secador voluminizador",
    resumen: "Seca tu cabello con volumen y movimiento, como recién salida de la peluquería.",
    descripcion:
      "Cepillo redondo con aire caliente que seca, alisa, ondula y da volumen desde la raíz en una sola pasada. Sirve para todo tipo de cabello y reemplaza el secador y el cepillo por separado. Úsalo con el cabello húmedo, no empapado, y aplica protector térmico.",
    precio: 39900,
    beneficios: [
      "Volumen desde la raíz",
      "Seca y peina al mismo tiempo",
      "Liviano y cómodo",
      "Precio accesible",
    ],
    incluye: ["1 cepillo secador voluminizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/cepillo-secador-voluminizador.webp",
      "/productos/dropi/91887-59b03db6bf.webp",
      "/productos/galeria/cepillo-secador-voluminizador-1.webp",
      "/productos/dropi/91887-e3da8d5a3c.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "plancha-de-cabello-placa-delgada",
    dropiId: 780762,
    nombre: "Plancha de cabello de placa delgada",
    resumen: "Placas delgadas para alisar, hacer ondas y llegar a los mechones cortos.",
    descripcion:
      "Su placa delgada te permite alisar cerca de la raíz, arreglar el flequillo y también hacer ondas. Se calienta rápido, llega a mechones pequeños que una plancha ancha no alcanza y es fácil de guardar. Aplica siempre protector térmico y úsala con el cabello seco.",
    precio: 64900,
    beneficios: [
      "Alisa y hace ondas",
      "Llega a mechones cortos y flequillo",
      "Se calienta rápido",
      "Compacta para viajar",
    ],
    incluye: ["1 plancha de cabello"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/plancha-de-cabello-placa-delgada.webp",
      "/productos/dropi/780762-39ccc0190b.webp",
      "/productos/dropi/780762-a18822da30.webp",
    ],
  },
  {
    // Dropi: $12.000
    slug: "depiladora-femenina-mini-recargable",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2312703,
    nombre: "Depiladora femenina mini recargable",
    resumen: "Retira el vello de cara, axilas y piernas sin dolor, donde estés.",
    descripcion:
      "Depiladora eléctrica pequeña con cabezales intercambiables para piernas, axilas, rostro y línea del bikini. Se recarga por USB, es liviana y discreta para llevar en el bolso o de viaje. Úsala sobre la piel limpia y seca, sin cremas ni cera.",
    precio: 34900,
    beneficios: [
      "Sin dolor",
      "Recargable",
      "Cabe en el bolso",
      "Para cara y cuerpo",
    ],
    incluye: ["1 depiladora mini recargable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/depiladora-femenina-mini-recargable.webp",
      "/productos/dropi/2312703-e04cee6c42.webp",
      "/productos/dropi/2312703-8e7604b52f.webp",
      "/productos/dropi/2312703-f68ebfa9bb.webp",
    ],
  },
  {
    // Dropi: $11.000
    slug: "depiladora-de-cejas-recargable",
    dropiId: 2114856,
    nombre: "Depiladora de cejas recargable",
    resumen: "Da forma a tus cejas y retira vellos finos con precisión.",
    descripcion:
      "Punta delgada con microcuchillas para perfilar las cejas y retirar vellos del rostro sin tirones ni pinzas. La luz LED ayuda a ver los vellos más finos. Es recargable y tiene el tamaño de un lápiz labial, así que cabe en cualquier cosmetiquera.",
    precio: 29900,
    beneficios: [
      "Precisión en las cejas",
      "Sin pinzas ni dolor",
      "Recargable",
      "Tamaño de bolsillo",
    ],
    incluye: ["1 depiladora de cejas recargable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/depiladora-de-cejas-recargable.webp",
      "/productos/dropi/2114856-4ea5c67018.webp",
      "/productos/dropi/2114856-02b14e9020.webp",
      "/productos/dropi/2114856-530710fc50.webp",
    ],
  },
  {
    // Dropi: $9.500
    slug: "depiladora-de-cristal",
    dropiId: 535204,
    nombre: "Depiladora de cristal",
    resumen: "Retira el vello frotando suavemente, sin cuchillas ni electricidad.",
    descripcion:
      "Frota el cristal en círculos sobre la piel limpia y el vello se desprende mientras exfolia suavemente. Funciona mejor después del baño, se lava con agua y se reutiliza muchas veces. No se recomienda en rostro, zonas delicadas o piel muy sensible: pruébalo primero en un área pequeña.",
    precio: 29900,
    beneficios: [
      "Sin cuchillas",
      "No necesita electricidad",
      "Reutilizable",
      "Deja la piel suave",
    ],
    incluye: ["1 depiladora de cristal"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/depiladora-de-cristal.webp",
      "/productos/dropi/535204-21df260e56.webp",
      "/productos/dropi/535204-68f464828a.webp",
      "/productos/dropi/535204-1b6d38b46a.webp",
      "/productos/dropi/535204-dfb7f75491.webp",
      "/productos/dropi/535204-0673b199b1.webp",
    ],
  },
  {
    // Dropi: $70.500
    slug: "pulidor-de-unas-recargable",
    dropiId: 1666411,
    nombre: "Pulidor de uñas recargable",
    resumen: "Lima, pule y da forma a tus uñas en casa, sin cables.",
    descripcion:
      "Pulidor eléctrico recargable con varias puntas para limar, pulir y dar forma a uñas naturales o acrílicas. Manicure y pedicure en casa, cuando quieras.",
    precio: 119900,
    beneficios: [
      "Varias puntas intercambiables",
      "Recargable, sin cables",
      "Para manos y pies",
      "Ahorras en manicure",
    ],
    incluye: ["1 pulidor de uñas con puntas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/pulidor-de-unas-recargable.webp",
      "/productos/galeria/pulidor-de-unas-recargable-1.webp",
      "/productos/dropi/1666411-b2654e519d.webp",
      "/productos/dropi/1666411-0b4c1c6a47.webp",
      "/productos/dropi/1666411-c9646784b2.webp",
    ],
  },
  {
    // Dropi: $38.900
    slug: "espejo-de-maquillaje-led-con-ventilador",
    dropiId: 242259,
    nombre: "Espejo de maquillaje LED con ventilador",
    resumen: "Espejo con luz LED y ventilador para maquillarte con buena luz y sin calor.",
    descripcion:
      "La luz LED muestra cada detalle para un maquillaje parejo y el ventilador te mantiene fresca mientras te arreglas. Incluye un espejo pequeño desmontable con aumento 5x, el cabezal se inclina al ángulo que necesites y la base sirve de bandeja. El color se envía según disponibilidad.",
    precio: 74900,
    beneficios: [
      "Luz LED para ver cada detalle",
      "Ventilador incorporado",
      "Ideal para el tocador",
      "Portátil",
    ],
    incluye: ["1 espejo LED con ventilador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/espejo-de-maquillaje-led-con-ventilador.webp",
      "/productos/dropi/242259-7e7db246a9.webp",
      "/productos/dropi/242259-195d39cffe.webp",
      "/productos/dropi/242259-ed637e4871.webp",
    ],
  },
  {
    // Dropi: $42.000
    slug: "cosmetiquera-con-espejo-y-divisiones",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2307136,
    nombre: "Cosmetiquera con espejo y divisiones",
    resumen: "Lleva tu maquillaje ordenado, con espejo y divisiones ajustables.",
    descripcion:
      "Organiza bases, brochas, labiales y paletas en divisiones que mueves a tu gusto, así nada se golpea ni se riega dentro del bolso. Trae espejo para retocarte donde estés, ideal para viajar o tener el tocador en orden.",
    precio: 74900,
    beneficios: [
      "Todo ordenado y a la mano",
      "Divisiones ajustables",
      "Espejo incorporado",
      "Ideal para viajes",
    ],
    incluye: ["1 cosmetiquera con espejo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/cosmetiquera-con-espejo-y-divisiones.webp",
      "/productos/dropi/2307136-5bce7d7bc8.webp",
      "/productos/dropi/2307136-b6c9d114f6.webp",
      "/productos/dropi/2307136-8ee9d1db79.webp",
    ],
  },
  {
    // Dropi: $49.900
    slug: "kit-de-brochas-trendy-x9-con-cosmetiquera",
    dropiId: 2013820,
    nombre: "Kit de 9 brochas Trendy con cosmetiquera",
    resumen: "Nueve brochas para base, polvo, rubor y sombras, con su cosmetiquera.",
    descripcion:
      "Nueve brochas Trendy en tono coral para todo el maquillaje: base, polvos, rubor, sombras y detalles. Sus cerdas suaves difuminan sin dejar parches y la cosmetiquera las mantiene limpias y ordenadas. Lávalas cada semana con jabón suave y sécalas acostadas.",
    precio: 89900,
    beneficios: [
      "9 brochas para rostro y ojos",
      "Cerdas suaves",
      "Incluye cosmetiquera",
      "Buena opción para regalar",
    ],
    incluye: ["9 brochas", "1 cosmetiquera"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/kit-de-brochas-trendy-x9-con-cosmetiquera.webp",
      "/productos/dropi/2013820-25d746aa7a.webp",
      "/productos/dropi/2013820-444a993a97.webp",
      "/productos/dropi/2013820-c7e1c3ca92.webp",
    ],
  },
  {
    // Dropi: $23.000
    slug: "limpiador-de-brochas-electrico",
    dropiId: 1751212,
    nombre: "Limpiador de brochas eléctrico",
    resumen: "Lava y seca tus brochas de maquillaje en segundos.",
    descripcion:
      "Pon la brocha, enciende y el motor la gira dentro del agua con jabón para sacar residuos de maquillaje y grasa; luego la gira en seco para escurrirla. Limpia sin maltratar las cerdas y en segundos, para que tu maquillaje quede más parejo.",
    precio: 44900,
    beneficios: [
      "Lava y seca en segundos",
      "Brochas más limpias",
      "Cuida tu piel",
      "Fácil de usar",
    ],
    incluye: ["1 limpiador de brochas eléctrico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/limpiador-de-brochas-electrico.webp",
      "/productos/dropi/1751212-19f485f81b.webp",
      "/productos/dropi/1751212-cd6e8cf479.webp",
      "/productos/dropi/1751212-032d0dc4d2.webp",
    ],
  },
  {
    // Dropi: $37.000
    slug: "organizador-de-brochas",
    dropiId: 505073,
    nombre: "Organizador de brochas y maquillaje",
    resumen: "Ten brochas, labiales y cosméticos ordenados en tu tocador.",
    descripcion:
      "Organizador con compartimentos para brochas, labiales, lápices y productos de maquillaje. Ves todo de un vistazo, encuentras rápido lo que buscas y el tocador se mantiene despejado. Se limpia con un paño húmedo y también sirve para el baño o el escritorio.",
    precio: 64900,
    beneficios: [
      "Tocador ordenado",
      "Ves todo de un vistazo",
      "Varios compartimentos",
      "Fácil de limpiar",
    ],
    incluye: ["1 organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/organizador-de-brochas.webp",
      "/productos/dropi/505073-38e5b4bbfd.webp",
      "/productos/dropi/505073-0c20522504.webp",
      "/productos/dropi/505073-93e31b16d7.webp",
      "/productos/dropi/505073-0ca10ef83d.webp",
      "/productos/dropi/505073-41797143b8.webp",
    ],
  },
  {
    // Dropi: $32.000
    slug: "lampara-de-unas-48w",
    dropiId: 443054,
    nombre: "Lámpara de uñas UV/LED 48 W",
    resumen: "Seca el esmalte semipermanente en casa, como en el salón.",
    descripcion:
      "Lámpara de 48 W para secar esmalte en gel o semipermanente en pocos segundos. Avanzas más rápido y logras un acabado parejo en casa. Aplica capas delgadas y sigue los tiempos que indica tu esmalte.",
    precio: 59900,
    beneficios: [
      "Secado rápido",
      "Para esmalte en gel y semipermanente",
      "Uñas de salón en casa",
      "Ahorras en manicure",
    ],
    incluye: ["1 lámpara de uñas 48 W"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/lampara-de-unas-48w.webp",
      "/productos/dropi/443054-4ae0a8288f.webp",
      "/productos/dropi/443054-adefd7ae34.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "lampara-de-unas-mini-usb",
    dropiId: 2331382,
    nombre: "Lámpara de uñas mini USB",
    resumen: "Lámpara pequeña para secar esmalte en gel, se conecta por USB.",
    descripcion:
      "Ideal para retoques y para llevar de viaje: se conecta por USB a un cargador, al computador o a una batería portátil y seca el esmalte en gel uña por uña. Por su tamaño cabe en la cosmetiquera y es perfecta si apenas estás empezando con el semipermanente.",
    precio: 39900,
    beneficios: [
      "Tamaño mini",
      "Se conecta por USB",
      "Perfecta para retoques",
      "Fácil de llevar",
    ],
    incluye: ["1 lámpara de uñas mini USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/lampara-de-unas-mini-usb.webp",
      "/productos/dropi/2331382-f558ef4d84.webp",
      "/productos/dropi/2331382-786fc94d1c.webp",
      "/productos/dropi/2331382-065c5a0ea0.webp",
    ],
  },
  {
    // Dropi: $21.500
    slug: "masajeador-facial",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1739192,
    nombre: "Masajeador facial",
    resumen: "Masajea tu rostro en casa para una piel que se siente más firme y descansada.",
    descripcion:
      "Úsalo unos minutos al día con tu crema o sérum: el masaje relaja el rostro, ayuda a distribuir el producto y hace que la piel se vea más descansada. Muévelo con suavidad del centro del rostro hacia afuera y límpialo después de cada uso.",
    precio: 44900,
    beneficios: [
      "Masaje facial en casa",
      "Relaja el rostro",
      "Úsalo con tu crema favorita",
      "Rutina de cuidado fácil",
    ],
    incluye: ["1 masajeador facial"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/masajeador-facial.webp",
      "/productos/dropi/1739192-43313f8642.webp",
      "/productos/dropi/1739192-54c60af6bd.webp",
    ],
  },
  {
    // Dropi: $21.000
    slug: "masajeador-facial-en-v",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 1672654,
    nombre: "Masajeador facial en V",
    resumen: "Masaje para el contorno del rostro, mandíbula y cuello.",
    descripcion:
      "Su forma en V recorre la línea de la mandíbula y el cuello para relajar la zona después de un día largo. Aplica primero tu crema o aceite para que deslice mejor y haz movimientos suaves hacia arriba. Un momento de cuidado que cabe en tu rutina diaria.",
    precio: 42900,
    beneficios: [
      "Masaje de mandíbula y cuello",
      "Relajante",
      "Fácil de usar",
      "Compacto",
    ],
    incluye: ["1 masajeador facial en V"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/masajeador-facial-en-v.webp",
      "/productos/galeria/masajeador-facial-en-v-1.webp",
      "/productos/galeria/masajeador-facial-en-v-3.webp",
      "/productos/dropi/1672654-a3984c586f.webp",
      "/productos/galeria/masajeador-facial-en-v-2.webp",
      "/productos/galeria/masajeador-facial-en-v-4.webp",
    ],
  },
  {
    // Dropi: $18.000
    slug: "rodillo-de-jade-facial",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1903612,
    nombre: "Rodillo de jade facial",
    resumen: "Rodillo de piedra para masajear el rostro y relajar la piel.",
    descripcion:
      "Rodillo de piedra de jade con dos cabezales: el grande para mejillas, frente y cuello, y el pequeño para el contorno de ojos y la nariz. Pásalo con tu sérum o crema; la piedra se siente fresca y hace de tu rutina un momento de relajación. Puedes enfriarlo antes en la nevera.",
    precio: 36900,
    beneficios: [
      "Piedra fresca al tacto",
      "Relaja el rostro",
      "Ayuda a esparcir tu crema",
      "Bonito para regalar",
    ],
    incluye: ["1 rodillo de jade"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/rodillo-de-jade-facial.webp",
      "/productos/dropi/1903612-bec2b15677.webp",
      "/productos/dropi/1903612-2d1c46712e.webp",
      "/productos/dropi/1903612-5853adc4dc.webp",
      "/productos/dropi/1903612-fccac5bada.webp",
      "/productos/dropi/1903612-62680cc0c6.webp",
    ],
  },
  {
    // Dropi: $15.000
    slug: "rodillo-de-hielo-facial",
    dropiId: 1235157,
    nombre: "Rodillo de hielo facial",
    resumen: "Rodillo frío para despertar la piel y desinflamar en las mañanas.",
    descripcion:
      "Guárdalo en el congelador y pásalo por el rostro limpio al levantarte: el frío refresca y ayuda a que la cara se vea menos hinchada. Úsalo con tu sérum o crema y en movimientos continuos, sin dejarlo quieto en un solo punto. Se lava con agua y jabón suave.",
    precio: 32900,
    beneficios: [
      "Frío que refresca",
      "Ideal en las mañanas",
      "Se guarda en el congelador",
      "Fácil de limpiar",
    ],
    incluye: ["1 rodillo de hielo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/rodillo-de-hielo-facial.webp",
      "/productos/galeria/rodillo-de-hielo-facial-1.webp",
      "/productos/dropi/1235157-ab089b271c.webp",
      "/productos/dropi/1235157-4b776ca8e9.webp",
      "/productos/dropi/1235157-d4ee1b07ba.webp",
    ],
  },
  {
    // Dropi: $22.900
    slug: "globos-de-hielo-faciales",
    dropiId: 1034673,
    nombre: "Globos de hielo faciales",
    resumen: "Esferas frías para masajear y refrescar el rostro.",
    descripcion:
      "Dos globos que se enfrían en la nevera o en hielo entre 20 y 30 minutos y se deslizan por el rostro limpio para refrescar la piel y relajar después de un día largo. Úsalos con crema, gel o sérum. No los guardes en el congelador, porque el vidrio se puede dañar.",
    precio: 44900,
    beneficios: [
      "Refrescan la piel",
      "Masaje relajante",
      "Se enfrían en la nevera",
      "Vienen en par",
    ],
    incluye: ["2 globos de hielo faciales"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/globos-de-hielo-faciales.webp",
      "/productos/galeria/globos-de-hielo-faciales-1.webp",
      "/productos/galeria/globos-de-hielo-faciales-2.webp",
      "/productos/galeria/globos-de-hielo-faciales-3.webp",
      "/productos/galeria/globos-de-hielo-faciales-4.webp",
      "/productos/galeria/globos-de-hielo-faciales-5.webp",
    ],
  },
  {
    // Dropi: $26.900
    slug: "rodillo-facial-metalico-doble-punta",
    dropiId: 2240928,
    nombre: "Rodillo facial metálico doble punta",
    resumen: "Rodillo frío de metal con dos puntas para rostro y contorno de ojos.",
    descripcion:
      "La punta grande recorre mejillas, frente y cuello; la pequeña, el contorno de ojos. El metal se mantiene fresco y hace del masaje un momento de relajación.",
    precio: 52900,
    beneficios: [
      "Dos tamaños en uno",
      "Metal fresco al tacto",
      "Para rostro y contorno de ojos",
      "Fácil de limpiar",
    ],
    incluye: ["1 rodillo facial metálico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/rodillo-facial-metalico-doble-punta.webp",
      "/productos/dropi/2240928-a47ecea281.webp",
      "/productos/dropi/2240928-44153ee1b9.webp",
      "/productos/dropi/2240928-59f40d28e7.webp",
    ],
  },
  // Cafeteros: agregado el 2026-11-10.
  {
    // Dropi: $40.000 (precio sugerido $54.900)
    slug: "cafetera-metodo-chemex-600ml",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2286133,
    nombre: "Cafetera método tipo Chemex 600 ml",
    resumen: "Prepara café filtrado a mano, con cuerpo de vidrio y cuello de madera.",
    descripcion:
      "Pon el filtro, agrega el café molido y vierte el agua caliente despacio: en pocos minutos tienes café limpio y aromático. El vidrio deja ver la preparación y el cuello de madera con cordón permite servir sin quemarte. Alcanza para varias tazas de una sola vez.",
    precio: 69900,
    beneficios: [
      "Café filtrado de sabor limpio",
      "Capacidad de 600 ml, para varias tazas",
      "Cuello de madera para servir sin quemarte",
      "Ideal para el método pour over",
    ],
    incluye: ["1 cafetera tipo Chemex de 600 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    // Foto del proveedor en Dropi. Reemplazar por fotos propias cuando estén listas.
    imagenes: [
      "/productos/cafetera-metodo-chemex-600ml.webp",
      "/productos/galeria/cafetera-metodo-chemex-600ml-1.webp",
    ],
  },
  {
    // Dropi: $37.000 (precio sugerido $45.000). Agregado el 2026-11-10.
    slug: "filtros-chemex-x40",
    // Oculto hasta confirmar existencias con el proveedor (3 unidades en noviembre de 2026).
    oculto: true,
    dropiId: 218298,
    nombre: "Filtros para Chemex x40",
    resumen: "40 filtros de papel para preparar café en tu cafetera tipo Chemex.",
    descripcion:
      "Filtros de papel con la forma de la cafetera tipo Chemex: retienen la borra y los aceites para que tu café quede limpio y sin sedimentos. Trae 40 unidades, para más de un mes de café filtrado.",
    precio: 54900,
    beneficios: [
      "Café limpio, sin borra",
      "Forma ideal para la cafetera tipo Chemex",
      "40 unidades",
      "Desechables: lavas menos",
    ],
    incluye: ["40 filtros de papel para Chemex"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/filtros-chemex-x40.webp",
      "/productos/dropi/218298-757ef15e56.webp",
      "/productos/dropi/218298-5da0589b83.webp",
      "/productos/dropi/218298-0e29f00b00.webp",
    ],
  },
  {
    // Dropi: $17.000 (precio sugerido $30.000). Agregado el 2026-12-19.
    slug: "filtros-de-papel-v60-x100",
    dropiId: 2340912,
    nombre: "Filtros de papel para café tipo V60 x100",
    resumen: "100 filtros de papel en forma de cono para preparar café de goteo a mano.",
    descripcion:
      "Filtros desechables de papel sin blanquear para cafeteras de cono tipo V60. Retienen la borra para que tu café quede más limpio, y al terminar los botas con el café usado. Sirven para preparar de 1 a 4 tazas. Cada filtro, plano, mide unos 16 cm de ancho y 11,5 cm de lado: compáralo con tu cono antes de pedir.",
    precio: 34900,
    beneficios: [
      "100 unidades",
      "Papel natural, sin blanquear",
      "Menos borra en la taza",
      "Desechables: lavas menos",
    ],
    incluye: ["100 filtros de papel en forma de cono"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/filtros-de-papel-v60-x100.webp",
      "/productos/galeria/filtros-de-papel-v60-x100-1.webp",
    ],
  },
  // Skincare y maquillaje Trendy, agregados el 2026-11-10. Marca colombiana; el INVIMA de cada uno no aparece en Dropi.
  {
    // Dropi: $35.000
    slug: "crema-facial-efecto-gel-trendy",
    dropiId: 2158797,
    nombre: "Crema facial efecto gel Trendy",
    resumen: "Hidratante ligera de textura gel que se absorbe rápido y no deja la piel grasosa.",
    descripcion:
      "Crema facial de la línea Trendy Skincare con textura gel: hidrata, refresca y se absorbe en segundos. Úsala de día bajo el maquillaje o de noche como último paso de tu rutina.",
    precio: 64900,
    beneficios: [
      "Textura gel ligera",
      "Se absorbe rápido",
      "No deja sensación grasosa",
      "Sirve de base para el maquillaje",
    ],
    incluye: ["1 crema facial efecto gel"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    invima: "NSOC53042-26CO",
    imagenes: [
      "/productos/crema-facial-efecto-gel-trendy.webp",
      "/productos/dropi/2158797-452eaced12.webp",
      "/productos/dropi/2158797-b61375df1c.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "bruma-facial-niacinamida-trendy",
    dropiId: 2158766,
    nombre: "Bruma facial con niacinamida Trendy",
    resumen: "Bruma refrescante con niacinamida para hidratar y revivir la piel en cualquier momento.",
    descripcion:
      "Rocíala sobre el rostro limpio o encima del maquillaje para refrescar e hidratar al instante. Su fórmula con niacinamida ayuda a que la piel se vea más uniforme y luminosa.",
    precio: 64900,
    beneficios: [
      "Hidrata al instante",
      "Con niacinamida",
      "Se usa sobre el maquillaje",
      "Tamaño práctico para el bolso",
    ],
    incluye: ["1 bruma facial"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/2158766-68b864d593.webp",
    ],
  },
  {
    // Dropi: $25.000
    slug: "aceite-desmaquillante-trendy",
    dropiId: 1982810,
    nombre: "Aceite desmaquillante Trendy",
    resumen: "Retira el maquillaje, incluso el a prueba de agua, sin frotar ni resecar la piel.",
    descripcion:
      "Masajea el aceite sobre la piel seca, agrega un poco de agua y enjuaga: el maquillaje y el protector solar se disuelven sin frotar. Es el primer paso de una buena doble limpieza.",
    precio: 46900,
    beneficios: [
      "Retira maquillaje a prueba de agua",
      "No reseca la piel",
      "Primer paso de la doble limpieza",
      "Rinde muchas aplicaciones",
    ],
    incluye: ["1 aceite desmaquillante"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    invima: "NSOC53030-26CO",
    imagenes: [
      "/productos/aceite-desmaquillante-trendy.webp",
      "/productos/dropi/1982810-0d4c8991e8.webp",
      "/productos/dropi/1982810-54bd552774.webp",
    ],
  },
  {
    // Dropi: $36.000
    slug: "espuma-desmaquillante-trendy",
    dropiId: 2013649,
    nombre: "Espuma desmaquillante Trendy",
    resumen: "Espuma suave para limpiar el rostro y retirar restos de maquillaje.",
    descripcion:
      "Aplica la espuma sobre el rostro húmedo, masajea y enjuaga. Limpia en profundidad sin dejar la piel tirante, ideal como segundo paso después del aceite desmaquillante.",
    precio: 66900,
    beneficios: [
      "Limpieza suave y profunda",
      "No deja la piel tirante",
      "Textura en espuma",
      "Para uso diario",
    ],
    incluye: ["1 espuma desmaquillante"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/2013649-b589d6b2af.webp",
      "/productos/dropi/2013649-2b3aad8899.webp",
    ],
  },
  {
    // Dropi: $14.000
    slug: "tonico-de-rosas-trendy",
    dropiId: 1981373,
    nombre: "Tónico de rosas Trendy 360 ml",
    resumen: "Tónico de agua de rosas que refresca y prepara la piel después de la limpieza.",
    descripcion:
      "Aplícalo con un algodón o con las manos después de lavar tu rostro: refresca, equilibra la piel y la deja lista para tu crema o sérum. Presentación grande en doypack.",
    precio: 29900,
    beneficios: [
      "Refresca y equilibra la piel",
      "Con agua de rosas",
      "Prepara para la crema",
      "Presentación grande de 360 ml",
    ],
    incluye: ["1 tónico de rosas de 360 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/1981373-c50e96442e.webp",
    ],
  },
  {
    // Dropi: $19.000
    slug: "exfoliante-corporal-summer-trendy",
    dropiId: 1982420,
    nombre: "Exfoliante corporal Summer Trendy",
    resumen: "Exfoliante para el cuerpo que retira células muertas y deja la piel suave.",
    descripcion:
      "Masajea sobre la piel húmeda en la ducha con movimientos circulares y enjuaga. La piel queda suave, lisa y lista para hidratar.",
    precio: 39900,
    beneficios: [
      "Piel más suave y lisa",
      "Retira células muertas",
      "Aroma de verano",
      "Se usa en la ducha",
    ],
    incluye: ["1 exfoliante corporal"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/1982420-0aeb926fd8.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "primer-aqua-serum-trendy",
    dropiId: 2144850,
    nombre: "Primer Aqua Serum Trendy",
    resumen: "Prebase hidratante que prepara la piel para que el maquillaje dure más.",
    descripcion:
      "Prebase ligera a base de agua que hidrata, suaviza la textura de la piel y se absorbe rápido sin dejar sensación grasa. Aplica una pequeña cantidad antes de la base para que el maquillaje se vea uniforme y luminoso por más tiempo, o úsala sola en tu rutina diaria.",
    precio: 39900,
    beneficios: [
      "Maquillaje que dura más",
      "Hidrata la piel",
      "Acabado uniforme",
      "Textura ligera",
    ],
    incluye: ["1 primer Aqua Serum"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/primer-aqua-serum-trendy.webp",
      "/productos/dropi/2144850-1e63a02662.webp",
    ],
  },
  {
    // Dropi: $21.000
    slug: "polvos-compactos-trendy",
    dropiId: 1982499,
    nombre: "Polvos compactos Trendy",
    resumen: "Polvo compacto para sellar el maquillaje y controlar el brillo durante el día.",
    descripcion:
      "Úsalo para fijar la base o solo para matificar la zona T. Trae espejo, así que puedes retocarte donde estés.",
    precio: 42900,
    beneficios: [
      "Controla el brillo",
      "Sella la base",
      "Con espejo para retoques",
      "Cabe en el bolso",
    ],
    incluye: ["1 polvo compacto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/1982499-916ea790c0.webp",
      "/productos/dropi/1982499-4c73703f86.webp",
    ],
  },
  {
    // Dropi: $15.500
    slug: "contorno-en-barra-con-rubor-trendy",
    dropiId: 1982126,
    nombre: "Contorno en barra doble con rubor Trendy",
    resumen: "Barra doble: un lado para contornear y otro de rubor para dar color.",
    descripcion:
      "Define pómulos, nariz y mandíbula con el lado de contorno y da un toque de color con el rubor. Textura cremosa que se difumina fácil con los dedos o con brocha.",
    precio: 32900,
    beneficios: [
      "Dos productos en uno",
      "Se difumina fácil",
      "Textura cremosa",
      "Práctico para llevar",
    ],
    incluye: ["1 barra doble de contorno y rubor"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/1982126-37de6560d2.webp",
      "/productos/dropi/1982126-ab9382a879.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "iluminador-lovely-glowy-trendy",
    dropiId: 2158094,
    nombre: "Iluminador Lovely Glowy Trendy",
    resumen: "Iluminador en polvo para dar brillo a pómulos, nariz y arco de cupido.",
    descripcion:
      "Iluminador de textura ligera que se difumina con facilidad y deja un brillo uniforme, sin parches. Aplícalo en pómulos, nariz y arco de cupido para un acabado luminoso: una capa para el día o varias para la noche. Combina con cualquier maquillaje.",
    precio: 64900,
    beneficios: [
      "Acabado luminoso",
      "Fácil de difuminar",
      "Para día o noche",
      "Empaque bonito para regalar",
    ],
    incluye: ["1 iluminador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/iluminador-lovely-glowy-trendy.webp",
      "/productos/dropi/2158094-c93e17a5b0.webp",
      "/productos/dropi/2158094-e4d6b7c009.webp",
      "/productos/dropi/2158094-8451aee4b4.webp",
    ],
  },
  {
    // Dropi: $30.000
    slug: "bronzer-en-polvo-dash-trendy",
    dropiId: 2157998,
    nombre: "Bronzer en polvo Dash Trendy",
    resumen: "Bronceador en polvo para dar calidez y un tono de sol al rostro.",
    descripcion:
      "Aplícalo con brocha grande en frente, pómulos y mandíbula para un efecto bronceado natural. También sirve para contornear suave.",
    precio: 56900,
    beneficios: [
      "Efecto bronceado natural",
      "Sirve para contornear",
      "Fácil de difuminar",
      "Acabado de larga duración",
    ],
    incluye: ["1 bronzer en polvo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    // Sin registro INVIMA de este tipo en InvimÁgil (consulta del 2026-11-10).
    oculto: true,
    imagenes: [
      "/productos/dropi/2157998-3a1a8ba25d.webp",
      "/productos/dropi/2157998-e999ca66f8.webp",
    ],
  },
  {
    // Dropi: $47.000
    slug: "paleta-de-sombras-dreams-pro-trendy",
    dropiId: 2013800,
    nombre: "Paleta de sombras Dreams Pro Trendy",
    resumen: "Paleta con muchos tonos mate y brillantes para looks de día y de noche.",
    descripcion:
      "Combina tonos neutros para el día y colores intensos para la noche en una sola paleta. Sus pigmentos se difuminan fácil y permiten construir la intensidad por capas. Para que las sombras duren más, aplica antes una prebase o un poco de corrector.",
    precio: 89900,
    beneficios: [
      "Muchos tonos en una paleta",
      "Mate y brillantes",
      "Buena pigmentación",
      "Looks de día y noche",
    ],
    incluye: ["1 paleta de sombras"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/paleta-de-sombras-dreams-pro-trendy.webp",
      "/productos/dropi/2013800-0237a2edc2.webp",
      "/productos/dropi/2013800-3393368bf4.webp",
    ],
  },
  {
    // Dropi: $16.500
    slug: "paleta-de-sombras-kitty-trendy",
    dropiId: 1982313,
    nombre: "Paleta de sombras Kitty Trendy",
    resumen: "Paleta compacta de sombras con tonos fáciles de combinar.",
    descripcion:
      "Paleta pequeña con tonos mate y brillantes para maquillajes suaves del día a día o looks más marcados. Cabe en cualquier cosmetiquera, así que es ideal para empezar, para retocarte o para llevar de viaje. Los colores se mezclan entre sí con facilidad.",
    precio: 34900,
    beneficios: [
      "Tonos fáciles de combinar",
      "Compacta",
      "Ideal para empezar",
      "Buen regalo",
    ],
    incluye: ["1 paleta de sombras Kitty"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/paleta-de-sombras-kitty-trendy.webp",
      "/productos/dropi/1982313-28cf881cbf.webp",
    ],
  },
  {
    // Dropi: $9.900
    slug: "delineador-en-gel-trendy",
    dropiId: 1980364,
    nombre: "Delineador en gel Trendy",
    resumen: "Delineador en gel a prueba de agua para un trazo intenso que dura todo el día.",
    descripcion:
      "Delineador de textura cremosa que se desliza con suavidad para trazar líneas finas o marcadas con precisión. Seca rápido y su fórmula resistente al agua ayuda a que no se corra con el calor ni la humedad. Retíralo con desmaquillante bifásico o en aceite.",
    precio: 24900,
    beneficios: [
      "A prueba de agua",
      "Color intenso",
      "Trazo preciso",
      "Larga duración",
    ],
    incluye: ["1 delineador en gel"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/delineador-en-gel-trendy.webp",
      "/productos/dropi/1980364-2c5ac45036.webp",
      "/productos/dropi/1980364-79471d6321.webp",
    ],
  },
  {
    // Dropi: $15.000
    slug: "lapiz-para-cejas-microblading-trendy",
    dropiId: 1986934,
    nombre: "Lápiz para cejas tipo microblading Trendy",
    resumen: "Lápiz de punta fina que dibuja trazos como pelitos para unas cejas naturales.",
    descripcion:
      "Su punta en forma de horquilla dibuja varios trazos a la vez que imitan el vello de la ceja. Rellena espacios y define la forma con un acabado natural.",
    precio: 32900,
    beneficios: [
      "Efecto pelo a pelo",
      "Acabado natural",
      "Fácil de aplicar",
      "Larga duración",
    ],
    incluye: ["1 lápiz para cejas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    invima: "NSOC53307-26CO",
    imagenes: [
      "/productos/lapiz-para-cejas-microblading-trendy.webp",
      "/productos/dropi/1986934-a4c9196d17.webp",
    ],
  },
  {
    // Dropi: $11.000
    slug: "kit-pestanina-y-fortalecedor-trendy",
    dropiId: 1980805,
    nombre: "Kit pestañina y fortalecedor Trendy",
    resumen: "Dúo de pestañina para dar volumen y gel fortalecedor para cuidar tus pestañas.",
    descripcion:
      "Kit Gold Eyes con dos productos: el fortalecedor, que usas como base o de noche para cuidar la apariencia de tus pestañas, y la pestañina, que les da volumen y longitud durante el día. Aplica en zigzag desde la raíz y retira siempre el maquillaje antes de dormir.",
    precio: 26900,
    beneficios: [
      "Dos productos en un kit",
      "Volumen y longitud",
      "Cuida tus pestañas",
      "Buen precio",
    ],
    incluye: ["1 pestañina y 1 fortalecedor de pestañas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/kit-pestanina-y-fortalecedor-trendy.webp",
      "/productos/dropi/1980805-7dbbafb239.webp",
      "/productos/dropi/1980805-af9a521b3a.webp",
      "/productos/dropi/1980805-855caa4b48.webp",
    ],
  },
  // Gimnasio y Tecnología, agregados el 2026-11-12. Precios propuestos por Claude y aprobados por el dueño el 2026-11-12.
  // Productos genéricos (sin marcas imitadas), sin variantes de color. Foto del proveedor en Dropi.
  {
    // Dropi: $18.000
    slug: "bandas-de-resistencia-para-entrenamiento",
    dropiId: 722193,
    nombre: "Bandas de resistencia para entrenamiento",
    resumen: "Entrena piernas, glúteos y brazos en casa o en el gimnasio, sin máquinas.",
    descripcion:
      "Ligeras y fáciles de llevar a donde vayas: suma resistencia a tus sentadillas, puentes y estiramientos para que cada repetición cuente. Un gimnasio completo que cabe en tu maleta.",
    precio: 39900,
    beneficios: [
      "Entrena en casa, en el parque o de viaje",
      "Más intensidad en cada ejercicio",
      "Sirven para calentar y estirar",
      "Ocupan casi nada de espacio",
    ],
    incluye: ["Bandas de resistencia para entrenamiento"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/bandas-de-resistencia-para-entrenamiento.webp",
      "/productos/dropi/722193-78e22aea73.webp",
    ],
  },
  {
    // Dropi: $22.000
    slug: "guantes-de-gimnasio-y-ciclismo",
    dropiId: 2147100,
    nombre: "Guantes de gimnasio y ciclismo",
    resumen: "Agarre firme en pesas, barras y manubrio, sin callos ni ampollas.",
    descripcion:
      "Protege tus manos mientras levantas o pedaleas: mejoran el agarre cuando sudas y reducen la fricción contra la barra. Entrena más tiempo y con más confianza.",
    precio: 44900,
    beneficios: [
      "Mejor agarre con las manos sudadas",
      "Menos callos y ampollas",
      "Sirven para pesas y bicicleta",
      "Livianos y fáciles de llevar",
    ],
    incluye: ["1 par de guantes"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/guantes-de-gimnasio-y-ciclismo.webp", "/productos/dropi/2147100-5fc3795ce8.webp"],
  },
  {
    // Dropi: $19.900
    slug: "botella-shaker-con-compartimentos",
    dropiId: 1331457,
    nombre: "Botella shaker con compartimentos",
    resumen: "Lleva tu proteína en polvo aparte y mézclala justo cuando la vas a tomar.",
    descripcion:
      "Guarda el polvo en los compartimentos y el agua en la botella: al terminar de entrenar, sirves, agitas y listo. Nada de bolsas ni recipientes extra en el morral.",
    precio: 39900,
    beneficios: [
      "Compartimentos para el polvo",
      "Mezcla rápida al agitar",
      "Todo en un solo envase",
      "Ideal para el gimnasio y la oficina",
    ],
    incluye: ["1 botella shaker con compartimentos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/botella-shaker-con-compartimentos.webp",
      "/productos/dropi/1331457-009da520de.webp",
    ],
  },
  {
    // Dropi: $40.000
    slug: "bolso-magnetico-para-gimnasio",
    dropiId: 2106331,
    nombre: "Bolso magnético para gimnasio",
    resumen: "Se pega a las máquinas del gimnasio y mantiene a mano tu celular, llaves y audífonos.",
    descripcion:
      "Pégalo en la máquina que estás usando y entrena con tus cosas a la vista, sin dejarlas en el piso ni en la banca. Práctico, discreto y siempre a tu alcance.",
    precio: 69900,
    beneficios: [
      "Se adhiere con imán a superficies metálicas",
      "Tus cosas siempre a la vista",
      "Nada en el piso del gimnasio",
      "Compacto y fácil de llevar",
    ],
    incluye: ["1 bolso magnético"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/bolso-magnetico-para-gimnasio.webp",
      "/productos/dropi/2106331-27ee861ede.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "barra-de-ejercicios-para-puerta",
    dropiId: 885497,
    nombre: "Barra de ejercicios para puerta",
    resumen: "Haz dominadas en casa: se instala en el marco de la puerta.",
    descripcion:
      "Convierte el marco de una puerta en tu estación de dominadas: la barra se extiende de 62 a 100 cm y se ajusta a presión en segundos. Tiene topes de goma que cuidan el marco y agarres de espuma. Trabaja espalda, brazos y abdomen, y verifica que esté firme antes de cada uso.",
    precio: 69900,
    beneficios: [
      "Dominadas y colgadas en casa",
      "Trabaja espalda, brazos y abdomen",
      "Se instala en el marco de la puerta",
      "Ocupa muy poco espacio",
    ],
    incluye: ["1 barra de ejercicios para puerta"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/barra-de-ejercicios-para-puerta.webp",
      "/productos/dropi/885497-2f43e403a0.webp",
    ],
  },
  {
    // Dropi: $25.000
    slug: "cargador-magnetico-inalambrico",
    dropiId: 2280195,
    nombre: "Cargador magnético inalámbrico",
    resumen: "Acerca el celular y queda pegado cargando, sin buscar el cable.",
    descripcion:
      "Olvídate de conectar y desconectar: el imán alinea tu celular en el punto exacto y empieza a cargar. Revisa que tu celular sea compatible con carga inalámbrica magnética.",
    precio: 49900,
    beneficios: [
      "Se pega con imán en la posición correcta",
      "Sin enredos de cables",
      "Puedes seguir usando el celular mientras carga",
      "Compacto para llevar en el bolso",
    ],
    incluye: ["1 cargador magnético inalámbrico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/cargador-magnetico-inalambrico.webp",
      "/productos/dropi/2280195-f4c8e6ca69.webp",
    ],
  },
  {
    // Dropi: $42.000
    slug: "cargador-magnetico-3-en-1",
    dropiId: 1719580,
    nombre: "Cargador magnético 3 en 1",
    resumen: "Carga hasta tres dispositivos en un solo lugar y despeja tu mesa de noche.",
    descripcion:
      "Un solo cargador para tus dispositivos de todos los días: menos cables, menos enchufes y todo listo cuando te levantas. Revisa que tus equipos sean compatibles con carga inalámbrica.",
    precio: 79900,
    beneficios: [
      "Tres dispositivos, un solo cargador",
      "Mesa de noche ordenada",
      "Libera enchufes",
      "Buen regalo",
    ],
    incluye: ["1 cargador magnético 3 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/cargador-magnetico-3-en-1.webp",
      "/productos/galeria/cargador-magnetico-3-en-1-1.webp",
    ],
  },
  {
    // Dropi: $39.900
    slug: "smartwatch-c60-ultra-3",
    dropiId: 2001624,
    nombre: "Smartwatch C60 Ultra 3",
    resumen: "Reloj inteligente con pantalla grande para ver la hora y tus notificaciones en la muñeca.",
    descripcion:
      "Reloj de pantalla de 2,19 pulgadas que se conecta al celular por Bluetooth y muestra llamadas, mensajes y notificaciones de redes. Cuenta pasos y registra el pulso como referencia, no como dato médico. Trae 7 correas de distintos colores, estuche protector y carga inalámbrica.",
    precio: 79900,
    beneficios: [
      "Notificaciones del celular en la muñeca",
      "Se conecta por Bluetooth",
      "Pantalla grande y fácil de leer",
      "Diseño deportivo",
    ],
    incluye: ["1 smartwatch C60 Ultra 3"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/smartwatch-c60-ultra-3.webp", "/productos/dropi/2001624-2765cfb136.webp"],
  },
  // Audífonos (sección Tecnología desde el 2026-12-18), agregados el 2026-11-12. Genéricos o de marca propia del fabricante (sin imitaciones de
  // otras marcas), sin variantes. Precios propuestos por Claude y aprobados por el dueño el 2026-11-12.
  {
    // Dropi: $58.000
    slug: "audifonos-inalambricos-xo-ev53",
    dropiId: 2133590,
    nombre: "Audífonos inalámbricos XO EV53",
    resumen: "Audífonos Bluetooth con estuche de carga para tu música y tus llamadas, sin cables.",
    descripcion:
      "Sácalos del estuche y úsalos: se conectan a tu celular por Bluetooth y el estuche los recarga mientras los guardas. Livianos para el día a día, el trabajo y el gimnasio.",
    precio: 99900,
    beneficios: [
      "Conexión Bluetooth, sin cables",
      "Estuche que los guarda y los recarga",
      "Sirven para música y llamadas",
      "Livianos y fáciles de llevar",
    ],
    incluye: ["1 par de audífonos XO EV53", "1 estuche de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/audifonos-inalambricos-xo-ev53.webp",
      "/productos/dropi/2133590-44be789c9f.webp",
    ],
  },
  {
    // Dropi: $22.000
    slug: "audifonos-bluetooth-f9",
    dropiId: 547979,
    nombre: "Audífonos Bluetooth F9",
    resumen: "Audífonos inalámbricos con estuche de carga y almohadillas de varios tamaños.",
    descripcion:
      "Una opción económica para escuchar música y contestar llamadas sin cables. Vienen con su estuche de carga, cable y almohadillas de repuesto para que te queden cómodos.",
    precio: 44900,
    beneficios: [
      "Inalámbricos por Bluetooth",
      "Estuche de carga incluido",
      "Almohadillas de varios tamaños",
      "Buen precio para el día a día",
    ],
    incluye: ["1 par de audífonos F9", "1 estuche de carga", "1 cable de carga", "Almohadillas de repuesto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/audifonos-bluetooth-f9.webp",
      "/productos/dropi/547979-87ca16a482.webp",
    ],
  },
  {
    // Dropi: $19.900
    slug: "audifonos-inalambricos-v02",
    dropiId: 2220832,
    nombre: "Audífonos inalámbricos V02",
    resumen: "Audífonos Bluetooth compactos con control táctil y estuche de carga.",
    descripcion:
      "Pequeños y discretos: los controlas con un toque y se guardan en un estuche que cabe en cualquier bolsillo. Para acompañarte en el bus, en la oficina o mientras entrenas.",
    precio: 39900,
    beneficios: [
      "Conexión Bluetooth",
      "Control táctil",
      "Estuche de carga compacto",
      "Cómodos para usar varias horas",
    ],
    incluye: ["1 par de audífonos V02", "1 estuche de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/audifonos-inalambricos-v02.webp",
      "/productos/galeria/audifonos-inalambricos-v02-1.webp",
    ],
  },
  {
    // Dropi: $24.500
    slug: "audifonos-de-cable-manos-libres-bt860",
    dropiId: 2164905,
    nombre: "Audífonos de cable manos libres BT860",
    resumen: "Audífonos de cable con micrófono y control de volumen: conectas y listo, sin cargar nada.",
    descripcion:
      "Para quienes prefieren lo simple: se conectan a la entrada de audífonos de 3,5 mm y nunca se quedan sin batería. Con micrófono para llamadas y control de volumen en el cable.",
    precio: 44900,
    beneficios: [
      "No necesitan carga",
      "Micrófono para llamadas",
      "Control de volumen en el cable",
      "Almohadillas de repuesto",
    ],
    incluye: ["1 audífonos de cable BT860", "Almohadillas de repuesto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/audifonos-de-cable-manos-libres-bt860.webp", "/productos/dropi/2164905-3402395038.webp"],
  },
  // Secciones Casa, Niños y Mascotas, agregadas el 2026-12-18. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $99.990
    slug: "aspiradora-inteligente-para-hogar-2-en-1",
    dropiId: 2176554,
    nombre: "Aspiradora de mano 2 en 1",
    resumen: "Aspiradora de mano 2 en 1 para la limpieza diaria de tu casa.",
    descripcion:
      "Aspiradora 2 en 1: úsala de pie para el piso (mide 95 cm) o como aspiradora de mano para muebles, cortinas y rincones. Tiene cabezal que gira 180° con luz LED, potencia de 120 W, depósito de 0,5 L y cable de 4,5 m. Funciona a 110 V.",
    precio: 180900,
    beneficios: [
      "De mano, fácil de mover",
      "Para limpiezas rápidas",
      "Uso 2 en 1",
    ],
    incluye: ["1 aspiradora de mano"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/aspiradora-inteligente-para-hogar-2-en-1.webp", "/productos/dropi/2176554-5d02a062f1.webp"],
  },
  {
    // Dropi: $14.000
    slug: "mini-aspiradora-portatil-hogar-y-carro",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1775075,
    nombre: "Mini aspiradora portátil hogar y carro",
    resumen: "Aspiradora de mano pequeña para la casa y el carro.",
    descripcion:
      "Úsala en la silla del carro, el escritorio o los rincones de la casa. Mide 16,2 x 5 x 9,2 cm, así que cabe en la guantera o en un cajón. Es inalámbrica, aspira y sopla, y trae accesorios para rincones.",
    precio: 34900,
    beneficios: [
      "Portátil",
      "Sirve en casa y en el carro",
      "Para rincones y tapicería",
    ],
    incluye: ["1 mini aspiradora portátil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/mini-aspiradora-portatil-hogar-y-carro.webp", "/productos/dropi/1775075-d6a08351d3.webp"],
  },
  {
    // Dropi: $27.000
    slug: "estante-organizador-decorativo-tres-unidades",
    dropiId: 875697,
    nombre: "Estante organizador decorativo x3",
    resumen: "Estantes decorativos para pared con figuras que sostienen la repisa.",
    descripcion:
      "Dale un toque distinto a la pared y úsalos para adornos livianos. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 48900,
    beneficios: [
      "Diseño con figuras decorativas",
      "Aprovecha la pared",
      "Para adornos livianos",
    ],
    incluye: ["Estante decorativo x3, según el proveedor"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/estante-organizador-decorativo-tres-unidades.webp", "/productos/dropi/875697-e3386936cd.webp"],
  },
  {
    // Dropi: $19.000
    slug: "espejo-decorativo-cuadrado-para-hogar",
    dropiId: 2185657,
    nombre: "Espejo decorativo cuadrado para hogar",
    resumen: "Espejo decorativo de cuadros para la pared de tu sala o alcoba.",
    descripcion:
      "Son 10 cuadros de espejo que juntos decoran la pared y reflejan la luz. Ojo con el tamaño: cada cuadro mide 15 x 15 cm. Son de acrílico con adhesivo atrás, se pegan en paredes, puertas o armarios sin taladro.",
    precio: 34900,
    beneficios: [
      "Diseño de cuadros",
      "Decora salas y alcobas",
      "Refleja la luz del espacio",
    ],
    incluye: ["10 cuadros de espejo de 15 x 15 cm"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/espejo-decorativo-cuadrado-para-hogar.webp", "/productos/galeria/espejo-decorativo-cuadrado-para-hogar-1.webp"],
  },
  {
    // Dropi: $63.700
    slug: "camara-de-seguridad-para-el-hogar",
    dropiId: 239068,
    nombre: "Cámara de seguridad para el hogar",
    resumen: "Cámara compacta para vigilar espacios de tu casa.",
    descripcion:
      "Cámara pequeña y redonda que se ubica fácilmente en distintos espacios. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 114900,
    beneficios: [
      "Tamaño compacto",
      "Para espacios del hogar",
      "Diseño discreto",
    ],
    incluye: ["1 cámara de seguridad"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/camara-de-seguridad-para-el-hogar.webp", "/productos/dropi/239068-570295e2f2.webp"],
  },
  {
    // Dropi: $43.900
    slug: "cinta-luz-neon-flex-cinco-metros",
    dropiId: 1833115,
    nombre: "Cinta de luz neón flex 5 metros",
    resumen: "Cinta de luz tipo neón de 5 metros para decorar.",
    descripcion:
      "Cinta flexible para dar luz y color a habitaciones, fiestas o vitrinas. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 79900,
    beneficios: [
      "5 metros de largo",
      "Flexible",
      "Para decorar casa o fiestas",
    ],
    incluye: ["1 cinta de luz neón flex de 5 metros"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/cinta-luz-neon-flex-cinco-metros.webp", "/productos/dropi/1833115-d92a738a48.webp"],
  },
  {
    // Dropi: $54.999
    slug: "zapatero-perchero-organizador-cinco-niveles",
    dropiId: 908734,
    nombre: "Zapatero perchero organizador cinco niveles",
    resumen: "Zapatero de 5 niveles con perchero para la entrada.",
    descripcion:
      "Guarda los zapatos abajo y cuelga bolsos y chaquetas arriba. Mide aprox. 170 x 60 cm (alto x ancho). Estructura metálica negra.",
    precio: 99900,
    beneficios: [
      "5 niveles",
      "Perchero en la parte superior",
      "Todo en un solo mueble",
    ],
    incluye: ["1 zapatero perchero de 5 niveles"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/zapatero-perchero-organizador-cinco-niveles.webp", "/productos/galeria/zapatero-perchero-organizador-cinco-niveles-1.webp"],
  },
  {
    // Dropi: $24.900
    slug: "dispensador-de-jabon-organizador-tres-en-uno",
    dropiId: 2194730,
    nombre: "Dispensador de jabón 3 en 1 organizador",
    resumen: "Dispensador de jabón con espacio para esponja y cepillo.",
    descripcion:
      "Ten el jabón, la esponja y el cepillo juntos al lado del lavaplatos. Mide 19 x 18 x 13 cm y pesa 220 g. En acero inoxidable; el depósito de jabón es de unos 325 ml.",
    precio: 44900,
    beneficios: [
      "3 en 1",
      "Espacio para esponja y cepillo",
      "Ordena el lavaplatos",
    ],
    incluye: ["1 dispensador con organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/dispensador-de-jabon-organizador-tres-en-uno.webp", "/productos/dropi/2194730-562c1960cd.webp"],
  },
  {
    // Dropi: $19.000
    slug: "organizador-de-cajon-para-hogar",
    dropiId: 1895270,
    nombre: "Organizador de cajón para hogar",
    resumen: "Cajón organizador pequeño para útiles y accesorios.",
    descripcion:
      "Guarda en un solo lugar útiles, accesorios y objetos pequeños. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Tamaño pequeño",
      "Para útiles y accesorios",
      "Ayuda a mantener el orden",
    ],
    incluye: ["1 cajón organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/organizador-de-cajon-para-hogar.webp", "/productos/galeria/organizador-de-cajon-para-hogar-1.webp"],
  },
  {
    // Dropi: $60.000
    slug: "organizador-de-zapatos-diez-niveles",
    dropiId: 1763206,
    nombre: "Organizador de zapatos diez niveles",
    resumen: "Zapatero vertical de 10 niveles con cubierta.",
    descripcion:
      "Zapatera vertical de 10 niveles para organizar los zapatos a lo alto y liberar piso en la habitación o la entrada. Mantenerlos juntos y cubiertos los protege del polvo y te deja encontrar el par que buscas sin desordenar. Una solución práctica para espacios pequeños.",
    precio: 108900,
    beneficios: [
      "10 niveles según el proveedor",
      "Con cubierta",
      "Aprovecha el espacio vertical",
    ],
    incluye: ["1 organizador de zapatos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/organizador-de-zapatos-diez-niveles.webp", "/productos/dropi/1763206-02255359b5.webp"],
  },
  {
    // Dropi: $17.000
    slug: "gancho-soporte-organizador-con-ventosas",
    dropiId: 1917200,
    nombre: "Gancho soporte organizador con ventosas",
    resumen: "Soporte con ganchos y ventosas para utensilios.",
    descripcion:
      "Cuelga utensilios de cocina o accesorios en superficies lisas. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Se fija con ventosas",
      "Varios ganchos",
      "Para cocina o baño",
    ],
    incluye: ["1 soporte organizador con ventosas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/gancho-soporte-organizador-con-ventosas.webp", "/productos/dropi/1917200-8c81c6cd85.webp"],
  },
  {
    // Dropi: $16.900
    slug: "protector-y-organizador-de-gorras",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2296808,
    nombre: "Protector y organizador de gorras",
    resumen: "Caja organizadora con tapa para guardar gorras.",
    descripcion:
      "Guarda tus gorras juntas y protegidas del polvo en una caja con ventana. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Caja con tapa",
      "Ventana para ver adentro",
      "Guarda varias gorras",
    ],
    incluye: ["1 caja organizadora de gorras"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/protector-y-organizador-de-gorras.webp", "/productos/galeria/protector-y-organizador-de-gorras-1.webp"],
  },
  {
    // Dropi: $33.000
    slug: "tendedero-organizador-de-ropa",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2383756,
    nombre: "Tendedero organizador de ropa",
    resumen: "Perchero con ruedas y repisas para colgar y organizar ropa.",
    descripcion:
      "Cuelga la ropa arriba y usa las repisas para prendas dobladas o cajas. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 59900,
    beneficios: [
      "Barra para colgar",
      "Repisas en la parte inferior",
      "Con ruedas",
    ],
    incluye: ["1 tendedero organizador de ropa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/tendedero-organizador-de-ropa.webp", "/productos/dropi/2383756-cce3de92b3.webp"],
  },
  {
    // Dropi: $50.000
    slug: "perchero-organizador-de-ropa-doble",
    dropiId: 1985131,
    nombre: "Perchero organizador de ropa doble",
    resumen: "Perchero doble con repisas para organizar tu ropa.",
    descripcion:
      "Cuelga tus prendas y organiza cajas o zapatos en las repisas. Mide 164 cm de alto, 94,5 cm de ancho en la barra y la base 55 x 34,5 cm; las repisas de abajo llegan a 44 cm. Tiene ruedas para moverlo.",
    precio: 90900,
    beneficios: [
      "Perchero doble",
      "Repisas para cajas o zapatos",
      "Ordena la alcoba",
    ],
    incluye: ["1 perchero organizador doble"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/perchero-organizador-de-ropa-doble.webp", "/productos/galeria/perchero-organizador-de-ropa-doble-1.webp"],
  },
  {
    // Dropi: $28.000
    slug: "lampara-led-de-pared-recargable",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1899271,
    nombre: "Lámpara LED de pared recargable",
    resumen: "Lámpara LED de pared recargable con control remoto.",
    descripcion:
      "Aplique LED recargable que alumbra hacia arriba y hacia abajo, perfecto para la alcoba, el pasillo o un rincón de lectura. Se maneja al tacto o con control remoto, con brillo y tono regulables y temporizador. No necesita instalación eléctrica.",
    precio: 50900,
    beneficios: [
      "Recargable",
      "Para pared",
      "Con control remoto, según la foto",
    ],
    incluye: ["1 lámpara LED de pared"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-led-de-pared-recargable.webp", "/productos/dropi/1899271-2505192abf.webp"],
  },
  {
    // Dropi: $16.000
    slug: "lampara-rosa-decorativa-para-hogar",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1891251,
    nombre: "Lámpara de mesa Rose efecto cristal",
    resumen: "Lámpara de mesa efecto cristal con luz de colores.",
    descripcion:
      "Lámpara decorativa tipo cristal que da un ambiente distinto a tu mesa. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Efecto cristal",
      "Luz de colores",
      "Para mesa o alcoba",
    ],
    incluye: ["1 lámpara de mesa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-rosa-decorativa-para-hogar.webp", "/productos/galeria/lampara-rosa-decorativa-para-hogar-1.webp"],
  },
  {
    // Dropi: $30.000
    slug: "lampara-solar-con-panel-exterior",
    // Oculto: el producto ya no aparece en Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 150931,
    nombre: "Lámpara solar con panel para exterior",
    resumen: "Lámpara con panel solar para iluminar exteriores.",
    descripcion:
      "Se carga con la luz del sol y sirve para patios, entradas o jardines. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 54900,
    beneficios: [
      "Carga solar",
      "Panel separado",
      "Para exteriores",
    ],
    incluye: ["1 lámpara con panel solar"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-solar-con-panel-exterior.webp", "/productos/dropi/150931-2c46e20269.webp"],
  },
  {
    // Dropi: $61.200
    slug: "lampara-proyector-astronauta-de-galaxia",
    dropiId: 761646,
    nombre: "Lámpara proyector astronauta de galaxia",
    resumen: "Proyector en forma de astronauta con efecto de galaxia.",
    descripcion:
      "Proyecta un efecto de galaxia en el techo o la pared de la habitación. Mide aprox. 12 x 24 cm. Trae control remoto (usa 2 pilas AAA, no incluidas), cable USB y apagado automático a los 45 o 90 minutos.",
    precio: 110900,
    beneficios: [
      "Efecto de galaxia",
      "Figura de astronauta",
      "Decora la habitación",
    ],
    incluye: ["1 lámpara proyector astronauta"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-proyector-astronauta-de-galaxia.webp", "/productos/galeria/lampara-proyector-astronauta-de-galaxia-1.webp"],
  },
  {
    // Dropi: $60.000
    slug: "humidificador-lampara-antigravedad-con-reloj",
    dropiId: 1777594,
    nombre: "Humidificador lámpara antigravedad con reloj",
    resumen: "Humidificador con efecto de gotas antigravedad, luz y reloj.",
    descripcion:
      "Humidificador, reloj LED y lámpara decorativa en un solo aparato. Su luz crea el efecto de gotas que parecen subir mientras suelta una niebla fría y silenciosa, ideal para la mesa de noche o el escritorio. Tiene apagado automático. Usa agua limpia y cámbiala a diario.",
    precio: 108900,
    beneficios: [
      "Efecto de gotas antigravedad",
      "Con reloj",
      "Con luz",
    ],
    incluye: ["1 humidificador con reloj"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/humidificador-lampara-antigravedad-con-reloj.webp", "/productos/dropi/1777594-73c6068212.webp"],
  },
  {
    // Dropi: $22.500
    slug: "lampara-led-sesenta-cm-recargable",
    dropiId: 2161820,
    nombre: "Lámpara LED 60 cm recargable",
    resumen: "Barra de luz LED recargable de 60 cm.",
    descripcion:
      "Barra de luz LED de 60 cm, recargable, con sensor de movimiento y control remoto. Ofrece luz cálida, fría o tenue para clósets, repisas, pasillos, escaleras o el mesón de la cocina. Se enciende sola al detectar movimiento y no necesita cables a la vista.",
    precio: 40900,
    beneficios: [
      "60 cm de largo",
      "Recargable",
      "Para clósets y repisas",
    ],
    incluye: ["1 lámpara LED de 60 cm"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-led-sesenta-cm-recargable.webp", "/productos/dropi/2161820-552ae0b95d.webp"],
  },
  {
    // Dropi: $39.920
    slug: "guitarra-de-juguete-infantil",
    dropiId: 474983,
    nombre: "Guitarra de juguete infantil",
    resumen: "Guitarra de juguete de colores para jugar a ser músico.",
    descripcion:
      "Guitarra de juguete para cantar, imaginar y jugar. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 49 x 14 x 3 cm. En plástico, desde 3 años.",
    precio: 71900,
    beneficios: [
      "Diseño colorido",
      "Para jugar a la música",
      "Buen detalle para regalar",
    ],
    incluye: ["1 guitarra de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/guitarra-de-juguete-infantil.webp", "/productos/dropi/474983-bf6ec3d307.webp"],
  },
  {
    // Dropi: $10.000
    slug: "mico-bailarin-musical-de-juguete",
    dropiId: 1499066,
    nombre: "Mico bailarín musical de juguete",
    resumen: "Mico de juguete musical y bailarín.",
    descripcion:
      "Un mico con música y movimiento para alegrar el juego. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Con música",
      "Con movimiento",
      "Diseño divertido",
    ],
    incluye: ["1 mico musical de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/mico-bailarin-musical-de-juguete.webp", "/productos/galeria/mico-bailarin-musical-de-juguete-1.webp"],
  },
  {
    // Dropi: $30.500
    slug: "pato-bailarin-musical-con-luces",
    dropiId: 2365512,
    nombre: "Pato bailarín musical con luces",
    resumen: "Pato de juguete con música, baile y luces.",
    descripcion:
      "Un pato que combina música, movimiento y luces. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 54900,
    beneficios: [
      "Con música",
      "Con luces",
      "Con movimiento",
    ],
    incluye: ["1 pato musical de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/pato-bailarin-musical-con-luces.webp", "/productos/dropi/2365512-a51346566b.webp"],
  },
  {
    // Dropi: $31.900
    slug: "elefante-interactivo-musical-de-juguete",
    dropiId: 481134,
    nombre: "Elefante interactivo musical de juguete",
    resumen: "Elefante de juguete interactivo con música.",
    descripcion:
      "Un elefante de colores vivos con música. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 12 cm de alto, 7,5 cm de ancho y 17 cm de largo. Camina, tiene luces y cuerda para guiarlo. Trae las pilas (2 AA). Desde 3 años.",
    precio: 57900,
    beneficios: [
      "Con música",
      "Colores vivos",
      "Juguete interactivo",
    ],
    incluye: ["1 elefante de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/elefante-interactivo-musical-de-juguete.webp", "/productos/galeria/elefante-interactivo-musical-de-juguete-1.webp"],
  },
  {
    // Dropi: $35.920
    slug: "walkie-talkies-de-juguete-infantiles",
    dropiId: 429675,
    nombre: "Walkie talkies de juguete infantiles",
    resumen: "Par de boquitoquis de juguete para jugar en pareja.",
    descripcion:
      "Para jugar a exploradores y agentes con amigos o hermanos. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Cada uno mide 19 x 7 x 3 cm y tiene un alcance aproximado de 30 m al aire libre. Traen las pilas (3 AA cada uno). Desde 3 años.",
    precio: 64900,
    beneficios: [
      "Vienen en par",
      "Para jugar acompañado",
      "Diseño colorido",
    ],
    incluye: ["2 walkie talkies de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/walkie-talkies-de-juguete-infantiles.webp", "/productos/dropi/429675-05f782dd7f.webp"],
  },
  {
    // Dropi: $47.900
    slug: "set-hockey-infantil-con-disco",
    dropiId: 1811704,
    nombre: "Set de hockey infantil con disco",
    resumen: "Set de hockey de juguete con palos y disco.",
    descripcion:
      "Arma un partido en casa, el patio o el parque. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Cada palo mide 66 x 18 cm y el disco 5,5 cm de diámetro. Trae 2 palos y 1 disco. Desde 3 años.",
    precio: 86900,
    beneficios: [
      "Con palos y disco",
      "Juego activo",
      "Para jugar en pareja",
    ],
    incluye: ["1 set de hockey de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/set-hockey-infantil-con-disco.webp", "/productos/dropi/1811704-6512101e8a.webp"],
  },
  {
    // Dropi: $33.500
    slug: "avion-de-juguete-infantil",
    dropiId: 2360071,
    nombre: "Avión de juguete infantil",
    resumen: "Avión de pasajeros de juguete.",
    descripcion:
      "Un avión con luces para imaginar viajes y despegues. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Viene en una caja de aprox. 25 x 15 x 10 cm.",
    precio: 60900,
    beneficios: [
      "Diseño de avión de pasajeros",
      "Estimula la imaginación",
      "Buen detalle para regalar",
    ],
    incluye: ["1 avión de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/avion-de-juguete-infantil.webp", "/productos/galeria/avion-de-juguete-infantil-1.webp"],
  },
  {
    // Dropi: $29.000
    slug: "cubos-apilables-de-madera-didacticos",
    dropiId: 2150482,
    nombre: "Cubos apilables de madera didácticos",
    resumen: "Cubos de madera apilables con números y figuras.",
    descripcion:
      "Para apilar, contar y reconocer formas mientras juegan. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 52900,
    beneficios: [
      "De madera",
      "Con números y figuras",
      "Juego didáctico",
    ],
    incluye: ["1 set de cubos apilables"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/cubos-apilables-de-madera-didacticos.webp", "/productos/dropi/2150482-80bc8e0dcf.webp"],
  },
  {
    // Dropi: $75.900
    slug: "dinosaurio-con-huevo-interactivo",
    dropiId: 1102215,
    nombre: "Dinosaurio con huevo interactivo",
    resumen: "Dinosaurio rex interactivo con huevo.",
    descripcion:
      "Un dinosaurio de colores con su huevo para crear aventuras. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 22,5 x 20,5 x 11 cm. Con un poco de agua echa vapor por la cabeza, tiene luces y sonido, y del huevo sale un mini dinosaurio. Trae las pilas (3 AA). Desde 3 años.",
    precio: 136900,
    beneficios: [
      "Juguete interactivo",
      "Incluye huevo",
      "Colores vivos",
    ],
    incluye: ["1 dinosaurio con huevo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/dinosaurio-con-huevo-interactivo.webp", "/productos/dropi/1102215-e613b566f8.webp"],
  },
  {
    // Dropi: $27.120
    slug: "set-avion-y-carro-de-bomberos",
    dropiId: 415629,
    nombre: "Set de avión y carro de bomberos",
    resumen: "Set de juguete con avión y carros de bomberos.",
    descripcion:
      "Avión y vehículos para inventar rescates y viajes. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. El set mide 35,5 x 26 cm. Tiene piezas pequeñas: desde 3 años.",
    precio: 48900,
    beneficios: [
      "Varios vehículos",
      "Con avión",
      "Para juego de rol",
    ],
    incluye: ["1 set de avión y carros"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/set-avion-y-carro-de-bomberos.webp", "/productos/dropi/415629-4ff4932131.webp"],
  },
  {
    // Dropi: $23.900
    slug: "kit-de-maquillaje-infantil-de-juguete",
    dropiId: 1778141,
    nombre: "Kit de maquillaje infantil de juguete",
    resumen: "Kit de maquillaje de juguete con diseño de unicornio.",
    descripcion:
      "Un kit colorido para jugar al salón de belleza. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 22 x 15 x 3 cm. El maquillaje no es tóxico y sale con agua y jabón. Desde 5 años.",
    precio: 43900,
    beneficios: [
      "Diseño de unicornio",
      "Varios colores",
      "Para juego de rol",
    ],
    incluye: ["1 kit de maquillaje de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/kit-de-maquillaje-infantil-de-juguete.webp", "/productos/dropi/1778141-1309e41849.webp"],
  },
  {
    // Dropi: $38.000
    slug: "hada-voladora-con-luces-de-juguete",
    dropiId: 497152,
    nombre: "Hada voladora con luces de juguete",
    resumen: "Hada voladora de juguete con luces.",
    descripcion:
      "Un hada que vuela y tiene luces para jugar en espacios despejados. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. El hada mide 19,5 cm de alto y 16 cm con las alas abiertas; la caja, 21 x 17 x 6 cm.",
    precio: 68900,
    beneficios: [
      "Vuela",
      "Con luces",
      "Diseño de hada",
    ],
    incluye: ["1 hada voladora de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/hada-voladora-con-luces-de-juguete.webp", "/productos/dropi/497152-734cae8748.webp"],
  },
  {
    // Dropi: $47.900
    slug: "carro-monster-racing-de-juguete",
    dropiId: 1945533,
    nombre: "Carro monster racing de juguete",
    resumen: "Set de 3 carros monster de juguete con llantas grandes.",
    descripcion:
      "Carros todoterreno para carreras en casa o en el patio. Úsalos con supervisión de un adulto y revisa la edad recomendada en el empaque. Son 3 carros (azul, amarillo y naranja) de 12 x 8 x 8 cm cada uno. Funcionan por fricción: se empujan y salen solos, sin pilas. Desde 3 años.",
    precio: 86900,
    beneficios: [
      "Llantas grandes",
      "Estilo monster",
      "Para jugar a las carreras",
    ],
    incluye: ["3 carros monster de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/carro-monster-racing-de-juguete.webp", "/productos/dropi/1945533-49dbd1d0a5.webp"],
  },
  {
    // Dropi: $19.900
    slug: "burbujero-camara-de-juguete",
    dropiId: 1982253,
    nombre: "Burbujero cámara de juguete",
    resumen: "Burbujero con forma de cámara de video.",
    descripcion:
      "Haz burbujas en el parque, el patio o una fiesta. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 24 x 7 x 4 cm. Desde 3 años.",
    precio: 35900,
    beneficios: [
      "Forma de cámara",
      "Para jugar al aire libre",
      "Ideal para fiestas",
    ],
    incluye: ["1 burbujero de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/burbujero-camara-de-juguete.webp", "/productos/dropi/1982253-d9e6bb7905.webp"],
  },
  {
    // Dropi: $12.900
    slug: "telefono-celular-musical-de-juguete",
    dropiId: 1933019,
    nombre: "Teléfono celular musical de juguete",
    resumen: "Teléfono de juguete musical con tapa.",
    descripcion:
      "Un teléfono con música para jugar a hacer llamadas. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 8 x 4,5 x 2 cm cerrado y 14 x 4 x 2 cm abierto. Trae las pilas. Desde 3 años.",
    precio: 34900,
    beneficios: [
      "Con música",
      "Con tapa",
      "Con cordón",
    ],
    incluye: ["1 teléfono de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/telefono-celular-musical-de-juguete.webp", "/productos/dropi/1933019-8aa387f65c.webp"],
  },
  {
    // Dropi: $40.000
    slug: "juego-sensorial-electronico-interactivo",
    dropiId: 468320,
    nombre: "Juego sensorial electrónico interactivo",
    resumen: "Juego electrónico de burbujas para presionar.",
    descripcion:
      "Presiona las burbujas y juega una y otra vez. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 72900,
    beneficios: [
      "Juego electrónico",
      "Burbujas para presionar",
      "Fácil de llevar",
    ],
    incluye: ["1 juego sensorial electrónico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/juego-sensorial-electronico-interactivo.webp", "/productos/dropi/468320-cfdcfb535d.webp"],
  },
  {
    // Dropi: $15.920
    slug: "carro-de-policia-de-juguete",
    dropiId: 419025,
    nombre: "Carro de policía de juguete",
    resumen: "Carro de policía de juguete.",
    descripcion:
      "Una patrulla para inventar persecuciones y rescates. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Mide 7 cm de alto, 8 cm de ancho y 19,5 cm de largo. No usa pilas. Desde 3 años.",
    precio: 34900,
    beneficios: [
      "Diseño de patrulla",
      "Para juego de rol",
      "Buen detalle para regalar",
    ],
    incluye: ["1 carro de policía de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/carro-de-policia-de-juguete.webp", "/productos/dropi/419025-a13ebbd058.webp"],
  },
  {
    // Dropi: $17.900
    slug: "dinosaurio-inflable-de-juguete-infantil",
    dropiId: 539592,
    nombre: "Dinosaurio inflable de juguete infantil",
    resumen: "Dinosaurio inflable para jugar o decorar fiestas.",
    descripcion:
      "Ínflalo para jugar o ambientar una fiesta de dinosaurios. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Inflado mide 72 x 28 cm. En vinilo PVC. Desde 3 años.",
    precio: 34900,
    beneficios: [
      "Inflable",
      "Para fiestas temáticas",
      "Se guarda desinflado",
    ],
    incluye: ["1 dinosaurio inflable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/dinosaurio-inflable-de-juguete-infantil.webp", "/productos/dropi/539592-7b93e6d638.webp"],
  },
  {
    // Dropi: $60.000
    slug: "kit-cepillo-y-secador-de-juguete",
    dropiId: 1919226,
    nombre: "Kit de cepillo y secador de juguete",
    resumen: "Kit de peluquería de juguete con secador y cepillo.",
    descripcion:
      "Para jugar al salón de belleza con secador, cepillo y accesorios. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 108900,
    beneficios: [
      "Con secador de juguete",
      "Con cepillo",
      "Para juego de rol",
    ],
    incluye: ["1 kit de peluquería de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/kit-cepillo-y-secador-de-juguete.webp", "/productos/galeria/kit-cepillo-y-secador-de-juguete-1.webp"],
  },
  {
    // Dropi: $76.900
    slug: "caja-registradora-infantil-de-juguete",
    dropiId: 2355374,
    nombre: "Caja registradora infantil de juguete",
    resumen: "Caja registradora de juguete para jugar a la tienda.",
    descripcion:
      "Para jugar a comprar, vender y practicar los números. Úsalo con supervisión de un adulto y revisa la edad recomendada en el empaque. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 138900,
    beneficios: [
      "Para jugar a la tienda",
      "Con teclado numérico",
      "Para juego de rol",
    ],
    incluye: ["1 caja registradora de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/caja-registradora-infantil-de-juguete.webp", "/productos/dropi/2355374-37de3a867f.webp"],
  },
  {
    // Dropi: $26.000
    slug: "set-tijeras-para-mascotas",
    dropiId: 2165025,
    nombre: "Set de tijeras para mascotas",
    resumen: "Set de tijeras para el arreglo del pelo de tu mascota.",
    descripcion:
      "Set CH01 para arreglar el pelo de perros y gatos en casa: tijera de corte recto, tijera de entresacar, peine metálico y estuche. Las cuchillas de acero inoxidable hacen cortes precisos. Trabaja con el pelo seco y desenredado, y con calma alrededor de orejas y patas.",
    precio: 46900,
    beneficios: [
      "Varias tijeras",
      "Para arreglar el pelo",
      "Con estuche, según la foto",
    ],
    incluye: ["1 set de tijeras para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/set-tijeras-para-mascotas.webp", "/productos/dropi/2165025-dd986dcaad.webp"],
  },
  {
    // Dropi: $21.000
    slug: "pala-recogedora-de-desechos-mascotas",
    dropiId: 1904405,
    nombre: "Pala recogedora de desechos para mascotas",
    resumen: "Pala para recoger los desechos de tu mascota.",
    descripcion:
      "Recoge los desechos en el paseo o en el patio sin tocarlos ni agacharte de más. Es liviana, resistente y se lava con agua, así que sirve a diario en la casa y el parque. Combínala con bolsas para botar todo de forma higiénica.",
    precio: 37900,
    beneficios: [
      "De mano",
      "Para los paseos",
      "Evita el contacto directo",
    ],
    incluye: ["1 pala recogedora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pala-recogedora-de-desechos-mascotas.webp", "/productos/dropi/1904405-ebd5fcf3a8.webp"],
  },
  {
    // Dropi: $7.990
    slug: "cepillo-de-vapor-quita-pelos-para-mascotas",
    dropiId: 1545665,
    nombre: "Cepillo de vapor quita pelos mascotas",
    resumen: "Cepillo de vapor 3 en 1 para el pelo de tu mascota.",
    descripcion:
      "Humedece el pelo mientras cepillas y retira el pelo suelto. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "3 en 1",
      "Con vapor",
      "Retira pelo suelto",
    ],
    incluye: ["1 cepillo de vapor"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-de-vapor-quita-pelos-para-mascotas.webp", "/productos/dropi/1545665-8360074fd5.webp"],
  },
  {
    // Dropi: $50.000
    slug: "cortaunas-electrico-con-lima-para-mascotas",
    dropiId: 989965,
    nombre: "Cortaúñas eléctrico con lima para mascotas",
    resumen: "Cortaúñas eléctrico con lima para mascotas.",
    descripcion:
      "Lima eléctrica recargable con dos velocidades (5.000 y 7.000 rpm) para acortar y suavizar las uñas de tu mascota en casa. El protector transparente cuida la piel y la luz LED muestra por dónde vas. Avanza de a poco y deja que se acostumbre al sonido.",
    precio: 90900,
    beneficios: [
      "Eléctrico",
      "Con lima",
      "Para uso en casa",
    ],
    incluye: ["1 cortaúñas eléctrico con lima"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cortaunas-electrico-con-lima-para-mascotas.webp", "/productos/dropi/989965-303eafbbc8.webp"],
  },
  {
    // Dropi: $43.000
    slug: "bebedero-comedero-para-mascota-cuatro-en-uno",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 834266,
    nombre: "Bebedero comedero para mascota 4 en 1",
    resumen: "Botella 4 en 1 con agua y comida para el paseo.",
    descripcion:
      "Lleva el agua y la comida de tu mascota en un solo accesorio. La botella guarda 500 ml de agua; trae tazón, pala y un rollo de 15 bolsas para recoger, y un botón que bloquea el agua para que no se derrame.",
    precio: 77900,
    beneficios: [
      "4 en 1",
      "Para agua y comida",
      "Para paseos y viajes",
    ],
    incluye: ["1 bebedero comedero 4 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/bebedero-comedero-para-mascota-cuatro-en-uno.webp", "/productos/galeria/bebedero-comedero-para-mascota-cuatro-en-uno-1.webp"],
  },
  {
    // Dropi: $11.400
    slug: "cepillo-removedor-de-pelo-para-mascotas",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 417754,
    nombre: "Cepillo removedor de pelo para mascotas",
    resumen: "Cepillo para retirar el pelo suelto de tu mascota.",
    descripcion:
      "Cepilla a tu perro o gato, retira el pelo suelto y presiona el botón para expulsarlo del cepillo. Las púas de acero inoxidable llegan al pelo profundo sin lastimar la piel y el mango es cómodo. Mide 19,5 x 8,4 x 6,6 cm. Menos pelo en sofás, ropa y pisos.",
    precio: 34900,
    beneficios: [
      "Para perros y gatos",
      "Retira pelo suelto",
      "Con mango",
    ],
    incluye: ["1 cepillo para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-removedor-de-pelo-para-mascotas.webp", "/productos/dropi/417754-37ecccc862.webp"],
  },
  {
    // Dropi: $12.000
    slug: "pulidor-de-unas-para-mascotas",
    dropiId: 227218,
    nombre: "Pulidor de uñas para mascotas",
    resumen: "Pulidor para limar las uñas de tu mascota.",
    descripcion:
      "Lima poco a poco las uñas de tu perro o gato y evita los cortes bruscos del cortaúñas tradicional. Empieza con sesiones cortas para que se acostumbre al sonido y la vibración, y lima en pequeños toques sin presionar. Deja bordes lisos que no rayan pisos ni muebles.",
    precio: 34900,
    beneficios: [
      "Para perros y gatos",
      "Lima las uñas",
      "Para uso en casa",
    ],
    incluye: ["1 pulidor de uñas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pulidor-de-unas-para-mascotas.webp", "/productos/galeria/pulidor-de-unas-para-mascotas-1.webp"],
  },
  {
    // Dropi: $10.000
    slug: "cepillo-autolimpiante-para-mascotas",
    dropiId: 2287164,
    nombre: "Cepillo autolimpiante para mascotas",
    resumen: "Cepillo con botón para soltar el pelo acumulado.",
    descripcion:
      "Cepilla a tu mascota y presiona el botón para retirar el pelo. Viene en una caja de aprox. 20 x 11 x 6 cm.",
    precio: 34900,
    beneficios: [
      "Autolimpiante",
      "Con botón",
      "Retira pelo suelto",
    ],
    incluye: ["1 cepillo autolimpiante"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-autolimpiante-para-mascotas.webp", "/productos/galeria/cepillo-autolimpiante-para-mascotas-1.webp"],
  },
  {
    // Dropi: $50.000
    slug: "dispensador-de-agua-para-mascotas",
    dropiId: 1863009,
    nombre: "Dispensador de agua para mascotas",
    resumen: "Dispensador de agua con tanque y plato.",
    descripcion:
      "Bebedero automático de 2 litros: el tanque va surtiendo el plato a medida que tu perro o gato toma agua. La base antideslizante le da estabilidad y evita regueros. Práctico para los días en que pasas varias horas fuera. Lávalo y cambia el agua con frecuencia.",
    precio: 90900,
    beneficios: [
      "Con tanque",
      "Plato incorporado",
      "Para perros y gatos",
    ],
    incluye: ["1 dispensador de agua"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/dispensador-de-agua-para-mascotas.webp", "/productos/dropi/1863009-d46e5b14b0.webp"],
  },
  {
    // Dropi: $6.000
    slug: "juguete-de-entretenimiento-para-mascota",
    dropiId: 2220837,
    nombre: "Juguete de entretenimiento para mascota",
    resumen: "Pelota con cuerda para jugar con tu mascota.",
    descripcion:
      "Lánzala, escóndela o jálala de la cuerda para jugar juntos y gastar energía dentro o fuera de la casa. El juego diario ayuda a que tu mascota se aburra menos y deje en paz zapatos y muebles. Supervisa siempre y cámbialo cuando tenga partes sueltas.",
    precio: 34900,
    beneficios: [
      "Pelota con cuerda",
      "Para lanzar y jalar",
      "Para perros y gatos",
    ],
    incluye: ["1 pelota con cuerda"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/juguete-de-entretenimiento-para-mascota.webp", "/productos/dropi/2220837-db8d625602.webp"],
  },
  {
    // Dropi: $21.000
    slug: "pajaro-interactivo-con-sonido-mascotas",
    dropiId: 1895864,
    nombre: "Pájaro interactivo con sonido para mascotas",
    resumen: "Pájaro de juguete con sonido para tu mascota.",
    descripcion:
      "Un pájaro de juguete con sonido que despierta el instinto de caza de tu gato o la curiosidad de tu perro. Es un buen plan para los ratos en que se queda solo contigo en casa: déjalo en el piso y míralo perseguirlo. Úsalo con supervisión.",
    precio: 37900,
    beneficios: [
      "Con sonido",
      "Forma de pájaro",
      "Juguete interactivo",
    ],
    incluye: ["1 pájaro interactivo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pajaro-interactivo-con-sonido-mascotas.webp", "/productos/dropi/1895864-cf24884973.webp"],
  },
  {
    // Dropi: $88.000
    slug: "maleta-transportadora-para-mascotas",
    dropiId: 597078,
    nombre: "Maleta transportadora para mascotas",
    resumen: "Morral para llevar a tu mascota pequeña.",
    descripcion:
      "Lleva a tu gato o perro pequeño en paseos y visitas al veterinario. Mide 40 x 30 cm, para mascotas pequeñas.",
    precio: 158900,
    beneficios: [
      "Tipo morral",
      "Con malla",
      "Para mascotas pequeñas",
    ],
    incluye: ["1 maleta para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/maleta-transportadora-para-mascotas.webp", "/productos/dropi/597078-05053620a9.webp"],
  },
  {
    // Dropi: $28.800
    slug: "secador-portatil-para-mascotas",
    dropiId: 2190816,
    nombre: "Secador portátil para mascotas",
    resumen: "Secador con cepillo para el pelo de tu mascota.",
    descripcion:
      "Seca y cepilla a tu mascota al mismo tiempo después del baño. El aire llega al pelo mientras el cepillo desenreda y retira lo suelto. Mantenlo en movimiento y a cierta distancia para no calentar la piel.",
    precio: 51900,
    beneficios: [
      "Secador con cepillo",
      "Para después del baño",
      "De mano",
    ],
    incluye: ["1 secador para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/secador-portatil-para-mascotas.webp", "/productos/dropi/2190816-cad671274a.webp"],
  },
  {
    // Dropi: $12.900
    slug: "gorra-con-visera-para-mascotas",
    dropiId: 446767,
    nombre: "Gorra con visera para mascotas",
    resumen: "Gorra con visera para los paseos de tu mascota.",
    descripcion:
      "Gorra hecha por manos colombianas que da sombra a los ojos de tu perro en los paseos y lo deja listo para la foto. Se ajusta a distintos tamaños y razas y se lava con facilidad. Déjasela puesta por ratos cortos al principio para que se acostumbre.",
    precio: 34900,
    beneficios: [
      "Con visera",
      "Para los paseos",
      "Diseño divertido",
    ],
    incluye: ["1 gorra para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/gorra-con-visera-para-mascotas.webp", "/productos/dropi/446767-5e7e787331.webp"],
  },
  {
    // Dropi: $37.900
    slug: "cama-de-algodon-tejida-para-gatos",
    dropiId: 1524455,
    nombre: "Cama de algodón tejida para gatos",
    resumen: "Cama tejida en algodón con orejitas de gato.",
    descripcion:
      "Cama redonda tejida en algodón para que tu gato se enrosque, duerma o se esconda. Su textura suave invita a amasar y descansar, y combina con la sala o la habitación. Ponla en un rincón tranquilo, lejos de corrientes de aire, con su cobija favorita.",
    precio: 68900,
    beneficios: [
      "Tejida en algodón",
      "Diseño con orejas",
      "Forma redonda",
    ],
    incluye: ["1 cama para gatos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cama-de-algodon-tejida-para-gatos.webp", "/productos/dropi/1524455-8ac7cb1973.webp"],
  },
  {
    // Dropi: $38.600
    slug: "cama-antiestres-sesenta-cm-rosa",
    dropiId: 2316599,
    nombre: "Cama antiestrés 60 cm rosa",
    resumen: "Cama peluda de 60 cm en color rosa.",
    descripcion:
      "Cama tipo nido de 60 cm en peluche rosa, acolchada y con bordes elevados para que perros pequeños y gatos se sientan abrigados. Es lavable, suave al tacto y fácil de mover por la casa. Ubícala en un lugar tranquilo para que la adopte rápido.",
    precio: 69900,
    beneficios: [
      "60 cm",
      "Textura peluda",
      "Para perros pequeños y gatos",
    ],
    incluye: ["1 cama para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cama-antiestres-sesenta-cm-rosa.webp", "/productos/dropi/2316599-c7f7c09419.webp"],
  },
  {
    // Dropi: $18.000
    slug: "plato-comedero-antiansiedad-mascotas",
    dropiId: 473437,
    nombre: "Plato comedero antiansiedad para mascotas",
    resumen: "Plato con relieves para que tu mascota coma más despacio.",
    descripcion:
      "Los relieves del plato hacen que tu mascota coma con más calma. Si necesitas confirmar medidas, color o contenido, escríbenos por WhatsApp antes de pedir.",
    precio: 34900,
    beneficios: [
      "Con relieves",
      "Para comer más despacio",
      "Para perros y gatos",
    ],
    incluye: ["1 plato comedero"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/plato-comedero-antiansiedad-mascotas.webp", "/productos/dropi/473437-5ca14c2502.webp"],
  },
  {
    // Dropi: $43.000
    slug: "fuente-de-agua-para-gatos",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2351984,
    nombre: "Fuente de agua para gatos",
    resumen: "Fuente de agua en movimiento para tu gato.",
    descripcion:
      "Mantiene el agua en movimiento e invita a tu gato a beber más durante el día. Tiene surtidor en la parte superior y depósito transparente para ver el nivel de agua. Lávala antes del primer uso, llénala con agua limpia y límpiala con frecuencia.",
    precio: 77900,
    beneficios: [
      "Agua en movimiento",
      "Depósito transparente",
      "Para uso en casa",
    ],
    incluye: ["1 fuente de agua"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/fuente-de-agua-para-gatos.webp", "/productos/dropi/2351984-ee8a1d34bb.webp"],
  },
  {
    // Dropi: $40.000
    slug: "rompecabezas-comedero-para-perros-y-gatos",
    dropiId: 262545,
    nombre: "Rompecabezas comedero para perros y gatos",
    resumen: "Juguete que suelta comida mientras tu mascota juega.",
    descripcion:
      "Pon croquetas o premios adentro y deja que tu mascota los saque jugando. Mide 16,4 cm de diámetro y 11,2 cm de alto; pesa 260 g.",
    precio: 72900,
    beneficios: [
      "Para croquetas o premios",
      "Entretiene a tu mascota",
      "Para perros y gatos",
    ],
    incluye: ["1 juguete comedero"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/rompecabezas-comedero-para-perros-y-gatos.webp", "/productos/dropi/262545-eb7d3a865f.webp"],
  },
  {
    // Dropi: $25.000
    slug: "juguete-rascador-con-pelota-para-gato",
    dropiId: 1953983,
    nombre: "Juguete rascador con pelota para gato",
    resumen: "Rascador circular con pelota para tu gato.",
    descripcion:
      "Combo 2 en 1: un rascador circular con pelota adentro y un juguete con pelota y cuerda para que persiga y cace. El rascador mide 21 cm de diámetro y 11 cm de alto; la pieza pequeña, 11 x 10 cm. Son de cartón.",
    precio: 45900,
    beneficios: [
      "Rascador y juego",
      "Con pelota",
      "Forma circular",
    ],
    incluye: ["1 rascador circular con pelota", "1 juguete con pelota y cuerda"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/juguete-rascador-con-pelota-para-gato.webp", "/productos/galeria/juguete-rascador-con-pelota-para-gato-1.webp"],
  },
  // Ampliación a 30 productos por sección y sección Perfumes, 2026-12-18. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $12.000
    slug: "prensa-para-hamburguesas-en-aluminio",
    dropiId: 170239,
    nombre: "Prensa para hamburguesas en aluminio",
    resumen: "Forma hamburguesas parejas y rellenas en segundos.",
    descripcion:
      "Molde de aluminio con mango de madera para dar a la carne la misma forma y grosor cada vez. La base acanalada ayuda a que la mezcla no se pegue y también permite preparar hamburguesas rellenas. Se lava a mano en un momento.",
    precio: 34900,
    beneficios: [
      "Hamburguesas del mismo tamaño",
      "Mango de madera cómodo",
      "Sirve para hamburguesas rellenas",
      "Fácil de lavar a mano",
    ],
    incluye: ["1 prensa para hamburguesas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/prensa-para-hamburguesas-en-aluminio.webp", "/productos/dropi/170239-2c6965ab0a.webp"],
  },
  {
    // Dropi: $51.000
    slug: "canasta-de-frutas-de-2-niveles",
    dropiId: 1163675,
    nombre: "Canasta de frutas de 2 niveles",
    resumen: "Frutas y verduras a la vista, ordenadas y bien ventiladas.",
    descripcion:
      "Frutero de dos niveles en acero al carbono con acabado resistente al agua y al óxido. Su diseño de alambre abierto deja circular el aire entre las frutas, y se puede separar en dos canastas independientes para usarlas donde las necesites.",
    precio: 91900,
    beneficios: [
      "Dos niveles que ahorran mesón",
      "Alambre abierto para mejor ventilación",
      "Se separa en 2 canastas",
      "Acero con recubrimiento antióxido",
    ],
    incluye: ["1 canasta de 2 niveles"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/canasta-de-frutas-de-2-niveles.webp", "/productos/dropi/1163675-8102335eec.webp"],
  },
  {
    // Dropi: $27.500
    slug: "centrifugador-de-verduras-con-manivela",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 1577881,
    nombre: "Centrifugador de verduras con manivela",
    resumen: "Lava y seca lechugas y verduras girando la manivela.",
    descripcion:
      "Pon las hojas en la canastilla, gira la manivela y la fuerza centrífuga saca el exceso de agua. Está hecho en polipropileno de grado alimenticio, mide 22 x 20 x 15,5 cm y el escurridor se desmonta para lavarlo. También es apto para lavavajillas.",
    precio: 49900,
    beneficios: [
      "Verduras secas en segundos",
      "Escurridor desmontable",
      "Polipropileno de grado alimenticio",
      "Apto para lavavajillas",
    ],
    incluye: ["1 centrifugador con escurridor y tapa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/centrifugador-de-verduras-con-manivela.webp", "/productos/dropi/1577881-395c3f1ce5.webp"],
  },
  {
    // Dropi: $39.900
    slug: "picador-y-rallador-multifuncional-de-22-piezas",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1624928,
    nombre: "Picador y rallador multifuncional de 22 piezas",
    resumen: "Corta en cubos, rodajas o tiras y ralla con un solo equipo.",
    descripcion:
      "Set de 22 piezas para cortar en cubos, sextos y rodajas finas o gruesas. Trae 3 tipos de ralladores, 2 rebanadoras, pelador, separador de yemas y colador. La cuchilla es de acero inoxidable, el área de corte es de 7 x 7 cm y el recipiente tiene asas engomadas para moverlo con facilidad.",
    precio: 71900,
    beneficios: [
      "22 piezas en un solo set",
      "Corta cubos, sextos y rodajas",
      "Recipiente con asas engomadas",
      "Cuchillas de acero inoxidable",
    ],
    incluye: ["1 picador con recipiente y accesorios (22 piezas en total)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/picador-y-rallador-multifuncional-de-22-piezas.webp", "/productos/dropi/1624928-eae590e067.webp"],
  },
  {
    // Dropi: $35.000
    slug: "sarten-antiadherente-3-en-1",
    dropiId: 1719105,
    nombre: "Sartén antiadherente 3 en 1",
    resumen: "Prepara el huevo, la arepa y la proteína al mismo tiempo.",
    descripcion:
      "Sartén con tres secciones separadas para cocinar tres alimentos distintos sin que se mezclen y ensuciando una sola pieza. Es liviana, tiene mango de madera y funciona en estufas de gas y eléctricas. Muy práctica para desayunos completos.",
    precio: 63900,
    beneficios: [
      "Tres preparaciones a la vez",
      "Superficie antiadherente",
      "Mango de madera",
      "Para estufa de gas o eléctrica",
    ],
    incluye: ["1 sartén de 3 secciones"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/sarten-antiadherente-3-en-1.webp", "/productos/dropi/1719105-171701386d.webp"],
  },
  {
    // Dropi: $13.000
    slug: "tapete-escurridor-de-silicona-para-lavaplatos",
    dropiId: 1736235,
    nombre: "Tapete escurridor de silicona para lavaplatos",
    resumen: "Evita charcos alrededor de la llave del lavaplatos.",
    descripcion:
      "Se ajusta alrededor del grifo y recoge las salpicaduras para que el mesón se mantenga seco. Es antideslizante, resistente al calor y también sirve para apoyar el jabón, la esponja o los cepillos. Mide aproximadamente 37 x 14 cm.",
    precio: 34900,
    beneficios: [
      "Mantiene seco el mesón",
      "Se ajusta alrededor del grifo",
      "Antideslizante",
      "Se enjuaga y queda listo",
    ],
    incluye: ["1 tapete escurridor de silicona"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/tapete-escurridor-de-silicona-para-lavaplatos.webp", "/productos/galeria/tapete-escurridor-de-silicona-para-lavaplatos-1.webp"],
  },
  {
    // Dropi: $13.000
    slug: "organizador-de-huevos-para-nevera-de-2-niveles",
    dropiId: 1737664,
    nombre: "Organizador de huevos para nevera de 2 niveles",
    resumen: "Guarda hasta 14 huevos y salen rodando uno por uno.",
    descripcion:
      "Organizador inclinado de dos pisos: al sacar un huevo, los demás ruedan hacia adelante y siempre usas primero los que llevan más tiempo. Está hecho en polipropileno libre de BPA, mide 8,7 x 11,5 x 36 cm y no necesita armado.",
    precio: 34900,
    beneficios: [
      "Espacio para 12 a 14 huevos",
      "Los huevos avanzan solos",
      "Ocupa poco en la nevera",
      "Libre de BPA",
    ],
    incluye: ["1 organizador de huevos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/organizador-de-huevos-para-nevera-de-2-niveles.webp", "/productos/dropi/1737664-e746d42792.webp"],
  },
  {
    // Dropi: $16.000
    slug: "organizador-giratorio-de-cocina-de-3-niveles",
    dropiId: 1831681,
    nombre: "Organizador giratorio de cocina de 3 niveles",
    resumen: "Gira y encuentra especias, salsas y enlatados sin desordenar.",
    descripcion:
      "Organizador de tres niveles con giro de 360° para tener especias, salsas, enlatados o frutas siempre a la mano. Mide 35 cm de alto por 25 cm de diámetro, con 14 cm entre cada nivel. Funciona en la alacena, la nevera o el mesón.",
    precio: 34900,
    beneficios: [
      "Giro de 360°",
      "Tres niveles de almacenamiento",
      "14 cm libres entre niveles",
      "Para alacena, nevera o mesón",
    ],
    incluye: ["1 organizador giratorio"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/organizador-giratorio-de-cocina-de-3-niveles.webp", "/productos/dropi/1831681-b5fce3b8b1.webp"],
  },
  {
    // Dropi: $71.999
    slug: "exprimidor-de-naranja-manual-en-acero-inoxidable",
    dropiId: 1912532,
    nombre: "Exprimidor de naranja manual en acero inoxidable",
    resumen: "Jugo natural con palanca, sin cables y con poco esfuerzo.",
    descripcion:
      "Exprimidor de palanca en acero inoxidable que extrae el jugo de naranjas y otros cítricos con un solo movimiento. El colador integrado separa pulpa y semillas. Es resistente, no guarda olores y sirve para la casa o un negocio pequeño.",
    precio: 129900,
    beneficios: [
      "Mecanismo de palanca",
      "Colador integrado",
      "Acero inoxidable",
      "No necesita electricidad",
    ],
    incluye: ["1 exprimidor de naranja con colador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/exprimidor-de-naranja-manual-en-acero-inoxidable.webp", "/productos/dropi/1912532-c144caee56.webp"],
  },
  {
    // Dropi: $34.000
    slug: "protectores-para-ollas-y-sartenes-x12",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1951714,
    nombre: "Protectores para ollas y sartenes x12",
    resumen: "Guarda tus ollas apiladas sin que se rayen.",
    descripcion:
      "Set de 12 separadores de tela gruesa en varios tamaños para poner entre sartenes, ollas o refractarias al apilarlas. Cuidan el antiadherente de rayones y evitan el ruido al guardar.",
    precio: 61900,
    beneficios: [
      "12 piezas de varios tamaños",
      "Cuidan el antiadherente",
      "También protegen refractarias",
      "Se guardan planos",
    ],
    incluye: ["12 protectores para ollas y sartenes"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/protectores-para-ollas-y-sartenes-x12.webp", "/productos/galeria/protectores-para-ollas-y-sartenes-x12-1.webp"],
  },
  {
    // Dropi: $53.000
    slug: "set-de-cuchillos-efecto-marmol-con-tabla-de-7-piezas",
    dropiId: 2039871,
    nombre: "Set de cuchillos efecto mármol con tabla de 7 piezas",
    resumen: "Cuchillos, pelador, tabla y base en un mismo set.",
    descripcion:
      "Set de 7 piezas con cuchillos de recubrimiento antiadherente efecto mármol: los alimentos no se pegan a la hoja y se limpian fácil. Incluye tabla para picar, pelador y base organizadora. Elige entre beige, rosado o morado.",
    precio: 95900,
    beneficios: [
      "7 piezas en un solo set",
      "Recubrimiento antiadherente",
      "Incluye tabla y pelador",
      "Base para guardar todo",
    ],
    incluye: ["Set de 7 piezas con tabla, pelador y base organizadora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    variantes: {
      etiqueta: "Color",
      opciones: [
        { id: "beige", nombre: "Beige" },
        { id: "rosado", nombre: "Rosado" },
        { id: "morado", nombre: "Morado" },
      ],
    },
    imagenes: ["/productos/set-de-cuchillos-efecto-marmol-con-tabla-de-7-piezas.webp", "/productos/dropi/2039871-532cdcccc7.webp"],
  },
  {
    // Dropi: $30.000
    slug: "grifo-flexible-de-cocina-con-doble-llave",
    dropiId: 2090939,
    nombre: "Grifo flexible de cocina con doble llave",
    resumen: "Dirige el chorro a cada rincón del lavaplatos.",
    descripcion:
      "Grifería de doble llave con cuello flexible y giratorio que mantiene la posición en que lo dejas. Facilita lavar ollas grandes, frutas y las esquinas del lavaplatos. Tiene acabado cromado y aireador integrado que ayuda a reducir el consumo de agua.",
    precio: 54900,
    beneficios: [
      "Cuello flexible y giratorio",
      "Aireador integrado",
      "Acabado cromado",
      "Instalación estándar",
    ],
    incluye: ["1 grifo de cocina de doble llave con cuello flexible"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/grifo-flexible-de-cocina-con-doble-llave.webp", "/productos/dropi/2090939-4c6d438724.webp"],
  },
  {
    // Dropi: $46.000
    slug: "picatodo-electrico-de-1-5-litros",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2103698,
    nombre: "Picatodo eléctrico de 1,5 litros",
    resumen: "Pica carne, verduras y frutas en segundos.",
    descripcion:
      "Procesador de 1,5 litros con motor de hasta 300 W y 4 cuchillas de acero inoxidable. Sirve para salsas, guisos, purés y carne molida: según el proveedor, pica 300 g de carne en unos 20 segundos. El vaso transparente te deja ver el punto exacto.",
    precio: 82900,
    beneficios: [
      "Capacidad de 1,5 litros",
      "4 cuchillas de acero inoxidable",
      "Vaso transparente",
      "Para carne, verduras y frutas",
    ],
    incluye: ["1 picatodo eléctrico con vaso y cuchillas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/picatodo-electrico-de-1-5-litros.webp", "/productos/galeria/picatodo-electrico-de-1-5-litros-1.webp"],
  },
  {
    // Dropi: $18.500
    slug: "set-de-aceiteros-y-especieros-en-vidrio-x4",
    dropiId: 2104638,
    nombre: "Set de aceiteros y especieros en vidrio x4",
    resumen: "Aceite, vinagre, sal y especias en una sola base.",
    descripcion:
      "Juego de vidrio con dos botellas dispensadoras para aceite, vinagre o salsas y dos frascos para especias, todo en su base. El vidrio transparente permite ver cuánto queda y el pico ayuda a servir sin derrames. El set mide aproximadamente 12 cm de ancho por 24 cm de alto.",
    precio: 34900,
    beneficios: [
      "4 recipientes de vidrio",
      "Pico dispensador",
      "Base con agarradera",
      "Todo a la vista en la mesa",
    ],
    incluye: ["2 botellas dispensadoras", "2 frascos para especias", "1 base"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/set-de-aceiteros-y-especieros-en-vidrio-x4.webp", "/productos/dropi/2104638-4b871a14e0.webp"],
  },
  {
    // Dropi: $23.000
    slug: "exprimidor-manual-de-frutas-en-aluminio",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2167737,
    nombre: "Exprimidor manual de frutas en aluminio",
    resumen: "Presiona la palanca y sirve el jugo directo al vaso.",
    descripcion:
      "Exprimidor de mano en aluminio para naranja, limón, mandarina y otras frutas. Corta la fruta, ponla en el vaso, cierra la palanca y el jugo sale por el pico. No usa electricidad y se enjuaga en segundos.",
    precio: 41900,
    beneficios: [
      "Jugo directo al vaso",
      "Cuerpo de aluminio",
      "Sin cables ni pilas",
      "Se lava fácil",
    ],
    incluye: ["1 exprimidor manual"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/exprimidor-manual-de-frutas-en-aluminio.webp", "/productos/dropi/2167737-b1fea6a27b.webp"],
  },
  {
    // Dropi: $112.000
    slug: "platero-organizador-sobre-lavaplatos-de-85-cm",
    dropiId: 2199387,
    nombre: "Platero organizador sobre lavaplatos de 85 cm",
    resumen: "Seca y guarda la loza encima del lavaplatos.",
    descripcion:
      "Escurridor con gabinete en acero esmaltado que se ubica sobre el lavaplatos para aprovechar el espacio vertical: el agua cae directo a la poceta. Tiene escurridor de cubiertos removible, accesorios ajustables y bases antideslizantes. Incluye instrucciones de armado.",
    precio: 201900,
    beneficios: [
      "Aprovecha el espacio vertical",
      "El agua cae al lavaplatos",
      "Acero con acabado horneado",
      "Accesorios removibles",
    ],
    incluye: ["1 platero de 85 cm con accesorios e instrucciones"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/platero-organizador-sobre-lavaplatos-de-85-cm.webp", "/productos/dropi/2199387-bb9435a567.webp"],
  },
  {
    // Dropi: $12.000
    slug: "set-de-cuchillos-de-colores-de-6-piezas",
    dropiId: 2219677,
    nombre: "Set de cuchillos de colores de 6 piezas",
    resumen: "Lo básico para picar, pelar y cortar en cada color.",
    descripcion:
      "Juego de seis piezas para la cocina de todos los días: cuatro cuchillos de distintos tamaños, tijeras y pelador. Cada pieza tiene un color diferente para identificarla rápido.",
    precio: 34900,
    beneficios: [
      "6 piezas para uso diario",
      "Incluye tijeras y pelador",
      "Colores fáciles de identificar",
      "Buen regalo para casa nueva",
    ],
    incluye: ["4 cuchillos", "1 tijera", "1 pelador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/set-de-cuchillos-de-colores-de-6-piezas.webp", "/productos/dropi/2219677-0198b0ebeb.webp"],
  },
  {
    // Dropi: $19.400
    slug: "organizador-de-utensilios-en-acero-inoxidable-304",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2287087,
    nombre: "Organizador de utensilios en acero inoxidable 304",
    resumen: "Cucharones, espátulas y palos siempre a la mano.",
    descripcion:
      "Organizador vertical en acero inoxidable 304 que aguanta calor y humedad sin oxidarse ni tomar olores. Guarda cucharones, espátulas, pinzas y cucharas de palo en un solo lugar, sin cajones revueltos.",
    precio: 35900,
    beneficios: [
      "Acero inoxidable 304",
      "Diseño vertical que ahorra espacio",
      "No toma olores",
      "Se lava fácil",
    ],
    incluye: ["1 organizador de utensilios"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/organizador-de-utensilios-en-acero-inoxidable-304.webp", "/productos/galeria/organizador-de-utensilios-en-acero-inoxidable-304-1.webp"],
  },
  {
    // Dropi: $48.000
    slug: "especiero-giratorio-con-18-frascos-de-vidrio",
    dropiId: 2355854,
    nombre: "Especiero giratorio con 18 frascos de vidrio",
    resumen: "18 especias ordenadas en una torre que gira 360°.",
    descripcion:
      "Torre giratoria con 18 frascos de vidrio de 100 ml para ver y alcanzar cada condimento sin mover los demás. La estructura es de ABS y PP y mide aproximadamente 23 x 26 x 34 cm.",
    precio: 86900,
    beneficios: [
      "18 frascos de vidrio de 100 ml",
      "Giro de 360°",
      "Estructura compacta",
      "Ves el contenido de cada frasco",
    ],
    incluye: ["1 base giratoria", "18 frascos de vidrio"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/especiero-giratorio-con-18-frascos-de-vidrio.webp", "/productos/dropi/2355854-251d058494.webp"],
  },
  {
    // Dropi: $17.000
    slug: "organizador-extensible-de-tapas-y-sartenes",
    dropiId: 2366713,
    nombre: "Organizador extensible de tapas y sartenes",
    resumen: "Tapas, sartenes y tablas de pie y sin pelear por espacio.",
    descripcion:
      "Base extensible con separadores metálicos en forma de U que se mueven según el tamaño de tus tapas, sartenes o refractarias. Guarda todo en vertical dentro del gabinete, el cajón o sobre el mesón. Se arma y desarma sin complicaciones.",
    precio: 34900,
    beneficios: [
      "Largo ajustable",
      "Separadores que se mueven",
      "Guarda en vertical",
      "Fácil de armar y limpiar",
    ],
    incluye: ["1 organizador extensible con separadores"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/organizador-extensible-de-tapas-y-sartenes.webp", "/productos/galeria/organizador-extensible-de-tapas-y-sartenes-1.webp"],
  },
  {
    // Dropi: $25.000
    slug: "mini-licuadora-portatil-recargable-de-300-ml",
    dropiId: 2266097,
    nombre: "Mini licuadora portátil recargable de 300 ml",
    resumen: "Batidos y jugos donde estés, con carga USB.",
    descripcion:
      "Licuadora portátil con 2 vasos de 300 ml, motor de 20 W y 6 cuchillas de acero inoxidable. Se recarga por USB y tiene cierre de seguridad: solo enciende si el vaso está bien puesto. Materiales libres de BPA y base antideslizante.",
    precio: 45900,
    beneficios: [
      "Incluye 2 vasos de 300 ml",
      "Recargable por USB",
      "6 cuchillas de acero inoxidable",
      "Cierre de seguridad",
    ],
    incluye: ["1 mini licuadora", "2 vasos de 300 ml", "1 cable de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/mini-licuadora-portatil-recargable-de-300-ml.webp", "/productos/dropi/2266097-372b82ac4c.webp"],
  },
  {
    // Dropi: $32.000
    slug: "sarten-de-hierro-fundido-de-20-cm",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2267032,
    nombre: "Sartén de hierro fundido de 20 cm",
    resumen: "Sella carnes y mantiene el calor por más tiempo.",
    descripcion:
      "Sartén redonda de hierro fundido en una sola pieza, incluido el mango. Reparte bien el calor, sirve para estufa, horno y preparaciones al aire libre, y es ideal para porciones individuales. No es antiadherente: se cura con aceite y mejora con el uso.",
    precio: 57900,
    beneficios: [
      "Hierro fundido en una pieza",
      "Retiene el calor",
      "Apta para horno",
      "Tamaño individual de 20 cm",
    ],
    incluye: ["1 sartén de hierro fundido de 20 cm"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/sarten-de-hierro-fundido-de-20-cm.webp", "/productos/dropi/2267032-dc3b667b3c.webp"],
  },
  {
    // Dropi: $37.000
    slug: "exprimidor-electrico-portatil-recargable",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2353062,
    nombre: "Exprimidor eléctrico portátil recargable",
    resumen: "Jugo de naranja o limón con solo presionar un botón.",
    descripcion:
      "Exprimidor compacto que funciona con batería recargable por USB. Pon media naranja, limón o lima, baja la tapa y presiona el botón: el jugo sale directo al vaso, sin hacer fuerza con la mano.",
    precio: 66900,
    beneficios: [
      "Un solo botón",
      "Recargable por USB",
      "Para naranja, limón y lima",
      "Compacto y liviano",
    ],
    incluye: ["1 exprimidor eléctrico recargable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/exprimidor-electrico-portatil-recargable.webp", "/productos/dropi/2353062-f742e0771c.webp"],
  },
  {
    // Dropi: $135.520
    slug: "cortadora-de-papas-a-la-francesa-en-aluminio",
    dropiId: 2305197,
    nombre: "Cortadora de papas a la francesa en aluminio",
    resumen: "Papas parejas de 1 x 1 cm en un solo movimiento.",
    descripcion:
      "Máquina de palanca en aluminio con cuchillas de acero inoxidable que corta la papa en bastones de 1 x 1 cm. El marco de corte es de 12 x 12 cm y pesa 4 kg. Para casa o negocio de comidas: se recomienda fijarla a un mueble o muro y lubricar las varillas con vaselina.",
    precio: 244900,
    beneficios: [
      "Corte parejo de 1 x 1 cm",
      "Cuchillas de acero inoxidable",
      "Estructura de aluminio",
      "Para casa o negocio",
    ],
    incluye: ["1 cortadora de papas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/cortadora-de-papas-a-la-francesa-en-aluminio.webp", "/productos/galeria/cortadora-de-papas-a-la-francesa-en-aluminio-1.webp"],
  },
  {
    // Dropi: $65.000
    slug: "licuadora-de-inmersion-sokany-4-en-1-de-500-w",
    dropiId: 2085618,
    nombre: "Licuadora de inmersión Sokany 4 en 1 de 500 W",
    resumen: "Licúa, pica y bate con un solo motor.",
    descripcion:
      "Equipo Sokany de 500 W con dos velocidades y cuatro accesorios: brazo triturador desmontable, picador con recipiente, batidor de acero inoxidable y vaso medidor. Sirve para jugos, cremas, purés, salsas y batidos.",
    precio: 117900,
    beneficios: [
      "Motor de 500 W",
      "Dos velocidades",
      "4 accesorios",
      "Brazo desmontable para lavar",
    ],
    incluye: ["1 licuadora de inmersión", "1 picador con recipiente", "1 batidor", "1 vaso medidor"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/licuadora-de-inmersion-sokany-4-en-1-de-500-w.webp", "/productos/dropi/2085618-466dc8ab7c.webp"],
  },
  {
    // Dropi: $22.900
    slug: "batidor-recargable-usb-con-2-cabezales",
    dropiId: 553004,
    nombre: "Batidor recargable USB con 2 cabezales",
    resumen: "Bate huevos y espuma leche sin cansarte.",
    descripcion:
      "Batidor de mano con batería recargable por USB y cabezales intercambiables: uno tipo globo para huevos y mezclas livianas y otro para espumar leche. Se maneja con un solo botón y los cabezales se retiran para lavarlos.",
    precio: 41900,
    beneficios: [
      "Recargable por USB",
      "Cabezal para batir y para espumar",
      "Un solo botón",
      "Accesorios fáciles de lavar",
    ],
    incluye: ["1 batidor recargable", "2 cabezales", "1 cable USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: ["/productos/batidor-recargable-usb-con-2-cabezales.webp", "/productos/dropi/553004-b4976fd97b.webp"],
  },
  {
    // Dropi: $28.800
    slug: "hervidor-electrico-plegable-de-silicona",
    dropiId: 1955917,
    nombre: "Hervidor eléctrico plegable de silicona",
    resumen: "Agua caliente para tu café en cualquier lugar.",
    descripcion:
      "Hervidor eléctrico de silicona que se pliega para guardarlo en la maleta o en un cajón. Calienta el agua para café, té o sopas en la oficina, el hotel o un viaje. El color se envía según disponibilidad.",
    precio: 51900,
    beneficios: [
      "Se pliega para viajar",
      "Cuerpo de silicona",
      "Para café, té o sopas",
      "Indicador luminoso",
    ],
    incluye: ["1 hervidor plegable", "1 cable de corriente"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/hervidor-electrico-plegable-de-silicona.webp", "/productos/dropi/1955917-584cf814ad.webp"],
  },
  {
    // Dropi: $18.600
    slug: "mug-termico-coffee-de-doble-pared",
    dropiId: 261046,
    nombre: "Mug térmico Coffee de doble pared",
    resumen: "Tu café caliente mientras sales de casa.",
    descripcion:
      "Vaso de acero inoxidable con aislamiento de doble pared que ayuda a conservar bebidas calientes o frías. Tiene tapa abatible y base antideslizante. Mide 17 cm de alto por 9 cm de diámetro.",
    precio: 34900,
    beneficios: [
      "Doble pared aislante",
      "Acero inoxidable",
      "Tapa abatible",
      "Base antideslizante",
    ],
    incluye: ["1 mug térmico con tapa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/mug-termico-coffee-de-doble-pared.webp", "/productos/dropi/261046-e5cd4b07d3.webp"],
  },
  {
    // Dropi: $24.000
    slug: "molino-electrico-de-cafe-y-granos-de-200-w",
    dropiId: 2051829,
    nombre: "Molino eléctrico de café y granos de 200 W",
    resumen: "Café recién molido en segundos.",
    descripcion:
      "Molino eléctrico de 200 W con cuchillas de acero inoxidable y capacidad de 100 g. Muele café, granos y especias; la tapa transparente te permite ver el punto de molienda. Entre más tiempo lo dejes, más fino queda.",
    precio: 43900,
    beneficios: [
      "Potencia de 200 W",
      "Capacidad de 100 g",
      "Cuchillas de acero inoxidable",
      "También para especias",
    ],
    incluye: ["1 molino eléctrico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/molino-electrico-de-cafe-y-granos-de-200-w.webp", "/productos/dropi/2051829-e017ede015.webp"],
  },
  {
    // Dropi: $21.000
    slug: "prensa-francesa-de-vidrio-de-350-ml",
    dropiId: 1679905,
    nombre: "Prensa francesa de vidrio de 350 ml",
    resumen: "Café con cuerpo en 4 minutos, sin filtros de papel.",
    descripcion:
      "Prensa francesa en vidrio borosilicato de 350 ml con filtro y émbolo de acero inoxidable. Usa café de molienda gruesa y agua cercana a 90 °C, espera unos 4 minutos y baja el émbolo. Perfecta para una o dos tazas.",
    precio: 37900,
    beneficios: [
      "Vidrio borosilicato",
      "Filtro de acero inoxidable",
      "Capacidad de 350 ml",
      "No necesita filtros de papel",
    ],
    incluye: ["1 prensa francesa de 350 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/prensa-francesa-de-vidrio-de-350-ml.webp", "/productos/dropi/1679905-60320abffb.webp"],
  },
  {
    // Dropi: $40.900
    slug: "cafetera-italiana-de-acero-para-6-tazas",
    dropiId: 1749981,
    nombre: "Cafetera italiana de acero para 6 tazas",
    resumen: "Café intenso al estilo italiano en la estufa.",
    descripcion:
      "Cafetera tipo moka en acero inoxidable con capacidad para 6 tazas de espresso. Pon agua abajo, café en el filtro y en 3 a 4 minutos está listo. El mango de baquelita resiste el calor y no quema la mano.",
    precio: 73900,
    beneficios: [
      "Rinde 6 tazas pequeñas",
      "Acero inoxidable",
      "Lista en 3 a 4 minutos",
      "Mango resistente al calor",
    ],
    incluye: ["1 cafetera italiana de 6 tazas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-italiana-de-acero-para-6-tazas.webp", "/productos/dropi/1749981-533fd4fb83.webp"],
  },
  {
    // Dropi: $16.800
    slug: "prensa-francesa-premium-de-600-ml",
    dropiId: 1752725,
    nombre: "Prensa francesa premium de 600 ml",
    resumen: "Para compartir café recién hecho con alguien más.",
    descripcion:
      "Prensa francesa de 600 ml en vidrio borosilicato con estructura exterior de acero inoxidable. El filtro y el émbolo también son de acero. Se recomienda molienda gruesa, agua cercana a 90 °C y 4 minutos de espera antes de bajar el émbolo.",
    precio: 34900,
    beneficios: [
      "Capacidad de 600 ml",
      "Estructura de acero inoxidable",
      "Vidrio borosilicato",
      "Sirve también para té",
    ],
    incluye: ["1 prensa francesa de 600 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/prensa-francesa-premium-de-600-ml.webp", "/productos/dropi/1752725-b21ed0d3cb.webp"],
  },
  {
    // Dropi: $35.900
    slug: "dispensador-giratorio-para-40-capsulas-de-cafe",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 1842535,
    nombre: "Dispensador giratorio para 40 cápsulas de café",
    resumen: "Tus cápsulas ordenadas y al lado de la cafetera.",
    descripcion:
      "Carrusel giratorio con espacio para 40 cápsulas compatibles con el formato Nespresso Original. Cuatro ranuras laterales las mantienen en su sitio y la base gira para elegir el sabor. Mide 11 x 11 x 36 cm. No incluye cápsulas.",
    precio: 64900,
    beneficios: [
      "Capacidad para 40 cápsulas",
      "Base giratoria",
      "Ocupa solo 11 x 11 cm",
      "Fácil de recargar por arriba",
    ],
    incluye: ["1 dispensador giratorio (sin cápsulas)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/dispensador-giratorio-para-40-capsulas-de-cafe.webp", "/productos/galeria/dispensador-giratorio-para-40-capsulas-de-cafe-1.webp"],
  },
  {
    // Dropi: $28.000
    slug: "mug-termico-con-asa-y-pitillo-de-480-ml",
    dropiId: 2034523,
    nombre: "Mug térmico con asa y pitillo de 480 ml",
    resumen: "Café caliente o frío, con asa cómoda y pitillo.",
    descripcion:
      "Mug de acero inoxidable de 480 ml con asa, tapa y pitillo metálico. Sirve para café, té o bebidas frías en la oficina o la casa. Elige entre negro, rosado o café.",
    precio: 50900,
    beneficios: [
      "Capacidad de 480 ml",
      "Incluye pitillo metálico",
      "Asa cómoda",
      "Acero inoxidable",
    ],
    incluye: ["1 mug térmico con tapa", "1 pitillo metálico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    variantes: {
      etiqueta: "Color",
      opciones: [
        { id: "negro", nombre: "Negro" },
        { id: "rosado", nombre: "Rosado" },
        { id: "cafe", nombre: "Café" },
      ],
    },
    imagenes: ["/productos/mug-termico-con-asa-y-pitillo-de-480-ml.webp", "/productos/galeria/mug-termico-con-asa-y-pitillo-de-480-ml-1.webp"],
  },
  {
    // Dropi: $31.000
    slug: "mug-mezclador-electrico-de-vidrio-de-400-ml",
    dropiId: 2096234,
    nombre: "Mug mezclador eléctrico de vidrio de 400 ml",
    resumen: "Mezcla tu café o chocolate sin cuchara.",
    descripcion:
      "Taza de vidrio de 400 ml con mezclador automático en la tapa: presiona el botón y revuelve café, leche, chocolate o bebidas en polvo. Se recarga con el cable incluido y mide 10 x 13 cm.",
    precio: 55900,
    beneficios: [
      "Mezcla con un botón",
      "Vaso de vidrio de 400 ml",
      "Recargable",
      "Sin grumos ni cucharas",
    ],
    incluye: ["1 mug mezclador", "1 cable de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/mug-mezclador-electrico-de-vidrio-de-400-ml.webp", "/productos/dropi/2096234-b1e1f4081c.webp"],
  },
  {
    // Dropi: $24.000
    slug: "molino-de-cafe-manual-con-molienda-ajustable",
    dropiId: 2147438,
    nombre: "Molino de café manual con molienda ajustable",
    resumen: "Elige la molienda justa para cada método.",
    descripcion:
      "Molino manual con selector de más de 18 ajustes, de fino a grueso, para adaptarlo a espresso, filtrado o prensa francesa. La manivela es extraíble y no usa pilas ni cables, así que es más silencioso que un molino eléctrico y fácil de llevar.",
    precio: 43900,
    beneficios: [
      "Más de 18 ajustes de molienda",
      "Manivela extraíble",
      "Silencioso",
      "No usa pilas ni cables",
    ],
    incluye: ["1 molino de café manual"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/molino-de-cafe-manual-con-molienda-ajustable.webp", "/productos/dropi/2147438-abaffd2e7a.webp"],
  },
  {
    // Dropi: $19.000
    slug: "termo-de-500-ml-con-3-tazas-en-caja-de-regalo",
    dropiId: 2150292,
    nombre: "Termo de 500 ml con 3 tazas en caja de regalo",
    resumen: "Para llevar café caliente y compartirlo.",
    descripcion:
      "Set de termo de 500 ml en acero inoxidable con tres tapas que se usan como tazas. Según el proveedor conserva la temperatura hasta por 12 horas. Es liviano, no gotea y su presentación lo hace un buen regalo.",
    precio: 34900,
    beneficios: [
      "3 tazas incluidas",
      "Acero inoxidable",
      "Capacidad de 500 ml",
      "Listo para regalar",
    ],
    incluye: ["1 termo de 500 ml", "3 tazas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/termo-de-500-ml-con-3-tazas-en-caja-de-regalo.webp", "/productos/dropi/2150292-86cfd93a54.webp"],
  },
  {
    // Dropi: $21.000
    slug: "espumador-de-leche-electrico-con-base",
    dropiId: 2153706,
    nombre: "Espumador de leche eléctrico con base",
    resumen: "Espuma cremosa para capuchinos en casa.",
    descripcion:
      "Espumador de mano con cabezal de acero inoxidable y base metálica para guardarlo de pie. Funciona con baterías, es liviano y silencioso, y hace espuma para capuchino, latte o chocolate en pocos segundos.",
    precio: 37900,
    beneficios: [
      "Cabezal de acero inoxidable",
      "Incluye base",
      "Liviano y silencioso",
      "Se limpia en agua corriente",
    ],
    incluye: ["1 espumador de leche", "1 base"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/espumador-de-leche-electrico-con-base.webp", "/productos/dropi/2153706-8be90f9e3c.webp"],
  },
  {
    // Dropi: $120.000
    slug: "cafetera-electrica-onoff-de-12-tazas",
    dropiId: 2157308,
    nombre: "Cafetera eléctrica Onoff de 12 tazas",
    resumen: "Café para toda la familia con una sola preparación.",
    descripcion:
      "Cafetera de goteo Onoff de 1,2 litros con jarra de vidrio, filtro lavable y medidor de agua. Tiene interruptor con indicador de luz y apagado automático. No la enciendas sin agua ni dejes la jarra vacía sobre la base caliente.",
    precio: 216900,
    beneficios: [
      "Rinde hasta 12 tazas",
      "Filtro lavable",
      "Apagado automático",
      "Medidor de nivel de agua",
    ],
    incluye: ["1 cafetera eléctrica", "1 jarra de vidrio", "1 filtro lavable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-electrica-onoff-de-12-tazas.webp", "/productos/dropi/2157308-d94d42e926.webp"],
  },
  {
    // Dropi: $10.000
    slug: "soporte-de-6-ganchos-para-colgar-tazas",
    dropiId: 2161850,
    nombre: "Soporte de 6 ganchos para colgar tazas",
    resumen: "Cuelga tus mugs bajo el gabinete, sin taladrar.",
    descripcion:
      "Barra con ganchos que se encaja en la repisa del gabinete para colgar tazas, cucharas o utensilios y liberar espacio. No necesita tornillos ni perforaciones. Mide aproximadamente 26,5 cm de largo.",
    precio: 34900,
    beneficios: [
      "Instalación sin perforar",
      "6 ganchos",
      "Libera espacio en el mesón",
      "Para tazas y utensilios",
    ],
    incluye: ["1 soporte con ganchos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/soporte-de-6-ganchos-para-colgar-tazas.webp", "/productos/dropi/2161850-590fc832d3.webp"],
  },
  {
    // Dropi: $24.900
    slug: "molinillo-de-cafe-manual-con-frasco-de-vidrio",
    dropiId: 2245260,
    nombre: "Molinillo de café manual con frasco de vidrio",
    resumen: "Aroma de café recién molido cada mañana.",
    descripcion:
      "Molinillo manual con muelas de cerámica, que se mantienen frías al moler y cuidan el sabor del grano. Ajusta la molienda desde gruesa para filtrado hasta fina para espresso. El frasco de vidrio recibe el café molido.",
    precio: 44900,
    beneficios: [
      "Muelas de cerámica",
      "Molienda ajustable",
      "Frasco de vidrio",
      "Sirve también para especias",
    ],
    incluye: ["1 molinillo manual con frasco"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/molinillo-de-cafe-manual-con-frasco-de-vidrio.webp", "/productos/dropi/2245260-9d9200a9a9.webp"],
  },
  {
    // Dropi: $49.900
    slug: "cafetera-de-goteo-manual-con-jarra-de-vidrio",
    dropiId: 2252953,
    nombre: "Cafetera de goteo manual con jarra de vidrio",
    resumen: "El ritual del café filtrado, a tu ritmo.",
    descripcion:
      "Set para café filtrado con jarra de vidrio resistente al calor, cono con soporte de madera y filtro. Viertes el agua poco a poco y controlas la intensidad de cada taza. También luce muy bien en la mesa.",
    precio: 89900,
    beneficios: [
      "Vidrio resistente al calor",
      "Soporte de madera",
      "Filtro tipo cono",
      "Control total de la extracción",
    ],
    incluye: ["1 jarra de vidrio", "1 cono con soporte", "1 filtro"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-de-goteo-manual-con-jarra-de-vidrio.webp", "/productos/dropi/2252953-7eecf5313b.webp"],
  },
  {
    // Dropi: $13.000
    slug: "batidor-espumador-recargable-con-2-cabezales",
    dropiId: 2286260,
    nombre: "Batidor espumador recargable con 2 cabezales",
    resumen: "Capuchinos, chocolates y batidos con espuma.",
    descripcion:
      "Batidor eléctrico recargable por USB con velocidades ajustables y dos cabezales de acero inoxidable: uno para espumar leche y otro para batir. Compacto, liviano y sin gasto en pilas.",
    precio: 34900,
    beneficios: [
      "Recargable por USB",
      "Velocidades ajustables",
      "2 cabezales",
      "No usa pilas",
    ],
    incluye: ["1 batidor espumador", "2 cabezales", "1 cable USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/batidor-espumador-recargable-con-2-cabezales.webp", "/productos/dropi/2286260-a68c510bbd.webp"],
  },
  {
    // Dropi: $95.000
    slug: "cafetera-hervidora-home-elements-2-en-1-de-1-8-l",
    dropiId: 2305447,
    nombre: "Cafetera hervidora Home Elements 2 en 1 de 1,8 L",
    resumen: "Hierve agua y prepara café en la misma jarra.",
    descripcion:
      "Jarra eléctrica Home Elements de 1,8 litros que funciona como hervidor y como cafetera. Tiene pico vertedor con filtro, tapa con cierre de seguridad y botón automático de encendido y apagado.",
    precio: 171900,
    beneficios: [
      "Capacidad de 1,8 litros",
      "Pico con filtro",
      "Tapa con cierre de seguridad",
      "Encendido y apagado automático",
    ],
    incluye: ["1 cafetera hervidora 2 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-hervidora-home-elements-2-en-1-de-1-8-l.webp", "/productos/dropi/2305447-2888885f0e.webp"],
  },
  {
    // Dropi: $32.900
    slug: "molinillo-de-cafe-portatil-con-manija-de-madera",
    dropiId: 2309315,
    nombre: "Molinillo de café portátil con manija de madera",
    resumen: "Muele fresco en casa, la oficina o de camping.",
    descripcion:
      "Molinillo manual con núcleo de cerámica y selector de grosor, para pasar de una molienda fina para espresso a una gruesa para prensa francesa. Cuerpo metálico compacto, silencioso y sin pilas.",
    precio: 59900,
    beneficios: [
      "Núcleo de cerámica",
      "Grosor ajustable",
      "Compacto para viajar",
      "No usa pilas",
    ],
    incluye: ["1 molinillo manual portátil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/molinillo-de-cafe-portatil-con-manija-de-madera.webp", "/productos/dropi/2309315-c11d366a9e.webp"],
  },
  {
    // Dropi: $41.000
    slug: "jarra-cuello-de-cisne-de-600-ml-para-cafe-filtrado",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2322316,
    nombre: "Jarra cuello de cisne de 600 ml para café filtrado",
    resumen: "Vierte el agua con precisión en tu V60 o Chemex.",
    descripcion:
      "Jarra de acero inoxidable de 600 ml con boquilla fina y alargada que controla el flujo del agua. Logra un vertido suave y parejo para V60, Chemex y otros métodos de goteo. Mide unos 13,5 cm de alto.",
    precio: 73900,
    beneficios: [
      "Vertido preciso",
      "Acero inoxidable",
      "Capacidad de 600 ml",
      "Ideal para métodos filtrados",
    ],
    incluye: ["1 jarra cuello de cisne"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/jarra-cuello-de-cisne-de-600-ml-para-cafe-filtrado.webp", "/productos/galeria/jarra-cuello-de-cisne-de-600-ml-para-cafe-filtrado-1.webp"],
  },
  {
    // Dropi: $39.600
    slug: "proteina-hyper-elite-max-de-2-libras",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 963016,
    nombre: "Proteína Hyper Elite Max de 2 libras",
    resumen: "Mezcla en polvo con avena, proteína de suero y albúmina, sabor vainilla.",
    descripcion:
      "Alimento en polvo a base de avena con proteína de suero y albúmina de huevo, de alto aporte calórico. Cada porción de 210 g aporta 56 g de proteína y 800 calorías; el proveedor indica que también trae 3,5 g de creatina monohidratada, vitaminas y minerales. Se disuelve en 400 ml de agua y se puede repartir en dos o tres batidos al día. Contiene edulcorantes. Es un alimento, no un medicamento, y no reemplaza una alimentación balanceada.",
    precio: 71900,
    beneficios: [
      "56 g de proteína por porción",
      "Sabor vainilla",
      "Contenido neto de 908 g",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 bolsa de 908 g (2 libras)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0009856-2020",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-hyper-elite-max-de-2-libras.webp", "/productos/galeria/proteina-hyper-elite-max-de-2-libras-1.webp"],
  },
  {
    // Dropi: $93.000
    slug: "proteina-hyper-elite-max-de-6-libras",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 963157,
    nombre: "Proteína Hyper Elite Max de 6 libras",
    resumen: "La presentación grande de la mezcla con avena, suero y albúmina.",
    descripcion:
      "Alimento en polvo a base de avena con proteína de suero y albúmina de huevo, sabor vainilla. Cada porción de 210 g aporta 56 g de proteína y 800 calorías; el proveedor indica que también trae 3,5 g de creatina monohidratada, vitaminas y minerales. Se disuelve en 400 ml de agua y se puede dividir en dos o tres batidos. La foto es de referencia: recibes la presentación de 6 libras. Contiene edulcorantes. Es un alimento, no un medicamento.",
    precio: 167900,
    beneficios: [
      "56 g de proteína por porción",
      "Presentación grande de 6 libras",
      "Sabor vainilla",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 empaque de 6 libras"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0009856-2020",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-hyper-elite-max-de-6-libras.webp", "/productos/galeria/proteina-hyper-elite-max-de-6-libras-1.webp"],
  },
  {
    // Dropi: $73.195
    slug: "proteina-iso-hidrolizada-elite-max-de-1-libra",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 962676,
    nombre: "Proteína Iso Hidrolizada Elite Max de 1 libra",
    resumen: "Proteína de suero hidrolizada y aislada, sabor vainilla.",
    descripcion:
      "Alimento en polvo con proteína de suero aislada e hidrolizada. Cada porción de 35 g aporta 25 g de proteína y 110 calorías, sin azúcares adicionados. Disuelve una medida en 300 ml de agua y mezcla bien; con hielo queda más cremosa. Contiene edulcorantes. Es un alimento, no un medicamento, y no reemplaza una alimentación balanceada.",
    precio: 131900,
    beneficios: [
      "25 g de proteína por porción",
      "Sin azúcares adicionados",
      "Rinde 13 porciones aproximadamente",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 bolsa de 454 g con cuchara dosificadora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0025708-2023",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-iso-hidrolizada-elite-max-de-1-libra.webp", "/productos/galeria/proteina-iso-hidrolizada-elite-max-de-1-libra-1.webp"],
  },
  {
    // Dropi: $215.940
    slug: "proteina-iso-hidrolizada-elite-max-de-3-libras",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 962712,
    nombre: "Proteína Iso Hidrolizada Elite Max de 3 libras",
    resumen: "Proteína de suero hidrolizada en tarro grande, sabor vainilla.",
    descripcion:
      "Alimento en polvo con proteína de suero aislada e hidrolizada en presentación de 3 libras. Cada porción de 35 g aporta 25 g de proteína y 110 calorías, sin azúcares adicionados. Disuelve una medida en 300 ml de agua y mezcla bien. Contiene edulcorantes. Es un alimento, no un medicamento, y no reemplaza una alimentación balanceada.",
    precio: 388900,
    beneficios: [
      "25 g de proteína por porción",
      "Sin azúcares adicionados",
      "Rinde para más de un mes a una porción diaria",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 tarro de 3 libras"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0025708-2023",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-iso-hidrolizada-elite-max-de-3-libras.webp", "/productos/galeria/proteina-iso-hidrolizada-elite-max-de-3-libras-1.webp"],
  },
  {
    // Dropi: $138.000
    slug: "proteina-clean-elite-max-sin-sabor-de-908-g",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 982485,
    nombre: "Proteína Clean Elite Max sin sabor de 908 g",
    resumen: "Proteína de suero sin sabor ni edulcorantes para tus recetas.",
    descripcion:
      "Alimento en polvo con proteína de suero aislada, sin sabores ni edulcorantes adicionados, por eso se puede mezclar con batidos, avena, pancakes o bebidas sin cambiarles el gusto. Cada porción de 30 g aporta cerca de 25 g de proteína y 118 calorías. Rinde unas 30 porciones. Es un alimento, no un medicamento, y no reemplaza una alimentación balanceada.",
    precio: 248900,
    beneficios: [
      "Sin sabor ni edulcorantes",
      "Unos 25 g de proteína por porción",
      "Rinde 30 porciones aproximadamente",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 bolsa de 908 g"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0025708-2023",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-clean-elite-max-sin-sabor-de-908-g.webp", "/productos/galeria/proteina-clean-elite-max-sin-sabor-de-908-g-1.webp"],
  },
  {
    // Dropi: $60.000
    slug: "proteina-whey-complex-elite-max-de-454-g",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2292601,
    nombre: "Proteína Whey Complex Elite Max de 454 g",
    resumen: "Proteína de suero y de levadura con sabor a vainilla.",
    descripcion:
      "Alimento en polvo con proteína de suero aislada y proteína de levadura fermentada. Cada porción de 30 g aporta 25 g de proteína y 115 calorías, sin azúcares añadidos y endulzada con estevia. Se disuelve en 300 ml de agua y también se puede agregar a bebidas o recetas. Contiene edulcorantes. Es un alimento, no un medicamento, y no reemplaza una alimentación balanceada.",
    precio: 108900,
    beneficios: [
      "25 g de proteína por porción",
      "Sin azúcares añadidos",
      "Rinde 15 porciones aproximadamente",
      "Registro sanitario INVIMA vigente",
    ],
    incluye: ["1 bolsa de 454 g con cuchara dosificadora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "RSA-0025708-2023",
    categoria: "Gimnasio",
    imagenes: ["/productos/proteina-whey-complex-elite-max-de-454-g.webp", "/productos/galeria/proteina-whey-complex-elite-max-de-454-g-1.webp"],
  },
  {
    // Dropi: $22.000
    slug: "correa-de-estiramiento-para-yoga-y-piernas",
    dropiId: 985123,
    nombre: "Correa de estiramiento para yoga y piernas",
    resumen: "Estira piernas y pantorrillas con apoyo y control.",
    descripcion:
      "Correa de poliéster y algodón de alta resistencia con soporte para el pie, pensada para estiramientos en yoga, pilates, danza y gimnasia. Te ayuda a mantener la postura y regular la intensidad a tu ritmo. Se dobla y se guarda en su bolsa.",
    precio: 39900,
    beneficios: [
      "Soporte acolchado para el pie",
      "Material resistente",
      "Para yoga, pilates y danza",
      "Fácil de guardar",
    ],
    incluye: ["1 correa de estiramiento", "1 bolsa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/correa-de-estiramiento-para-yoga-y-piernas.webp", "/productos/galeria/correa-de-estiramiento-para-yoga-y-piernas-1.webp"],
  },
  {
    // Dropi: $29.000
    slug: "tapete-de-yoga-y-pilates-en-nbr",
    dropiId: 1917317,
    nombre: "Tapete de yoga y pilates en NBR",
    resumen: "Una superficie cómoda para entrenar en casa.",
    descripcion:
      "Tapete en espuma NBR acolchada y antideslizante para yoga, pilates, estiramientos y ejercicios de piso. Es liviano, se enrolla y se lleva fácil al parque o al gimnasio. El color se envía según disponibilidad.",
    precio: 52900,
    beneficios: [
      "Espuma acolchada",
      "Superficie antideslizante",
      "Liviano y enrollable",
      "Para casa o gimnasio",
    ],
    incluye: ["1 tapete de ejercicio"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/tapete-de-yoga-y-pilates-en-nbr.webp", "/productos/galeria/tapete-de-yoga-y-pilates-en-nbr-1.webp"],
  },
  {
    // Dropi: $27.000
    slug: "hamaca-para-yoga-aereo-con-anclaje-de-puerta",
    dropiId: 2133354,
    nombre: "Hamaca para yoga aéreo con anclaje de puerta",
    resumen: "Estira espalda y piernas sin perforar el techo.",
    descripcion:
      "Hamaca de tela resistente con correas ajustables que se asegura en el marco de una puerta con anclajes acolchados. Sirve para estiramientos, flexibilidad e inversiones asistidas. Revisa siempre que la puerta esté firme y empieza con movimientos suaves; si eres principiante, hazlo con acompañamiento.",
    precio: 48900,
    beneficios: [
      "Se instala sin taladrar",
      "Altura ajustable",
      "Tela suave y resistente",
      "Se guarda en poco espacio",
    ],
    incluye: ["1 hamaca con correas", "Anclajes para puerta"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/hamaca-para-yoga-aereo-con-anclaje-de-puerta.webp", "/productos/dropi/2133354-c4f2cc3257.webp"],
  },
  {
    // Dropi: $12.900
    slug: "medias-antideslizantes-para-yoga-y-pilates",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2168993,
    nombre: "Medias antideslizantes para yoga y pilates",
    resumen: "Agarre firme en cada postura, sin resbalones.",
    descripcion:
      "Medias de algodón con puntos de silicona en la planta y correas cruzadas sobre el empeine para que no se muevan. Dan estabilidad en yoga, pilates, barre, ballet y danza, y evitan el contacto directo con el piso. El color se envía según disponibilidad.",
    precio: 34900,
    beneficios: [
      "Puntos de silicona en la planta",
      "Correas cruzadas",
      "Algodón transpirable",
      "Para yoga, pilates y danza",
    ],
    incluye: ["1 par de medias"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/medias-antideslizantes-para-yoga-y-pilates.webp", "/productos/galeria/medias-antideslizantes-para-yoga-y-pilates-1.webp"],
  },
  {
    // Dropi: $90.000
    slug: "set-de-mancuernas-ajustables-de-20-kg",
    dropiId: 2195405,
    nombre: "Set de mancuernas ajustables de 20 kg",
    resumen: "Cambia el peso agregando o quitando discos.",
    descripcion:
      "Mancuernas con sistema de rosca y discos intercambiables para subir o bajar la carga según el ejercicio. El set trae discos de 1,25, 1,5 y 2 kg, cuatro seguros y un extensor para unir las dos barras y entrenar como barra larga.",
    precio: 162900,
    beneficios: [
      "20 kg en total",
      "Discos intercambiables",
      "Extensor para armar barra",
      "Un solo set para todo el cuerpo",
    ],
    incluye: ["2 barras cortas", "12 discos", "4 seguros", "1 extensor de barra"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/set-de-mancuernas-ajustables-de-20-kg.webp", "/productos/dropi/2195405-4244b0da4f.webp"],
  },
  {
    // Dropi: $35.000
    slug: "rueda-abdominal-doble-con-mangos",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2217742,
    nombre: "Rueda abdominal doble con mangos",
    resumen: "Trabaja abdomen, brazos y espalda en poco espacio.",
    descripcion:
      "Rueda doble con buen agarre al piso y mangos antideslizantes para hacer el ejercicio clásico de rodillo. La rueda ancha da más estabilidad, así que sirve tanto si estás empezando como si ya tienes práctica. Mide unos 25 cm de ancho.",
    precio: 63900,
    beneficios: [
      "Rueda doble más estable",
      "Mangos antideslizantes",
      "Ocupa muy poco espacio",
      "Para principiantes y avanzados",
    ],
    incluye: ["1 rueda abdominal con mangos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/rueda-abdominal-doble-con-mangos.webp", "/productos/dropi/2217742-0712131954.webp"],
  },
  {
    // Dropi: $28.900
    slug: "barra-de-dominadas-ajustable-para-puerta",
    dropiId: 2263591,
    nombre: "Barra de dominadas ajustable para puerta",
    resumen: "Dominadas y ejercicios de espalda en casa.",
    descripcion:
      "Barra de acero que se ajusta entre 62 cm y 1 m para fijarla en el marco de la puerta. Tiene agarres de espuma y soporta hasta 120 kg según el fabricante. Antes de cada uso, verifica que esté bien apretada y nivelada.",
    precio: 52900,
    beneficios: [
      "Se ajusta de 62 cm a 1 m",
      "Soporta hasta 120 kg",
      "Agarres de espuma",
      "Incluye kit de montaje",
    ],
    incluye: ["1 barra ajustable", "1 kit de montaje"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/barra-de-dominadas-ajustable-para-puerta.webp", "/productos/dropi/2263591-5c4cc95463.webp"],
  },
  {
    // Dropi: $45.000
    slug: "colchoneta-de-yoga-de-183-x-61-cm",
    dropiId: 2264776,
    nombre: "Colchoneta de yoga de 183 x 61 cm",
    resumen: "Amortiguación y agarre para yoga, pilates y piso.",
    descripcion:
      "Tapete de 183 x 61 cm y 0,8 cm de grosor que amortigua rodillas y espalda durante los ejercicios de piso. Es antideslizante, liviano y trae correa para cargarlo. El color se envía según disponibilidad.",
    precio: 81900,
    beneficios: [
      "Grosor de 0,8 cm",
      "Mide 183 x 61 cm",
      "Antideslizante",
      "Con correa de transporte",
    ],
    incluye: ["1 colchoneta", "1 correa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/colchoneta-de-yoga-de-183-x-61-cm.webp", "/productos/galeria/colchoneta-de-yoga-de-183-x-61-cm-1.webp"],
  },
  {
    // Dropi: $47.900
    slug: "pesa-rusa-ajustable-de-10-kg",
    dropiId: 655496,
    nombre: "Pesa rusa ajustable de 10 kg",
    resumen: "De mancuerna a pesa rusa, con discos intercambiables.",
    descripcion:
      "Kit de pesa rusa ajustable con mango, barra, seguro y 4 discos de 2,5 kg en PVC. Agrega o quita discos según el ejercicio y progresa a tu ritmo en sentadillas, balanceos y trabajo de brazos.",
    precio: 86900,
    beneficios: [
      "Peso ajustable hasta 10 kg",
      "4 discos de 2,5 kg",
      "Mango ancho",
      "Se desarma para guardarla",
    ],
    incluye: ["1 mango", "1 barra", "1 seguro", "4 discos de 2,5 kg"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/pesa-rusa-ajustable-de-10-kg.webp", "/productos/galeria/pesa-rusa-ajustable-de-10-kg-1.webp"],
  },
  {
    // Dropi: $43.900
    slug: "tabla-de-flexiones-plegable-con-guia-de-colores",
    dropiId: 1896908,
    nombre: "Tabla de flexiones plegable con guía de colores",
    resumen: "Cada color te muestra qué músculos estás trabajando.",
    descripcion:
      "Tabla multifunción con posiciones marcadas por color para enfocar pecho, hombros, espalda o brazos en cada flexión. Los mangos son antideslizantes y reparten mejor el peso de las muñecas. Se pliega para guardarla.",
    precio: 79900,
    beneficios: [
      "Guía por colores",
      "Mangos antideslizantes",
      "Plegable",
      "Varias posiciones de agarre",
    ],
    incluye: ["1 tabla de flexiones", "2 mangos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/tabla-de-flexiones-plegable-con-guia-de-colores.webp", "/productos/dropi/1896908-ddf0e475b3.webp"],
  },
  {
    // Dropi: $115.000
    slug: "kit-de-mancuernas-de-6-kg-con-maletin",
    dropiId: 2140890,
    nombre: "Kit de mancuernas de 6 kg con maletín",
    resumen: "Tres pares de pesas listos para entrenar y guardar.",
    descripcion:
      "Set de mancuernas de hierro recubiertas en caucho con tres pares de distinto peso para tonificar, calentar o progresar poco a poco. Todo va en un maletín para guardarlo sin reguero.",
    precio: 207900,
    beneficios: [
      "3 pares de distinto peso",
      "Recubiertas en caucho",
      "Maletín de almacenamiento",
      "Compacto",
    ],
    incluye: ["2 mancuernas de 0,5 kg", "2 de 1 kg", "2 de 1,5 kg", "1 maletín"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/kit-de-mancuernas-de-6-kg-con-maletin.webp", "/productos/galeria/kit-de-mancuernas-de-6-kg-con-maletin-1.webp"],
  },
  {
    // Dropi: $15.000
    slug: "banda-de-ejercicio-con-pedales-y-barra",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2329029,
    nombre: "Banda de ejercicio con pedales y barra",
    resumen: "Entrena piernas, brazos y abdomen sentado o acostado.",
    descripcion:
      "Banda elástica con barra de agarre acolchada y dos pedales con correas para apoyar los pies. Permite hacer movimientos de resistencia en casa y se guarda en cualquier cajón. No incluye tapete.",
    precio: 34900,
    beneficios: [
      "Barra con agarre acolchado",
      "Pedales con correas",
      "Resistencia elástica",
      "Compacta y liviana",
    ],
    incluye: ["1 banda con barra y pedales"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/banda-de-ejercicio-con-pedales-y-barra.webp", "/productos/galeria/banda-de-ejercicio-con-pedales-y-barra-1.webp"],
  },
  {
    // Dropi: $168.000
    slug: "maquina-ab-tomic-para-abdomen",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1827454,
    nombre: "Máquina AB Tomic para abdomen",
    resumen: "Rutinas cortas de abdomen con rebote asistido.",
    descripcion:
      "Equipo para trabajar abdomen alto, bajo y oblicuos con sistema de rebote asistido y 3 niveles de resistencia que se cambian con un botón. También permite ejercicios de brazos y piernas. Los resultados dependen de tu constancia y alimentación.",
    precio: 302900,
    beneficios: [
      "3 niveles de resistencia",
      "Rebote asistido",
      "Cambio de nivel con un botón",
      "Varios ejercicios en un equipo",
    ],
    incluye: ["1 máquina AB Tomic"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/maquina-ab-tomic-para-abdomen.webp", "/productos/galeria/maquina-ab-tomic-para-abdomen-1.webp"],
  },
  {
    // Dropi: $64.990
    slug: "colchoneta-deportiva-negra-de-1-cm-de-grosor",
    dropiId: 1966752,
    nombre: "Colchoneta deportiva negra de 1 cm de grosor",
    resumen: "Más acolchada, con estuche para llevarla.",
    descripcion:
      "Colchoneta de 180 x 60 cm y 1 cm de grosor, con superficie texturizada que evita deslizamientos. Es impermeable, resiste el sudor y se limpia con un paño. Incluye estuche con correa para cargarla.",
    precio: 117900,
    beneficios: [
      "1 cm de grosor",
      "Superficie texturizada",
      "Impermeable y fácil de limpiar",
      "Incluye estuche",
    ],
    incluye: ["1 colchoneta de 180 x 60 cm", "1 estuche"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/colchoneta-deportiva-negra-de-1-cm-de-grosor.webp", "/productos/galeria/colchoneta-deportiva-negra-de-1-cm-de-grosor-1.webp"],
  },
  {
    // Dropi: $19.990
    slug: "bandas-elasticas-en-tela-x3-resistencias",
    dropiId: 746648,
    nombre: "Bandas elásticas en tela x3 resistencias",
    resumen: "Para glúteos y piernas, sin enrollarse.",
    descripcion:
      "Set de 3 bandas de tela de 76 x 8 cm con distinta resistencia: baja (15 a 25 lb), media (25 a 35 lb) y alta (40 a 50 lb). Son cómodas sobre la piel o la ropa y no se enrollan al hacer sentadillas o puentes. Trae bolsa para guardarlas.",
    precio: 36900,
    beneficios: [
      "3 niveles de resistencia",
      "Tela cómoda de 8 cm de ancho",
      "No se enrollan",
      "Incluye bolsa",
    ],
    incluye: ["3 bandas de tela", "1 bolsa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/bandas-elasticas-en-tela-x3-resistencias.webp", "/productos/galeria/bandas-elasticas-en-tela-x3-resistencias-1.webp"],
  },
  {
    // Dropi: $70.000
    slug: "rodillo-abdominal-con-rebote-y-apoyo-para-codos",
    dropiId: 916352,
    nombre: "Rodillo abdominal con rebote y apoyo para codos",
    resumen: "Apoya los codos y controla mejor el movimiento.",
    descripcion:
      "Rueda abdominal ancha con rebote automático y soportes acolchados para los codos, que reparten mejor el esfuerzo que una rueda tradicional. Incluye contador en pantalla para llevar el registro de tu entrenamiento.",
    precio: 126900,
    beneficios: [
      "Rebote automático",
      "Apoyo para codos",
      "Rueda ancha antideslizante",
      "Contador en pantalla",
    ],
    incluye: ["1 rodillo abdominal", "1 tapete para rodillas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/rodillo-abdominal-con-rebote-y-apoyo-para-codos.webp", "/productos/dropi/916352-66234d17e4.webp"],
  },
  {
    // Dropi: $42.800
    slug: "colchoneta-wonder-fitness-de-173-x-61-cm",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2183407,
    nombre: "Colchoneta Wonder Fitness de 173 x 61 cm",
    resumen: "Para yoga y estiramientos, con tula de transporte.",
    descripcion:
      "Colchoneta en PVC de 173 x 61 cm y 5 mm de espesor, antideslizante y resistente al agua. Se enrolla con facilidad e incluye tula para llevarla al gimnasio o al parque.",
    precio: 77900,
    beneficios: [
      "PVC resistente de 5 mm",
      "Antideslizante",
      "Resistente al agua",
      "Incluye tula",
    ],
    incluye: ["1 colchoneta", "1 tula de transporte"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/colchoneta-wonder-fitness-de-173-x-61-cm.webp", "/productos/dropi/2183407-f81756fad5.webp"],
  },
  {
    // Dropi: $7.000
    slug: "kit-de-5-bandas-elasticas-cerradas",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2183759,
    nombre: "Kit de 5 bandas elásticas cerradas",
    resumen: "Cinco intensidades para avanzar a tu ritmo.",
    descripcion:
      "Juego de 5 bandas cerradas con resistencia progresiva identificada por color, de muy suave a muy fuerte. Sirven para activar glúteos, piernas, hombros y brazos en casa, en el gimnasio o de viaje.",
    precio: 34900,
    beneficios: [
      "5 niveles de resistencia",
      "Identificadas por color",
      "Livianas para viajar",
      "Para todo el cuerpo",
    ],
    incluye: ["5 bandas elásticas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/kit-de-5-bandas-elasticas-cerradas.webp", "/productos/dropi/2183759-db00236bfd.webp"],
  },
  {
    // Dropi: $12.000
    slug: "tobillera-deportiva-con-correa-ajustable",
    dropiId: 2184717,
    nombre: "Tobillera deportiva con correa ajustable",
    resumen: "Soporte cómodo para entrenar y caminar.",
    descripcion:
      "Tobillera en tejido elástico transpirable con correas cruzadas de velcro para ajustar la compresión. Es talla única, unisex y sirve para el pie izquierdo o derecho. Es un accesorio deportivo: si tienes una lesión, consulta a tu médico.",
    precio: 34900,
    beneficios: [
      "Compresión ajustable",
      "Tejido transpirable",
      "Talla única unisex",
      "Para pie izquierdo o derecho",
    ],
    incluye: ["1 tobillera"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: ["/productos/tobillera-deportiva-con-correa-ajustable.webp", "/productos/galeria/tobillera-deportiva-con-correa-ajustable-1.webp"],
  },
  {
    // Dropi: $66.916
    slug: "botilito-metalico-plivi-de-660-ml",
    dropiId: 2154899,
    nombre: "Botilito metálico Plivi de 660 ml",
    resumen: "Agua fría durante horas de entrenamiento.",
    descripcion:
      "Botilito en acero inoxidable con doble pared al vacío. Mantiene las bebidas frías entre 8 y 10 horas y calientes entre 3 y 4 horas, según el proveedor. Tiene tapa de rosca con asa y mide 24 cm de alto por 6,8 cm de diámetro. Elige entre plateado, blanco o negro.",
    precio: 120900,
    beneficios: [
      "Doble pared al vacío",
      "Acero inoxidable",
      "Capacidad de 660 ml",
      "Tapa con asa",
    ],
    incluye: ["1 botilito metálico en caja"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    variantes: {
      etiqueta: "Color",
      opciones: [
        { id: "plateado", nombre: "Plateado con tapa negra" },
        { id: "blanco", nombre: "Blanco con tapa blanca" },
        { id: "negro", nombre: "Negro con tapa negra" },
      ],
    },
    imagenes: ["/productos/botilito-metalico-plivi-de-660-ml.webp", "/productos/dropi/2154899-efac9165b6.webp"],
  },
  {
    // Dropi: $46.900
    slug: "aro-de-luz-de-26-cm-con-tripode-de-2-metros",
    dropiId: 1475489,
    nombre: "Aro de luz de 26 cm con trípode de 2 metros",
    resumen: "Videos y fotos con buena luz en cualquier espacio.",
    descripcion:
      "Aro de luz blanca de 26 cm de diámetro con control de intensidad y de temperatura de color. El trípode llega hasta 2 metros y trae soporte para el celular. Ideal para transmisiones, maquillaje, fotos de producto o clases en línea.",
    precio: 84900,
    beneficios: [
      "Aro de 26 cm",
      "Trípode de hasta 2 m",
      "Intensidad y tono regulables",
      "Incluye soporte para celular",
    ],
    incluye: ["1 aro de luz", "1 trípode", "1 soporte para celular"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/aro-de-luz-de-26-cm-con-tripode-de-2-metros.webp", "/productos/dropi/1475489-9dc2a3d394.webp"],
  },
  {
    // Dropi: $55.000
    slug: "power-bank-de-10-000-mah-con-carga-rapida-de-22-5-w",
    dropiId: 1724433,
    nombre: "Power bank de 10.000 mAh con carga rápida de 22,5 W",
    resumen: "Batería extra con pantalla y cables integrados.",
    descripcion:
      "Batería portátil de 10.000 mAh con carga rápida de hasta 22,5 W y salidas USB, USB-C, Lightning y Micro USB para conectar varios equipos a la vez. La pantalla muestra el porcentaje restante y cuenta con protección contra sobrecarga y cortocircuito.",
    precio: 99900,
    beneficios: [
      "10.000 mAh",
      "Carga rápida de hasta 22,5 W",
      "Pantalla con porcentaje",
      "Varios equipos a la vez",
    ],
    incluye: ["1 power bank"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/power-bank-de-10-000-mah-con-carga-rapida-de-22-5-w.webp", "/productos/galeria/power-bank-de-10-000-mah-con-carga-rapida-de-22-5-w-1.webp"],
  },
  {
    // Dropi: $50.000
    slug: "audifonos-bluetooth-f50-tipo-clip",
    dropiId: 1934652,
    nombre: "Audífonos Bluetooth F50 tipo clip",
    resumen: "Escucha tu música sin tapar el oído.",
    descripcion:
      "Audífonos de diseño abierto que se sujetan como un clip y dejan oír el entorno, útiles para montar bicicleta, correr o trabajar. Ofrecen de 4 a 5 horas por carga y hasta 24 horas con el estuche, micrófono para llamadas y controles táctiles. Carga tipo C y compatibles con iOS y Android.",
    precio: 90900,
    beneficios: [
      "Diseño abierto tipo clip",
      "Hasta 24 horas con estuche",
      "Controles táctiles",
      "Resistentes al sudor",
    ],
    incluye: ["2 audífonos", "1 estuche de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/audifonos-bluetooth-f50-tipo-clip.webp", "/productos/dropi/1934652-eb32265519.webp"],
  },
  {
    // Dropi: $48.000
    slug: "aro-de-luz-rectangular-ym200-con-agarre",
    dropiId: 2110925,
    nombre: "Aro de luz rectangular YM200 con agarre",
    resumen: "Luz portátil para grabar con el celular en la mano.",
    descripcion:
      "Luz LED rectangular con asas laterales y soporte central para el celular. Cambia entre luz fría, neutra y cálida para videos, retratos o transmisiones, y se lleva con comodidad a cualquier lugar.",
    precio: 86900,
    beneficios: [
      "Asas para grabar en movimiento",
      "Soporte para celular",
      "Tres tonos de luz",
      "Liviano y portátil",
    ],
    incluye: ["1 aro de luz rectangular", "1 soporte para celular"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/aro-de-luz-rectangular-ym200-con-agarre.webp", "/productos/dropi/2110925-1bdb1a840c.webp"],
  },
  {
    // Dropi: $55.000
    slug: "tira-led-neon-ritmica-rgb-de-10-metros",
    dropiId: 2135485,
    nombre: "Tira LED neón rítmica RGB de 10 metros",
    resumen: "Luces que siguen tu música, con control y app.",
    descripcion:
      "Tira neón flexible de silicona de 10 metros que cambia de color, brillo y velocidad desde el control remoto o la aplicación. Se sincroniza con la música y se dobla con facilidad para decorar habitaciones, estudios, locales o fiestas.",
    precio: 99900,
    beneficios: [
      "10 metros de largo",
      "Se sincroniza con la música",
      "Control remoto y app",
      "Silicona flexible",
    ],
    incluye: ["1 tira LED neón de 10 m", "1 control remoto", "1 adaptador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/tira-led-neon-ritmica-rgb-de-10-metros.webp", "/productos/dropi/2135485-7be8173d42.webp"],
  },
  {
    // Dropi: $87.900
    slug: "parlante-bluetooth-movisun-fk65-de-20-w",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2158057,
    nombre: "Parlante Bluetooth Movisun FK65 de 20 W",
    resumen: "Música y radio FM para llevar a todas partes.",
    descripcion:
      "Parlante portátil Movisun con 20 W de potencia, batería recargable de hasta 4 horas y radio FM. Se conecta por Bluetooth y es cómodo para la playa, un picnic o una reunión en casa.",
    precio: 158900,
    beneficios: [
      "Potencia de 20 W",
      "Hasta 4 horas de batería",
      "Radio FM",
      "Conexión Bluetooth",
    ],
    incluye: ["1 parlante Movisun FK65"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/parlante-bluetooth-movisun-fk65-de-20-w.webp", "/productos/galeria/parlante-bluetooth-movisun-fk65-de-20-w-1.webp"],
  },
  {
    // Dropi: $69.999
    slug: "power-bank-solar-de-20-000-mah-con-linterna",
    dropiId: 2160940,
    nombre: "Power bank solar de 20.000 mAh con linterna",
    resumen: "Energía de respaldo para viajes, camping y apagones.",
    descripcion:
      "Batería portátil con capacidad anunciada de 20.000 mAh, panel solar de apoyo y linterna LED. El panel ayuda a recuperar carga en exteriores; para cargarla completa se recomienda usar corriente. Tiene pantalla con el nivel de batería y correa para llevarla.",
    precio: 126900,
    beneficios: [
      "20.000 mAh anunciados",
      "Panel solar de respaldo",
      "Linterna LED integrada",
      "Pantalla de carga",
    ],
    incluye: ["1 power bank solar"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/power-bank-solar-de-20-000-mah-con-linterna.webp", "/productos/galeria/power-bank-solar-de-20-000-mah-con-linterna-1.webp"],
  },
  {
    // Dropi: $25.900
    slug: "soporte-magnetico-para-celular-con-ventosa-al-vacio",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2183004,
    nombre: "Soporte magnético para celular con ventosa al vacío",
    resumen: "Fija el celular en el carro, la cocina o el escritorio.",
    descripcion:
      "Soporte con imanes N52 y ventosa de vacío que se bloquea al girar, para superficies lisas como vidrio, baldosa o madera lacada. Es plegable, gira 360° y deja el celular en el ángulo justo para usar el GPS, grabar o ver videos.",
    precio: 46900,
    beneficios: [
      "Imanes N52",
      "Ventosa con bloqueo",
      "Giro de 360°",
      "Plegable",
    ],
    incluye: ["1 soporte magnético"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/soporte-magnetico-para-celular-con-ventosa-al-vacio.webp", "/productos/galeria/soporte-magnetico-para-celular-con-ventosa-al-vacio-1.webp"],
  },
  {
    // Dropi: $15.700
    slug: "tripode-y-palo-selfie-con-control-bluetooth",
    dropiId: 2186089,
    nombre: "Trípode y palo selfie con control Bluetooth",
    resumen: "Toma la foto sin estirar el brazo ni pedir ayuda.",
    descripcion:
      "Palo extensible que se convierte en trípode y trae control Bluetooth para disparar a distancia. Se adapta a la mayoría de celulares y plegado mide unos 19 cm, así que cabe en cualquier bolso.",
    precio: 34900,
    beneficios: [
      "Palo selfie y trípode en uno",
      "Control Bluetooth",
      "Plegado mide unos 19 cm",
      "Para la mayoría de celulares",
    ],
    incluye: ["1 trípode selfie", "1 control Bluetooth"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/tripode-y-palo-selfie-con-control-bluetooth.webp", "/productos/dropi/2186089-882b1f90a5.webp"],
  },
  {
    // Dropi: $32.000
    slug: "hub-usb-c-multipuerto-8-en-1",
    dropiId: 2204704,
    nombre: "Hub USB-C multipuerto 8 en 1",
    resumen: "Más puertos para tu portátil con una sola conexión.",
    descripcion:
      "Adaptador USB-C que agrega ocho conexiones a tu computador: red, HDMI, USB, USB-C y lectores de memoria SD y microSD. Útil para portátiles con pocos puertos. Confirma que el USB-C de tu equipo transmita video si vas a usar el HDMI.",
    precio: 57900,
    beneficios: [
      "8 conexiones en un solo equipo",
      "Salida HDMI y puerto de red",
      "Lector SD y microSD",
      "Compacto",
    ],
    incluye: ["1 hub USB-C 8 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/hub-usb-c-multipuerto-8-en-1.webp", "/productos/dropi/2204704-c9afa034fa.webp"],
  },
  {
    // Dropi: $26.999
    slug: "audifonos-bluetooth-air39-con-estuche-transparente",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2217726,
    nombre: "Audífonos Bluetooth Air39 con estuche transparente",
    resumen: "Estuche luminoso con nivel de batería a la vista.",
    descripcion:
      "Audífonos inalámbricos con Bluetooth 5.3 que se conectan al abrir el estuche. La pantalla LED muestra la carga de los audífonos y del estuche, y se recargan por USB-C. El color se envía según disponibilidad.",
    precio: 48900,
    beneficios: [
      "Bluetooth 5.3",
      "Pantalla LED de batería",
      "Conexión automática",
      "Carga USB-C",
    ],
    incluye: ["2 audífonos", "1 estuche de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/audifonos-bluetooth-air39-con-estuche-transparente.webp", "/productos/dropi/2217726-51ad9e90c1.webp"],
  },
  {
    // Dropi: $20.500
    slug: "cargador-de-pared-con-6-puertos-pkg105",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2237739,
    nombre: "Cargador de pared con 6 puertos PKG105",
    resumen: "Carga celular, tablet y reloj desde un solo tomacorriente.",
    descripcion:
      "Cargador de pared con 3 puertos USB-A y 3 tipo C, con potencia combinada de hasta 200 W según el fabricante, que se reparte entre los equipos conectados. Tiene protección contra sobrecarga y sobrecalentamiento y funciona con 110 a 240 V. No incluye cables.",
    precio: 36900,
    beneficios: [
      "3 puertos USB-A y 3 tipo C",
      "Carga varios equipos a la vez",
      "Protección contra sobrecarga",
      "Compacto para viajar",
    ],
    incluye: ["1 cargador PKG105 (sin cables)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/cargador-de-pared-con-6-puertos-pkg105.webp", "/productos/dropi/2237739-20d0fd51a0.webp"],
  },
  {
    // Dropi: $135.000
    slug: "camara-wifi-solar-giratoria-ql01-para-exterior",
    dropiId: 2247371,
    nombre: "Cámara WiFi solar giratoria QL01 para exterior",
    resumen: "Vigila tu casa con ayuda de la energía solar.",
    descripcion:
      "Cámara de seguridad para exterior con panel solar, conexión WiFi, cabezal giratorio y luces LED integradas. Ves la imagen desde el celular y la ubicas donde no llega fácil un tomacorriente. Antes de instalarla, revisa que la señal WiFi llegue bien al sitio.",
    precio: 243900,
    beneficios: [
      "Panel solar incluido",
      "Conexión WiFi",
      "Cabezal giratorio",
      "Luces LED integradas",
    ],
    incluye: ["1 cámara QL01", "1 panel solar"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/camara-wifi-solar-giratoria-ql01-para-exterior.webp", "/productos/galeria/camara-wifi-solar-giratoria-ql01-para-exterior-1.webp"],
  },
  {
    // Dropi: $65.900
    slug: "cargador-rapido-para-carro-5-en-1-de-180-w",
    dropiId: 2250502,
    nombre: "Cargador rápido para carro 5 en 1 de 180 W",
    resumen: "Cables retráctiles y puertos USB en un solo cargador.",
    descripcion:
      "Cargador para la toma de 12 V o 24 V del vehículo con cables retráctiles integrados y puertos USB adicionales, con potencia total de hasta 180 W según el fabricante. Mantiene cargados varios equipos sin cables regados en el carro.",
    precio: 118900,
    beneficios: [
      "Cables retráctiles",
      "Varios equipos a la vez",
      "Para vehículos de 12 V y 24 V",
      "Formato compacto",
    ],
    incluye: ["1 cargador para carro 5 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/cargador-rapido-para-carro-5-en-1-de-180-w.webp", "/productos/galeria/cargador-rapido-para-carro-5-en-1-de-180-w-1.webp"],
  },
  {
    // Dropi: $10.000
    slug: "soporte-de-celular-para-bicicleta",
    dropiId: 2268537,
    nombre: "Soporte de celular para bicicleta",
    resumen: "Lleva el GPS a la vista mientras pedaleas.",
    descripcion:
      "Soporte que se fija al manubrio de la bicicleta y sujeta el celular con mordazas acolchadas. Permite girarlo y acomodar el ángulo para ver la ruta sin soltar las manos del manubrio.",
    precio: 34900,
    beneficios: [
      "Se fija al manubrio",
      "Sujeción acolchada",
      "Ángulo ajustable",
      "Instalación sencilla",
    ],
    incluye: ["1 soporte para bicicleta"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/soporte-de-celular-para-bicicleta.webp", "/productos/dropi/2268537-a97f4a6b29.webp"],
  },
  {
    // Dropi: $13.600
    slug: "soporte-de-celular-para-espejo-retrovisor",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2275606,
    nombre: "Soporte de celular para espejo retrovisor",
    resumen: "El GPS a la altura de los ojos, sin ocupar el tablero.",
    descripcion:
      "Soporte que se cuelga del brazo del retrovisor, sin herramientas ni ventosas. El brazo articulado ajusta altura y ángulo, y cuatro garras con goma sujetan el celular. Gira 360° y se pliega cuando no lo usas.",
    precio: 34900,
    beneficios: [
      "No usa ventosa ni imán",
      "4 garras con goma",
      "Giro de 360°",
      "Plegable",
    ],
    incluye: ["1 soporte para retrovisor"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/soporte-de-celular-para-espejo-retrovisor.webp", "/productos/dropi/2275606-dae46f58b0.webp"],
  },
  {
    // Dropi: $14.500
    slug: "cargador-rapido-mtf-mt-36-de-45-w-con-cable",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2279296,
    nombre: "Cargador rápido MTF MT-36 de 45 W con cable",
    resumen: "Carga rápida para celulares con entrada USB-C.",
    descripcion:
      "Cargador de pared MTF con potencia máxima indicada de 45 W y cable USB a tipo C. Su chip inteligente ajusta la carga según el equipo y protege contra fallas. La velocidad depende de la compatibilidad de tu celular.",
    precio: 34900,
    beneficios: [
      "Hasta 45 W",
      "Cable tipo C incluido",
      "Ajuste inteligente de carga",
      "Protección integrada",
    ],
    incluye: ["1 cargador MT-36", "1 cable USB a tipo C"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/cargador-rapido-mtf-mt-36-de-45-w-con-cable.webp", "/productos/galeria/cargador-rapido-mtf-mt-36-de-45-w-con-cable-1.webp"],
  },
  {
    // Dropi: $61.000
    slug: "audifonos-deportivos-havit-ows915",
    dropiId: 2279735,
    nombre: "Audífonos deportivos Havit OWS915",
    resumen: "Oreja abierta y hasta 64 horas con el estuche.",
    descripcion:
      "Audífonos Havit de diseño abierto con gancho para correr o entrenar sin dejar de oír el entorno. Dan hasta 8,5 horas por carga y 64 horas con el estuche, tienen Bluetooth 5.4, resistencia IPX5 al sudor y micrófono con reducción de ruido para llamadas.",
    precio: 109900,
    beneficios: [
      "Hasta 64 horas con estuche",
      "Bluetooth 5.4",
      "Resistencia IPX5",
      "Se conectan a dos equipos",
    ],
    incluye: ["2 audífonos Havit OWS915", "1 estuche de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/audifonos-deportivos-havit-ows915.webp", "/productos/dropi/2279735-00438824e2.webp"],
  },
  {
    // Dropi: $15.000
    slug: "hub-usb-3-0-de-4-puertos",
    dropiId: 2280174,
    nombre: "Hub USB 3.0 de 4 puertos",
    resumen: "Cuatro puertos más para tu computador.",
    descripcion:
      "Adaptador que convierte un puerto USB en cuatro para conectar teclado, mouse, memorias, discos o impresora al mismo tiempo. Es USB 3.0, así que transfiere archivos más rápido que un hub 2.0, y no necesita programas.",
    precio: 34900,
    beneficios: [
      "4 puertos adicionales",
      "USB 3.0",
      "Conectar y usar",
      "Tamaño de bolsillo",
    ],
    incluye: ["1 hub USB 3.0"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/hub-usb-3-0-de-4-puertos.webp", "/productos/dropi/2280174-b327675bc4.webp"],
  },
  {
    // Dropi: $89.900
    slug: "power-bank-magnetico-movisun-i-1050",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2280228,
    nombre: "Power bank magnético Movisun I-1050",
    resumen: "10.000 mAh con cables integrados y carga magnética.",
    descripcion:
      "Batería Movisun de 10.000 mAh con salida de hasta 22,5 W y dos cables tipo C incorporados. Se pega a los celulares con carga magnética y también carga por cable los que no la tienen.",
    precio: 161900,
    beneficios: [
      "10.000 mAh",
      "Salida de hasta 22,5 W",
      "2 cables incorporados",
      "Carga magnética",
    ],
    incluye: ["1 power bank Movisun I-1050"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/power-bank-magnetico-movisun-i-1050.webp", "/productos/galeria/power-bank-magnetico-movisun-i-1050-1.webp"],
  },
  {
    // Dropi: $104.000
    slug: "camara-wifi-de-doble-lente-para-exterior",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2281038,
    nombre: "Cámara WiFi de doble lente para exterior",
    resumen: "Dos ángulos en una sola cámara, de día y de noche.",
    descripcion:
      "Cámara de seguridad con dos lentes que muestran dos imágenes a la vez en el celular, con la app V380. La lente inferior gira 355° en horizontal y 90° en vertical. Tiene visión nocturna de hasta 40 m, alertas por movimiento y carcasa IP66. Admite memoria de hasta 128 GB, que no está incluida.",
    precio: 187900,
    beneficios: [
      "Doble lente",
      "Gira 355°",
      "Visión nocturna",
      "Resistente al agua IP66",
    ],
    incluye: ["1 cámara WiFi de doble lente"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/camara-wifi-de-doble-lente-para-exterior.webp", "/productos/dropi/2281038-4a71ebfc58.webp"],
  },
  {
    // Dropi: $74.900
    slug: "power-bank-moxom-mx-pb156-de-30-000-mah",
    dropiId: 2296441,
    nombre: "Power bank Moxom MX-PB156 de 30.000 mAh",
    resumen: "Para varios días fuera de casa, con cables incluidos.",
    descripcion:
      "Batería Moxom de 30.000 mAh con carga rápida de hasta 22,5 W por USB-A y 20 W por USB-C. Trae cables USB-C y Lightning integrados, pantalla con el porcentaje de batería y correa para cargarla.",
    precio: 134900,
    beneficios: [
      "30.000 mAh",
      "Cables USB-C y Lightning integrados",
      "Pantalla digital",
      "Hasta 4 salidas",
    ],
    incluye: ["1 power bank Moxom"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/power-bank-moxom-mx-pb156-de-30-000-mah.webp", "/productos/galeria/power-bank-moxom-mx-pb156-de-30-000-mah-1.webp"],
  },
  {
    // Dropi: $91.000
    slug: "camara-wifi-tipo-bombillo-de-360",
    dropiId: 2323635,
    nombre: "Cámara WiFi tipo bombillo de 360°",
    resumen: "Se enrosca como un bombillo y vigila toda la habitación.",
    descripcion:
      "Cámara OKEY A01-L para interiores que se instala en un portalámparas común. Ofrece vista panorámica de 360°, resolución anunciada de 3 MP, visión nocturna, detección de movimiento y audio en dos vías con la app V380 Pro. Funciona con WiFi de 2,4 GHz.",
    precio: 163900,
    beneficios: [
      "Instalación tipo bombillo",
      "Vista de 360°",
      "Audio en dos vías",
      "Detección de movimiento",
    ],
    incluye: ["1 cámara tipo bombillo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/camara-wifi-tipo-bombillo-de-360.webp", "/productos/galeria/camara-wifi-tipo-bombillo-de-360-1.webp"],
  },
  {
    // Dropi: $29.000
    slug: "parlante-bluetooth-ms-t05-con-radio-fm",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2355492,
    nombre: "Parlante Bluetooth MS-T05 con radio FM",
    resumen: "Pequeño, con asa y muchas formas de escuchar.",
    descripcion:
      "Parlante portátil de 3 pulgadas con Bluetooth, radio FM, entrada USB, memoria TF y auxiliar. Batería recargable por tipo C, luz azul que se puede apagar y botones para cambiar canción o modo.",
    precio: 52900,
    beneficios: [
      "Bluetooth, USB, TF y auxiliar",
      "Radio FM",
      "Batería recargable tipo C",
      "Asa de transporte",
    ],
    incluye: ["1 parlante MS-T05"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: ["/productos/parlante-bluetooth-ms-t05-con-radio-fm.webp", "/productos/dropi/2355492-6186e55c61.webp"],
  },
  {
    // Dropi: $10.900
    slug: "soporte-plegable-de-celular-para-escritorio",
    dropiId: 2357671,
    nombre: "Soporte plegable de celular para escritorio",
    resumen: "Videollamadas y clases con las manos libres.",
    descripcion:
      "Base liviana que sostiene el celular en un ángulo cómodo para trabajar, estudiar o ver videos. Se pliega para guardarla en el bolso. Elige entre negro, blanco, rosado o verde menta.",
    precio: 34900,
    beneficios: [
      "Ángulo cómodo",
      "Plegable",
      "Liviano",
      "Para escritorio o mesa de noche",
    ],
    incluye: ["1 soporte de escritorio"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    variantes: {
      etiqueta: "Color",
      opciones: [
        { id: "negro", nombre: "Negro", dropiId: 2357656, imagen: "/productos/dropi/2357656-617975e94e.webp" },
        { id: "blanco", nombre: "Blanco", dropiId: 2357709, imagen: "/productos/dropi/2357709-990cb1584d.webp" },
        { id: "rosado", nombre: "Rosado", dropiId: 2357689, imagen: "/productos/dropi/2357689-a8e5b94df1.webp" },
        { id: "verde-menta", nombre: "Verde menta", dropiId: 2357671, imagen: "/productos/dropi/2357671-5da2fef871.webp" },
      ],
    },
    imagenes: ["/productos/soporte-plegable-de-celular-para-escritorio.webp", "/productos/dropi/2357671-5da2fef871.webp", "/productos/dropi/2357656-617975e94e.webp", "/productos/dropi/2357709-990cb1584d.webp", "/productos/dropi/2357689-a8e5b94df1.webp"],
  },
  {
    // Dropi: $45.000
    slug: "organizador-acrilico-de-maquillaje-con-cajones",
    dropiId: 1848982,
    nombre: "Organizador acrílico de maquillaje con cajones",
    resumen: "Labiales, brochas y cremas ordenados y a la vista.",
    descripcion:
      "Organizador transparente de varios niveles con cajones y compartimentos superiores para labiales, brochas, esmaltes y cremas. Al ver todo de una vez, encuentras rápido lo que buscas y no compras repetido.",
    precio: 81900,
    beneficios: [
      "Acrílico transparente",
      "Cajones y compartimentos",
      "Ahorra espacio en el tocador",
      "Fácil de limpiar",
    ],
    incluye: ["1 organizador acrílico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: ["/productos/organizador-acrilico-de-maquillaje-con-cajones.webp", "/productos/dropi/1848982-4b4727cb86.webp"],
  },
  {
    // Dropi: $30.900
    slug: "neceser-de-maquillaje-con-divisiones",
    dropiId: 2370510,
    nombre: "Neceser de maquillaje con divisiones",
    resumen: "Tu maquillaje protegido en casa o de viaje.",
    descripcion:
      "Estuche rectangular en poliéster con asa, ranuras para brochas en la tapa y separadores internos para bases, polvos, labiales y frascos. Es fácil de cargar y cabe en la maleta. Elige entre gris, rosado o verde menta.",
    precio: 55900,
    beneficios: [
      "Espacio para brochas",
      "Divisiones internas",
      "Asa superior",
      "Tamaño de viaje",
    ],
    incluye: ["1 neceser organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    variantes: {
      etiqueta: "Color",
      opciones: [
        { id: "gris", nombre: "Gris", dropiId: 2370510, imagen: "/productos/dropi/2370510-4d7554903a.webp" },
        { id: "rosado", nombre: "Rosado", dropiId: 2370531, imagen: "/productos/dropi/2370531-b2805db399.webp" },
        { id: "verde-menta", nombre: "Verde menta", dropiId: 2370711, imagen: "/productos/dropi/2370711-df23811b38.webp" },
      ],
    },
    imagenes: ["/productos/neceser-de-maquillaje-con-divisiones.webp", "/productos/dropi/2370510-4d7554903a.webp", "/productos/dropi/2370531-b2805db399.webp", "/productos/dropi/2370711-df23811b38.webp"],
  },
  {
    // Dropi: $15.900
    slug: "tangram-de-madera-para-ninos",
    dropiId: 1914050,
    nombre: "Tangram de madera para niños",
    resumen: "Siete piezas y cientos de figuras por armar.",
    descripcion:
      "Juego clásico de piezas geométricas de colores que se unen para formar animales, casas y figuras. Estimula la concentración, la creatividad y la percepción espacial. Es de madera, el tablero mide 19,5 x 19,5 cm y se recomienda desde los 3 años.",
    precio: 34900,
    beneficios: [
      "Piezas de madera",
      "Estimula la lógica",
      "Para jugar solo o en familia",
      "Desde los 3 años",
    ],
    incluye: ["1 tangram con tablero"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/tangram-de-madera-para-ninos.webp", "/productos/dropi/1914050-dbf8ad2d73.webp"],
  },
  {
    // Dropi: $19.900
    slug: "rompecabezas-y-tablero-de-trazos-2-en-1",
    dropiId: 1936176,
    nombre: "Rompecabezas y tablero de trazos 2 en 1",
    resumen: "Por un lado se arma, por el otro se escribe.",
    descripcion:
      "Tablero de madera de doble cara: un rompecabezas de piezas gruesas y, al girarlo, una pizarra blanca con abecedario, números y guías para practicar trazos. Trae marcador con borrador. Mide 23 x 18 cm y se recomienda desde los 3 años.",
    precio: 35900,
    beneficios: [
      "Dos actividades en un juguete",
      "Marcador con borrador",
      "Piezas gruesas",
      "Desde los 3 años",
    ],
    incluye: ["1 tablero con rompecabezas", "1 marcador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/rompecabezas-y-tablero-de-trazos-2-en-1.webp", "/productos/dropi/1936176-d5e60164b6.webp"],
  },
  {
    // Dropi: $15.900
    slug: "rompecabezas-de-madera-de-animales-2-en-1",
    dropiId: 1939071,
    nombre: "Rompecabezas de madera de animales 2 en 1",
    resumen: "Dos animalitos para armar en una sola tabla.",
    descripcion:
      "Tabla de madera con dos rompecabezas de animales y piezas de buen tamaño para manos pequeñas. Ayuda a ejercitar la coordinación y la paciencia. Mide 29 x 22 cm y se recomienda desde los 3 años. El diseño puede variar.",
    precio: 34900,
    beneficios: [
      "Dos rompecabezas en uno",
      "Madera colorida",
      "Piezas fáciles de agarrar",
      "Desde los 3 años",
    ],
    incluye: ["1 tabla con 2 rompecabezas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/rompecabezas-de-madera-de-animales-2-en-1.webp", "/productos/dropi/1939071-b6f4625762.webp"],
  },
  {
    // Dropi: $32.500
    slug: "triqui-electronico-con-luces",
    dropiId: 1943664,
    nombre: "Triqui electrónico con luces",
    resumen: "El clásico tres en línea, ahora con luces y botones.",
    descripcion:
      "Juego electrónico portátil de triqui para retar a familiares y amigos en casa o de viaje. Cada casilla se ilumina al presionarla y las partidas son rápidas. Funciona con pilas, que no vienen incluidas.",
    precio: 58900,
    beneficios: [
      "Partidas rápidas",
      "Casillas con luz",
      "Portátil",
      "Para todas las edades escolares",
    ],
    incluye: ["1 triqui electrónico", "1 manual (pilas no incluidas)"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/triqui-electronico-con-luces.webp", "/productos/galeria/triqui-electronico-con-luces-1.webp"],
  },
  {
    // Dropi: $71.900
    slug: "carro-a-control-remoto-transparente-con-luces",
    dropiId: 1984839,
    nombre: "Carro a control remoto transparente con luces",
    resumen: "Se ven los engranajes girar mientras corre.",
    descripcion:
      "Carro a control remoto en plástico ABS transparente que deja ver sus engranajes en movimiento y sus luces de colores. El carro usa batería recargable incluida y mide 20 x 9 x 5 cm. Recomendado desde los 3 años.",
    precio: 129900,
    beneficios: [
      "Engranajes a la vista",
      "Luces de colores",
      "Batería recargable incluida",
      "Desde los 3 años",
    ],
    incluye: ["1 carro", "1 control remoto", "Baterías"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/carro-a-control-remoto-transparente-con-luces.webp", "/productos/dropi/1984839-188273ba35.webp"],
  },
  {
    // Dropi: $23.900
    slug: "tablero-magico-lcd-de-12-pulgadas",
    dropiId: 1985444,
    nombre: "Tablero mágico LCD de 12 pulgadas",
    resumen: "Dibuja, borra y vuelve a empezar sin gastar papel.",
    descripcion:
      "Tableta de escritura LCD para dibujar, practicar letras o dejar notas. Se borra con un botón y tiene bloqueo para no perder el dibujo. Incluye lápiz y batería, mide 28 x 18 cm y se recomienda desde los 3 años.",
    precio: 43900,
    beneficios: [
      "Sin papel ni tinta",
      "Botón de borrado y bloqueo",
      "Incluye lápiz y batería",
      "Desde los 3 años",
    ],
    incluye: ["1 tablero LCD", "1 lápiz"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/tablero-magico-lcd-de-12-pulgadas.webp", "/productos/dropi/1985444-7782aeb925.webp"],
  },
  {
    // Dropi: $34.900
    slug: "juego-de-mesa-de-bloques-y-patrones",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2227049,
    nombre: "Juego de mesa de bloques y patrones",
    resumen: "Gana quien arme primero el patrón de la tarjeta.",
    descripcion:
      "Juego de agilidad para hasta 4 jugadores: cada uno recibe cubos y debe completar el patrón de la tarjeta antes que los demás. Trabaja la memoria, la concentración y la coordinación en partidas cortas y divertidas.",
    precio: 62900,
    beneficios: [
      "Hasta 4 jugadores",
      "Partidas rápidas",
      "Estimula memoria y agilidad",
      "Plan para toda la familia",
    ],
    incluye: ["1 juego con cubos y tarjetas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/juego-de-mesa-de-bloques-y-patrones.webp", "/productos/galeria/juego-de-mesa-de-bloques-y-patrones-1.webp"],
  },
  {
    // Dropi: $285.900
    slug: "mesa-didactica-de-bloques-de-88-piezas",
    dropiId: 2279309,
    nombre: "Mesa didáctica de bloques de 88 piezas",
    resumen: "Construcción, pista de canicas y orden en una sola mesa.",
    descripcion:
      "Mesa de juego con superficie para armar bloques, pista de canicas y bandejas laterales para guardar las piezas. Sus 88 piezas invitan a construir y ejercitan la coordinación. Trae piezas pequeñas: úsala con supervisión de un adulto.",
    precio: 514900,
    beneficios: [
      "88 piezas",
      "Pista de canicas",
      "Bandejas para organizar",
      "Superficie para construir",
    ],
    incluye: ["1 mesa", "88 piezas de juego"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/mesa-didactica-de-bloques-de-88-piezas.webp", "/productos/galeria/mesa-didactica-de-bloques-de-88-piezas-1.webp"],
  },
  {
    // Dropi: $42.000
    slug: "bloques-magneticos-de-construccion-x56",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2336187,
    nombre: "Bloques magnéticos de construcción x56",
    resumen: "Castillos y torres que se unen con imanes.",
    descripcion:
      "Set de 56 mini piezas magnéticas de colores traslúcidos con bordes redondeados y estuche metálico para guardarlas. Recomendado de 3 a 8 años, siempre con supervisión de un adulto por contener imanes y piezas pequeñas.",
    precio: 75900,
    beneficios: [
      "56 piezas magnéticas",
      "Estuche metálico",
      "Bordes redondeados",
      "Estimula la creatividad",
    ],
    incluye: ["56 piezas magnéticas", "1 estuche metálico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/bloques-magneticos-de-construccion-x56.webp", "/productos/dropi/2336187-83425a9f97.webp"],
  },
  {
    // Dropi: $35.000
    slug: "tablero-didactico-de-madera-7-en-1",
    dropiId: 2356961,
    nombre: "Tablero didáctico de madera 7 en 1",
    resumen: "Letras, números, figuras y pesca en un solo juguete.",
    descripcion:
      "Tablero de madera de inspiración Montessori con abecedario, números del 1 al 10, figuras geométricas, medios de transporte, aros para contar y juego de pesca. Enseña a reconocer, clasificar y encajar jugando. Trae piezas pequeñas: acompaña siempre el juego.",
    precio: 63900,
    beneficios: [
      "7 actividades",
      "Madera de colores",
      "Letras, números y figuras",
      "Incluye juego de pesca",
    ],
    incluye: ["1 tablero 7 en 1 con sus piezas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/tablero-didactico-de-madera-7-en-1.webp", "/productos/galeria/tablero-didactico-de-madera-7-en-1-1.webp"],
  },
  {
    // Dropi: $174.004
    slug: "computador-didactico-infantil-con-mouse",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1475472,
    nombre: "Computador didáctico infantil con mouse",
    resumen: "Letras, matemáticas, música y juegos en español.",
    descripcion:
      "Computador de juguete con pantalla, teclado y mouse que trae actividades de letras, ortografía, sinónimos, sumas, restas, multiplicación y división, además de música y juegos. No se conecta a internet.",
    precio: 313900,
    beneficios: [
      "Actividades de lenguaje y matemáticas",
      "Música y juegos",
      "Teclado y mouse",
      "Sin conexión a internet",
    ],
    incluye: ["1 computador didáctico", "1 mouse"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/computador-didactico-infantil-con-mouse.webp", "/productos/dropi/1475472-c63e6844ef.webp"],
  },
  {
    // Dropi: $18.000
    slug: "lampara-solar-led-con-sensor-de-movimiento",
    dropiId: 1938048,
    nombre: "Lámpara solar LED con sensor de movimiento",
    resumen: "Se enciende sola cuando alguien se acerca.",
    descripcion:
      "Lámpara de pared para exterior que se carga con el sol durante el día y alumbra al detectar movimiento en la noche. Útil para patios, entradas, garajes y terrazas, sin cables ni consumo de energía.",
    precio: 34900,
    beneficios: [
      "Carga solar",
      "Sensor de movimiento",
      "Sin cableado",
      "Para exteriores",
    ],
    incluye: ["1 lámpara solar LED"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-solar-led-con-sensor-de-movimiento.webp", "/productos/dropi/1938048-a555a3fc7e.webp"],
  },
  {
    // Dropi: $10.900
    slug: "cepillo-de-limpieza-multifuncional",
    dropiId: 2302920,
    nombre: "Cepillo de limpieza multifuncional",
    resumen: "Cerdas y escobilla para ranuras y ventanas.",
    descripcion:
      "Cepillo con mango cómodo y raspador en el borde para limpiar rieles de ventanas, juntas de baldosa, baños y rincones difíciles. Reemplaza varios utensilios de aseo en las tareas del día a día.",
    precio: 34900,
    beneficios: [
      "Llega a ranuras y rincones",
      "Mango cómodo",
      "Cerdas resistentes",
      "Para cocina, baño y ventanas",
    ],
    incluye: ["1 cepillo multifuncional"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/cepillo-de-limpieza-multifuncional.webp", "/productos/galeria/cepillo-de-limpieza-multifuncional-1.webp"],
  },
  {
    // Dropi: $20.000
    slug: "luz-nocturna-led-recargable-con-sensor",
    dropiId: 2307431,
    nombre: "Luz nocturna LED recargable con sensor",
    resumen: "Ilumina pasillos y clósets sin buscar el interruptor.",
    descripcion:
      "Luz LED con sensor que se enciende al detectar movimiento, recargable por USB y con 3 tonos de luz. Se pega con adhesivo, sin perforar la pared. Ideal para clósets, escaleras, pasillos y habitaciones.",
    precio: 36900,
    beneficios: [
      "Sensor de movimiento",
      "3 tonos de luz",
      "Recargable por USB",
      "Instalación adhesiva",
    ],
    incluye: ["1 luz LED con sensor", "1 cable USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/luz-nocturna-led-recargable-con-sensor.webp", "/productos/dropi/2307431-a090024703.webp"],
  },
  {
    // Dropi: $25.000
    slug: "tapetes-absorbentes-antideslizantes-para-cocina-x2",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2374755,
    nombre: "Tapetes absorbentes antideslizantes para cocina x2",
    resumen: "Piso seco frente al lavaplatos y la estufa.",
    descripcion:
      "Juego de dos tapetes, uno largo y uno corto, que absorben el agua y secan rápido. La base de goma se agarra al piso para evitar resbalones. El diseño se envía según disponibilidad.",
    precio: 45900,
    beneficios: [
      "Juego de 2 tapetes",
      "Absorben y secan rápido",
      "Base antideslizante",
      "Resistentes al uso diario",
    ],
    incluye: ["1 tapete largo", "1 tapete corto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/tapetes-absorbentes-antideslizantes-para-cocina-x2.webp", "/productos/galeria/tapetes-absorbentes-antideslizantes-para-cocina-x2-1.webp"],
  },
  {
    // Dropi: $55.000
    slug: "organizador-esquinero-de-bano-con-4-estantes",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 1734963,
    nombre: "Organizador esquinero de baño con 4 estantes",
    resumen: "Aprovecha la esquina de la ducha sin perforar.",
    descripcion:
      "Torre esquinera con 4 estantes plásticos y tubo que se ajusta por presión entre el piso y el techo. Resiste el agua y organiza champús, jabones y accesorios. Cada estante mide unos 30 cm de ancho y la estructura llega a 1,6 m o más según el ajuste.",
    precio: 99900,
    beneficios: [
      "4 estantes",
      "Aprovecha las esquinas",
      "Resistente al agua",
      "Se ajusta por presión",
    ],
    incluye: ["1 organizador esquinero"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/organizador-esquinero-de-bano-con-4-estantes.webp", "/productos/galeria/organizador-esquinero-de-bano-con-4-estantes-1.webp"],
  },
  {
    // Dropi: $9.000
    slug: "canasta-organizadora-para-colgar",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2383735,
    nombre: "Canasta organizadora para colgar",
    resumen: "Orden rápido en el baño, la cocina o la lavandería.",
    descripcion:
      "Canasta plástica con gancho para colgarla en la ducha, una barra o una puerta. Guarda jabones, cremas, esponjas o ganchos de ropa, y sus orificios dejan escurrir el agua. El color se envía según disponibilidad.",
    precio: 34900,
    beneficios: [
      "Se cuelga donde la necesites",
      "Deja escurrir el agua",
      "Liviana y resistente",
      "Muchos usos en casa",
    ],
    incluye: ["1 canasta organizadora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/canasta-organizadora-para-colgar.webp", "/productos/dropi/2383735-79af15b482.webp"],
  },
  {
    // Dropi: $13.300
    slug: "correa-retractil-para-perro",
    dropiId: 858784,
    nombre: "Correa retráctil para perro",
    resumen: "Paseos con libertad y control.",
    descripcion:
      "Correa de nailon que se extiende y se recoge según el paso de tu perro, con botón de freno y mosquetón metálico. Alcanza entre 3 y 5 metros según la referencia disponible. El color se envía según disponibilidad.",
    precio: 34900,
    beneficios: [
      "Se extiende y recoge sola",
      "Botón de freno",
      "Mosquetón metálico",
      "Mango ergonómico",
    ],
    incluye: ["1 correa retráctil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/correa-retractil-para-perro.webp", "/productos/dropi/858784-ec9d39218d.webp"],
  },
  {
    // Dropi: $25.000
    slug: "capa-impermeable-para-mascota-talla-s",
    dropiId: 955138,
    nombre: "Capa impermeable para mascota talla S",
    resumen: "Paseos bajo la lluvia sin mojarse.",
    descripcion:
      "Impermeable con capucha para perros pequeños y gatos, en talla S. Protege el lomo y el pecho de la lluvia y se seca rápido. Mide a tu mascota antes de pedirlo. El color se envía según disponibilidad.",
    precio: 45900,
    beneficios: [
      "Tela impermeable",
      "Con capucha",
      "Talla S",
      "Fácil de poner",
    ],
    incluye: ["1 capa impermeable talla S"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/capa-impermeable-para-mascota-talla-s.webp", "/productos/dropi/955138-152024d585.webp"],
  },
  {
    // Dropi: $13.900
    slug: "plato-plegable-con-clip-para-mascotas",
    dropiId: 1523255,
    nombre: "Plato plegable con clip para mascotas",
    resumen: "Agua y comida en cualquier paseo.",
    descripcion:
      "Tazón plegable de TPE con clip para colgarlo del morral o la correa. Abierto mide 17 cm de diámetro y 6,5 cm de alto; plegado casi no ocupa espacio. Se enjuaga después de cada uso.",
    precio: 34900,
    beneficios: [
      "Se pliega por completo",
      "Clip para colgar",
      "Material resistente al agua",
      "Fácil de lavar",
    ],
    incluye: ["1 plato plegable con clip"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/plato-plegable-con-clip-para-mascotas.webp", "/productos/dropi/1523255-c8375d5c7f.webp"],
  },
  {
    // Dropi: $20.000
    slug: "tapete-recolector-de-arena-para-gatos",
    dropiId: 2165253,
    nombre: "Tapete recolector de arena para gatos",
    resumen: "Menos arena regada por la casa.",
    descripcion:
      "Tapete de doble capa de 30 x 45 cm con superficie tipo panal: atrapa la arena de las patas al salir del arenero y la guarda adentro para devolverla a la caja. Es de EVA suave, impermeable y fácil de limpiar.",
    precio: 36900,
    beneficios: [
      "Doble capa con panal",
      "Permite reutilizar la arena",
      "EVA impermeable",
      "Mide 30 x 45 cm",
    ],
    incluye: ["1 tapete de 30 x 45 cm"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/tapete-recolector-de-arena-para-gatos.webp", "/productos/dropi/2165253-f1b7deecc1.webp"],
  },
  {
    // Dropi: $29.000
    slug: "kit-de-peluqueria-inalambrico-para-mascotas",
    // Oculto: el proveedor lo desactivó, archivó o retiró de Dropi (revisado el 2026-12-29).
    oculto: true,
    dropiId: 2185075,
    nombre: "Kit de peluquería inalámbrico para mascotas",
    resumen: "Arregla el pelo de tu mascota en casa.",
    descripcion:
      "Máquina inalámbrica de bajo ruido con cuchilla intercambiable y accesorios para corte y aseo. Trae 4 peines guía para elegir el largo. Mantén las cuchillas limpias y avanza con calma para que tu mascota se acostumbre.",
    precio: 52900,
    beneficios: [
      "Inalámbrica y silenciosa",
      "4 peines guía",
      "Incluye cortaúñas y tijeras",
      "Recargable",
    ],
    incluye: ["1 máquina", "4 peines guía", "1 brocha", "1 lima", "1 cortaúñas", "1 peine", "1 tijeras", "1 cable de carga"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/kit-de-peluqueria-inalambrico-para-mascotas.webp", "/productos/dropi/2185075-b56e09428c.webp"],
  },
  {
    // Dropi: $202.900
    slug: "arbol-rascador-para-gatos-tipo-tronco",
    dropiId: 2268924,
    nombre: "Árbol rascador para gatos tipo tronco",
    resumen: "Para trepar, esconderse y rascar sin dañar muebles.",
    descripcion:
      "Torre rascadora con forma de tronco, varios niveles y juguetes colgantes. Mide 92 cm de alto por 38 cm de ancho y su base amplia le da estabilidad. Ubícala sobre una superficie pareja dentro de casa.",
    precio: 365900,
    beneficios: [
      "Varios niveles para explorar",
      "Juguetes colgantes",
      "92 cm de alto",
      "Base amplia y estable",
    ],
    incluye: ["1 árbol rascador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/arbol-rascador-para-gatos-tipo-tronco.webp", "/productos/galeria/arbol-rascador-para-gatos-tipo-tronco-1.webp"],
  },
  {
    // Dropi: $54.900
    slug: "rascador-protector-de-sofa-para-gatos",
    dropiId: 2299025,
    nombre: "Rascador protector de sofá para gatos",
    resumen: "Tu gato rasca aquí y no en el brazo del sofá.",
    descripcion:
      "Superficie resistente que se coloca sobre el brazo o el costado del sofá para que tu gato afile sus uñas sin dañar el tapizado. Es portátil, discreta y la puedes mover de un mueble a otro.",
    precio: 98900,
    beneficios: [
      "Protege sofás y sillones",
      "Superficie resistente",
      "Portátil",
      "Incluye pelota de juego",
    ],
    incluye: ["1 rascador protector"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/rascador-protector-de-sofa-para-gatos.webp", "/productos/galeria/rascador-protector-de-sofa-para-gatos-1.webp"],
  },
  {
    // Dropi: $40.000
    slug: "bebedero-antiderrames-para-mascotas",
    dropiId: 1849175,
    nombre: "Bebedero antiderrames para mascotas",
    resumen: "Piso seco y agua limpia por más tiempo.",
    descripcion:
      "Tazón con disco flotante que regula la cantidad de agua: tu mascota bebe despacio, sin mojarse el hocico ni regar el piso. El borde ancho evita derrames al moverlo y se desarma para lavarlo.",
    precio: 72900,
    beneficios: [
      "Disco flotante",
      "Evita regueros",
      "Tu mascota bebe más despacio",
      "Se desarma para lavar",
    ],
    incluye: ["1 bebedero antiderrames"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/bebedero-antiderrames-para-mascotas.webp", "/productos/dropi/1849175-15e4570d90.webp"],
  },
  {
    // Dropi: $22.366
    slug: "cafetera-moka-de-aluminio-de-100-ml",
    dropiId: 1089865,
    nombre: "Cafetera moka de aluminio de 100 ml",
    resumen: "Dos tintos recién hechos en la estufa.",
    descripcion:
      "Cafetera moka pequeña de 100 ml, ideal para preparar dos tintos cargados sin desperdiciar café. Es de aluminio y se separa en tres piezas para llenarla y lavarla fácil. Mide 14 cm de alto y funciona en estufa de gas, eléctrica o carbón.",
    precio: 40900,
    beneficios: [
      "Rinde 2 tazas tinteras",
      "Aluminio resistente",
      "Tres piezas fáciles de lavar",
      "Para gas, eléctrica o carbón",
    ],
    incluye: ["1 cafetera moka de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-moka-de-aluminio-de-100-ml.webp", "/productos/dropi/1089865-03fa3f0f0d.webp"],
  },
  {
    // Dropi: $105.000
    slug: "cafetera-kalley-de-10-tazas-k-cn10",
    dropiId: 2157024,
    nombre: "Cafetera Kalley de 10 tazas K-CN10",
    resumen: "Café de goteo para toda la familia.",
    descripcion:
      "Cafetera de goteo Kalley de 750 W con jarra de vidrio para 10 tazas. El sistema antigoteo evita regueros al retirar la jarra y el filtro es extraíble y lavable, así que no dependes de filtros de papel. Trae cuchara medidora para acertar siempre con la cantidad.",
    precio: 189900,
    beneficios: [
      "Hasta 10 tazas por preparación",
      "Sistema antigoteo",
      "Filtro extraíble y lavable",
      "Potencia de 750 W",
    ],
    incluye: ["1 cafetera Kalley K-CN10", "1 cuchara medidora"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-kalley-de-10-tazas-k-cn10.webp", "/productos/dropi/2157024-94086bceae.webp"],
  },
  {
    // Dropi: $74.000
    slug: "cafetera-electrica-sokany-sk-124-de-6-tazas",
    dropiId: 2303866,
    nombre: "Cafetera eléctrica Sokany SK-124 de 6 tazas",
    resumen: "Seis tazas calientes con apagado automático.",
    descripcion:
      "Cafetera de goteo de 650 W con jarra de vidrio de borosilicato para 6 tazas. Su placa mantiene el café caliente, se apaga sola y detiene el goteo cuando retiras la jarra. El filtro es reutilizable y se lava fácil. Compacta para cocina u oficina.",
    precio: 133900,
    beneficios: [
      "Jarra de vidrio de borosilicato",
      "Apagado automático",
      "Filtro reutilizable",
      "Sistema antigoteo",
    ],
    incluye: ["1 cafetera con jarra y filtro"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-electrica-sokany-sk-124-de-6-tazas.webp", "/productos/dropi/2303866-3983f785ba.webp"],
  },
  {
    // Dropi: $62.900
    slug: "cafetera-de-goteo-sokany-compacta",
    dropiId: 2377072,
    nombre: "Cafetera de goteo Sokany compacta",
    resumen: "Café de goteo en poco espacio.",
    descripcion:
      "Cafetera eléctrica por goteo con jarra de vidrio transparente y filtro reutilizable, para preparar hasta 6 tazas de manera sencilla. Su diseño compacto cabe en cocinas pequeñas, oficinas o tu rincón de café, y la placa conserva la temperatura mientras sirves.",
    precio: 113900,
    beneficios: [
      "Hasta 6 tazas",
      "Jarra de vidrio transparente",
      "Filtro reutilizable",
      "Diseño compacto",
    ],
    incluye: ["1 cafetera con jarra y filtro"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-de-goteo-sokany-compacta.webp", "/productos/dropi/2377072-558652bed1.webp"],
  },
  {
    // Dropi: $25.000
    slug: "prensa-francesa-de-1-litro-con-funda-metalica",
    dropiId: 1908073,
    nombre: "Prensa francesa de 1 litro con funda metálica",
    resumen: "Un litro de café o té para compartir.",
    descripcion:
      "Prensa francesa de 1.000 ml en vidrio con funda metálica calada que la protege y la hace ver distinta en la mesa. Sirve para café molido grueso, té de hoja suelta e infusiones: agrega agua caliente, espera cuatro minutos y baja el émbolo.",
    precio: 45900,
    beneficios: [
      "Capacidad de 1.000 ml",
      "Funda metálica protectora",
      "Para café, té e infusiones",
      "Sin filtros de papel",
    ],
    incluye: ["1 prensa francesa de 1.000 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/prensa-francesa-de-1-litro-con-funda-metalica.webp", "/productos/galeria/prensa-francesa-de-1-litro-con-funda-metalica-1.webp"],
  },
  {
    // Dropi: $34.000
    slug: "cafetera-moka-zok-de-acero-inoxidable",
    dropiId: 2231146,
    nombre: "Cafetera moka Zok de acero inoxidable",
    resumen: "Café intenso en estufa con acabado brillante.",
    descripcion:
      "Cafetera moka Zok de acero inoxidable pulido con mango ergonómico negro. Rinde entre 6 y 9 tazas pequeñas, según cómo las sirvas. Pon agua en la base, café molido en el filtro y en pocos minutos tienes un café intenso y con mucho aroma.",
    precio: 61900,
    beneficios: [
      "Acero inoxidable pulido",
      "Mango ergonómico",
      "Rinde de 6 a 9 tazas pequeñas",
      "Se desarma para lavarla",
    ],
    incluye: ["1 cafetera moka Zok"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: ["/productos/cafetera-moka-zok-de-acero-inoxidable.webp", "/productos/dropi/2231146-c46064de27.webp"],
  },
  {
    // Dropi: $61.900
    slug: "humidificador-con-luz-de-atardecer-de-300-ml",
    dropiId: 2334694,
    nombre: "Humidificador con luz de atardecer de 300 ml",
    resumen: "Niebla fina y luz cálida para relajarte.",
    descripcion:
      "Humidificador ultrasónico de 300 ml que también funciona como difusor de aromas y proyecta una luz tipo atardecer para ambientar la habitación. Es pequeño, se alimenta por USB y queda bien en la mesa de noche, el escritorio o la sala. Usa agua limpia y cámbiala a diario.",
    precio: 111900,
    beneficios: [
      "Tanque de 300 ml",
      "Luz efecto atardecer",
      "Funciona como difusor de aromas",
      "Alimentación por USB",
    ],
    incluye: ["1 humidificador con lámpara"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/humidificador-con-luz-de-atardecer-de-300-ml.webp", "/productos/galeria/humidificador-con-luz-de-atardecer-de-300-ml-1.webp"],
  },
  {
    // Dropi: $97.000
    slug: "mueble-organizador-con-ruedas-de-122-cm",
    dropiId: 2366373,
    nombre: "Mueble organizador con ruedas de 122 cm",
    resumen: "Alimentos, vajilla y utensilios en un solo mueble.",
    descripcion:
      "Estante vertical de 122 cm de alto, 80 de ancho y 28 de fondo que aprovecha el espacio sin ocupar demasiado piso. Combina gabinete con puerta translúcida, repisas abiertas y canastas para frutas o paquetes. Sus ruedas permiten moverlo para limpiar.",
    precio: 174900,
    beneficios: [
      "Gabinete con puerta translúcida",
      "Canastas y repisas abiertas",
      "Ruedas para moverlo",
      "Mide 122 x 80 x 28 cm",
    ],
    incluye: ["1 mueble organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/mueble-organizador-con-ruedas-de-122-cm.webp", "/productos/dropi/2366373-a4471755d3.webp"],
  },
  {
    // Dropi: $27.000
    slug: "dispensador-doble-de-jabon-con-organizador",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 2110469,
    nombre: "Dispensador doble de jabón con organizador",
    resumen: "Jabón, esponja y paño siempre en su lugar.",
    descripcion:
      "Organizador para el lavaplatos con dos dispensadores: uno para el jabón de manos y otro que carga la esponja al presionarla. Su bandeja incluye soporte para la esponja y el paño, recoge el agua y deja el mesón despejado. Se desarma para lavarlo y rellenarlo.",
    precio: 48900,
    beneficios: [
      "Dos dispensadores en uno",
      "Soporte para esponja y paño",
      "Bandeja que recoge el agua",
      "Fácil de rellenar",
    ],
    incluye: ["1 dispensador doble con bandeja"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/dispensador-doble-de-jabon-con-organizador.webp", "/productos/galeria/dispensador-doble-de-jabon-con-organizador-1.webp"],
  },
  {
    // Dropi: $14.000
    slug: "tapete-absorbente-para-escurrir-de-30-x-40-cm",
    dropiId: 2164295,
    nombre: "Tapete absorbente para escurrir de 30 x 40 cm",
    resumen: "Seca rápido y cuida el mesón.",
    descripcion:
      "Tapete de 30 x 40 cm con superficie de tierra de diatomeas que absorbe el agua rápido y base de caucho antideslizante. Pon encima platos, vasos o la cafetera y el mesón se mantiene seco. También sirve para el baño. Se limpia con un paño húmedo.",
    precio: 34900,
    beneficios: [
      "Absorción y secado rápidos",
      "Base de caucho antideslizante",
      "Mide 30 x 40 cm",
      "Para cocina o baño",
    ],
    incluye: ["1 tapete absorbente"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/tapete-absorbente-para-escurrir-de-30-x-40-cm.webp", "/productos/dropi/2164295-72acb781e2.webp"],
  },
  {
    // Dropi: $25.000
    slug: "comedero-lento-de-silicona-con-ventosa",
    dropiId: 2223020,
    nombre: "Comedero lento de silicona con ventosa",
    resumen: "Comer despacio y entretenerse.",
    descripcion:
      "Plato con relieves que hace que tu perro o gato coma más despacio mientras se entretiene. Sirve para comida húmeda, concentrado triturado o premios cremosos, y su ventosa se fija en superficies lisas. Muy útil para distraerlo en el baño, el cepillado o el corte de uñas.",
    precio: 45900,
    beneficios: [
      "Relieves para comer despacio",
      "Base con ventosa",
      "Silicona flexible y lavable",
      "Distrae en el baño o cepillado",
    ],
    incluye: ["1 comedero lento"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/comedero-lento-de-silicona-con-ventosa.webp", "/productos/galeria/comedero-lento-de-silicona-con-ventosa-1.webp"],
  },
  {
    // Dropi: $41.000
    slug: "comedero-elevado-doble-para-mascotas",
    dropiId: 2280706,
    nombre: "Comedero elevado doble para mascotas",
    resumen: "Agua y comida a buena altura y sin regueros.",
    descripcion:
      "Estación con dos tazones de acero inoxidable desmontables para servir agua y comida al mismo tiempo. La estructura los mantiene elevados y la bandeja inferior recoge lo que se riega, así el piso queda limpio. Pensado para gatos y perros pequeños. El color se envía según disponibilidad.",
    precio: 73900,
    beneficios: [
      "Dos tazones de acero inoxidable",
      "Altura más cómoda",
      "Bandeja que recoge regueros",
      "Se desarma para lavar",
    ],
    incluye: ["1 base elevada", "2 tazones de acero inoxidable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/comedero-elevado-doble-para-mascotas.webp", "/productos/dropi/2280706-485099e302.webp"],
  },
  {
    // Dropi: $39.800
    slug: "perfume-d-orsay-de-esika-90-ml",
    dropiId: 2230176,
    nombre: "Perfume D'Orsay de Ésika 90 ml",
    resumen: "Clásico masculino, herbal y elegante.",
    descripcion:
      "Fragancia masculina de Ésika con aroma herbal aromático para hombres que buscan elegancia y frescura. Abre con bergamota, limón y lavanda, y deja un fondo de vetiver, sándalo y roble. Frasco de 90 ml. Aplícalo en cuello y muñecas, sin frotar.",
    precio: 71900,
    beneficios: [
      "Marca Ésika",
      "Aroma herbal aromático",
      "Frasco de 90 ml",
      "Para el día o la noche",
    ],
    incluye: ["1 perfume D'Orsay de 90 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC83895-18CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-d-orsay-de-esika-90-ml.webp", "/productos/dropi/2230176-5c0584fc9c.webp"],
  },
  {
    // Dropi: $34.000
    slug: "perfume-winner-sport-de-esika-100-ml",
    dropiId: 2230188,
    nombre: "Perfume Winner Sport de Ésika 100 ml",
    resumen: "Fresco y enérgico para el día a día.",
    descripcion:
      "Perfume masculino de Ésika para hombres activos, con aroma herbal aromático. Combina bergamota, limón, mandarina y piña con salvia y cedro, sobre un fondo de almizcle y vetiver. Frasco de 100 ml con atomizador, ideal para la oficina o después del deporte.",
    precio: 61900,
    beneficios: [
      "Marca Ésika",
      "Salida cítrica y fresca",
      "Frasco de 100 ml",
      "Ideal para uso diario",
    ],
    incluye: ["1 perfume Winner Sport de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC98782-20CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-winner-sport-de-esika-100-ml.webp", "/productos/dropi/2230188-845369082a.webp"],
  },
  {
    // Dropi: $114.000
    slug: "pack-x3-perfume-d-orsay-de-esika-90-ml",
    dropiId: 2231048,
    nombre: "Pack x3 perfume D'Orsay de Ésika 90 ml",
    resumen: "Tres frascos: para ti y para regalar.",
    descripcion:
      "Tres frascos de 90 ml de D'Orsay de Ésika, el clásico masculino de aroma herbal aromático con notas de verbena y roble. Rinde para varios meses o sirve para tener listos los regalos de papá, pareja y amigos.",
    precio: 205900,
    beneficios: [
      "Tres frascos de 90 ml",
      "Marca Ésika",
      "Verbena y roble",
      "Ideal para regalar",
    ],
    incluye: ["3 perfumes D'Orsay de 90 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC83895-18CO",
    categoria: "Perfumes",
    imagenes: ["/productos/pack-x3-perfume-d-orsay-de-esika-90-ml.webp", "/productos/dropi/2231048-cf8d979998.webp"],
  },
  {
    // Dropi: $100.000
    slug: "pack-x3-perfume-winner-sport-de-esika-100-ml",
    dropiId: 2231053,
    nombre: "Pack x3 perfume Winner Sport de Ésika 100 ml",
    resumen: "Tres frascos del aroma más deportivo.",
    descripcion:
      "Tres frascos de 100 ml de Winner Sport de Ésika, fragancia masculina herbal aromática con salvia y cedro que transmite energía y frescura. Perfecto para quien lo usa a diario o para repartir en regalos. Se aplica en cuello, muñecas y detrás de las orejas.",
    precio: 180900,
    beneficios: [
      "Tres frascos de 100 ml",
      "Marca Ésika",
      "Salvia y cedro",
      "Aroma fresco de uso diario",
    ],
    incluye: ["3 perfumes Winner Sport de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC98782-20CO",
    categoria: "Perfumes",
    imagenes: ["/productos/pack-x3-perfume-winner-sport-de-esika-100-ml.webp", "/productos/dropi/2231053-7896b4fc8b.webp"],
  },
  {
    // Dropi: $96.000
    slug: "combo-d-orsay-winner-sport-y-nitro",
    dropiId: 2231071,
    nombre: "Combo D'Orsay, Winner Sport y Nitro",
    resumen: "Tres perfumes de hombre, uno para cada plan.",
    descripcion:
      "Combo con tres fragancias masculinas de marca: D'Orsay de Ésika (90 ml) para ocasiones elegantes, Winner Sport de Ésika (100 ml) para el día a día y Nitro de Cyzone (100 ml) para salir. Una colección completa para estrenar o regalar.",
    precio: 172900,
    beneficios: [
      "Tres aromas diferentes",
      "Marcas Ésika y Cyzone",
      "290 ml en total",
      "Regalo completo",
    ],
    incluye: ["1 D'Orsay de 90 ml", "1 Winner Sport de 100 ml", "1 Nitro de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC83895-18CO, NSOC98782-20CO y NSOC11156-04CO",
    categoria: "Perfumes",
    imagenes: ["/productos/combo-d-orsay-winner-sport-y-nitro.webp", "/productos/dropi/2231071-deceb032c0.webp"],
  },
  {
    // Dropi: $25.000
    slug: "perfume-nitro-de-cyzone-100-ml",
    dropiId: 2230197,
    nombre: "Perfume Nitro de Cyzone 100 ml",
    resumen: "Juvenil, fresco y fácil de usar.",
    descripcion:
      "Nitro es una fragancia fresca y juvenil de Cyzone, versátil para el estudio, el trabajo o una salida con amigos. Viene en frasco negro de 100 ml con atomizador. Aplícala en cuello, muñecas y detrás de las orejas; evita la piel irritada.",
    precio: 45900,
    beneficios: [
      "Marca Cyzone",
      "Aroma fresco y juvenil",
      "Frasco de 100 ml",
      "Con atomizador",
    ],
    incluye: ["1 perfume Nitro de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC11156-04CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-nitro-de-cyzone-100-ml.webp", "/productos/dropi/2230197-67ad745b85.webp"],
  },
  {
    // Dropi: $72.000
    slug: "pack-x3-perfume-nitro-de-cyzone-100-ml",
    dropiId: 2231061,
    nombre: "Pack x3 perfume Nitro de Cyzone 100 ml",
    resumen: "Tres frascos de Nitro a mejor precio.",
    descripcion:
      "Tres frascos de 100 ml de Nitro de Cyzone, fragancia masculina fresca y juvenil pensada para el uso diario. Lleva uno para la casa, otro para el trabajo y otro para regalar. Cada frasco es de vidrio con vaporizador.",
    precio: 129900,
    beneficios: [
      "Tres frascos de 100 ml",
      "Marca Cyzone",
      "Aroma fresco de uso diario",
      "Frascos de vidrio con vaporizador",
    ],
    incluye: ["3 perfumes Nitro de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC11156-04CO",
    categoria: "Perfumes",
    imagenes: ["/productos/pack-x3-perfume-nitro-de-cyzone-100-ml.webp", "/productos/dropi/2231061-ef8bd67a6e.webp"],
  },
  {
    // Dropi: $30.000
    slug: "perfume-dancing-de-cyzone-para-mujer",
    dropiId: 1777640,
    nombre: "Perfume Dancing de Cyzone para mujer",
    resumen: "Floral y cítrico, lleno de alegría.",
    descripcion:
      "Perfume femenino de Cyzone con aroma floral: notas cítricas y pétalos de rosa para una mujer alegre que vive el presente. Ligero para el día y agradable para salir. Aplícalo en cuello y muñecas después del baño para que dure más.",
    precio: 54900,
    beneficios: [
      "Marca Cyzone",
      "Notas cítricas y de rosa",
      "Aroma floral",
      "Para el día",
    ],
    incluye: ["1 perfume Dancing"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC07707-04PE",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-dancing-de-cyzone-para-mujer.webp", "/productos/dropi/1777640-5fc0bbc065.webp"],
  },
  {
    // Dropi: $20.000
    slug: "perfume-dancing-night-de-cyzone-90-ml",
    dropiId: 2230201,
    nombre: "Perfume Dancing Night de Cyzone 90 ml",
    resumen: "Dulce y oriental para la noche.",
    descripcion:
      "Fragancia femenina de Cyzone con aroma oriental dulce, de notas de ciruela y vainilla. Es para mujeres divertidas y espontáneas que disfrutan la noche con estilo y confianza. Frasco de 90 ml con atomizador.",
    precio: 36900,
    beneficios: [
      "Marca Cyzone",
      "Ciruela y vainilla",
      "Frasco de 90 ml",
      "Ideal para la noche",
    ],
    incluye: ["1 perfume Dancing Night de 90 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC3178-00CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-dancing-night-de-cyzone-90-ml.webp", "/productos/dropi/2230201-1e61da5879.webp"],
  },
  {
    // Dropi: $13.000
    slug: "body-splash-trendy-coral-250-ml",
    dropiId: 2021417,
    nombre: "Body splash Trendy Coral 250 ml",
    resumen: "Dulce y amaderado en tamaño grande.",
    descripcion:
      "Splash corporal Trendy en presentación de 250 ml con aroma dulce y amaderado: lavanda, coco, vainilla y pera. Es más ligero que un perfume, así que puedes aplicarlo en todo el cuerpo después del baño y repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Presentación de 250 ml",
      "Lavanda, coco, vainilla y pera",
      "Aroma ligero",
      "Para todo el cuerpo",
    ],
    incluye: ["1 body splash Coral de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC25118-23CO",
    categoria: "Perfumes",
    imagenes: ["/productos/body-splash-trendy-coral-250-ml.webp", "/productos/dropi/2021417-efc90364c0.webp"],
  },
  {
    // Dropi: $36.000
    slug: "body-splash-trendy-edicion-flores",
    dropiId: 2013631,
    nombre: "Body splash Trendy edición flores",
    resumen: "Frescura ligera para después del baño.",
    descripcion:
      "Splash corporal de Trendy en frasco transparente decorado con flores y atomizador. Deja un aroma suave y fresco sobre la piel, perfecto para después del baño o para retocarte durante el día. Cabe en el bolso o en la maleta del gimnasio.",
    precio: 64900,
    beneficios: [
      "Marca Trendy",
      "Aroma suave y ligero",
      "Con atomizador",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body splash Trendy"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC25118-23CO",
    categoria: "Perfumes",
    imagenes: ["/productos/body-splash-trendy-edicion-flores.webp", "/productos/dropi/2013631-79ed602287.webp"],
  },
  {
    // Dropi: $27.000
    slug: "perfume-capilar-milagros-martina-120-ml",
    dropiId: 2304249,
    nombre: "Perfume capilar Milagros Martina 120 ml",
    resumen: "Fresco y dulce para tu cabello.",
    descripcion:
      "Perfume de Milagros creado para el cabello, con una fragancia fresca, dulce y delicada. Rocíalo a distancia sobre el pelo húmedo o seco para quitar olores del ambiente y llevar un aroma agradable todo el día. Frasco de 120 ml.",
    precio: 48900,
    beneficios: [
      "Marca Milagros",
      "Creado para el cabello",
      "Aroma fresco y dulce",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Martina de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-martina-120-ml.webp", "/productos/dropi/2304249-ccb93f9db4.webp"],
  },
  {
    // Dropi: $27.000
    slug: "perfume-capilar-milagros-sublime-120-ml",
    dropiId: 2304251,
    nombre: "Perfume capilar Milagros Sublime 120 ml",
    resumen: "Floral y envolvente.",
    descripcion:
      "Perfume capilar de Milagros con aroma elegante, floral y envolvente. Su fórmula ligera perfuma y refresca el cabello sin dejarlo pesado. Úsalo al terminar de peinarte o antes de salir, rociando a unos 20 cm. Frasco de 120 ml.",
    precio: 48900,
    beneficios: [
      "Marca Milagros",
      "Aroma floral elegante",
      "Fórmula ligera",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Sublime de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-sublime-120-ml.webp", "/productos/dropi/2304251-dd3df7e257.webp"],
  },
  {
    // Dropi: $27.000
    slug: "perfume-capilar-milagros-majestuosa-120-ml",
    dropiId: 2304247,
    nombre: "Perfume capilar Milagros Majestuosa 120 ml",
    resumen: "Un toque de aroma que acompaña tu peinado.",
    descripcion:
      "Perfume capilar de Milagros en la referencia Majestuosa, para complementar tu rutina de belleza y dejar el cabello con un aroma especial. Aplícalo después de peinarte o cuando quieras refrescar el pelo entre lavados. Frasco de 120 ml.",
    precio: 48900,
    beneficios: [
      "Marca Milagros",
      "Refresca entre lavados",
      "Fácil de aplicar",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Majestuosa de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-majestuosa-120-ml.webp", "/productos/dropi/2304247-2d7db0a000.webp"],
  },
  {
    // Dropi: $27.000
    slug: "perfume-capilar-milagros-irresistible-120-ml",
    dropiId: 2304246,
    nombre: "Perfume capilar Milagros Irresistible 120 ml",
    resumen: "El detalle final de tu rutina.",
    descripcion:
      "Perfume capilar de Milagros en la referencia Irresistible, pensado para quienes quieren que su fragancia se note al mover el cabello. Rocía de medios a puntas, sobre pelo húmedo o seco, y listo. Frasco de 120 ml para usar a diario.",
    precio: 48900,
    beneficios: [
      "Marca Milagros",
      "Para pelo húmedo o seco",
      "Uso diario",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Irresistible de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-irresistible-120-ml.webp", "/productos/dropi/2304246-f1d636c3db.webp"],
  },
  {
    // Dropi: $28.000
    slug: "perfume-capilar-milagros-bali-120-ml",
    dropiId: 2304244,
    nombre: "Perfume capilar Milagros Bali 120 ml",
    resumen: "Aroma tropical y exótico.",
    descripcion:
      "Perfume capilar de Milagros con una fragancia fresca, floral y exótica inspirada en las islas. Perfuma el cabello y deja una sensación suave sin apelmazarlo. Ideal para el clima cálido, la playa o después del gimnasio. Frasco de 120 ml.",
    precio: 50900,
    beneficios: [
      "Marca Milagros",
      "Aroma floral y exótico",
      "Sensación ligera",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Bali de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-bali-120-ml.webp", "/productos/dropi/2304244-e90343d8be.webp"],
  },
  {
    // Dropi: $27.000
    slug: "perfume-capilar-milagros-gold-120-ml",
    dropiId: 2304245,
    nombre: "Perfume capilar Milagros Gold 120 ml",
    resumen: "Notas herbales, limpias y sofisticadas.",
    descripcion:
      "Perfume capilar de Milagros con notas herbales y frescas para quienes prefieren un aroma limpio y sofisticado. Aporta brillo y un acabado ligero, sin sensación grasa. Rocíalo a distancia sobre el cabello seco o húmedo. Frasco de 120 ml.",
    precio: 48900,
    beneficios: [
      "Marca Milagros",
      "Notas herbales y frescas",
      "Sin sensación grasa",
      "Frasco de 120 ml",
    ],
    incluye: ["1 perfume capilar Gold de 120 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC17344-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-milagros-gold-120-ml.webp", "/productos/dropi/2304245-405dbfcc1c.webp"],
  },
  {
    // Dropi: $24.000
    slug: "perfume-capilar-de-coco-mariana-zapata",
    dropiId: 2304219,
    nombre: "Perfume capilar de coco Mariana Zapata",
    resumen: "Aroma a coco con termoprotector.",
    descripcion:
      "Perfume capilar con aroma tropical a coco y función termoprotectora, para aplicar antes de usar secador o plancha. Perfuma el cabello y complementa tu rutina de peinado en un solo paso. Distribúyelo bien de medios a puntas.",
    precio: 43900,
    beneficios: [
      "Aroma a coco",
      "Con termoprotector",
      "Perfuma y prepara para el calor",
      "Marca Mariana Zapata",
    ],
    incluye: ["1 perfume capilar de coco"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC10390-21CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-de-coco-mariana-zapata.webp", "/productos/dropi/2304219-4de18113c5.webp"],
  },
  {
    // Dropi: $24.000
    slug: "perfume-capilar-candy-mariana-zapata",
    dropiId: 2304220,
    nombre: "Perfume capilar Candy Mariana Zapata",
    resumen: "Dulce como un caramelo, con termoprotector.",
    descripcion:
      "Perfume capilar de aroma dulce tipo caramelo con función termoprotectora. Aplícalo sobre el cabello antes del secador o la plancha, o úsalo solo para refrescar el aroma durante el día. Una opción práctica para quienes aman las fragancias dulces.",
    precio: 43900,
    beneficios: [
      "Aroma dulce",
      "Con termoprotector",
      "Para antes de peinar",
      "Marca Mariana Zapata",
    ],
    incluye: ["1 perfume capilar Candy"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC10390-21CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-candy-mariana-zapata.webp", "/productos/dropi/2304220-14d107bd3b.webp"],
  },
  {
    // Dropi: $24.000
    slug: "perfume-capilar-de-sandia-mariana-zapata",
    dropiId: 2304221,
    nombre: "Perfume capilar de sandía Mariana Zapata",
    resumen: "Frutal y fresco, con termoprotector.",
    descripcion:
      "Perfume capilar con fragancia frutal a sandía y función termoprotectora. Refresca el cabello, lo deja con un aroma alegre y acompaña el uso de secador o plancha. Rocíalo de medios a puntas y peina para repartirlo.",
    precio: 43900,
    beneficios: [
      "Aroma a sandía",
      "Con termoprotector",
      "Sensación fresca",
      "Marca Mariana Zapata",
    ],
    incluye: ["1 perfume capilar de sandía"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC10390-21CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-de-sandia-mariana-zapata.webp", "/productos/dropi/2304221-016d2bc153.webp"],
  },
  {
    // Dropi: $33.213
    slug: "perfume-capilar-praia-de-la-pocion-100-ml",
    dropiId: 1834280,
    nombre: "Perfume capilar Praia de La Poción 100 ml",
    resumen: "Tropical y ligero para el cabello.",
    descripcion:
      "Perfume capilar de La Poción con fragancia ligera y tropical que ayuda a neutralizar olores y aporta suavidad sin resecar. Práctico para usar durante el día, después del gimnasio o en ambientes abiertos. Apto para todo tipo de cabello. Frasco de 100 ml.",
    precio: 59900,
    beneficios: [
      "Marca La Poción",
      "Aroma tropical",
      "Para todo tipo de cabello",
      "Frasco de 100 ml",
    ],
    incluye: ["1 perfume capilar Praia de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC13407-22CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-praia-de-la-pocion-100-ml.webp", "/productos/dropi/1834280-614ce5ef3e.webp"],
  },
  {
    // Dropi: $33.213
    slug: "perfume-capilar-boreal-de-la-pocion-100-ml",
    dropiId: 2013136,
    nombre: "Perfume capilar Boreal de La Poción 100 ml",
    resumen: "Vibrante, limpio y moderno.",
    descripcion:
      "Perfume capilar de La Poción con una fragancia vibrante y energética. Ayuda a neutralizar olores, aporta suavidad y deja un aroma limpio en el cabello durante el día. Se aplica a distancia sobre pelo seco o húmedo. Frasco de 100 ml.",
    precio: 59900,
    beneficios: [
      "Marca La Poción",
      "Aroma limpio y moderno",
      "Ayuda a neutralizar olores",
      "Frasco de 100 ml",
    ],
    incluye: ["1 perfume capilar Boreal de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC22262-23CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-boreal-de-la-pocion-100-ml.webp", "/productos/dropi/2013136-6393930e0f.webp"],
  },
  {
    // Dropi: $49.000
    slug: "perfume-capilar-de-miel-click-hair-100-ml",
    dropiId: 2304330,
    nombre: "Perfume capilar de miel Click Hair 100 ml",
    resumen: "Miel, caramelo y vainilla para tu cabello.",
    descripcion:
      "Perfume capilar de Click Hair con aroma cálido a miel y matices de caramelo, ámbar y vainilla. Aplica de 3 a 6 atomizaciones a unos 30 cm, con el cabello húmedo o seco, y peina para distribuir. No deja sensación grasa. Frasco de 100 ml.",
    precio: 88900,
    beneficios: [
      "Marca Click Hair",
      "Miel, caramelo y vainilla",
      "No engrasa el cabello",
      "Frasco de 100 ml",
    ],
    incluye: ["1 perfume capilar de miel de 100 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    invima: "NSOC45861-25CO",
    categoria: "Perfumes",
    imagenes: ["/productos/perfume-capilar-de-miel-click-hair-100-ml.webp", "/productos/dropi/2304330-8dc6e8795b.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-carro-nuevo",
    dropiId: 2109388,
    nombre: "Ambientador en spray aroma a carro nuevo",
    resumen: "Tu carro con olor a recién salido del concesionario.",
    descripcion:
      "Fragancia en spray para el carro con ese aroma limpio y moderno de vehículo nuevo. Rocía un poco sobre tapetes o tapicería, prueba antes en una zona oculta y ventila unos minutos. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma a carro nuevo",
      "Frasco pequeño con atomizador",
      "Fácil de llevar en la guantera",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-carro-nuevo.webp", "/productos/dropi/2109388-17e38b4f8e.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-cafe",
    dropiId: 2109318,
    nombre: "Ambientador en spray aroma a café",
    resumen: "Olor a café recién tostado en casa.",
    descripcion:
      "Fragancia en spray con aroma a café: notas tostadas, dulces y ligeramente amargas que dan calidez a la cocina, la sala o el carro. Un buen detalle para amantes del café. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma a café tostado",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-cafe.webp", "/productos/dropi/2109318-cbc1b0043d.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-vainilla",
    dropiId: 2122294,
    nombre: "Ambientador en spray aroma a vainilla",
    resumen: "Calidez dulce y cremosa para tus espacios.",
    descripcion:
      "Fragancia en spray de vainilla, dulce y cremosa, que recuerda a postres recién horneados. Rocíala en la habitación, la sala o el carro para un ambiente acogedor. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma dulce a vainilla",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-vainilla.webp", "/productos/dropi/2122294-52d83ffb5f.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-fresa",
    dropiId: 2119485,
    nombre: "Ambientador en spray aroma a fresa",
    resumen: "Dulce, jugoso y alegre.",
    descripcion:
      "Fragancia en spray de fresa, ligera y dulce como la fruta recién cortada. Refresca clósets, habitaciones o el interior del carro con un par de atomizaciones. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma a fresa",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-fresa.webp", "/productos/dropi/2119485-2e03a278de.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-mango",
    dropiId: 2119512,
    nombre: "Ambientador en spray aroma a mango",
    resumen: "Frutal y luminoso, como un día de sol.",
    descripcion:
      "Fragancia en spray de mango maduro, jugosa y dulce, con un toque floral suave. Dale un aire tropical a la sala, el baño o el carro en segundos. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma a mango",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-mango.webp", "/productos/dropi/2119512-b4d72bce7b.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-sandalo",
    dropiId: 2122254,
    nombre: "Ambientador en spray aroma a sándalo",
    resumen: "Madera cálida para un ambiente tranquilo.",
    descripcion:
      "Fragancia en spray de sándalo, amaderada y elegante, para crear un ambiente sereno en la habitación, el estudio o tu espacio de yoga. Unas pocas atomizaciones son suficientes. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma amaderado a sándalo",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-sandalo.webp", "/productos/dropi/2122254-91cbdbe6ae.webp"],
  },
  {
    // Dropi: $11.000
    slug: "ambientador-en-spray-aroma-a-manzana-verde",
    dropiId: 2109226,
    nombre: "Ambientador en spray aroma a manzana verde",
    resumen: "Fresco, ácido y limpio.",
    descripcion:
      "Fragancia en spray de manzana verde con matices herbales y un toque dulce. Deja sensación de limpieza en el baño, la cocina o el carro con un par de atomizaciones. Es un ambientador: no es para aplicar sobre la piel.",
    precio: 34900,
    beneficios: [
      "Aroma a manzana verde",
      "Frasco pequeño con atomizador",
      "Para casa, oficina o carro",
      "Solo para ambientar",
    ],
    incluye: ["1 ambientador en spray"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/ambientador-en-spray-aroma-a-manzana-verde.webp", "/productos/dropi/2109226-84e11c09de.webp"],
  },
  // Body mist Vidan Dreams, agregados el 2026-12-19. OCULTOS: su notificación sanitaria
  // (NSOC93781-19CO) venció el 2026-06-20. Quitar `oculto` solo con un registro vigente.
  {
    // Dropi: $18.000
    slug: "body-mist-vidan-soul-dreams-140-ml",
    dropiId: 1949125,
    oculto: true,
    nombre: "Body mist Vidan Soul Dreams 140 ml",
    resumen: "Bruma corporal de 140 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Pearl Edition, en frasco oscuro con flores dibujadas a línea. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 140 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Soul Dreams de 140 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-soul-dreams-140-ml.webp", "/productos/dropi/1949125-1ecbeb407c.webp"],
  },
  {
    // Dropi: $18.000
    slug: "body-mist-vidan-gold-dreams-140-ml",
    dropiId: 1949119,
    oculto: true,
    nombre: "Body mist Vidan Gold Dreams 140 ml",
    resumen: "Bruma corporal de 140 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Pearl Edition, en frasco dorado con hojas y flores. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 140 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Gold Dreams de 140 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-gold-dreams-140-ml.webp", "/productos/dropi/1949119-719ef6e0a9.webp"],
  },
  {
    // Dropi: $18.000
    slug: "body-mist-vidan-rose-dreams-140-ml",
    dropiId: 1949122,
    oculto: true,
    nombre: "Body mist Vidan Rose Dreams 140 ml",
    resumen: "Bruma corporal de 140 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Pearl Edition, en frasco rosado con hojas tropicales. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 140 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Rose Dreams de 140 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-rose-dreams-140-ml.webp", "/productos/dropi/1949122-7a3ef99314.webp"],
  },
  {
    // Dropi: $18.000
    slug: "body-mist-vidan-bliss-dreams-140-ml",
    dropiId: 1949113,
    oculto: true,
    nombre: "Body mist Vidan Bliss Dreams 140 ml",
    resumen: "Bruma corporal de 140 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Pearl Edition, en frasco azul con motivos marinos. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 140 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Bliss Dreams de 140 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-bliss-dreams-140-ml.webp", "/productos/dropi/1949113-f78484a3cb.webp"],
  },
  {
    // Dropi: $18.000
    slug: "body-mist-vidan-sublime-dreams-140-ml",
    dropiId: 1949131,
    oculto: true,
    nombre: "Body mist Vidan Sublime Dreams 140 ml",
    resumen: "Bruma corporal de 140 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Pearl Edition, en frasco azul oscuro con flores de colores. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 34900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 140 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Sublime Dreams de 140 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-sublime-dreams-140-ml.webp", "/productos/dropi/1949131-1cf40fc886.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-bombom-250-ml",
    dropiId: 1949032,
    oculto: true,
    nombre: "Body mist Vidan BomBom 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco fucsia con tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist BomBom de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-bombom-250-ml.webp", "/productos/dropi/1949032-76bbc4c5cf.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-flower-dreams-250-ml",
    dropiId: 1949041,
    oculto: true,
    nombre: "Body mist Vidan Flower Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco rojo con rosas y tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Flower Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-flower-dreams-250-ml.webp", "/productos/dropi/1949041-d9d9f24e97.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-coco-dreams-250-ml",
    dropiId: 1949036,
    oculto: true,
    nombre: "Body mist Vidan Coco Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco morado y verde con tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Coco Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-coco-dreams-250-ml.webp", "/productos/dropi/1949036-6e994c177e.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-sky-dreams-250-ml",
    dropiId: 1949066,
    oculto: true,
    nombre: "Body mist Vidan Sky Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco verde con nubes y tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Sky Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-sky-dreams-250-ml.webp", "/productos/dropi/1949066-fd97ef9187.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-pure-dreams-250-ml",
    dropiId: 1949058,
    oculto: true,
    nombre: "Body mist Vidan Pure Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco rosado claro con flores y tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Pure Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-pure-dreams-250-ml.webp", "/productos/dropi/1949058-4766abcb45.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-29k-lovely-250-ml",
    dropiId: 1949009,
    oculto: true,
    nombre: "Body mist Vidan 29K Lovely 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Diamond Edition, en frasco lila con flores y tapa en forma de diamante. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist 29K Lovely de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-29k-lovely-250-ml.webp", "/productos/dropi/1949009-b120a7677d.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-night-dreams-250-ml",
    dropiId: 1949089,
    oculto: true,
    nombre: "Body mist Vidan Night Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Esmerald Edition, en frasco cuadrado con ondas en rosado, azul y morado. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Night Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-night-dreams-250-ml.webp", "/productos/dropi/1949089-4b56563391.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-sugar-250-ml",
    dropiId: 1949101,
    oculto: true,
    nombre: "Body mist Vidan Sugar 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Esmerald Edition, en frasco cuadrado con mosaico de colores. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Sugar de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-sugar-250-ml.webp", "/productos/dropi/1949101-3023348da8.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-doll-dreams-250-ml",
    dropiId: 1949083,
    oculto: true,
    nombre: "Body mist Vidan Doll Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Esmerald Edition, en frasco cuadrado con hojas en fucsia y morado. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Doll Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-doll-dreams-250-ml.webp", "/productos/dropi/1949083-34885f57ff.webp"],
  },
  {
    // Dropi: $30.000
    slug: "body-mist-vidan-shine-dreams-250-ml",
    dropiId: 1949095,
    oculto: true,
    nombre: "Body mist Vidan Shine Dreams 250 ml",
    resumen: "Bruma corporal de 250 ml para el día a día.",
    descripcion:
      "Bruma corporal de la marca Vidan Dreams, Esmerald Edition, en frasco cuadrado con ondas en rosado y lila. Es más ligera que un perfume: se aplica sobre la piel después del baño y se puede repetir durante el día.",
    precio: 54900,
    beneficios: [
      "Marca Vidan Dreams",
      "Contenido de 250 ml",
      "Aroma ligero para todo el cuerpo",
      "Se reaplica durante el día",
    ],
    incluye: ["1 body mist Shine Dreams de 250 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Perfumes",
    imagenes: ["/productos/body-mist-vidan-shine-dreams-250-ml.webp", "/productos/dropi/1949095-ad518b4520.webp"],
  },
  // Primera tanda de la investigación de 200 productos (2026-12-19).
  {
    // Dropi: $24.000. Agregado el 2026-12-19.
    slug: "almohada-cervical-ergonomica",
    // Oculto: agotado en Dropi (revisado el 2026-12-29). Quitar esta línea si vuelve a tener unidades.
    oculto: true,
    dropiId: 981415,
    nombre: "Almohada cervical ergonómica de 74 x 48 cm",
    resumen: "Almohada con forma curva que acompaña el cuello y la cabeza mientras duermes.",
    descripcion:
      "Su centro más bajo recibe la cabeza y los bordes dan apoyo al cuello. La funda es de tejido suave y el relleno es de fibra de poliéster. Mide 74 x 48 cm. Es un producto de descanso: no reemplaza un tratamiento médico.",
    precio: 54900,
    beneficios: [
      "Forma curva para cabeza y cuello",
      "Mide 74 x 48 cm",
      "Relleno suave de fibra",
      "Tejido agradable al tacto",
    ],
    incluye: ["1 almohada cervical"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/almohada-cervical-ergonomica.webp",
      "/productos/galeria/almohada-cervical-ergonomica-1.webp",
      "/productos/galeria/almohada-cervical-ergonomica-2.webp",
    ],
  },
  {
    // Dropi: $36.000. Agregado el 2026-12-19.
    slug: "cepillo-electrico-de-limpieza-3-cabezales",
    dropiId: 2119743,
    nombre: "Cepillo eléctrico de limpieza con 3 cabezales",
    resumen: "Gira solo para que limpies baño y cocina con menos esfuerzo.",
    descripcion:
      "Cepillo inalámbrico que se enciende con un botón y se recarga por USB. Trae tres cabezales que se cambian fácil: cerdas de nailon para baldosas, lavamanos y baños; esponja para superficies lisas, y pulidor suave para dar brillo. Prueba primero en un rincón si la superficie es delicada.",
    precio: 64900,
    beneficios: [
      "3 cabezales intercambiables",
      "Sin cables al limpiar",
      "Se recarga por USB",
      "Encendido con un botón",
    ],
    incluye: ["1 cepillo eléctrico", "3 cabezales", "1 cable USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/cepillo-electrico-de-limpieza-3-cabezales.webp",
      "/productos/galeria/cepillo-electrico-de-limpieza-3-cabezales-1.webp",
      "/productos/galeria/cepillo-electrico-de-limpieza-3-cabezales-2.webp",
    ],
  },
  {
    // Dropi: $10.000. Agregado el 2026-12-19.
    slug: "maquina-patillera-t9-recargable",
    dropiId: 2219496,
    nombre: "Máquina patillera T9 recargable",
    resumen: "Para marcar barba, patillas y contornos en casa.",
    descripcion:
      "Máquina de mano con cuchilla en forma de T para perfilar barba, patillas y cuello. Se recarga por USB y trae cuatro peines guía para elegir el largo del corte. Después de usarla, limpia la cuchilla con el cepillito incluido.",
    precio: 34900,
    beneficios: [
      "Cuchilla en T para contornos",
      "4 peines guía",
      "Se recarga por USB",
      "Cabe en el neceser",
    ],
    incluye: ["1 máquina patillera T9", "4 peines guía", "1 cable USB", "1 cepillo de limpieza"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/maquina-patillera-t9-recargable.webp",
    ],
  },
  {
    // Dropi: $27.000. Agregado el 2026-12-19.
    slug: "pistola-de-masaje-muscular-4-cabezales",
    dropiId: 2130445,
    nombre: "Pistola de masaje muscular con 4 cabezales",
    resumen: "Masaje localizado para relajarte después de entrenar o al final del día.",
    descripcion:
      "Masajeador de mano con regulador de velocidad y cuatro cabezales para distintas zonas del cuerpo. Úsalo sobre músculos, nunca sobre huesos, heridas o la parte delantera del cuello. No es un dispositivo médico: si tienes una lesión, marcapasos o estás en embarazo, consulta antes con tu médico. El color puede variar.",
    precio: 59900,
    beneficios: [
      "Velocidad regulable",
      "4 cabezales para distintas zonas",
      "Fácil de manejar",
      "Para antes o después de entrenar",
    ],
    incluye: ["1 pistola de masaje", "4 cabezales"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/pistola-de-masaje-muscular-4-cabezales.webp",
    ],
  },
  {
    // Dropi: $23.500. Agregado el 2026-12-19.
    slug: "repetidor-de-senal-wifi-300-mbps",
    dropiId: 2220315,
    nombre: "Repetidor de señal wifi de 300 Mbps",
    resumen: "Lleva el wifi a los cuartos donde la señal llega débil.",
    descripcion:
      "Conéctalo a un tomacorriente entre el router y la zona con mala señal para ampliar la cobertura. Trabaja en redes de 2,4 GHz, hasta 300 Mbps, y también sirve como punto de acceso con cable de red. El alcance depende de las paredes y de la distancia. La clavija es de pines redondos: si tu toma es de pines planos, necesitas un adaptador, que no viene incluido.",
    precio: 54900,
    beneficios: [
      "Amplía la señal en casa",
      "Para redes de 2,4 GHz",
      "Botón WPS y puerto de red",
      "Incluye manual de uso",
    ],
    incluye: ["1 repetidor wifi", "1 manual de uso"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/repetidor-de-senal-wifi-300-mbps.webp",
      "/productos/galeria/repetidor-de-senal-wifi-300-mbps-1.webp",
    ],
  },
  // Productos agregados el 2026-12-29 en reemplazo de los que salieron de Dropi.
  // Elegidos por estar activos y con buen inventario en Dropi. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $40.000
    slug: "cepillo-secador-5-en-1-profesional",
    dropiId: 2152018,
    nombre: "Cepillo secador 5 en 1 profesional",
    resumen: "Seca, alisa, ondula y da volumen con un solo aparato.",
    descripcion:
      "Cinco accesorios intercambiables para secar y peinar al mismo tiempo: cepillo alisador, cepillo redondo y rizadores. Con aire caliente que ayuda a reducir el frizz y dar brillo. Ligero y fácil de usar en todo tipo de cabello.",
    precio: 71900,
    beneficios: ["5 accesorios intercambiables", "Seca y peina al mismo tiempo", "Ondas, volumen o liso", "Ayuda a reducir el frizz"],
    incluye: ["1 secador", "Cepillo alisador, cepillo redondo y rizadores"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/cepillo-secador-5-en-1-profesional.webp",
      "/productos/dropi/2152018-e184c3eb73.webp",
      "/productos/dropi/2152018-04a7201933.webp",
      "/productos/dropi/2152018-6917f41750.webp",
    ],
  },
  {
    // Dropi: $21.000
    slug: "rodillo-masajeador-facial-con-vibracion",
    dropiId: 1620851,
    nombre: "Rodillo masajeador facial con vibración",
    resumen: "Rodillo facial que vibra para un masaje que despierta la piel.",
    descripcion:
      "Vibra hasta 6.000 veces por minuto, un masaje ni muy fuerte ni muy suave. Desliza bien sobre la piel y deja la cara fresca. Es resistente al agua, así que puedes usarlo en la ducha. Mide 15 x 6 x 12 cm.",
    precio: 37900,
    beneficios: ["Vibración suave y constante", "Resistente al agua", "Para cara y cuello", "Tamaño de bolsillo"],
    incluye: ["1 rodillo masajeador facial"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/rodillo-masajeador-facial-con-vibracion.webp",
      "/productos/dropi/1620851-717c7df3c4.webp",
      "/productos/dropi/1620851-4b742fdd62.webp",
      "/productos/dropi/1620851-70be541898.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "masajeador-facial-con-microcorriente",
    dropiId: 1813001,
    nombre: "Masajeador facial con microcorriente",
    resumen: "Mini masajeador de microcorriente para tu rutina facial en casa.",
    descripcion:
      "Un spa facial en casa: la microcorriente estimula los músculos de la cara y activa la circulación para una piel con aspecto más firme y luminoso. Es pequeño (5,2 x 5,5 cm) y liviano, para usarlo donde quieras.",
    precio: 35900,
    beneficios: ["Microcorriente suave", "Mini y liviano", "Para usar en casa", "Complementa tu rutina de skincare"],
    incluye: ["1 masajeador facial con microcorriente"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Skincare y belleza",
    imagenes: [
      "/productos/masajeador-facial-con-microcorriente.webp",
      "/productos/dropi/1813001-ea9bc647d3.webp",
      "/productos/dropi/1813001-b7335d6f53.webp",
      "/productos/dropi/1813001-c99fc872ae.webp",
      "/productos/dropi/1813001-209324615c.webp",
    ],
  },
  {
    // Dropi: $19.900
    slug: "mini-aspiradora-sopladora-inalambrica",
    dropiId: 1772278,
    nombre: "Mini aspiradora sopladora inalámbrica",
    resumen: "Aspira y sopla polvo en la casa y el carro, sin cables.",
    descripcion:
      "Compacta y liviana, con batería recargable y buena succión para migas, polvo y pelos. También sopla, ideal para teclados y rincones. Trae accesorios para esquinas y espacios pequeños. Mide 18 x 7 x 14,5 cm. Color verde.",
    precio: 35900,
    beneficios: ["Inalámbrica y recargable", "Aspira y sopla", "Para casa y carro", "Accesorios para rincones"],
    incluye: ["1 mini aspiradora", "Accesorios para rincones"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/mini-aspiradora-sopladora-inalambrica.webp",
      "/productos/dropi/1772278-a1a200ddf1.webp",
      "/productos/dropi/1772278-304aafe912.webp",
      "/productos/dropi/1772278-a962e58a55.webp",
    ],
  },
  {
    // Dropi: $29.000
    slug: "lampara-led-recargable-con-control-remoto",
    dropiId: 2294186,
    nombre: "Lámpara LED recargable con control remoto",
    resumen: "Luz LED recargable con base magnética y 3 tonos de luz.",
    descripcion:
      "Ilumina el escritorio, el clóset o la cocina sin depender del cable. Su base magnética deja orientarla como quieras y con el control cambias entre luz fría, natural y cálida. Se carga por USB tipo C.",
    precio: 52900,
    beneficios: ["Recargable por USB-C", "Control remoto", "3 tonos de luz", "Base magnética"],
    incluye: ["1 lámpara LED", "1 control remoto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/lampara-led-recargable-con-control-remoto.webp",
      "/productos/dropi/2294186-4583a6e197.webp",
      "/productos/dropi/2294186-cb3860ff95.webp",
      "/productos/dropi/2294186-d84d35e106.webp",
      "/productos/dropi/2294186-74a3f2de97.webp",
    ],
  },
  {
    // Dropi: $29.900
    slug: "lampara-de-cristal-efecto-rosa",
    dropiId: 733133,
    nombre: "Lámpara de cristal efecto rosa",
    resumen: "Lámpara táctil de acrílico tipo cristal para decorar la mesa de noche.",
    descripcion:
      "Acrílico con efecto de cristal que reparte la luz por todo el cuarto. Se enciende tocándola, tiene 3 tonos de luz y 3 niveles de brillo. Batería recargable por USB de 2.000 mAh que dura varias horas.",
    precio: 53900,
    beneficios: ["Táctil, sin botones", "3 tonos y 3 niveles de brillo", "Recargable por USB", "Decora y sirve de luz de noche"],
    incluye: ["1 lámpara de cristal", "1 cable USB"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/lampara-de-cristal-efecto-rosa.webp",
      "/productos/dropi/733133-15d59a53a6.webp",
      "/productos/dropi/733133-a46c70ae2f.webp",
    ],
  },
  {
    // Dropi: $24.000
    slug: "lampara-solar-portatil-para-camping",
    dropiId: 1894976,
    nombre: "Lámpara solar portátil para camping",
    resumen: "Linterna y lámpara colgante que se carga con el sol o por USB.",
    descripcion:
      "Úsala como linterna de mano o cuélgala con su gancho en la carpa, el patio o durante un apagón. Tiene panel solar integrado y puerto USB para cargarla, y un solo botón para todas sus funciones.",
    precio: 43900,
    beneficios: ["Carga solar y por USB", "Linterna o lámpara colgante", "Asa y gancho", "Para camping y apagones"],
    incluye: ["1 lámpara solar portátil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/lampara-solar-portatil-para-camping.webp",
      "/productos/dropi/1894976-4c8ade9822.webp",
      "/productos/dropi/1894976-6a9a0e4efe.webp",
      "/productos/dropi/1894976-324bc652b1.webp",
    ],
  },
  {
    // Dropi: $10.000
    slug: "rodillo-quita-pelos-con-2-repuestos",
    dropiId: 742418,
    nombre: "Rodillo quita pelos con 2 repuestos",
    resumen: "Rodillo adhesivo para quitar pelos de mascota de ropa y muebles.",
    descripcion:
      "Pásalo una o dos veces por la ropa, el sofá o la cama y se lleva pelos, pelusas y polvo. Cuando una hoja se llena, la retiras y sigues. Cada rollo trae 60 hojas: con los 2 repuestos son 180.",
    precio: 19900,
    beneficios: ["180 hojas en total", "Para ropa, sofás y camas", "Adhesivo fuerte", "Fácil de usar"],
    incluye: ["1 rodillo con rollo de 60 hojas", "2 rollos de repuesto"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: [
      "/productos/rodillo-quita-pelos-con-2-repuestos.webp",
      "/productos/dropi/742418-c0c78f9b93.webp",
      "/productos/dropi/742418-0d30965d51.webp",
      "/productos/dropi/742418-1c6eeedbbc.webp",
    ],
  },
  {
    // Dropi: $84.900
    slug: "fuente-de-agua-transparente-para-gatos-2-l",
    dropiId: 2312815,
    nombre: "Fuente de agua transparente para gatos de 2 L",
    resumen: "Fuente automática que mantiene el agua fresca y en movimiento.",
    descripcion:
      "El chorro tipo grifo atrae a tu gato a tomar más agua. El tanque transparente de 2 litros deja ver el nivel, el filtro de carbón activado limpia el agua y la bomba es silenciosa. Mide aprox. 18 x 18 x 15 cm. Para gatos y perros pequeños.",
    precio: 152900,
    beneficios: ["2 litros de capacidad", "Filtro de carbón activado", "Bomba silenciosa", "Nivel de agua visible"],
    incluye: ["1 fuente de agua", "1 bomba", "1 filtro"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: [
      "/productos/fuente-de-agua-transparente-para-gatos-2-l.webp",
      "/productos/dropi/2312815-efd9d729e5.webp",
      "/productos/dropi/2312815-35d00d2e3e.webp",
      "/productos/dropi/2312815-cd700c04f3.webp",
    ],
  },
  {
    // Dropi: $75.000
    slug: "kit-de-peluqueria-inalambrico-para-mascotas-11-piezas",
    dropiId: 2100205,
    nombre: "Kit de peluquería inalámbrico para mascotas de 11 piezas",
    resumen: "Máquina recargable y silenciosa para motilar a tu perro o gato en casa.",
    descripcion:
      "Liviana, silenciosa y con cuchillas de acero de alto carbono. La batería dura de 1 a 2 horas de uso continuo. Trae 4 peines guía, tijera, peine y un kit para uñas con tijera especial y lima.",
    precio: 134900,
    beneficios: ["Inalámbrica y recargable", "Silenciosa", "4 peines guía", "Kit para uñas incluido"],
    incluye: ["1 máquina peluquera", "4 peines guía", "Tijera, peine y aceite", "Tijera para uñas y lima"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: [
      "/productos/kit-de-peluqueria-inalambrico-para-mascotas-11-piezas.webp",
      "/productos/dropi/2100205-7d099528af.webp",
      "/productos/dropi/2100205-eb5b9999c5.webp",
      "/productos/dropi/2100205-c6dcb0576f.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "picador-de-verduras-multifuncional-9-en-1",
    dropiId: 2075280,
    nombre: "Picador de verduras multifuncional 9 en 1",
    resumen: "Ralla, rebana y corta verduras con cuchillas intercambiables.",
    descripcion:
      "Un kit de 9 piezas con cuchillas de acero inoxidable para rallar, rebanar y cortar en segundos. Todo se guarda dentro del recipiente, así la cocina queda ordenada. Plástico libre de BPA. Mide 12 x 15 x 31 cm.",
    precio: 62900,
    beneficios: ["9 herramientas en 1", "Cuchillas de acero inoxidable", "Libre de BPA", "Se guarda todo junto"],
    incluye: ["1 picador con recipiente", "Cuchillas intercambiables"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/picador-de-verduras-multifuncional-9-en-1.webp",
      "/productos/dropi/2075280-4582a051cd.webp",
      "/productos/dropi/2075280-1f5d51ee08.webp",
      "/productos/dropi/2075280-feb08382cc.webp",
    ],
  },
  {
    // Dropi: $55.000
    slug: "exprimidor-electrico-portatil-de-400-ml",
    dropiId: 1986568,
    nombre: "Exprimidor eléctrico portátil de 400 ml",
    resumen: "Exprimidor recargable para jugo de naranja o limón en segundos.",
    descripcion:
      "Presiona la fruta y el motor hace el resto. Vaso de 400 ml con filtro desmontable, boquilla antigoteo y botón táctil. Se carga por USB-C (cable incluido) y se desarma fácil para lavarlo. Mide 13 x 13 x 25 cm.",
    precio: 98900,
    beneficios: ["Recargable por USB-C", "400 ml con filtro", "Boquilla antigoteo", "Fácil de lavar"],
    incluye: ["1 exprimidor eléctrico", "1 cable USB-C"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cocina",
    imagenes: [
      "/productos/exprimidor-electrico-portatil-de-400-ml.webp",
      "/productos/dropi/1986568-e5ed7ae362.webp",
      "/productos/dropi/1986568-15e6b373fb.webp",
      "/productos/dropi/1986568-241efd48db.webp",
      "/productos/dropi/1986568-8381283a91.webp",
    ],
  },
  {
    // Dropi: $41.000
    slug: "jarra-cuello-de-cisne-en-acero-de-600-ml",
    dropiId: 2340910,
    nombre: "Jarra cuello de cisne en acero de 600 ml",
    resumen: "Jarra de boquilla fina para servir café filtrado con precisión.",
    descripcion:
      "Su boquilla larga y delgada controla el chorro de agua para un vertido suave y parejo, perfecto para V60, Chemex y otros métodos de goteo. En acero inoxidable, con capacidad de 600 ml.",
    precio: 73900,
    beneficios: ["Boquilla de precisión", "Acero inoxidable", "600 ml", "Para café filtrado"],
    incluye: ["1 jarra cuello de cisne de 600 ml"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Cafeteros",
    imagenes: [
      "/productos/jarra-cuello-de-cisne-en-acero-de-600-ml.webp",
      "/productos/dropi/2340910-df5a32edf7.webp",
      "/productos/dropi/2340910-c4de6d523e.webp",
      "/productos/dropi/2340910-79796bca8d.webp",
      "/productos/dropi/2340910-713e509806.webp",
    ],
  },
  {
    // Dropi: $14.500
    slug: "rueda-abdominal-doble-antideslizante",
    dropiId: 633739,
    nombre: "Rueda abdominal doble antideslizante",
    resumen: "Rueda doble para trabajar abdomen, brazos y espalda en casa.",
    descripcion:
      "Dos ruedas antideslizantes que dan más equilibrio y agarres ergonómicos que cuidan las muñecas. Rueda suave y silenciosa. Compacta y liviana para entrenar en casa o llevar al gimnasio.",
    precio: 26900,
    beneficios: ["Doble rueda estable", "Agarres ergonómicos", "Silenciosa", "Compacta y liviana"],
    incluye: ["1 rueda abdominal doble"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/rueda-abdominal-doble-antideslizante.webp",
      "/productos/dropi/633739-e150e6ba17.webp",
      "/productos/dropi/633739-10c495a95f.webp",
      "/productos/dropi/633739-58a7ca83a5.webp",
      "/productos/dropi/633739-8ada880c1a.webp",
    ],
  },
  {
    // Dropi: $10.000
    slug: "kit-de-5-mini-bandas-elasticas-con-bolsa",
    dropiId: 726378,
    nombre: "Kit de 5 mini bandas elásticas con bolsa",
    resumen: "5 bandas de resistencia de látex, de suave a fuerte, para piernas y glúteos.",
    descripcion:
      "Cinco niveles de resistencia por color: verde (3-5 lb), azul (10-12 lb), amarilla (15-20 lb), roja (25-30 lb) y negra (35-40 lb). Vienen con bolsa con cordón para llevarlas al gimnasio o de viaje, y guía de ejercicios.",
    precio: 19900,
    beneficios: ["5 niveles de resistencia", "Látex resistente", "Bolsa para llevarlas", "Guía de ejercicios"],
    incluye: ["5 mini bandas elásticas", "1 bolsa con cordón", "1 guía de ejercicios"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Gimnasio",
    imagenes: [
      "/productos/kit-de-5-mini-bandas-elasticas-con-bolsa.webp",
      "/productos/dropi/726378-454d0b9e77.webp",
      "/productos/dropi/726378-a9716b566d.webp",
      "/productos/dropi/726378-609f64c36d.webp",
      "/productos/dropi/726378-6bd84a0070.webp",
    ],
  },
  {
    // Dropi: $28.000
    slug: "parlante-bluetooth-con-luces-led-jbk-s7",
    dropiId: 1679311,
    nombre: "Parlante bluetooth con luces LED JBK-S7",
    resumen: "Parlante de 6 W con luces de colores, radio FM y entrada para memoria.",
    descripcion:
      "Bocina de 4 pulgadas y 6 W con luces LED de colores. Funciona por bluetooth, USB, memoria micro SD, radio FM y cable auxiliar. Batería de 800 mAh. Mide 12,5 x 16,5 x 19,5 cm. Tiene función de micrófono, pero el micrófono no viene incluido.",
    precio: 50900,
    beneficios: ["Luces LED de colores", "Bluetooth, USB y micro SD", "Radio FM", "Recargable"],
    incluye: ["1 parlante bluetooth"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/parlante-bluetooth-con-luces-led-jbk-s7.webp",
      "/productos/dropi/1679311-9b01abb004.webp",
      "/productos/dropi/1679311-49e3e8d93a.webp",
      "/productos/dropi/1679311-67fc96b432.webp",
      "/productos/dropi/1679311-553b4a5e39.webp",
    ],
  },
  {
    // Dropi: $52.000
    slug: "lampara-medusa-con-parlante-bluetooth",
    dropiId: 2247959,
    nombre: "Lámpara medusa con parlante bluetooth",
    resumen: "Lámpara con medusas en movimiento, luces RGB y parlante bluetooth.",
    descripcion:
      "Medusas que flotan con luces LED de colores mientras suena tu música por bluetooth desde el celular o la tablet. Decora el cuarto, la sala o el escritorio y sirve de luz de noche. Mide 22 x 10 x 10 cm.",
    precio: 93900,
    beneficios: ["Efecto de medusas en movimiento", "Luces RGB", "Parlante bluetooth", "Decora y relaja"],
    incluye: ["1 lámpara medusa con parlante"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/lampara-medusa-con-parlante-bluetooth.webp",
      "/productos/dropi/2247959-f81b5e2608.webp",
      "/productos/dropi/2247959-b1025f94da.webp",
      "/productos/dropi/2247959-e05312356c.webp",
      "/productos/dropi/2247959-e2cabe6961.webp",
    ],
  },
  {
    // Dropi: $56.900
    slug: "power-bank-magnetico-recci-de-5000-mah",
    dropiId: 2296442,
    nombre: "Power bank magnético RECCI de 5.000 mAh",
    resumen: "Batería que se pega magnéticamente al celular y lo carga sin cable.",
    descripcion:
      "Se adhiere a la parte de atrás de celulares y fundas compatibles con carga magnética y carga de forma inalámbrica hasta 15 W. También tiene salida USB-C de hasta 20 W para cargar con cable. Mide solo 14,5 mm de grosor.",
    precio: 102900,
    beneficios: ["Carga inalámbrica de 15 W", "USB-C de 20 W", "Delgado: 14,5 mm", "Se sujeta con imán"],
    incluye: ["1 power bank magnético de 5.000 mAh"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Tecnología",
    imagenes: [
      "/productos/power-bank-magnetico-recci-de-5000-mah.webp",
      "/productos/dropi/2296442-ac4ae2b25c.webp",
      "/productos/dropi/2296442-94b2783707.webp",
      "/productos/dropi/2296442-b0de9f2f7d.webp",
    ],
  },
  {
    // Dropi: $16.000
    slug: "bloques-magneticos-3d-de-37-piezas",
    dropiId: 2234167,
    nombre: "Bloques magnéticos 3D de 37 piezas",
    resumen: "Barras imantadas y esferas para armar figuras en 2D y 3D.",
    descripcion:
      "24 barras magnéticas de colores y 13 esferas metálicas para construir figuras geométricas y estructuras. Estimula la creatividad y la motricidad fina. Tiene piezas pequeñas: úsalo con supervisión de un adulto.",
    precio: 28900,
    beneficios: ["37 piezas", "Figuras en 2D y 3D", "Estimula la creatividad", "Colores llamativos"],
    incluye: ["24 barras magnéticas", "13 esferas metálicas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: [
      "/productos/bloques-magneticos-3d-de-37-piezas.webp",
      "/productos/dropi/2234167-d4511f7be3.webp",
      "/productos/dropi/2234167-7faddf42ce.webp",
      "/productos/dropi/2234167-1c3185ce7a.webp",
    ],
  },
  {
    // Dropi: $44.900
    slug: "computador-infantil-educativo-bilingue",
    dropiId: 1767846,
    nombre: "Computador infantil educativo bilingüe",
    resumen: "Computador de juguete en español e inglés para aprender jugando.",
    descripcion:
      "Juegos y actividades guiadas por voz para aprender letras, números, palabras y sonidos en español e inglés. Teclado con botones grandes para manos pequeñas. Desde 3 años. Mide 24 x 19 x 5 cm.",
    precio: 80900,
    beneficios: ["Español e inglés", "Actividades guiadas por voz", "Botones grandes", "Desde 3 años"],
    incluye: ["1 computador infantil educativo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: [
      "/productos/computador-infantil-educativo-bilingue.webp",
      "/productos/dropi/1767846-a2406a1353.webp",
      "/productos/dropi/1767846-696eefd6f6.webp",
      "/productos/dropi/1767846-03cd15e007.webp",
    ],
  },
  {
    // Dropi: $35.900
    slug: "estante-organizador-de-bano-sobre-inodoro",
    dropiId: 1576471,
    nombre: "Estante organizador de baño sobre inodoro",
    resumen: "Estante de 3 niveles que aprovecha el espacio encima del sanitario.",
    descripcion:
      "Guarda toallas, cremas y productos de aseo encima del inodoro sin perder espacio. En acero inoxidable resistente al óxido y la humedad, con patas antideslizantes. Mide 64 x 155 x 25 cm.",
    precio: 64900,
    beneficios: ["3 niveles", "Acero resistente al óxido", "Patas antideslizantes", "Aprovecha el espacio del baño"],
    incluye: ["1 estante organizador de 3 niveles"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/estante-organizador-de-bano-sobre-inodoro.webp",
      "/productos/dropi/1576471-042e4c17fe.webp",
      "/productos/dropi/1576471-9dcf6dfbb6.webp",
      "/productos/dropi/1576471-369c2fcfe4.webp",
      "/productos/dropi/1576471-12feb62896.webp",
    ],
  },
  {
    // Dropi: $36.900
    slug: "canasta-organizadora-colgante-para-repisas",
    dropiId: 2323891,
    nombre: "Canasta organizadora colgante para repisas",
    resumen: "Canasta de alambre que se cuelga debajo de la repisa y suma espacio.",
    descripcion:
      "Se instala en repisas, estantes o gabinetes y crea un espacio extra para guardar paquetes, utensilios y accesorios sin ocupar la superficie de trabajo. Diseño trapezoidal con buena capacidad.",
    precio: 66900,
    beneficios: ["Sin taladro", "Aprovecha el espacio bajo la repisa", "Para cocina, clóset u oficina", "Buena capacidad"],
    incluye: ["1 canasta organizadora colgante"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: [
      "/productos/canasta-organizadora-colgante-para-repisas.webp",
      "/productos/dropi/2323891-1cbb246c5f.webp",
      "/productos/dropi/2323891-bf7fc74ad9.webp",
      "/productos/dropi/2323891-dbefb82b54.webp",
    ],
  },
];

/** Productos a la venta: todo el catálogo menos los ocultos. */
export const PRODUCTOS: Producto[] = CATALOGO.filter((p) => !p.oculto);

/** Secciones de la tienda, en el orden en que aparecen en el inicio. */
export const SECCIONES = ["Cocina", "Casa", "Skincare y belleza", "Perfumes", "Cafeteros", "Niños", "Mascotas", "Gimnasio", "Tecnología"] as const;
export type Seccion = (typeof SECCIONES)[number];

/** Página propia de cada sección (/categoria/[slug]): textos del banner y de los buscadores. */
export const CATEGORIAS: Record<Seccion, { slug: string; titulo: string; lema: string; descripcion: string; portada: string }> = {
  Cocina: {
    slug: "cocina", portada: "canasta-de-frutas-de-2-niveles",
    titulo: "Cocina práctica",
    lema: "Cocina más rápido, limpia menos y disfruta más cada comida.",
    descripcion: "Utensilios y accesorios de cocina con pago contra entrega en toda Colombia.",
  },
  "Skincare y belleza": {
    slug: "belleza", portada: "kit-de-brochas-trendy-x9-con-cosmetiquera",
    titulo: "Skincare y belleza",
    lema: "Tu rutina de cuidado, simple y directo a tu puerta.",
    descripcion: "Skincare, maquillaje y cuidado personal con pago contra entrega en toda Colombia.",
  },
  Perfumes: {
    slug: "perfumes", portada: "combo-d-orsay-winner-sport-y-nitro",
    titulo: "Perfumes",
    lema: "Fragancias de marca con registro INVIMA y ambientadores para tu carro y tu casa.",
    descripcion: "Perfumes, splash y perfumes capilares de marca con notificación sanitaria INVIMA, y ambientadores en spray. Envío a toda Colombia.",
  },
  Cafeteros: {
    slug: "cafeteros", portada: "cafetera-moka-12-tazas",
    titulo: "Para cafeteros",
    lema: "Prepara en casa un café para disfrutar sin afán.",
    descripcion: "Cafeteras y accesorios para preparar café en casa, con envío a toda Colombia.",
  },
  Gimnasio: {
    slug: "gimnasio", portada: "guantes-de-gimnasio-y-ciclismo",
    titulo: "Gimnasio y fitness",
    lema: "Equipa tu rutina. Supera tus límites.",
    descripcion: "Accesorios para entrenar en casa o en el gimnasio, con pago contra entrega en toda Colombia.",
  },
  Casa: {
    slug: "casa", portada: "dispensador-de-jabon-organizador-tres-en-uno",
    titulo: "Casa y hogar",
    lema: "Orden, luz y detalles que hacen tu casa más cómoda.",
    descripcion: "Organizadores, lámparas y accesorios para el hogar con pago contra entrega en toda Colombia.",
  },
  Niños: {
    slug: "ninos", portada: "dinosaurio-con-huevo-interactivo",
    titulo: "Juguetes para niños",
    lema: "Juguetes para jugar, aprender y divertirse en casa.",
    descripcion: "Juguetes musicales, didácticos y de juego activo para niños, con pago contra entrega en toda Colombia.",
  },
  Mascotas: {
    slug: "mascotas", portada: "cepillo-de-vapor-quita-pelos-para-mascotas",
    titulo: "Mascotas",
    lema: "Cuidado, juego y descanso para tu perro o tu gato.",
    descripcion: "Accesorios de aseo, comederos, camas y juguetes para mascotas con pago contra entrega en toda Colombia.",
  },
  Tecnología: {
    slug: "tecnologia", portada: "cargador-magnetico-3-en-1",
    titulo: "Tecnología",
    lema: "Pequeños aparatos que te hacen el día más fácil.",
    descripcion: "Audífonos, cargadores, smartwatches y accesorios de tecnología con pago contra entrega en toda Colombia.",
  },
};

export function seccionPorSlug(slug: string): Seccion | undefined {
  return SECCIONES.find((s) => CATEGORIAS[s].slug === slug);
}

/** Foto que representa la sección: la de `portada` o, si ese producto no está a la venta, la primera. */
export function fotoSeccion(s: Seccion): string | undefined {
  const deSeccion = PRODUCTOS.filter((p) => p.categoria === s);
  return (deSeccion.find((p) => p.slug === CATEGORIAS[s].portada) ?? deSeccion[0])?.imagenes[0];
}

export function obtenerProducto(slug: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.slug === slug);
}
