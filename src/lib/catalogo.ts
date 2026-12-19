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
  /** Fotos del producto; la primera es la principal. */
  imagenes: string[];
  /** Fuera de la tienda (no se muestra ni se puede pedir), p. ej. mientras se confirma su registro INVIMA. */
  oculto?: boolean;
};

const CATALOGO: Producto[] = [
  {
    slug: "picadora-manual-de-presion",
    dropiId: 2181739,
    nombre: "Picadora manual de presión",
    resumen: "Pica cebolla, ajo, verduras y frutos secos en segundos, sin electricidad.",
    descripcion:
      "Presiona la tapa unas cuantas veces y listo: cuchillas en acero inoxidable que pican de forma pareja sin llorar con la cebolla. Compacta, fácil de desarmar y de lavar. Ideal para cocinar más rápido todos los días.",
    precio: 60000,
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2181739/1781906846PICADOR%20DE%20AJO%201.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2181739/1781906846PICADOR%20DE%20AJO%203.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2181739/1781906846PICADOR%20DE%20AJO%202.jpeg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2293682/7ddba57c-d8aa-4d86-9092-edf97ed88ee1.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2293682/04990cb3-1b70-41d1-bd04-8a94bd8aface.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2293682/ccf62421-5c86-4419-a12c-1366115a1d40.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2293682/f1b741ad-f870-4b6c-ac44-014b5cabb849.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2293682/e158dbbe-52d5-4f51-9079-8062bf63586b.jpeg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/309788/17018906501701890650Papel%20freidora%20200%20cuadrado%201.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/309788/17018906491701890649Papel%20freidora%20100%20cuadrado%205%20(1).jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/309788/17018906491701890649Papel%20freidora%20100%20cuadrado%204.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/309788/17018906501701890650Papel%20freidora%20100%20cuadrado%203%20(1).jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/309788/17018906501701890650Papel%20freidora%20100%20cuadrado%202%20(1).jpg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1414251/1730247974D_NQ_NP_2X_866075-MCO79872119430_102024-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1414251/1730247975D_NQ_NP_2X_817160-MCO79872119428_102024-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1414251/1730247975D_NQ_NP_2X_873557-MCO79872119424_102024-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1414251/1730247974D_NQ_NP_2X_931928-MCO79872119426_102024-F.webp",
    ],
  },
  {
    // Dropi: $45.000
    slug: "contenedor-de-alimentos",
    dropiId: 1846655,
    nombre: "Contenedor de alimentos",
    resumen: "Guarda granos, cereales y alimentos secos ordenados y protegidos en tu cocina.",
    descripcion:
      "Mantén tu despensa organizada y los alimentos lejos de la humedad y los insectos. Ves de un vistazo cuánto te queda y sirves sin regar.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1846655/1749679457f05ef9f9-fdb7-4e11-b064-cbaac54d0016.jpg",
    ],
  },
  {
    // Dropi: $30.000
    slug: "dispensador-aceite-y-vinagre-x2",
    dropiId: 743117,
    nombre: "Dispensador de aceite y vinagre x2",
    resumen: "Dos dispensadores para servir aceite de oliva y vinagre en la medida justa.",
    descripcion:
      "Sirve aceite y vinagre sin derrames y sin gastar de más. Se ven bien en la mesa o junto a la estufa y se rellenan fácil.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/743117/1712034994imagen_2024-04-02_001505903.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/743117/1712034994imagen_2024-04-02_001536209.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/743117/1712034994imagen_2024-04-02_001519256.png",
    ],
  },
  {
    // Dropi: $34.900
    slug: "calentador-de-taza-electrico",
    dropiId: 1965208,
    nombre: "Calentador de taza eléctrico",
    resumen: "Mantiene caliente tu café, té o chocolate mientras trabajas o estudias.",
    descripcion:
      "Pon tu taza encima y tu bebida se mantiene tibia por más tiempo, sin volver al microondas. Ideal para el escritorio de la casa o la oficina.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1965208/1760652372D_NQ_NP_2X_781302-CBT91895371316_092025-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1965208/1760652372D_NQ_NP_2X_952065-CBT92298136735_092025-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1965208/1760652372D_NQ_NP_2X_819639-CBT92298106841_092025-F.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "afilador-de-cuchillos-electrico",
    dropiId: 2135318,
    nombre: "Afilador de cuchillos eléctrico",
    resumen: "Deja tus cuchillos de cocina con filo de nuevo en pocos segundos.",
    descripcion:
      "Pasa el cuchillo por la ranura y el afilador hace el trabajo por ti. Cortar carne, verduras y frutas vuelve a ser fácil y más seguro.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2135318/1776877367WhatsApp%20Image%202026-04-22%20at%2011.45.59%20AM%20(1).jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2135318/1776877367WhatsApp%20Image%202026-04-22%20at%2011.45.59%20AM%20(3).jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2135318/1776877367WhatsApp%20Image%202026-04-22%20at%2011.45.59%20AM%20(2).jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2135318/1776877367WhatsApp%20Image%202026-04-22%20at%2011.45.59%20AM.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2135318/1776877367WhatsApp%20Image%202026-04-22%20at%2011.46.00%20AM.jpeg",
    ],
  },
  {
    // Dropi: $24.000
    slug: "molino-de-cafe-manual",
    dropiId: 2188720,
    nombre: "Molino de café manual",
    resumen: "Muele tu café en grano justo antes de prepararlo, sin electricidad.",
    descripcion:
      "El café recién molido tiene más aroma y sabor. Gira la manivela y muele la cantidad que necesitas para cada preparación.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2188720/17827701961978524c403-electrohogarcyc-p3k7grqehx-1rhmo3da979.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2188720/17827701991978524a4f0-electrohogarcyc-p3k7grqehx-3y0t4g76l6g.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2188720/17827701961978524a0ec-electrohogarcyc-p3k7grqehx-31yb8okfoa1.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2188720/1782770196D_NQ_NP_2X_931311-MCO112997818627_062026-F.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2188720/1782770196D_NQ_NP_2X_603819-MCO112997434917_062026-F.webp",
    ],
  },
  {
    // Dropi: $43.000
    slug: "caldero-arrocera-29-cm",
    dropiId: 2315632,
    nombre: "Caldero arrocera de 29 cm",
    resumen: "Caldero número 10 para el arroz y las preparaciones de toda la familia.",
    descripcion:
      "Un caldero amplio de 29 cm, del tamaño ideal para cocinar arroz, sudados y guisos para varias personas.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2315632/ff9b7980-9d43-4554-897a-c865586e4798.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2315632/59433665-25a4-477c-8122-9c9c9098ec0f.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2315632/97c1b81b-3790-4807-b0f7-50da7a77aab6.png",
    ],
  },
  {
    // Dropi: $44.000
    slug: "cafetera-moka-12-tazas",
    dropiId: 2314884,
    nombre: "Cafetera moka de 12 tazas",
    resumen: "Cafetera italiana en acero inoxidable para preparar hasta 12 tazas en la estufa.",
    descripcion:
      "Prepara café fuerte y aromático como en Italia, directo en tu estufa. En acero inoxidable, sin filtros de papel y fácil de limpiar.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2314884/6d8c4de3-3b68-46c7-9c8d-e4171cadbffe.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2314884/91ed2ac8-6836-4e99-b4c1-f2696e496ace.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2314884/96d8372d-cd7d-4829-81f5-de7b3c983921.jpg",
    ],
  },
  // Belleza, agregados el 2026-11-09. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $30.000
    slug: "cepillo-secador-5-en-1",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2220207/ac166bba-1500-4786-92e3-b539a0e10357.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2220207/d4865b7a-7d55-4e88-bca2-e14793a0ddbb.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2220207/30bd2491-3070-4e16-810a-29801ebbf668.webp",
    ],
  },
  {
    // Dropi: $18.400
    slug: "cepillo-secador-voluminizador",
    dropiId: 91887,
    nombre: "Cepillo secador voluminizador",
    resumen: "Seca tu cabello con volumen y movimiento, como recién salida de la peluquería.",
    descripcion:
      "Cepillo redondo con aire caliente para secar desde la raíz y dar volumen. Ideal para cabello liso o con ondas suaves.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/91887/170239458417023945841.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/91887/170239458417023945843.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/91887/170239458417023945842.jpg",
    ],
  },
  {
    // Dropi: $35.000
    slug: "plancha-de-cabello-placa-delgada",
    dropiId: 780762,
    nombre: "Plancha de cabello de placa delgada",
    resumen: "Placas delgadas para alisar, hacer ondas y llegar a los mechones cortos.",
    descripcion:
      "Su placa delgada te permite alisar cerca de la raíz, arreglar el flequillo y también hacer ondas. Se calienta rápido y es fácil de guardar.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/780762/1713287477nano%202.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/780762/1713287478nano%203.png",
    ],
  },
  {
    // Dropi: $12.000
    slug: "depiladora-femenina-mini-recargable",
    dropiId: 2312703,
    nombre: "Depiladora femenina mini recargable",
    resumen: "Retira el vello de cara, axilas y piernas sin dolor, donde estés.",
    descripcion:
      "Pequeña, recargable y discreta para llevar en el bolso. Retira el vello suavemente, sin cremas ni cera.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2312703/img_6adc734e891f59.21859759_0.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2312703/img_6adc734f896e15.03993513_2.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2312703/img_6adc734f0f0aa9.07783244_1.jpg",
    ],
  },
  {
    // Dropi: $11.000
    slug: "depiladora-de-cejas-recargable",
    dropiId: 2114856,
    nombre: "Depiladora de cejas recargable",
    resumen: "Da forma a tus cejas y retira vellos finos con precisión.",
    descripcion:
      "Punta delgada para perfilar las cejas y retirar vellos de la cara sin pinzas. Recargable y fácil de llevar.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2114856/1774374259D_Q_NP_2X_819940-MLA100569161074_122025-R.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2114856/1774374259D_Q_NP_2X_931847-MLA100569131428_122025-R.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2114856/1774374259D_Q_NP_2X_684215-MLA101064077215_122025-R.webp",
    ],
  },
  {
    // Dropi: $9.500
    slug: "depiladora-de-cristal",
    dropiId: 535204,
    nombre: "Depiladora de cristal",
    resumen: "Retira el vello frotando suavemente, sin cuchillas ni electricidad.",
    descripcion:
      "Frota el cristal en círculos sobre la piel y el vello se desprende. Se lava con agua y se reutiliza muchas veces.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/535204/1701361092Depilador%20Cristal%2013.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/535204/1701361092Depilador%20Cristal%2011.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/535204/1701361092Depilador%20Cristal%2010.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/535204/1701361092Depilador%20Cristal%203.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/535204/1701361092Depilador%20Cristal%208.jpg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1666411/1754519004Frente%20-%202025-08-06T172044.153.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1666411/9e6ddd93-d4bc-44d9-af1f-292ba282ecd0.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1666411/815ea68c-637d-48f1-bdd7-2bb732ea7765.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1666411/30593031-b67d-4bb0-b42d-d798396286dc.png",
    ],
  },
  {
    // Dropi: $38.900
    slug: "espejo-de-maquillaje-led-con-ventilador",
    dropiId: 242259,
    nombre: "Espejo de maquillaje LED con ventilador",
    resumen: "Espejo con luz LED y ventilador para maquillarte con buena luz y sin calor.",
    descripcion:
      "La luz LED te muestra cada detalle para un maquillaje parejo, y el ventilador ayuda a que se seque y a que no sudes mientras te arreglas.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/242259/1701975512170197551210000963_10340647_1101610.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/242259/1701975512170197551210000963_10340647_1101612.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/242259/1701975512170197551210000963_10340647_1101611.png",
    ],
  },
  {
    // Dropi: $42.000
    slug: "cosmetiquera-con-espejo-y-divisiones",
    dropiId: 2307136,
    nombre: "Cosmetiquera con espejo y divisiones",
    resumen: "Lleva tu maquillaje ordenado, con espejo y divisiones ajustables.",
    descripcion:
      "Organiza bases, brochas y paletas en divisiones que puedes mover a tu gusto. Trae espejo para retocarte donde estés.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2307136/img_6ad7c468dff986.29682301_0.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2307136/img_6ad7c469592314.80436471_2.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2307136/img_6ad7c46938d538.38031111_1.jpg",
    ],
  },
  {
    // Dropi: $49.900
    slug: "kit-de-brochas-trendy-x9-con-cosmetiquera",
    dropiId: 2013820,
    nombre: "Kit de 9 brochas Trendy con cosmetiquera",
    resumen: "Nueve brochas para base, polvo, rubor y sombras, con su cosmetiquera.",
    descripcion:
      "Todo lo que necesitas para maquillarte: brochas suaves para rostro y ojos, y una cosmetiquera para guardarlas limpias y ordenadas.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013820/1764717055BR-768x768.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013820/1764717055BRO2.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013820/1764717055BROC4.webp",
    ],
  },
  {
    // Dropi: $23.000
    slug: "limpiador-de-brochas-electrico",
    dropiId: 1751212,
    nombre: "Limpiador de brochas eléctrico",
    resumen: "Lava y seca tus brochas de maquillaje en segundos.",
    descripcion:
      "Pon la brocha, enciende y el limpiador la gira dentro del agua con jabón y luego la seca. Brochas limpias, maquillaje más parejo y piel más sana.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1751212/17443103521000438595.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1751212/17443103521000438599.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1751212/17443103521000438596.jpg",
    ],
  },
  {
    // Dropi: $37.000
    slug: "organizador-de-brochas",
    dropiId: 505073,
    nombre: "Organizador de brochas y maquillaje",
    resumen: "Ten brochas, labiales y cosméticos ordenados en tu tocador.",
    descripcion:
      "Organizador con compartimentos para brochas, labiales y productos de maquillaje. Ves todo de un vistazo y tu tocador se mantiene ordenado.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/505073/1700179169WhatsApp%20Image%202023-11-16%20at%206.53.56%20PM.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/505073/1700179169WhatsApp%20Image%202023-11-16%20at%206.53.57%20PM%20(1).jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/505073/1700179169WhatsApp%20Image%202023-11-16%20at%206.53.58%20PM.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/505073/1700179169WhatsApp%20Image%202023-11-16%20at%206.53.57%20PM%20(2).jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/505073/1700179169WhatsApp%20Image%202023-11-16%20at%206.53.57%20PM.jpeg",
    ],
  },
  {
    // Dropi: $32.000
    slug: "lampara-de-unas-48w",
    dropiId: 443054,
    nombre: "Lámpara de uñas UV/LED 48 W",
    resumen: "Seca el esmalte semipermanente en casa, como en el salón.",
    descripcion:
      "Lámpara de 48 W para secar esmalte en gel o semipermanente en pocos segundos. Tus uñas listas en casa, sin pagar cada visita al salón.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/443054/1697501680Screenshot_2023-10-16-19-09-37-00_40deb401b9ffe8e1df2f1cc5ba480b12.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/443054/1697501680Screenshot_2023-10-16-19-09-56-92_40deb401b9ffe8e1df2f1cc5ba480b12.jpg",
    ],
  },
  {
    // Dropi: $20.000
    slug: "lampara-de-unas-mini-usb",
    dropiId: 2331382,
    nombre: "Lámpara de uñas mini USB",
    resumen: "Lámpara pequeña para secar esmalte en gel, se conecta por USB.",
    descripcion:
      "Ideal para retoques y para llevar de viaje: se conecta a un cargador o al computador por USB y seca el esmalte en gel uña por uña.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2331382/b452626f-3a26-45a7-b723-6eebe0b32a26.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2331382/3dcd5a74-da16-441b-9c1f-ddabb067cd35.jpeg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2331382/d43ce97d-550d-46ce-afc5-faef4f5d7666.jpeg",
    ],
  },
  {
    // Dropi: $21.500
    slug: "masajeador-facial",
    dropiId: 1739192,
    nombre: "Masajeador facial",
    resumen: "Masajea tu rostro en casa para una piel que se siente más firme y descansada.",
    descripcion:
      "Úsalo unos minutos al día con tu crema o sérum: el masaje relaja el rostro y ayuda a que la piel se vea más descansada.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1739192/1743537582Captura%20de%20pantalla%202025-04-01%20144834.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1739192/1743537582Captura%20de%20pantalla%202025-04-01%20145027.png",
    ],
  },
  {
    // Dropi: $21.000
    slug: "masajeador-facial-en-v",
    dropiId: 1672654,
    nombre: "Masajeador facial en V",
    resumen: "Masaje para el contorno del rostro, mandíbula y cuello.",
    descripcion:
      "Su forma en V recorre la línea de la mandíbula y el cuello para relajar la zona. Un momento de cuidado en tu rutina diaria.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1672654/1768579187masajeador%20papada%20ay-1688%2012.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1672654/1763134168masajeador%20papada%20ay-1688%207.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1672654/1763134168masajeador%20papada%20ay-1688%2011.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1672654/1763134168masajeador%20papada%20ay-1688%2016.JPG",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1672654/1763134168masajeador%20papada%20ay-1688%2015.JPG",
    ],
  },
  {
    // Dropi: $18.000
    slug: "rodillo-de-jade-facial",
    dropiId: 1903612,
    nombre: "Rodillo de jade facial",
    resumen: "Rodillo de piedra para masajear el rostro y relajar la piel.",
    descripcion:
      "Pásalo por el rostro con tu sérum o crema: la piedra fresca se siente bien en la piel y hace de tu rutina un momento de relajación.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1903612/17557073661.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1903612/17557073664.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1903612/17557073666.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1903612/17557073662.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1903612/17557073663.jpg",
    ],
  },
  {
    // Dropi: $15.000
    slug: "rodillo-de-hielo-facial",
    dropiId: 1235157,
    nombre: "Rodillo de hielo facial",
    resumen: "Rodillo frío para despertar la piel y desinflamar en las mañanas.",
    descripcion:
      "Guárdalo en el congelador y pásalo por el rostro al levantarte: el frío refresca y ayuda a que la cara se vea menos hinchada.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1235157/c44a9ae6-bfdc-4ab0-af07-cd4870dc5ea9.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1235157/ece2ddde-1812-4cbe-a9eb-f656d29fa72d.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1235157/1766766716bola-cristal-hielo-frio-par-masajeador-tonifica-hd-354-facial.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1235157/1766766716images%20(13).jpg",
    ],
  },
  {
    // Dropi: $22.900
    slug: "globos-de-hielo-faciales",
    dropiId: 1034673,
    nombre: "Globos de hielo faciales",
    resumen: "Esferas frías para masajear y refrescar el rostro.",
    descripcion:
      "Dos globos que se enfrían en la nevera y se deslizan por el rostro para refrescar la piel y relajar después de un día largo.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1034673/1722528740D_NQ_NP_2X_740059-MCO50809067269_072022-F.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1034673/1722528740D_NQ_NP_2X_891023-MCO50809124107_072022-F.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1034673/1722528740D_NQ_NP_2X_689294-MCO50809127100_072022-F.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1034673/1722528740D_NQ_NP_2X_613008-MCO50809063307_072022-F.jpg",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1034673/1722528740D_NQ_NP_2X_625906-MCO50809138035_072022-F.jpg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2240928/02a05fc6-4a73-4728-96ff-29db334687e7.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2240928/a63f9789-9988-444f-8803-ddc9f8db9ca0.png",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2240928/3b0b6cec-7295-4a44-88c8-5fbc6adee785.png",
    ],
  },
  // Cafeteros: agregado el 2026-11-10.
  {
    // Dropi: $40.000 (precio sugerido $54.900)
    slug: "cafetera-metodo-chemex-600ml",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2286133/6a37f277-5e47-4c35-9ce5-1e707c288349.png",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158797/1779719603trendy-p%20(2).webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158797/1779719603trendy-crema-facial-gel-2-600x600%20(1).webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158766/1779718231Bruma-Facial-Niacinamida-Trendy-1_jpg%20(1).webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982810/1762029055157726-1200-auto.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982810/1762029055158806-1200-auto.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013649/1764710473Espuma-Desmaquillante-Trendy-1.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013649/1764710473Espuma-Desmaquillante-Trendy_jpg.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1981373/1761931935Capturadepantalla_20221209_123336_440x_fba1b131-7ea3-4850-86f0-57817a829142.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982420/1762019226COLECCION-SEPTIEMBRE-8-1-416x416.webp",
    ],
  },
  {
    // Dropi: $20.000
    slug: "primer-aqua-serum-trendy",
    dropiId: 2144850,
    nombre: "Primer Aqua Serum Trendy",
    resumen: "Prebase hidratante que prepara la piel para que el maquillaje dure más.",
    descripcion:
      "Aplica una pequeña cantidad antes de la base: hidrata, suaviza la textura de la piel y ayuda a que el maquillaje se vea uniforme por más tiempo.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2144850/1778004501AQUASERUMGRANDE01_1024x1024_2x_c512d2da-1e02-48d1-9adc-281ec9a2ccbf%20(3).webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982499/1762022640PolvosCompactosTrendyRefPCO5781_1024x1024_2x_0eeae817-d020-49d8-ba7f-4525b7090ce5.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982499/1762022640PolvosCompactosTrendyRefPCO5782_1024x1024_2x_ce1ec09b-da1f-49af-b298-aec0efdcf1a5.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982126/1762011120ContornoEnBarraDobleConRuborTrendyCS041_1024x1024_2x_c5116f7a-9dd9-4a8d-a336-69e97f18a1b6.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982126/1762011120ContornoEnBarraDobleConRuborTrendyCS042_1024x1024_2x_496e59e6-bf98-408e-b7fd-9ba48c61c8ad.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "iluminador-lovely-glowy-trendy",
    dropiId: 2158094,
    nombre: "Iluminador Lovely Glowy Trendy",
    resumen: "Iluminador en polvo para dar brillo a pómulos, nariz y arco de cupido.",
    descripcion:
      "Aplícalo en los puntos altos del rostro para un acabado luminoso. Se puede usar suave para el día o intenso para la noche.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158094/1779558297Iluminador-Lovely-Glowy-Trendy%20(2).webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158094/1779558297Iluminador-trendy-lovely-glow-tn%20(2).webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2158094/1779558297Iluminador-trendy-lovely-glow-tn-1-1%20(2).webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2157998/1779554116Bronzer-En-Polvo-Dash-Trendy%20(2).webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2157998/1779554116Bronzer-En-Polvo-Dash-Trendy-1_jpg%20(2).webp",
    ],
  },
  {
    // Dropi: $47.000
    slug: "paleta-de-sombras-dreams-pro-trendy",
    dropiId: 2013800,
    nombre: "Paleta de sombras Dreams Pro Trendy",
    resumen: "Paleta con muchos tonos mate y brillantes para looks de día y de noche.",
    descripcion:
      "Combina tonos neutros para el día y colores intensos para la noche en una sola paleta. Pigmentos que se difuminan fácil y duran.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013800/1764715973Paleta-de-Sombras-Dreams-Pro-Trendy.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2013800/1764715972Paleta-de-Sombras-Dreams-Pro-Trendy-1.webp",
    ],
  },
  {
    // Dropi: $16.500
    slug: "paleta-de-sombras-kitty-trendy",
    dropiId: 1982313,
    nombre: "Paleta de sombras Kitty Trendy",
    resumen: "Paleta compacta de sombras con tonos fáciles de combinar.",
    descripcion:
      "Tonos pensados para el día a día en una paleta pequeña que cabe en cualquier cosmetiquera. Ideal para empezar o para llevar de viaje.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982313/1762016393w_1500_h_1500_fit_pad.webp",
    ],
  },
  {
    // Dropi: $9.900
    slug: "delineador-en-gel-trendy",
    dropiId: 1980364,
    nombre: "Delineador en gel Trendy",
    resumen: "Delineador en gel a prueba de agua para un trazo intenso que dura todo el día.",
    descripcion:
      "Traza líneas finas o gruesas con precisión. Su fórmula en gel a prueba de agua no se corre con el calor ni la humedad.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1980364/1761859814Delineador-Trendy-en-gel-a-prueba-de-agua.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1980364/1761859814Delineador-Trendy-en-gel-a-prueba-de-agua-Cbr.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1986934/1762461322173327660978.jpeg",
    ],
  },
  {
    // Dropi: $11.000
    slug: "kit-pestanina-y-fortalecedor-trendy",
    dropiId: 1980805,
    nombre: "Kit pestañina y fortalecedor Trendy",
    resumen: "Dúo de pestañina para dar volumen y gel fortalecedor para cuidar tus pestañas.",
    descripcion:
      "Usa el fortalecedor como base o de noche para cuidar tus pestañas, y la pestañina para darles volumen y longitud durante el día.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1980805/1761917010gold-eyes-1.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1980805/1761917010165971-1200-auto.webp",
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1980805/1761917010165972-1200-auto.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/722193/17108662881708111845-NqNzNvxP5tZoGQ6GXp2.jpg",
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
    imagenes: ["/productos/guantes-de-gimnasio-y-ciclismo.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2147100/17782487831000332393.jpg"],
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1331457/1728492380WhatsApp%20Image%202024-10-09%20at%205.53.19%20AM.jpeg",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2106331/1773357195D_NQ_NP_2X_649449-CBT83583808540_042025-F.webp",
    ],
  },
  {
    // Dropi: $35.000
    slug: "barra-de-ejercicios-para-puerta",
    dropiId: 885497,
    nombre: "Barra de ejercicios para puerta",
    resumen: "Haz dominadas en casa: se instala en el marco de la puerta.",
    descripcion:
      "Convierte cualquier puerta en tu estación de dominadas. Fortalece espalda, brazos y abdomen todos los días sin pagar mensualidad ni salir de casa.",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/885497/1716567368D_NQ_NP_879907-MCO75631165627_042024-O%20(1).webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2280195/593449c5-b1fa-45de-9346-b668ec3179d1.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1719580/1741986792Post%20de%20Instagram%20Vertical%20Frase%20Acuarela%20Azul%203.png.png",
    ],
  },
  {
    // Dropi: $39.900
    slug: "smartwatch-c60-ultra-3",
    dropiId: 2001624,
    nombre: "Smartwatch C60 Ultra 3",
    resumen: "Reloj inteligente con pantalla grande para ver la hora y tus notificaciones en la muñeca.",
    descripcion:
      "Mira la hora y tus mensajes con solo girar la muñeca. Un reloj deportivo de diseño moderno que se conecta a tu celular por Bluetooth.",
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
    imagenes: ["/productos/smartwatch-c60-ultra-3.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2001624/1763748452Reloj%20c60.jpg"],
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2133590/1776720671D_NQ_NP_922381-MLA96849305027_102025-O.webp",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/547979/1701911430D_NQ_NP_2X_627944-MCO70960782879_082023-F.JPG",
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
      "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2220832/4d458d50-71ca-438e-8515-a4703628cd2d.jpeg",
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
    imagenes: ["/productos/audifonos-de-cable-manos-libres-bt860.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2164905/17803487005138888920849386599.jpg"],
  },
  // Secciones Casa, Niños y Mascotas, agregadas el 2026-12-18. Costo en Dropi en el comentario de cada uno.
  {
    // Dropi: $99.990
    slug: "aspiradora-inteligente-para-hogar-2-en-1",
    dropiId: 2176554,
    nombre: "Aspiradora inteligente para hogar 2 en 1",
    resumen: "Aspiradora automática para pisos que barre y recoge polvo en el hogar de forma práctica.",
    descripcion:
      "Recorre las habitaciones retirando pelusas y suciedad superficial en diferentes pisos del hogar. Su formato compacto le permite deslizarse debajo de muebles y camas sin dificultad.",
    precio: 180900,
    beneficios: [
      "Aspirado continuo para pisos limpios",
      "Diseño bajo que pasa bajo muebles",
      "Operación simple con un solo toque",
      "Ahorra tiempo en la limpieza diaria",
    ],
    incluye: ["1 aspiradora inteligente para hogar"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/aspiradora-inteligente-para-hogar-2-en-1.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2176554/1781371002WhatsApp%20Image%202026-06-12%20at%204.05.35%20PM%20(6).jpeg"],
  },
  {
    // Dropi: $14.000
    slug: "mini-aspiradora-portatil-hogar-y-carro",
    dropiId: 1775075,
    nombre: "Mini aspiradora portátil hogar y carro",
    resumen: "Aspiradora de mano ligera para limpiar rincones, tapicería del auto y escritorios con rapidez.",
    descripcion:
      "Cuenta con boquilla estrecha para acceder a ranuras de asientos, esquinas y teclados con total comodidad. Su tamaño reducido permite guardarla en la guantera o en cualquier cajón de la casa.",
    precio: 25900,
    beneficios: [
      "Llega a ranuras y esquinas difíciles",
      "Fácil de transportar y manipular",
      "Depósito cómodo de retirar y vaciar",
      "Práctica para el carro y la oficina",
    ],
    incluye: ["1 mini aspiradora portátil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/mini-aspiradora-portatil-hogar-y-carro.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1775075/1745872145IMG_0075.jpg"],
  },
  {
    // Dropi: $27.000
    slug: "estante-organizador-decorativo-tres-unidades",
    dropiId: 875697,
    nombre: "Estante organizador decorativo por tres unidades",
    resumen: "Juego de tres repisas organizadoras para optimizar espacios y exhibir adornos en tus paredes.",
    descripcion:
      "Brinda superficies auxiliares para colocar plantas pequeñas, marcos de fotos o libros en salas y dormitorios. Su diseño sobrio complementa distintos estilos de ambientación interior.",
    precio: 48900,
    beneficios: [
      "Aprovecha el espacio en muros y paredes",
      "Juego completo de tres tamaños útiles",
      "Fácil montaje en cualquier estancia",
      "Aporta orden y estética al hogar",
    ],
    incluye: ["1 juego de 3 estantes decorativos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/estante-organizador-decorativo-tres-unidades.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/875697/1716317707w=360,h=360,f=webp,fit=contain,q=85%20(4).jpeg"],
  },
  {
    // Dropi: $19.000
    slug: "espejo-decorativo-cuadrado-para-hogar",
    dropiId: 2185657,
    nombre: "Espejo decorativo cuadrado para hogar",
    resumen: "Espejo de marco cuadrado ideal para ampliar la sensación de luz y espacio en pasillos y alcobas.",
    descripcion:
      "Refleja la luz natural aportando amplitud y elegancia a cualquier rincón de la casa. Se puede instalar con facilidad sobre muros de salas, baños o recibidores.",
    precio: 34900,
    beneficios: [
      "Aporta luminosidad y sensación de amplitud",
      "Marco cuadrado de estilo contemporáneo",
      "Reflejo nítido y sin deformaciones",
      "Fácil fijación en diversas superficies",
    ],
    incluye: ["1 espejo decorativo cuadrado"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/espejo-decorativo-cuadrado-para-hogar.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2185657/17824069375.jpg"],
  },
  {
    // Dropi: $63.700
    slug: "camara-de-seguridad-para-el-hogar",
    dropiId: 239068,
    nombre: "Cámara de seguridad para el hogar",
    resumen: "Cámara de vigilancia interior para supervisar habitaciones y mantener la tranquilidad familiar.",
    descripcion:
      "Permite vigilar zonas clave de tu casa tanto de día como en condiciones de baja iluminación. Su instalación directa facilita monitorear accesos o áreas comunes con comodidad.",
    precio: 114900,
    beneficios: [
      "Supervisión constante de áreas internas",
      "Transmisión clara para mayor control",
      "Ubicación flexible sobre mesas o muros",
      "Mayor tranquilidad para la familia",
    ],
    incluye: ["1 cámara de seguridad para el hogar"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/camara-de-seguridad-para-el-hogar.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/239068/17019758171701975817WhatsApp%20Image%202023-04-19%20at%204.54.21%20PM.jpeg"],
  },
  {
    // Dropi: $43.900
    slug: "cinta-luz-neon-flex-cinco-metros",
    dropiId: 1833115,
    nombre: "Cinta de luz neón flex 5 metros",
    resumen: "Tira luminosa flexible de 5 metros para crear siluetas e iluminar muebles y paredes con estilo.",
    descripcion:
      "Su cubierta moldeable permite diseñar figuras, letreros o perfilar bordes de techos y escritorios. Produce una luz continua y uniforme que transforma la atmósfera de cualquier habitación.",
    precio: 79900,
    beneficios: [
      "Estructura flexible fácil de moldear",
      "Luz homogénea y de tono llamativo",
      "Largo de 5 metros para cubrir áreas",
      "Bajo consumo energético en el hogar",
    ],
    incluye: ["1 cinta de luz neón flex de 5 metros"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/cinta-luz-neon-flex-cinco-metros.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1833115/1748378157Copia%20de%2023%20de%20mayo%20(1).jpg"],
  },
  {
    // Dropi: $54.999
    slug: "zapatero-perchero-organizador-cinco-niveles",
    dropiId: 908734,
    nombre: "Zapatero perchero organizador cinco niveles",
    resumen: "Mueble multifuncional con 5 niveles de baldas y ganchos superiores para calzado y abrigos.",
    descripcion:
      "Reúne en un solo punto el guardado de chaquetas, bolsos y pares de zapatos al llegar a casa. Su diseño vertical ahorra valioso espacio en pasillos estrechos o recibidores.",
    precio: 99900,
    beneficios: [
      "Cinco niveles para ordenar varios pares",
      "Ganchos altos para chaquetas y bolsos",
      "Estructura vertical que ahorra suelo",
      "Mantiene la entrada siempre despejada",
    ],
    incluye: ["1 zapatero perchero de 5 niveles"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/zapatero-perchero-organizador-cinco-niveles.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/908734/17178663645%20niveless.PNG"],
  },
  {
    // Dropi: $24.900
    slug: "dispensador-de-jabon-organizador-tres-en-uno",
    dropiId: 2194730,
    nombre: "Dispensador de jabón 3 en 1 organizador",
    resumen: "Accesorio para lavaplatos que integra dispensador de jabón y compartimientos para esponjas.",
    descripcion:
      "Mantiene el jabón líquido al alcance mientras ofrece espacios ventilados para estropajos y bayetillas. Evita encharcamientos alrededor del grifo manteniendo seca la superficie de la cocina.",
    precio: 44900,
    beneficios: [
      "Dispensado con presión suave y directa",
      "Espacio dedicado para esponja y cepillo",
      "Reduce el desorden sobre el mesón",
      "Desarmable para un aseo periódico fácil",
    ],
    incluye: ["1 dispensador de jabón con organizador"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/dispensador-de-jabon-organizador-tres-en-uno.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2194730/1783388983dispensador-de-jabon-para-platos-3-en-1.webp"],
  },
  {
    // Dropi: $19.000
    slug: "organizador-de-cajon-para-hogar",
    dropiId: 1895270,
    nombre: "Organizador de cajón para hogar",
    resumen: "Separador de compartimientos para clasificar ropa interior, accesorios o cubiertos en cajones.",
    descripcion:
      "Permite clasificar pequeñas prendas o utensilios evitando que se mezclen al abrir y cerrar el cajón. Se adapta con facilidad a gavetas de dormitorios, tocadores y cocinas.",
    precio: 34900,
    beneficios: [
      "Mantiene divisiones claras y ordenadas",
      "Aprovecha cada rincón de la gaveta",
      "Facilita encontrar prendas al instante",
      "Material ligero y de fácil limpieza",
    ],
    incluye: ["1 organizador de cajón"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/organizador-de-cajon-para-hogar.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1895270/1754677380Captura%20de%20pantalla%202025-08-08%20131704.png"],
  },
  {
    // Dropi: $60.000
    slug: "organizador-de-zapatos-diez-niveles",
    dropiId: 1763206,
    nombre: "Organizador de zapatos diez niveles",
    resumen: "Zapatero vertical de 10 niveles diseñado para almacenar calzado de toda la familia en orden.",
    descripcion:
      "Su gran capacidad permite acomodar pares variados ocupando una mínima superficie en el dormitorio. Los estantes modulares mantienen los zapatos ventilados y siempre visibles.",
    precio: 108900,
    beneficios: [
      "Capacidad para múltiples pares a la vez",
      "Aprovecha la altura de armarios y cuartos",
      "Estructura ligera fácil de cambiar de sitio",
      "Calzado a la vista y bien protegido",
    ],
    incluye: ["1 organizador de zapatos de 10 niveles"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/organizador-de-zapatos-diez-niveles.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1763206/1745428030Captura%20de%20pantalla%202025-04-21%20141435.png"],
  },
  {
    // Dropi: $17.000
    slug: "gancho-soporte-organizador-con-ventosas",
    dropiId: 1917200,
    nombre: "Gancho soporte organizador con ventosas",
    resumen: "Gancho adhesivo por succión para colgar toallas y utensilios sin necesidad de perforar paredes.",
    descripcion:
      "Se fija firmemente sobre baldosas, vidrios o espejos gracias a su mecanismo de succión al vacío. Ideal para colgar toallas en el baño o limpiones en la cocina sin dañar azulejos.",
    precio: 30900,
    beneficios: [
      "Instalación sin taladros ni clavos",
      "Adhesión firme sobre superficies lisas",
      "Fácil de retirar o reubicar en minutos",
      "Soporte práctico para baño y cocina",
    ],
    incluye: ["1 gancho organizador con ventosas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/gancho-soporte-organizador-con-ventosas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1917200/1757017524D_NQ_NP_634401-CBT91004978672_092025-O.webp"],
  },
  {
    // Dropi: $16.900
    slug: "protector-y-organizador-de-gorras",
    dropiId: 2296808,
    nombre: "Protector y organizador de gorras",
    resumen: "Soporte protector para almacenar gorras preservando su visera y horma original sin aplastarse.",
    descripcion:
      "Evita que las gorras se deformen o acumulen polvo al guardarlas en armarios o colgadores traseros. Mantiene tus gorras favoritas listas para usar con su silueta impecable.",
    precio: 30900,
    beneficios: [
      "Protege la horma frontal y la visera",
      "Acomoda varias piezas en poco espacio",
      "Colocación práctica en puertas o clósets",
      "Cuida el tejido del polvo ambiental",
    ],
    incluye: ["1 organizador protector de gorras"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/protector-y-organizador-de-gorras.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2296808/30555a45-e9b2-4f5a-bfe6-d2230cb227e8.jpeg"],
  },
  {
    // Dropi: $33.000
    slug: "tendedero-organizador-de-ropa-plegable",
    dropiId: 2383756,
    nombre: "Tendedero organizador de ropa plegable",
    resumen: "Tendedero portátil y plegable para colgar prendas húmedas dentro de casa o en patios pequeños.",
    descripcion:
      "Ofrece múltiples varillas para secar ropa sin que las prendas se rocen ni ocupen espacio permanente. Cuando termines de secar, se pliega de forma compacta para guardarlo tras cualquier puerta.",
    precio: 59900,
    beneficios: [
      "Plegable para ahorrar espacio al guardar",
      "Amplia capacidad de colgado en varillas",
      "Secado eficiente en interiores o patios",
      "Estructura liviana fácil de trasladar",
    ],
    incluye: ["1 tendedero de ropa plegable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/tendedero-organizador-de-ropa-plegable.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2383756/img_6b1da3c0951916.36038816_0.png"],
  },
  {
    // Dropi: $50.000
    slug: "perchero-organizador-de-ropa-doble",
    dropiId: 1985131,
    nombre: "Perchero organizador de ropa doble",
    resumen: "Perchero con doble barra para colgar prendas en ganchos y organizar zapatos en la base inferior.",
    descripcion:
      "Dispone de dos niveles de colgado que duplican la capacidad de almacenamiento en habitaciones y cuartos de lavado. Su base inferior sirve como apoyo auxiliar para cajas organizadoras o calzado.",
    precio: 90900,
    beneficios: [
      "Doble barra para colgar mayor cantidad",
      "Base inferior para calzado o cajas",
      "Estructura firme para prendas diarias",
      "Fácil ensamblaje sin herramientas raras",
    ],
    incluye: ["1 perchero doble para ropa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/perchero-organizador-de-ropa-doble.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1985131/1762356766Captura%20de%20pantalla%202025-11-05%20103120.png"],
  },
  {
    // Dropi: $28.000
    slug: "lampara-led-de-pared-recargable",
    dropiId: 1899271,
    nombre: "Lámpara LED de pared recargable",
    resumen: "Lámpara LED recargable con soporte para pared ideal para lectura nocturna y pasillos oscuros.",
    descripcion:
      "Proporciona una luz focalizada agradable sin requerir cables visibles en la cabecera de la cama o el pasillo. Se desmonta fácilmente de su base magnética para recargarla cuando sea necesario.",
    precio: 50900,
    beneficios: [
      "Batería recargable sin cables colgando",
      "Instalación rápida en cualquier pared",
      "Iluminación puntual para leer de noche",
      "Base desmontable muy versátil",
    ],
    incluye: ["1 lámpara LED de pared recargable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-led-de-pared-recargable.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1899271/175512094851UU2tuSTlL._AC_SL1280_.jpg"],
  },
  {
    // Dropi: $16.000
    slug: "lampara-rosa-decorativa-para-hogar",
    dropiId: 1891251,
    nombre: "Lámpara rosa decorativa para hogar",
    resumen: "Lámpara ambiental con silueta de rosa para crear una iluminación cálida y romántica en la mesa.",
    descripcion:
      "Ilumina de forma tenue dormitorios y mesas auxiliares aportando un toque decorativo muy especial. Es ideal para acompañar momentos de descanso o como centro de mesa acogedor.",
    precio: 28900,
    beneficios: [
      "Luz cálida y relajante para el cuarto",
      "Detalle decorativo elegante sobre mesas",
      "Encendido sencillo al alcance de la mano",
      "Diseño estilizado con figura floral",
    ],
    incluye: ["1 lámpara decorativa de rosa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-rosa-decorativa-para-hogar.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1891251/1754155996LAMPARAROSE.png"],
  },
  {
    // Dropi: $30.000
    slug: "lampara-solar-con-panel-exterior",
    dropiId: 150931,
    nombre: "Lámpara solar con panel para exterior",
    resumen: "Foco de iluminación para exteriores que recarga su batería mediante la luz del sol durante el día.",
    descripcion:
      "Aprovecha la energía solar captada por su panel para iluminar patios, entradas o jardines durante la noche. No requiere conexiones a la red eléctrica facilitando su montaje en exteriores.",
    precio: 54900,
    beneficios: [
      "Carga autónoma mediante energía solar",
      "Apta para patios, garajes y jardines",
      "Sin gasto adicional en energía eléctrica",
      "Instalación exterior sin cableado fijo",
    ],
    incluye: ["1 lámpara solar con panel"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-solar-con-panel-exterior.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/150931/17023090801702309080D_NQ_NP_807674-MCO51910934118_102022-O.jpeg"],
  },
  {
    // Dropi: $61.200
    slug: "lampara-proyector-astronauta-de-galaxia",
    dropiId: 761646,
    nombre: "Lámpara proyector astronauta de galaxia",
    resumen: "Proyector con figura de astronauta que llena techos y paredes de estrellas y nebulosas de colores.",
    descripcion:
      "Crea una atmósfera relajante en dormitorios proyectando patrones cósmicos sobre muros y cielo raso. La cabeza del astronauta permite orientar la proyección hacia el ángulo preferido.",
    precio: 110900,
    beneficios: [
      "Proyección nocturna de cielo estrellado",
      "Ángulo ajustable para orientar la luz",
      "Ambiente propicio para relajarse y dormir",
      "Figura decorativa de astronauta moderna",
    ],
    incluye: ["1 lámpara proyector astronauta"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-proyector-astronauta-de-galaxia.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/761646/1712617330lampara%20proyector%20astronauta5.jpg"],
  },
  {
    // Dropi: $60.000
    slug: "humidificador-lampara-antigravedad-con-reloj",
    dropiId: 1777594,
    nombre: "Humidificador lámpara antigravedad con reloj",
    resumen: "Dispositivo que humidifica el aire mientras simula gotas ascendentes con luz ambiental y reloj.",
    descripcion:
      "Añade humedad al ambiente de forma continua mientras su efecto visual de gotas en retroceso cautiva la vista. Incluye pantalla con reloj para mantenerse al tanto de la hora en tu mesa de noche.",
    precio: 108900,
    beneficios: [
      "Humidifica el ambiente de tu habitación",
      "Efecto óptico de gotas antigravedad",
      "Incorpora reloj digital funcional",
      "Luz tenue relajante para la noche",
    ],
    incluye: ["1 humidificador lámpara con reloj"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/humidificador-lampara-antigravedad-con-reloj.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1777594/1746051434humidificador%20agua%20flotante.PNG"],
  },
  {
    // Dropi: $22.500
    slug: "lampara-led-sesenta-cm-recargable",
    dropiId: 2161820,
    nombre: "Lámpara LED 60 cm recargable",
    resumen: "Barra de luz LED recargable de 60 cm para iluminar mesones de cocina, armarios y escritorios.",
    descripcion:
      "Ofrece iluminación lineal uniforme que despeja zonas de sombra bajo repisas o dentro de clósets oscuros. Su batería integrada se recarga fácilmente sin cables molestos por las paredes.",
    precio: 40900,
    beneficios: [
      "Barra de 60 cm para cobertura amplia",
      "Batería recargable de uso inalámbrico",
      "Fijación rápida en muebles y estantes",
      "Excelente luz para mesones y pasillos",
    ],
    incluye: ["1 lámpara LED de 60 cm recargable"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Casa",
    imagenes: ["/productos/lampara-led-sesenta-cm-recargable.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2161820/afbbde83-a4c2-41fe-8b06-e77efdf74604.png"],
  },
  {
    // Dropi: $39.920
    slug: "guitarra-de-juguete-infantil",
    dropiId: 474983,
    nombre: "Guitarra de juguete infantil",
    resumen: "Guitarra infantil divertida para que los niños exploren ritmos y sonidos en casa.",
    descripcion:
      "Instrumento musical de juguete diseñado para estimular la creatividad y el sentido del ritmo de los pequeños. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 71900,
    beneficios: [
      "Estimula el gusto musical en casa",
      "Diseño ligero y fácil de sostener",
      "Ideal para juegos creativos diarios",
      "Brinda entretenimiento sano y alegre",
    ],
    incluye: ["1 guitarra de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/guitarra-de-juguete-infantil.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/474983/169879424320230511_141716.jpg"],
  },
  {
    // Dropi: $10.000
    slug: "mico-bailarin-musical-de-juguete",
    dropiId: 1499066,
    nombre: "Mico bailarín musical de juguete",
    resumen: "Divertido mico interactivo con música y movimientos alegres para entretener a los niños.",
    descripcion:
      "Este alegre muñeco baila y reproduce sonidos llamativos para mantener entretenidos a los niños durante el día. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 19900,
    beneficios: [
      "Movimientos llamativos y divertidos",
      "Sonidos alegres que despiertan curiosidad",
      "Fácil de accionar para jugar en casa",
      "Entretiene y anima a los pequeños",
    ],
    incluye: ["1 mico bailarín de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/mico-bailarin-musical-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1499066/1731962851DSC_0656.JPG"],
  },
  {
    // Dropi: $30.500
    slug: "pato-bailarin-musical-con-luces",
    dropiId: 2365512,
    nombre: "Pato bailarín musical con luces",
    resumen: "Pato infantil interactivo con simpáticos pasos de baile, luces de colores y melodías.",
    descripcion:
      "Un juguete animado que combina destellos de luz y melodías rítmicas mientras se desplaza con gracia. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 54900,
    beneficios: [
      "Luces coloridas que llaman la atención",
      "Música alegre que invita a moverse",
      "Movimientos continuos y divertidos",
      "Estimula la interacción y el juego",
    ],
    incluye: ["1 pato musical de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/pato-bailarin-musical-con-luces.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2365512/f7ad99f1-d6b9-43b7-9e38-744b7141892e.jpg"],
  },
  {
    // Dropi: $31.900
    slug: "elefante-interactivo-musical-de-juguete",
    dropiId: 481134,
    nombre: "Elefante interactivo musical de juguete",
    resumen: "Simpático elefante interactivo con funciones musicales para compartir momentos de juego alegres.",
    descripcion:
      "Este tierno elefante cuenta con melodías y efectos que acompañan a los pequeños en sus momentos de diversión. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 57900,
    beneficios: [
      "Sonidos entretenidos al alcance de todos",
      "Diseño infantil amigable y vistoso",
      "Promueve la coordinación y el juego",
      "Ideal para compartir en familia",
    ],
    incluye: ["1 elefante interactivo de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/elefante-interactivo-musical-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/481134/1698975960Hdb1edb58b1b54d3e98faa41afc9af6c0W.jpg"],
  },
  {
    // Dropi: $35.920
    slug: "walkie-talkies-de-juguete-infantiles",
    dropiId: 429675,
    nombre: "Walkie talkies de juguete infantiles",
    resumen: "Par de comunicadores de juguete ideales para juegos de aventura y exploración entre niños.",
    descripcion:
      "Permite a los pequeños comunicarse durante sus aventuras en interiores o en el jardín de forma sencilla. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 64900,
    beneficios: [
      "Fomenta la comunicación y el juego en equipo",
      "Botones sencillos e intuitivos para niños",
      "Diseño cómodo para manos pequeñas",
      "Acompaña expediciones y juegos activos",
    ],
    incluye: ["2 walkie talkies de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/walkie-talkies-de-juguete-infantiles.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/429675/169663356220231005_175227.jpg"],
  },
  {
    // Dropi: $47.900
    slug: "set-hockey-infantil-con-disco",
    dropiId: 1811704,
    nombre: "Set de hockey infantil con disco",
    resumen: "Juego de hockey infantil con bastones y disco para practicar deporte y jugar en casa.",
    descripcion:
      "Un juego dinámico pensado para realizar partidos entretenidos en cualquier espacio despejado del hogar. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 86900,
    beneficios: [
      "Favorece la actividad física y agilidad",
      "Permite jugar en parejas fácilmente",
      "Material liviano para mayor comodidad",
      "Diversión activa sin salir de casa",
    ],
    incluye: ["1 set de hockey infantil con disco"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/set-hockey-infantil-con-disco.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1811704/1746536220WhatsApp%20Image%202025-04-25%20at%207.04.10%20PM(1).jpg"],
  },
  {
    // Dropi: $33.500
    slug: "avion-de-juguete-infantil",
    dropiId: 2360071,
    nombre: "Avión de juguete infantil",
    resumen: "Avión infantil de diseño moderno ideal para crear historias y aventuras imaginarias.",
    descripcion:
      "Los pequeños podrán imaginar vuelos y misiones llenas de emoción mientras manipulan este vistoso avión. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 60900,
    beneficios: [
      "Estimula la imaginación y la creatividad",
      "Estructura resistente para juegos diarios",
      "Fácil de transportar y manipular",
      "Diseño aerodinámico llamativo",
    ],
    incluye: ["1 avión de juguete infantil"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/avion-de-juguete-infantil.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2360071/988ce0b5-5546-41f1-8307-141320930396.png"],
  },
  {
    // Dropi: $29.000
    slug: "cubos-apilables-de-madera-didacticos",
    dropiId: 2150482,
    nombre: "Cubos apilables de madera didácticos",
    resumen: "Juego didáctico con cubos de madera para armar, apilar y fortalecer la motricidad temprana.",
    descripcion:
      "Bloques de madera pensados para ayudar a los niños a reconocer formas mientras construyen torres y figuras. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 52900,
    beneficios: [
      "Fabricados en madera suave y duradera",
      "Desarrolla la motricidad y el equilibrio",
      "Fomenta el reconocimiento de formas",
      "Juego didáctico tradicional y seguro",
    ],
    incluye: ["1 set de cubos de madera didácticos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/cubos-apilables-de-madera-didacticos.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2150482/1778704320D_NQ_NP_2X_770938-MLA110696626436_052026-F.webp"],
  },
  {
    // Dropi: $75.900
    slug: "dinosaurio-con-huevo-interactivo",
    dropiId: 1102215,
    nombre: "Dinosaurio con huevo interactivo",
    resumen: "Dinosaurio con huevo interactivo que despierta la curiosidad y la diversión jurásica.",
    descripcion:
      "Los niños podrán interactuar con este dinosaurio saliendo de su huevo en emocionantes sesiones de juego. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 136900,
    beneficios: [
      "Experiencia interactiva y educativa",
      "Despierta el interés por la prehistoria",
      "Acabados coloridos y textura agradable",
      "Fomenta el juego imaginativo en casa",
    ],
    incluye: ["1 dinosaurio interactivo con huevo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/dinosaurio-con-huevo-interactivo.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1102215/1724334254H6e4a42fb2cfa44229434ce1633bb464cR.jpg_720x720q50_1_11zon%20-%20copia.jpg"],
  },
  {
    // Dropi: $27.120
    slug: "set-avion-y-carro-de-bomberos",
    dropiId: 415629,
    nombre: "Set de avión y carro de bomberos",
    resumen: "Conjunto de vehículos de bomberos con avión y carro para misiones de rescate imaginarias.",
    descripcion:
      "Permite a los pequeños inventar operativos de emergencia y rescate con vehículos coordinados y llamativos. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 48900,
    beneficios: [
      "Incluye avión y vehículo complementario",
      "Incentiva el juego cooperativo y de rol",
      "Tamaño ideal para jugar sobre el piso",
      "Horas de aventuras de rescate seguras",
    ],
    incluye: ["1 set de vehículos de bomberos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/set-avion-y-carro-de-bomberos.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/415629/1695858682IMG_7865g.jpg"],
  },
  {
    // Dropi: $23.900
    slug: "kit-de-maquillaje-infantil-de-juguete",
    dropiId: 1778141,
    nombre: "Kit de maquillaje infantil de juguete",
    resumen: "Estuche de maquillaje de juguete para juegos de roles, disfraces y creatividad infantil.",
    descripcion:
      "Diseñado especialmente para el juego de fantasía, permitiendo recrear rutinas de belleza con alegría. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 43900,
    beneficios: [
      "Ideal para juegos de rol e imitación",
      "Presentación práctica para guardar todo",
      "Fomenta la creatividad y expresión",
      "Apto para compartir con amigas",
    ],
    incluye: ["1 kit de maquillaje de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/kit-de-maquillaje-infantil-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1778141/1746120349Sin%20t%C3%ADtulo-16.jpg"],
  },
  {
    // Dropi: $38.000
    slug: "hada-voladora-con-luces-de-juguete",
    dropiId: 497152,
    nombre: "Hada voladora con luces de juguete",
    resumen: "Figura de hada que se eleva suavemente y destella luces durante el vuelo para encantar a los niños.",
    descripcion:
      "Un juguete mágico que vuela en interiores mostrando luces coloridas que llenan de asombro cada momento. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 68900,
    beneficios: [
      "Vuelo llamativo con luces integradas",
      "Fácil de poner en marcha en el hogar",
      "Crea un ambiente visual encantador",
      "Despierta el asombro de los pequeños",
    ],
    incluye: ["1 hada voladora de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/hada-voladora-con-luces-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/497152/1699901150hada%20(3).jpg"],
  },
  {
    // Dropi: $47.900
    slug: "carro-monster-racing-de-juguete",
    dropiId: 1945533,
    nombre: "Carro monster racing de juguete",
    resumen: "Camioneta de ruedas grandes diseñada para superar obstáculos y pistas caseras con velocidad.",
    descripcion:
      "Vehículo con llantas imponentes listo para soportar carreras intensas y saltos en diversas superficies. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 86900,
    beneficios: [
      "Llantas grandes para superar desniveles",
      "Cuerpo robusto para carreras dinámicas",
      "Excelente agarre al rodar por el suelo",
      "Ideal para carreras y competencias",
    ],
    incluye: ["1 carro monster de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/carro-monster-racing-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1945533/17592753524.jpg"],
  },
  {
    // Dropi: $19.900
    slug: "burbujero-camara-de-juguete",
    dropiId: 1982253,
    nombre: "Burbujero cámara de juguete",
    resumen: "Máquina lanzadora de burbujas con divertida forma de cámara fotográfica para jugar al aire libre.",
    descripcion:
      "Genera una corriente continua de pompas de jabón con solo oprimir el obturador simulado de la cámara. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 35900,
    beneficios: [
      "Lanza burbujas de forma automática",
      "Diseño infantil con forma de cámara",
      "Perfecto para paseos al aire libre",
      "Aporta diversión en fiestas y juegos",
    ],
    incluye: ["1 cámara lanzadora de burbujas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/burbujero-camara-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1982253/176201478232.jpg"],
  },
  {
    // Dropi: $12.900
    slug: "telefono-celular-musical-de-juguete",
    dropiId: 1933019,
    nombre: "Teléfono celular musical de juguete",
    resumen: "Teléfono de juguete con botones sonoros y luces para estimular la curiosidad de los más pequeños.",
    descripcion:
      "Permite a los niños imitar las llamadas de los adultos mientras escuchan timbres y canciones amenas. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 23900,
    beneficios: [
      "Sonidos variados al pulsar los botones",
      "Tamaño ergonómico para manos pequeñas",
      "Estimula el juego simbólico e imitación",
      "Ligero y cómodo para llevar de paseo",
    ],
    incluye: ["1 teléfono celular de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/telefono-celular-musical-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1933019/175845827020250917_104731.jpg"],
  },
  {
    // Dropi: $40.000
    slug: "juego-sensorial-electronico-interactivo",
    dropiId: 468320,
    nombre: "Juego sensorial electrónico interactivo",
    resumen: "Consola sensorial interactiva con luces y botones de respuesta rápida para ejercitar la memoria.",
    descripcion:
      "Ofrece desafíos de concentración y reflejos en los que se presionan burbujas iluminadas al ritmo del juego. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 72900,
    beneficios: [
      "Ejercita la agilidad mental y reflejos",
      "Luces indicadoras para cada pulsación",
      "Formato compacto fácil de transportar",
      "Ayuda a canalizar la atención jugando",
    ],
    incluye: ["1 juego sensorial electrónico"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/juego-sensorial-electronico-interactivo.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/468320/1698500245WhatsApp%20Image%202023-10-27%20at%204.02.50%20PM.jpeg"],
  },
  {
    // Dropi: $15.920
    slug: "carro-de-policia-de-juguete",
    dropiId: 419025,
    nombre: "Carro de policía de juguete",
    resumen: "Vehículo policial de juguete diseñado para patrullajes imaginarios y juegos de persecución.",
    descripcion:
      "Los niños podrán crear historias de rescate y seguridad recorriendo pasillos y salas con su patrulla. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 28900,
    beneficios: [
      "Rodado fluido en superficies lisas",
      "Fomenta juegos de protección y ayuda",
      "Diseño clásico de vehículo policial",
      "Estructura práctica para el día a día",
    ],
    incluye: ["1 carro de policía de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/carro-de-policia-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/419025/1696033458carro%20police%20rojo%202.jpg"],
  },
  {
    // Dropi: $17.900
    slug: "dinosaurio-inflable-de-juguete-infantil",
    dropiId: 539592,
    nombre: "Dinosaurio inflable de juguete infantil",
    resumen: "Figura inflable de dinosaurio para decorar fiestas o disfrutar de juegos activos en interiores.",
    descripcion:
      "Se infla de manera sencilla y proporciona un compañero de juegos liviano que no lastima al contacto. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 32900,
    beneficios: [
      "Liviano y seguro para jugar en casa",
      "Fácil de inflar y almacenar desinflado",
      "Aspecto vistoso que encanta a niños",
      "Ideal para ambientar celebraciones",
    ],
    incluye: ["1 dinosaurio inflable de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/dinosaurio-inflable-de-juguete-infantil.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/539592/1701485100S9e818f897abc472bb13e0da2ab8b5775H%20-%20copia.jpg"],
  },
  {
    // Dropi: $60.000
    slug: "kit-cepillo-y-secador-de-juguete",
    dropiId: 1919226,
    nombre: "Kit de cepillo y secador de juguete",
    resumen: "Set de belleza infantil con cepillo y secador de juguete para crear peinados imaginarios en casa.",
    descripcion:
      "Incentiva el cuidado personal y el juego de roles mediante accesorios seguros que imitan un salón real. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 108900,
    beneficios: [
      "Piezas adaptadas al agarre infantil",
      "Estimula la motricidad fina peinando",
      "Favorece el juego de imitación sano",
      "Accesorios livianos y sin peligro",
    ],
    incluye: ["1 kit de cepillo y secador de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/kit-cepillo-y-secador-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1919226/17571985192cc8227a-8508-4d39-a0e0-58fd49027fe1.jpg"],
  },
  {
    // Dropi: $76.900
    slug: "caja-registradora-infantil-de-juguete",
    dropiId: 2355374,
    nombre: "Caja registradora infantil de juguete",
    resumen: "Caja registradora con accesorios para jugar a comprar, vender y aprender operaciones sencillas.",
    descripcion:
      "Ayuda a familiarizar a los niños con el cálculo y el comercio mientras atienden su propia tienda en el hogar. Recomendado para mayores de 3 años y con supervisión de un adulto.",
    precio: 138900,
    beneficios: [
      "Incentiva el cálculo y los números",
      "Fomenta habilidades de socialización",
      "Cajón funcional para guardar billetes",
      "Ideal para jugar a las compras",
    ],
    incluye: ["1 caja registradora de juguete"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Niños",
    imagenes: ["/productos/caja-registradora-infantil-de-juguete.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2355374/fac92192-926d-45b9-a4ef-d7712d1b9b89.png"],
  },
  {
    // Dropi: $26.000
    slug: "set-tijeras-para-mascotas",
    dropiId: 2165025,
    nombre: "Set de tijeras para mascotas",
    resumen: "Juego de tijeras para recortar y perfilar el pelo de perros y gatos cómodamente en casa.",
    descripcion:
      "Permite retocar el pelaje alrededor de patas, hocico y orejas con un corte suave y controlado. El mango ergonómico brinda precisión para realizar sesiones de arreglo sin fatigar tus manos.",
    precio: 46900,
    beneficios: [
      "Corte preciso para zonas delicadas",
      "Agarre ergonómico y cómodo al cortar",
      "Apto para pelaje de perros y gatos",
      "Facilita el aseo del pelo en el hogar",
    ],
    incluye: ["1 set de tijeras para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/set-tijeras-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2165025/1780352535descarga%20(58).jpg"],
  },
  {
    // Dropi: $21.000
    slug: "pala-recogedora-de-desechos-mascotas",
    dropiId: 1904405,
    nombre: "Pala recogedora de desechos para mascotas",
    resumen: "Herramienta con mango largo para recoger los desechos de tu perro o gato sin agacharse ni tocar nada.",
    descripcion:
      "Su mecanismo de pinza recoge las heces sobre pasto o pavimento manteniendo la distancia de higiene adecuada. Permite limpiar el patio o pasear por el parque de manera ordenada y sin esfuerzo.",
    precio: 37900,
    beneficios: [
      "Permite recoger desechos sin agacharse",
      "Pinza firme para tierra, pasto o acera",
      "Fácil de lavar tras cada uso diario",
      "Paseos más higiénicos con tu perro",
    ],
    incluye: ["1 pala recogedora para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pala-recogedora-de-desechos-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1904405/1774618572D_NQ_NP_2X_884042-MCO97468452723_112025-F.webp"],
  },
  {
    // Dropi: $7.990
    slug: "cepillo-de-vapor-quita-pelos-para-mascotas",
    dropiId: 1545665,
    nombre: "Cepillo de vapor quita pelos mascotas",
    resumen: "Cepillo con rocío de vapor suave para retirar pelo suelto y masajear la piel de tu mascota.",
    descripcion:
      "El fino vapor humedece el pelo para evitar que las hebras vuelen por la casa mientras cepillas a tu compañero. Deja el pelaje suave, desenredado y libre de suciedad superficial sin asustar al animal.",
    precio: 19900,
    beneficios: [
      "Vapor suave que atrapa pelos sueltos",
      "Cerdas dóciles que brindan masaje",
      "Reduce la cantidad de pelo en casa",
      "Apto para perros y gatos de pelo largo",
    ],
    incluye: ["1 cepillo de vapor para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-de-vapor-quita-pelos-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1545665/1770400698CEPILLO%20VAPOR.webp"],
  },
  {
    // Dropi: $50.000
    slug: "cortaunas-electrico-con-lima-para-mascotas",
    dropiId: 989965,
    nombre: "Cortaúñas eléctrico con lima para mascotas",
    resumen: "Pulidor eléctrico para recortar y limar las uñas de perros y gatos sin astillar ni cortar de más.",
    descripcion:
      "Desgasta la punta de la uña de manera paulatina y segura evitando los cortes abruptos con tijeras tradicionales. Su funcionamiento suave ayuda a mantener calmada a la mascota durante el arreglo.",
    precio: 90900,
    beneficios: [
      "Desgaste progresivo y redondeado de uñas",
      "Evita cortes profundos en la raíz",
      "Vibración reducida para menor temor",
      "Ideal para perros medianos y gatos",
    ],
    incluye: ["1 cortaúñas eléctrico para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cortaunas-electrico-con-lima-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/989965/1721319130Dise%C3%B1o%20sin%20t%C3%ADtulo%20-%202024-07-09T143727.553.png"],
  },
  {
    // Dropi: $43.000
    slug: "bebedero-comedero-para-mascota-cuatro-en-uno",
    dropiId: 834266,
    nombre: "Bebedero comedero para mascota 4 en 1",
    resumen: "Botella multifuncional para paseos con agua, comedero, dispensador de bolsas y pala integrada.",
    descripcion:
      "Reúne todo lo necesario para hidratar y alimentar a tu perro durante salidas al parque o viajes en carretera. Su diseño compacto cabe en cualquier mochila para atender a tu mascota al instante.",
    precio: 77900,
    beneficios: [
      "Suministra agua fresca en cualquier paseo",
      "Compartimiento para comida o galletas",
      "Incluye espacio para bolsas higiénicas",
      "Cuerpo portátil a prueba de derrames",
    ],
    incluye: ["1 bebedero comedero 4 en 1"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/bebedero-comedero-para-mascota-cuatro-en-uno.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/834266/1715027953Botella%20Bebedero%20perro%204%20en%201.JPG"],
  },
  {
    // Dropi: $11.400
    slug: "cepillo-removedor-de-pelo-para-mascotas",
    dropiId: 417754,
    nombre: "Cepillo removedor de pelo para mascotas",
    resumen: "Cepillo para eliminar pelusa y pelo muerto de perros y gatos sobre sofás, ropa y alfombras.",
    descripcion:
      "Atrapa el pelo atrapado en las telas con unas pocas pasadas firmes en una sola dirección. Es la solución práctica para mantener muebles y vestidos libres de motas de tus animales.",
    precio: 20900,
    beneficios: [
      "Remueve pelos de sofás, camas y prendas",
      "No requiere repuestos adhesivos costosos",
      "Diseño reutilizable y duradero",
      "Fácil de vaciar y limpiar en seco",
    ],
    incluye: ["1 cepillo removedor de pelo"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-removedor-de-pelo-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/417754/1695939661PET%20BRUSH%200.3.jpeg"],
  },
  {
    // Dropi: $12.000
    slug: "pulidor-de-unas-para-mascotas",
    dropiId: 227218,
    nombre: "Pulidor de uñas para mascotas",
    resumen: "Lima rotativa para emparejar y suavizar las uñas de tus animales sin riesgos de lastimarlos.",
    descripcion:
      "Permite pulir las puntas afiladas de las pezuñas de perros y gatos tras el corte habitual. Deja las uñas redondeadas para evitar rasguños accidentales en personas o muebles de casa.",
    precio: 21900,
    beneficios: [
      "Suaviza asperezas y filos de las uñas",
      "Cuidado delicado sin maltratar la pata",
      "Cabezal de desgaste muy eficiente",
      "Previene arañazos en muebles y telas",
    ],
    incluye: ["1 pulidor de uñas para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pulidor-de-unas-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/227218/17019844661701984466Mesa%20de%20trabajo%202%20(1).png"],
  },
  {
    // Dropi: $10.000
    slug: "cepillo-autolimpiante-para-mascotas",
    dropiId: 2287164,
    nombre: "Cepillo autolimpiante para mascotas",
    resumen: "Cepillo para desenredar pelo suelto con botón retráctil para expulsar los pelos acumulados al instante.",
    descripcion:
      "Sus cerdas con puntas protegidas peinan a profundidad sin raspar la piel de perros ni gatos. Al finalizar, solo debes presionar el botón superior para retirar la capa de pelo en un segundo.",
    precio: 19900,
    beneficios: [
      "Botón que expulsa el pelo atrapado",
      "Puntas redondeadas que cuidan la piel",
      "Desenreda nudos suaves con facilidad",
      "Apto para caninos y felinos en casa",
    ],
    incluye: ["1 cepillo autolimpiante para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cepillo-autolimpiante-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2287164/3297742f-d4b9-45aa-98eb-3fa8992ab1f1.jpg"],
  },
  {
    // Dropi: $50.000
    slug: "dispensador-de-agua-para-mascotas",
    dropiId: 1863009,
    nombre: "Dispensador de agua para mascotas",
    resumen: "Bebedero por gravedad que mantiene agua fresca y limpia disponible para tu perro o gato todo el día.",
    descripcion:
      "Rellena el plato a medida que la mascota bebe, garantizando suministro constante sin que tengas que vigilarlo. Su contenedor transparente te permite chequear el nivel de líquido con una sola mirada.",
    precio: 90900,
    beneficios: [
      "Suministro constante por gravedad",
      "Tanque con nivel de agua visible",
      "Base estable que no se voltea fácil",
      "Fácil de desmontar para lavar bien",
    ],
    incluye: ["1 dispensador de agua para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/dispensador-de-agua-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1863009/1757015157DISPENSADOR.jpg"],
  },
  {
    // Dropi: $6.000
    slug: "juguete-de-entretenimiento-para-mascota",
    dropiId: 2220837,
    nombre: "Juguete de entretenimiento para mascota",
    resumen: "Juguete interactivo diseñado para mantener activos y entretenidos a perros y gatos en el hogar.",
    descripcion:
      "Estimula el instinto de persecución y juego en tus animales para evitar el aburrimiento durante el día. Su material resistente soporta mordiscos y patadas asegurando momentos de actividad física.",
    precio: 19900,
    beneficios: [
      "Canaliza la energía acumulada jugando",
      "Material flexible apto para mordiscos",
      "Estimula la curiosidad y movimiento",
      "Diversión garantizada dentro de casa",
    ],
    incluye: ["1 juguete para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/juguete-de-entretenimiento-para-mascota.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2220837/4dd24cef-768e-40b6-a259-5cbe2ff0f01c.webp"],
  },
  {
    // Dropi: $21.000
    slug: "pajaro-interactivo-con-sonido-mascotas",
    dropiId: 1895864,
    nombre: "Pájaro interactivo con sonido para mascotas",
    resumen: "Juguete con forma de ave y sonidos naturales que estimula el juego de caza en gatos y perros.",
    descripcion:
      "Emite píos o gorjeos al tocarlo para despertar la atención inmediata de tu mascota en cualquier momento. Su textura suave y realista invita a atraparlo, patearlo y abrazarlo por horas.",
    precio: 37900,
    beneficios: [
      "Sonido realista que activa el instinto",
      "Textura agradable al tacto del animal",
      "Mantiene a los gatos activos y ágiles",
      "Juego interactivo que reduce el estrés",
    ],
    incluye: ["1 pájaro interactivo para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/pajaro-interactivo-con-sonido-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1895864/1754694186main-image-1.webp"],
  },
  {
    // Dropi: $88.000
    slug: "maleta-transportadora-para-mascotas",
    dropiId: 597078,
    nombre: "Maleta transportadora para mascotas",
    resumen: "Morral transportador con mallas de ventilación para llevar a tu perro pequeño o gato de paseo.",
    descripcion:
      "Dispone de paneles de malla y orificios de aireación para que tu compañero viaje fresco y cómodo en la espalda. Sus correas acolchadas distribuyen el peso equilibradamente para paseos o visitas al veterinario.",
    precio: 158900,
    beneficios: [
      "Malla transpirable con flujo de aire",
      "Correas acolchadas para mayor confort",
      "Apertura frontal para fácil entrada",
      "Seguridad en viajes y visitas médicas",
    ],
    incluye: ["1 maleta transportadora para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/maleta-transportadora-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/597078/17053391891003-2.jpg"],
  },
  {
    // Dropi: $28.800
    slug: "secador-portatil-para-mascotas",
    dropiId: 2190816,
    nombre: "Secador portátil para mascotas",
    resumen: "Secador de aire para retirar la humedad del pelaje de perros y gatos tras la ducha o caminatas.",
    descripcion:
      "Genera un flujo de aire adecuado para secar el subpelo sin quemar la piel de tu compañero peludo. Su diseño ergonómico reduce el cansancio en las manos durante sesiones de secado prolongadas.",
    precio: 51900,
    beneficios: [
      "Secado parejo de la raíz a la punta",
      "Boquillas para orientar el aire tibio",
      "Nivel de sonido pensado para mascotas",
      "Mantiene el pelaje limpio y seco",
    ],
    incluye: ["1 secador para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/secador-portatil-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2190816/17830114531.jpeg"],
  },
  {
    // Dropi: $12.900
    slug: "gorra-con-visera-para-mascotas",
    dropiId: 446767,
    nombre: "Gorra con visera para mascotas",
    resumen: "Accesorio con visera para proteger los ojos de tu perro del sol durante los paseos diarios.",
    descripcion:
      "Cuenta con orificios especiales para las orejas y ajuste cómodo bajo la mandíbula de la mascota. Brinda sombra directa en el rostro mientras añade un estilo divertido en cada caminata al aire libre.",
    precio: 23900,
    beneficios: [
      "Protege la vista de la luz solar fuerte",
      "Aberturas cómodas para las orejas",
      "Correa ajustable para un buen calce",
      "Diseño fresco para días soleados",
    ],
    incluye: ["1 gorra para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/gorra-con-visera-para-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/446767/17080276214190043b-be97-4d11-bcc5-ad7241d54058.jpg"],
  },
  {
    // Dropi: $37.900
    slug: "cama-de-algodon-tejida-para-gatos",
    dropiId: 1524455,
    nombre: "Cama de algodón tejida para gatos",
    resumen: "Cesta tejida en algodón suave con bordes acolchados donde tu gato podrá dormir plácidamente.",
    descripcion:
      "Su diseño redondo proporciona un refugio acogedor donde los felinos pueden enroscarse para descansar. Los materiales tejidos de algodón ofrecen frescura y un tacto muy agradable para sus siestas.",
    precio: 68900,
    beneficios: [
      "Tejido de algodón suave y transpirable",
      "Borde redondo ideal para enroscarse",
      "Aislante del frío del suelo del cuarto",
      "Combina con la decoración del hogar",
    ],
    incluye: ["1 cama tejida de algodón para gatos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cama-de-algodon-tejida-para-gatos.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1524455/1732474271431374428_1355437465854665_7507131700959779653_n%20(1).jpg"],
  },
  {
    // Dropi: $38.600
    slug: "cama-antiestres-sesenta-cm-rosa",
    dropiId: 2316599,
    nombre: "Cama antiestrés 60 cm rosa",
    resumen: "Cama redonda y mullida de 60 cm en tono rosa diseñada para el descanso profundo de tu mascota.",
    descripcion:
      "Su borde elevado brinda soporte al cuello y la cabeza generando una agradable sensación de resguardo. El relleno suave alivia la presión en las articulaciones tras largas jornadas de juego.",
    precio: 69900,
    beneficios: [
      "Borde acolchado que apoya la cabeza",
      "Diámetro de 60 cm para razas pequeñas",
      "Tacto afelpado muy cómodo y cálido",
      "Superficie relajante para siestas",
    ],
    incluye: ["1 cama antiestrés de 60 cm rosa"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/cama-antiestres-sesenta-cm-rosa.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2316599/5d3f7d94-2858-4e9f-8431-d48e3e9c8c40.JPG"],
  },
  {
    // Dropi: $18.000
    slug: "plato-comedero-antiansiedad-mascotas",
    dropiId: 473437,
    nombre: "Plato comedero antiansiedad para mascotas",
    resumen: "Plato con laberintos internos para que perros y gatos coman más despacio y mejoren su digestión.",
    descripcion:
      "Obliga a la mascota a empujar las croquetas con la lengua reduciendo la velocidad a la que tragan el alimento. Ayuda a evitar ahogos por ansiedad y favorece una ingesta más calmada en cada comida.",
    precio: 32900,
    beneficios: [
      "Reduce la rapidez al ingerir croquetas",
      "Laberintos que estimulan la mente",
      "Favorece una mejor digestión diaria",
      "Material plástico fácil de desinfectar",
    ],
    incluye: ["1 plato comedero antiansiedad"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/plato-comedero-antiansiedad-mascotas.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/473437/1698768929169826500718a89d5c0e4-_variedades_tv_calle_14-4juxda726hl-o8cx318o85.jpg"],
  },
  {
    // Dropi: $43.000
    slug: "fuente-de-agua-para-gatos",
    dropiId: 2351984,
    nombre: "Fuente de agua para gatos",
    resumen: "Bebedero con recirculación continua que mantiene el agua fresca y en movimiento para tu felino.",
    descripcion:
      "El flujo de agua en cascada atrae la atención de los gatos invitándolos a beber con mayor frecuencia al día. Su depósito silencioso asegura una hidratación limpia sin asustar al animal con ruidos.",
    precio: 77900,
    beneficios: [
      "Flujo constante que invita a hidratarse",
      "Mantiene el agua fresca y en circulación",
      "Bomba silenciosa que no molesta en casa",
      "Fácil de desmontar para lavado semanal",
    ],
    incluye: ["1 fuente de agua para gatos"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/fuente-de-agua-para-gatos.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/2351984/d184e27e-3c56-46a2-b5d5-495efe04bc5e.webp"],
  },
  {
    // Dropi: $40.000
    slug: "rompecabezas-comedero-para-perros-y-gatos",
    dropiId: 262545,
    nombre: "Rompecabezas comedero para perros y gatos",
    resumen: "Bandeja con compartimientos deslizables que desafía la inteligencia de tu mascota a cambio de comida.",
    descripcion:
      "Tu perro o gato deberá mover tapas con el hocico o las patas para descubrir los premios escondidos debajo. Estimula el desarrollo cognitivo y mantiene a los animales entretenidos mientras se alimentan.",
    precio: 72900,
    beneficios: [
      "Desafío mental con premios comestibles",
      "Compartimientos con tapas deslizantes",
      "Evita el aburrimiento dentro del hogar",
      "Apto para premios secos o croquetas",
    ],
    incluye: ["1 rompecabezas comedero para mascotas"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/rompecabezas-comedero-para-perros-y-gatos.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/262545/17018988201701898820WhatsApp%20Image%202023-05-16%20at%205.21.41%20PM%20(1).jpeg"],
  },
  {
    // Dropi: $25.000
    slug: "juguete-rascador-con-pelota-para-gato",
    dropiId: 1953983,
    nombre: "Juguete rascador con pelota para gato",
    resumen: "Pista circular con pelota y rascador para que tu gato juegue y se afile las uñas en casa.",
    descripcion:
      "Tu gato persigue la pelota por la pista mientras usa el rascador del centro. Lo mantiene activo y entretenido, y ayuda a cuidar tus muebles.",
    precio: 45900,
    beneficios: [
      "Juego y rascador en un solo juguete",
      "Mantiene a tu gato activo",
      "Ayuda a proteger tus muebles",
      "Pelota que despierta su curiosidad",
    ],
    incluye: ["1 juguete rascador con pelota"],
    garantia: "Garantía por defectos de fábrica según la Ley 1480 de 2011.",
    categoria: "Mascotas",
    imagenes: ["/productos/juguete-rascador-con-pelota-para-gato.webp", "https://d39ru7awumhhs2.cloudfront.net/colombia/products/1953983/1781729233ChatGPT%20Image%2017%20jun%202026,%2003_46_46%20p.m.%20(3).png"],
  },
];

/** Productos a la venta: todo el catálogo menos los ocultos. */
export const PRODUCTOS: Producto[] = CATALOGO.filter((p) => !p.oculto);

/** Secciones de la tienda, en el orden en que aparecen en el inicio. */
export const SECCIONES = ["Cocina", "Casa", "Skincare y belleza", "Cafeteros", "Niños", "Mascotas", "Gimnasio", "Tecnología"] as const;
export type Seccion = (typeof SECCIONES)[number];

/** Página propia de cada sección (/categoria/[slug]): textos del banner y de los buscadores. */
export const CATEGORIAS: Record<Seccion, { slug: string; titulo: string; lema: string; descripcion: string }> = {
  Cocina: {
    slug: "cocina",
    titulo: "Cocina práctica",
    lema: "Cocina más rápido, limpia menos y disfruta más cada comida.",
    descripcion: "Utensilios y accesorios de cocina con pago contra entrega en toda Colombia.",
  },
  "Skincare y belleza": {
    slug: "belleza",
    titulo: "Skincare y belleza",
    lema: "Tu rutina de cuidado, simple y directo a tu puerta.",
    descripcion: "Skincare, maquillaje y cuidado personal con pago contra entrega en toda Colombia.",
  },
  Cafeteros: {
    slug: "cafeteros",
    titulo: "Para cafeteros",
    lema: "Prepara en casa un café para disfrutar sin afán.",
    descripcion: "Cafeteras y accesorios para preparar café en casa, con envío a toda Colombia.",
  },
  Gimnasio: {
    slug: "gimnasio",
    titulo: "Gimnasio y fitness",
    lema: "Equipa tu rutina. Supera tus límites.",
    descripcion: "Accesorios para entrenar en casa o en el gimnasio, con pago contra entrega en toda Colombia.",
  },
  Casa: {
    slug: "casa",
    titulo: "Casa y hogar",
    lema: "Orden, luz y detalles que hacen tu casa más cómoda.",
    descripcion: "Organizadores, lámparas y accesorios para el hogar con pago contra entrega en toda Colombia.",
  },
  Niños: {
    slug: "ninos",
    titulo: "Juguetes para niños",
    lema: "Juguetes para jugar, aprender y divertirse en casa.",
    descripcion: "Juguetes musicales, didácticos y de juego activo para niños, con pago contra entrega en toda Colombia.",
  },
  Mascotas: {
    slug: "mascotas",
    titulo: "Mascotas",
    lema: "Cuidado, juego y descanso para tu perro o tu gato.",
    descripcion: "Accesorios de aseo, comederos, camas y juguetes para mascotas con pago contra entrega en toda Colombia.",
  },
  Tecnología: {
    slug: "tecnologia",
    titulo: "Tecnología",
    lema: "Pequeños aparatos que te hacen el día más fácil.",
    descripcion: "Audífonos, cargadores, smartwatches y accesorios de tecnología con pago contra entrega en toda Colombia.",
  },
};

export function seccionPorSlug(slug: string): Seccion | undefined {
  return SECCIONES.find((s) => CATEGORIAS[s].slug === slug);
}

export function obtenerProducto(slug: string): Producto | undefined {
  return PRODUCTOS.find((p) => p.slug === slug);
}
