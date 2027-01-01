# CHANGELOG

## 2026-12-30 — Auditoría de seguridad [agente: Claude]
- Revisión de los 18 puntos básicos de seguridad (claves, .env, admin, login, formularios, XSS, límites de intentos, endpoints, CORS, cabeceras, modo debug, dependencias, base de datos, secretos en git): sin fallos graves.
- Librerías actualizadas a versiones compatibles (sharp 0.35.6 y next 15.5.31, entre otras) para cerrar fallos conocidos de sharp.
- `.env.example`: CRON_SECRET pasa a recomendado y se aclara que las variables de IA aún no se usan.
- Pendiente: pasar a next 16 y zod 4 (cambios grandes, riesgo bajo hoy).

## 2026-12-29 — Agotados fuera de la tienda y más medidas [agente: Claude]
- Los 20 productos agotados en Dropi (proteínas, picadoras, almohada cervical, bebedero 4 en 1, gorras, entre otros) se ocultan de la tienda en vez de mostrarse como Agotado.
- Medidas leídas en las fotos del proveedor: aspiradora 2 en 1 (95 cm, 120 W, depósito de 0,5 L, cable de 4,5 m), perchero doble (164 x 94,5 cm, base 55 x 34,5 cm), hada voladora (19,5 cm), rascador para gato (21 cm de diámetro). Tamaño de la caja en el avión y el cepillo autolimpiante.
- 13 productos siguen sin medidas porque Dropi no las publica ni en el texto ni en las fotos: conservan el aviso de consultar por WhatsApp.

## 2026-12-29 — Catálogo limpio contra Dropi y 22 productos nuevos [agente: Claude]
- Se revisaron en Dropi los 313 productos y opciones del catálogo. 36 que el proveedor desactivó, archivó o volvió privados se ocultan de la tienda (cepillo secador, cosmetiquera, fuente para gatos, parlantes Movisun, power bank, bloques magnéticos, entre otros).
- 22 productos nuevos los reemplazan, del mismo tipo, activos y con buen inventario en Dropi: cepillo secador 5 en 1, masajeadores faciales, mini aspiradora sopladora, lámparas (LED con control, cristal, solar de camping, medusa con parlante), rodillo quita pelos, fuente de agua de 2 L, kit de peluquería para mascotas, picador 9 en 1, exprimidor eléctrico, jarra cuello de cisne, rueda abdominal, mini bandas, parlante JBK-S7, power bank magnético RECCI, bloques magnéticos, computador infantil, estante de baño y canasta colgante. Precio ≈ 1,8 veces el costo, fotos guardadas en la tienda y portada en modo tarjeta.
- 19 referencias sin unidades en Dropi (proteínas, picadoras, almohada cervical, bebedero 4 en 1, entre otras) se muestran como Agotado.
- Espejo decorativo: aclarado que son 10 cuadros de 15 x 15 cm.
- Portadas de sección: Cafeteros ahora muestra la cafetera moka y Mascotas el cepillo de vapor (los anteriores salieron de Dropi).

## 2026-12-29 — Lámpara solar oculta [agente: Claude]
- La lámpara solar con panel para exterior se oculta de la tienda: el producto ya no aparece en Dropi y no se podría enviar.

## 2026-12-26 — Fotos de producto sin recortes [agente: Claude]
- 19 fotos principales (aspiradora 2 en 1, ambientadores, perchero doble, cosmetiquera, botella shaker, lámparas, entre otras) recortaban el producto al pasarlo a cuadrado: ahora muestran la foto completa del proveedor dentro de la tarjeta. Script `scripts/portadas-tarjeta.mjs` para rehacerlas.
- Las miniaturas de la galería de la ficha muestran cada foto entera, sin cortarla.
- Medidas reales del proveedor (leídas en Dropi) en 20 productos de Casa, Niños y Mascotas: zapatero (170 x 60 cm), espejo decorativo (cuadros de 15 x 15 cm), maleta para mascotas (40 x 30 cm), juguetes y más; también si traen pilas y la edad recomendada.
- Carro monster: son 3 carros, no 1 (así lo vende Dropi). Juguete rascador: combo de rascador y juguete con cuerda.

## 2026-12-25 — Verificación del dominio para Meta [agente: Claude]
- Si se configura `META_DOMAIN_VERIFICATION`, la tienda publica la etiqueta `facebook-domain-verification` para que Meta compruebe que edmoga.com es del negocio (necesario para anunciar y medir bien). Sin la variable no se agrega nada.

## 2026-12-24 — www.edmoga.com lleva a edmoga.com [agente: Claude]
- Redirección permanente (308) de www.edmoga.com a edmoga.com, conservando la ruta, para que Google vea una sola tienda y no dos copias.

## 2026-12-24 — Google Analytics y Pixel de Meta funcionando [agente: Claude]
- La política de seguridad (CSP) bloqueaba los scripts de Google Analytics y del Pixel de Meta: ahora permite googletagmanager.com, google-analytics.com, connect.facebook.net y facebook.com. Sin esto no se medía nada aunque las variables estuvieran puestas.
- En Vercel quedaron `NEXT_PUBLIC_GA4_ID` y `NEXT_PUBLIC_META_PIXEL_ID`; Web Analytics activo y tabla `resenas` creada en Supabase.

## 2026-12-23 — Arreglos de la auditoría de la tienda [agente: Claude]
- Se quitó "Revisa el paquete antes de pagar" (inicio y política de envíos): muchas transportadoras no dejan abrir el paquete antes de pagar. Ahora dice que se paga en efectivo al recibir y que, si llega mal, se soluciona por WhatsApp con la garantía.
- Buscador: si lo escrito no aparece tal cual, busca palabras parecidas ("cafetra" encuentra cafeteras, "audifnos" audífonos). Con pruebas en `src/lib/buscar.test.ts`.
- Descripción para Google de cada producto: resumen, precio y forma de pago (antes solo una frase corta).
- Las 316 fotos que se cargaban desde los servidores de Dropi quedan guardadas en `public/productos/dropi` (webp, 9,8 MB) con miniatura: no se rompen si Dropi las cambia y cargan más rápido. Script `npm run fotos` para los productos nuevos.
- Picadora manual de presión: $60.000 → $59.900, como el resto de precios.

## 2026-12-23 — Medición de visitas y opiniones de clientes [agente: Claude]
- Medición: Vercel Analytics (visitas) y, si se configuran `NEXT_PUBLIC_META_PIXEL_ID` y `NEXT_PUBLIC_GA4_ID`, Pixel de Meta y Google Analytics 4. Eventos: ver producto, agregar al carrito, iniciar pedido, pedido enviado a WhatsApp (Lead) y pago aprobado con Bold (Purchase). No se envían nombre, celular ni dirección. Lógica en `src/lib/medicion.ts`.
- Opiniones: sección "Opiniones de clientes" en cada ficha. Solo opina quien compró: código del pedido (EDM-…) más el celular, comprobados en la tabla `pedidos`, y el pedido debe incluir ese producto. Quedan pendientes hasta que el dueño las publica o rechaza en /admin. Se muestra el nombre con la inicial del apellido y la ciudad del pedido. Con opiniones aprobadas, la ficha muestra el promedio y Google recibe la calificación (schema.org). 5 intentos por hora por IP.
- Tabla nueva `resenas` en `supabase/esquema.sql`. La política de datos explica la medición y las opiniones.

## 2026-12-19 — El carrito ya no pierde productos nuevos con dos pestañas abiertas [agente: Claude]
- Una pestaña abierta antes de publicar un producto lo borraba del carrito compartido cuando se agregaba en otra. Ahora conserva lo que no conoce (productos, opciones y favoritos) sin mostrarlo.
- Al abrir la página se sigue quitando lo que ya no está a la venta. La lógica pasa a `src/lib/carritoGuardado.ts`, con pruebas.

## 2026-12-19 — Primera tanda: 5 productos nuevos de Dropi [agente: Claude]
- Almohada cervical (981415, costo $24.000) a $54.900, cepillo eléctrico de limpieza (2119743, $36.000) a $64.900, máquina patillera T9 (2219496, $10.000) a $34.900, pistola de masaje (2130445, $27.000) a $59.900 y repetidor wifi (2220315, $23.500) a $54.900.
- Textos con los datos del proveedor en Dropi. La ficha del repetidor avisa que la clavija es de pines redondos.
- Se descartó la patillera WAER (2383865): la caja imita a la marca Wahl.

## 2026-12-19 — Ciudad o municipio de una lista en el checkout [agente: Claude]
- Al elegir departamento, el cliente elige la ciudad de una lista con los municipios de ese departamento (la capital va de primera). Antes de eso el campo está apagado y lo explica. Al cambiar de departamento se borra la ciudad. En Bogotá D.C. queda elegida sola.
- `src/lib/ciudades.ts`: 1.106 municipios que reconoce Dropi, cruzados con la DIVIPOLA del DANE. Hay 16 lugares que Dropi no tiene y no se ofrecen. Fuentes y diferencias en `docs/ciudades-dropi.md`.
- El servidor rechaza una ciudad que no sea del departamento, al pedir y al iniciar un pago. Confirmar un pago ya hecho sigue aceptando la ciudad escrita a mano.
- Dropi recibe su nombre exacto. En el registro de ventas, si el nombre de Dropi es distinto, queda al lado para copiarlo: `Armenia [Dropi: ARMENIA (Q)]`.
- Las tarifas de envío no cambian. La lista solo se descarga en el checkout (unos 8 kB comprimidos).

## 2026-12-19 — Filtros de papel tipo V60 x100 en Cafeteros [agente: Claude]
- Producto nuevo (Dropi 2340912, costo $17.000) a $34.900, el precio de los demás productos con ese costo. 300 unidades en Dropi.
- Dos fotos del proveedor, sin los textos en inglés ni los logos de otras marcas.

## 2026-12-19 — Auditoría y mejoras de interfaz para comprar más fácil [agente: Claude]
Fallas corregidas:
- Las letras de la marca (Bricolage Grotesque y Atkinson Hyperlegible) no se estaban aplicando: títulos y textos salían con la letra del sistema. Las variables ahora van en `<html>`.
- En computador el buscador quedaba de 49 px de ancho y a 1024 px la página se salía de la pantalla. El encabezado pasa a dos filas: buscador arriba y las 9 secciones abajo, con la sección actual marcada.
- 83 fotos del proveedor pesaban 62 MB en total (hasta 2,4 MB cada una): ahora pesan 4,2 MB y están en `public/productos/galeria/`. Cada foto propia tiene copia de 480 px en `public/productos/mini/` (`npm run miniaturas` crea las que falten; una prueba avisa si se olvida).
- La ficha en celular no decía nada de envío, pago ni tiempos, y "Comprar ahora" era un enlace pequeño. En computador la foto salía recortada.
- La página de error 404 salía en inglés y en negro: ahora está en español, con buscador y secciones.
- El resultado del pago invitaba a "Volver a intentar" aunque no se supiera si hubo cobro (riesgo de pago doble). Solo lo ofrece cuando Bold confirma que no cobró. No cambia la lógica de pagos.
- Checkout: al fallar, el cursor va al primer campo con error; cada error desaparece al corregirlo; si WhatsApp no abre solo, queda un botón.
- El carrito encierra el foco del teclado y lo devuelve al cerrar; botones de cantidad de 44 px; enlace "Saltar al contenido".
- SEO: título y descripción al día con las 9 secciones, descripción y URL canónica en páginas legales, y fotos con dirección completa en los datos estructurados.

Mejoras para vender:
- Portada: las 9 secciones van junto al titular, todas del mismo tamaño (ningún producto es protagonista). `portada` en `CATEGORIAS` elige la foto de cada una.
- Celular: dos productos por fila. El inicio pasa de 21.281 a unos 9.900 px de alto.
- Tarjetas con botón "Agregar" (o "Elegir color"); se quita la etiqueta "Pago contra entrega" repetida sobre cada foto, que pasa a una franja arriba de toda la tienda.
- Ficha: "Comprar ahora" es el botón principal y "Agregar al carrito" el segundo, junto a pago, envío, tiempos y garantía (`Confianza.tsx`, solo datos de las políticas), pregunta por WhatsApp con el nombre del producto y 4 productos más de la misma sección.
- Checkout: muestra cuánto se ahorra de envío quien paga por adelantado y el total junto al botón.
- No se agregaron reseñas, descuentos, cuentas regresivas ni avisos de escasez.

## 2026-12-19 — Supabase y Upstash siempre activos [agente: Claude]
- Cron diario de Vercel (`/api/cron/mantener-activo`, 11:00 UTC, 6:00 a. m. en Colombia) que usa las dos bases gratis para que no se pausen por falta de uso. Si una falla, la otra igual se mantiene activa y el error queda en los logs (`cron_base_fallo`).
- Upstash archivó la base de Redis y la tienda dejó de confirmar los pagos de Bold aprobados, también en producción. Se arregló el 19 de diciembre con una base nueva.
- Supabase estuvo en pausa del 1 al 18 de diciembre: los pedidos no se guardaban y Vercel no podía desplegar ("Resource provisioning failed").
- Si existe `CRON_SECRET` en Vercel, la ruta solo responde al cron.

## 2026-12-19 — Elección de color, existencias y 15 fragancias Vidan ocultas [agente: Claude]
- El cliente elige el color antes de comprar en 5 productos: soporte de celular, neceser, mug térmico, botilito Plivi y set de cuchillos. El color aparece en el carrito, el checkout, el mensaje de WhatsApp, el registro y las notas de Dropi. Dos colores del mismo producto son dos renglones (dos paquetes).
- Soporte y neceser piden a Dropi el producto propio de cada color. En los otros tres Dropi no separa los colores: se confirma por WhatsApp. El código admite tallas, pero ningún producto del catálogo tiene tallas hoy.
- `src/lib/existencias.ts`: unidades en Dropi consultadas a mano (Boreal 14, Praia 21 y los productos con color). Con 0 se muestra "Agotado", y no se puede pedir más de lo que hay. La sincronización automática sigue esperando que Dropi acepte el token (401).
- 15 body mist Vidan Dreams cargados pero ocultos: su notificación sanitaria (NSOC93781-19CO) venció el 2026-06-20. No se publican imitaciones de otras marcas.
- La ficha ya no se sale del ancho del celular cuando hay 5 fotos o más.

## 2026-12-18 — Mínimo 30 productos por sección y sección Perfumes [agente: Claude]
- 166 productos nuevos de Dropi. A la venta quedan 279: Cocina 34, Casa 30, Skincare y belleza 31, Perfumes 30, Cafeteros 30, Niños 31, Mascotas 30, Gimnasio 31 y Tecnología 32.
- Sección nueva Perfumes (`/categoria/perfumes`): 23 fragancias de marca (Ésika, Cyzone, Trendy, Milagros, Mariana Zapata, La Poción y Click Hair) con su notificación sanitaria INVIMA en la ficha, y 7 ambientadores en spray para carro y casa, marcados como "no para la piel". No se publican réplicas ni imitaciones.
- Proteínas en Gimnasio: 6 referencias de Elite Max con registro INVIMA vigente. No se incluyen las marcas nombradas en la alerta sanitaria INVIMA 267-2026.
- Se amplían las 49 descripciones cortas con los datos del proveedor.
- Precio: 1,8 × costo en Dropi, terminado en 900 y con mínimo de $34.900.
- La cuadrícula "Compra por categoría" pasa a 3 columnas (9 secciones).

## 2026-12-18 — Filtros Chemex x40 en Cafeteros [agente: Claude]
- Nuevo producto en Cafeteros: Filtros para Chemex x40 (Dropi 218298), a $54.900 (costo Dropi $37.000), precio aprobado por el dueño el 2026-11-10. El proveedor tenía solo 3 unidades en esa fecha, así que queda oculto hasta confirmar existencias.

## 2026-12-18 — Precio mínimo de $34.900 en los productos nuevos [agente: Claude]
- Los productos de Casa, Niños y Mascotas que costaban menos suben a $34.900, porque el pago en línea incluye envío gratis y los más baratos podían dar pérdida. Reemplaza el mínimo de $19.900.

## 2026-12-18 — Secciones Casa, Niños y Mascotas con 60 productos [agente: Claude]
- Tres secciones nuevas con página propia: Casa (`/categoria/casa`), Niños (`/categoria/ninos`, juguetes) y Mascotas (`/categoria/mascotas`), con 20 productos de Dropi cada una. El costo en Dropi queda en un comentario de cada producto.
- Precio de venta ≈ 1,8 × costo en Dropi, redondeado a ,900 y con un mínimo de $19.900. Se pueden cambiar en /admin.
- Cada producto nuevo tiene portada con fondo de estudio (`public/productos/<slug>.webp`). Si el recorte no quedaba limpio, va la foto completa como tarjeta con bordes redondeados y sombra. La foto del proveedor queda de segunda en la galería.
- Las 5 fotos pendientes (cosmetiquera, shaker, cargador magnético inalámbrico, audífonos XO EV53 y V02) ya tienen portada en modo tarjeta.
- La cuadrícula "Compra por categoría" pasa a 4 columnas (8 secciones en 2 filas).
- Perfumes queda para después: en Dropi solo hay imitaciones de marca.

## 2026-12-18 — Buscador unido al rediseño [agente: Claude]
- El buscador (caja en computador, lupa en celular) convive con el menú de categorías, favoritos y carrito del encabezado nuevo.

## 2026-12-18 — Portadas de producto más profesionales y secciones reorganizadas [agente: Claude]
- 48 productos estrenan foto principal: el mismo producto del proveedor, sin cambiarlo, sobre un fondo de estudio claro con sombra suave, encuadre centrado y algo más de luz. Están en `public/productos/<slug>.webp` (1200×1200). La foto original del proveedor queda como segunda foto de la galería.
- Cinco productos conservan su foto original porque el recorte no quedó limpio: cosmetiquera con espejo, botella shaker, cargador magnético inalámbrico, audífonos XO EV53 y V02.
- La sección Audífonos se une a Tecnología (7 productos). `/categoria/audifonos` redirige de forma permanente a `/categoria/tecnologia`.
- El molino de café manual, la cafetera moka de 12 tazas y el calentador de taza eléctrico pasan de Cocina a Cafeteros.

## 2026-12-18 — Unir transferencias Bre-B con el carrito [agente: Claude]
- La transferencia con llave Bre-B ahora funciona con el carrito: el mensaje de WhatsApp lista todos los productos y el total va sin envío. El carrito se vacía al tocar "Ya transferí".

## 2026-11-12 — Carrito, favoritos, modo administrador y audífonos [agente: Claude]
- Portada sin la foto de la picadora (el producto y sus fotos siguen en Cocina y en su ficha).
- Carrito de varios productos guardado en el navegador (`localStorage`): panel lateral, cantidades, subtotal y checkout. "Comprar ahora" sigue pidiendo un solo producto sin pasar por el carrito.
- El pedido pasa de `{ producto, cantidad }` a `items[]` (se sigue aceptando la forma anterior). Cada producto distinto es un pedido aparte en Dropi (EDM-XXXX-1, -2…) y, contra entrega, paga su propio envío (decisión del dueño). Pago en línea sigue con envío gratis.
- Lista de deseos: corazón en cada tarjeta y en la ficha, página `/favoritos` con "Pasar al carrito".
- Modo administrador en `/admin`: entra con la clave de la variable `ADMIN_CLAVE` (la define el dueño en Vercel; sin ella queda apagado), sesión de 8 horas en cookie firmada y 5 intentos cada 15 minutos. Permite cambiar el precio de cualquier producto; el cambio se guarda en la tabla `precios` de Supabase y se ve de inmediato en la tienda.
- Los precios de páginas, pedido y pago salen de `src/lib/precios.ts` (catálogo + cambios del administrador). Al iniciar un pago con Bold se guarda la cotización para que un cambio de precio a mitad del pago no lo deje en revisión manual.
- Sección Audífonos con 4 productos reales de Dropi (XO EV53, F9, V02 y BT860 de cable), genéricos y sin variantes. Precios propuestos por Claude y aprobados por el dueño el 2026-11-12.
- No se hizo (decisión): categoría Perfumes ni réplicas o imitaciones de marcas (los perfumes de Dropi son imitaciones y requieren INVIMA); variantes de color (el checkout todavía no las maneja).

## 2026-11-12 — Rediseño, páginas por categoría, SEO y 8 productos nuevos [agente: Claude]
- Paleta 60-30-10: fondo blanco humo (#F8F9FA), azul marino en franjas, títulos y pie, y dorado en los botones de compra (`.btn-primary`).
- Página propia por categoría en `/categoria/[slug]` (cocina, belleza, cafeteros, gimnasio, tecnologia) con banner, filtro por precio y orden (recomendados, novedades, precio). Textos en `CATEGORIAS` de `src/lib/catalogo.ts`.
- Inicio nuevo: titular de la tienda, 4 garantías, tarjetas de categoría y 4 productos por sección con enlace a ver todos. Menú con las categorías (fila deslizable en celular).
- Tarjetas de producto: zoom suave de la foto y botón "Ver producto" al pasar el mouse.
- SEO: datos estructurados `Product`/`Offer` y `BreadcrumbList` (JSON-LD) en cada ficha, URL canónica, categorías en el sitemap y metadatos por categoría.
- Secciones nuevas Gimnasio (bandas de resistencia, guantes, shaker, bolso magnético, barra para puerta) y Tecnología (2 cargadores magnéticos, smartwatch C60). Productos reales de Dropi, sin variantes; precios propuestos por Claude y aprobados por el dueño el 2026-11-12.
- No se hizo (decisión): productos, calificaciones o avisos de "últimas unidades" inventados; perfumes y audífonos de Dropi (imitaciones de marca); descuento por pagar con Bold (el dueño eligió no darlo); carrito de varios productos (hoy se pide un producto por pedido).

## 2026-11-13 — Buscador de productos [agente: Claude]
- Nueva página `/buscar` y buscador en el encabezado (caja en computador, lupa en celular). Funciona sin JavaScript.
- Busca en nombre, sección, resumen y beneficios; ignora tildes, mayúsculas y plurales simples. Deben coincidir todas las palabras; primero salen las coincidencias en el nombre.
- Solo muestra productos a la venta (los ocultos no aparecen). La página no se indexa en Google.

## 2026-11-10 — Pago por transferencia con llave Bre-B [agente: Claude]
- Nueva forma de pago en el checkout: transferencia con llave Bre-B, con envío gratis igual que Bold. Al hacer el pedido el cliente ve la llave, el titular y su código, y manda el comprobante por WhatsApp.
- El pedido queda como `pendiente_comprobante_transferencia` en Supabase y en Sheets. No se crea en Dropi hasta que el dueño verifica que el dinero entró.
- Solo aparece si existe `TRANSFERENCIA_LLAVE_BREB` en Vercel (opcional `TRANSFERENCIA_TITULAR`).
- `supabase/esquema.sql` acepta el método `transferencia` (hay que volver a correrlo).

## 2026-11-10 — Productos sin INVIMA fuera de la tienda [agente: Claude]
- Nuevo campo `oculto` en el catálogo: el producto no aparece en el inicio ni en el sitemap, su ficha da 404 y no se puede pedir ni pagar.
- Se ocultan 7 productos Trendy sin registro de su tipo en InvimÁgil: tónico de rosas, exfoliante corporal, bruma con niacinamida, polvos compactos, contorno en barra con rubor, espuma desmaquillante y bronzer. Aprobado por el dueño.
- Registro INVIMA en la ficha de aceite desmaquillante (NSOC53030-26CO), crema facial efecto gel (NSOC53042-26CO) y lápiz de cejas (NSOC53307-26CO).
- Test: un producto oculto no se puede pedir.

## 2026-11-10 — Más fotos de productos Trendy [agente: Claude]
- Galería de Dropi en 7 productos Trendy más: espuma desmaquillante, contorno con rubor, iluminador, bronzer, paleta Dreams Pro, delineador en gel y kit de pestañina. Se descartaron fotos que mostraban otro producto.
- La bruma con niacinamida queda con 1 foto (la otra de Dropi era de otra bruma). Tónico, exfoliante, primer, paleta Kitty y lápiz de cejas solo tienen 1 foto en Dropi.

## 2026-11-10 — Skincare y maquillaje Trendy [agente: Claude]
- La sección "Belleza femenina" pasa a llamarse "Skincare y belleza" (ancla #skincare-y-belleza).
- 16 productos nuevos de la marca colombiana Trendy: 7 de skincare (crema efecto gel, bruma con niacinamida, aceite y espuma desmaquillantes, tónico de rosas, exfoliante corporal, primer) y 9 de maquillaje (polvos, contorno con rubor, iluminador, bronzer, 2 paletas de sombras, delineador, lápiz de cejas, kit de pestañina).
- Precios propuestos por Claude y aprobados por el dueño el 2026-11-10. El número INVIMA no aparece en Dropi: confirmarlo con el proveedor antes de publicar.
- Fotos: galería completa en 3 productos; el resto con la foto principal porque las fichas de Dropi no cargaron.

## 2026-11-10 — Sección Cafeteros [agente: Claude]
- Nueva sección "Cafeteros" en el inicio con la cafetera método tipo Chemex 600 ml (Dropi 2286133), a $69.900 (costo Dropi $40.000), precio aprobado por el dueño.

## 2026-11-10 — Límite de intentos compartido en Redis [agente: Claude]
- `/api/pedido` (5 cada 10 min por IP), `/api/pago/iniciar` (10) y `/api/pago/confirmar` (20) limitan intentos con Upstash Redis, compartido entre instancias de Vercel. Antes el límite de pedidos era en memoria y se saltaba cambiando de instancia.
- Si Redis no responde, se deja pasar (no se bloquean ventas). Sin `KV_REST_API_*` usa memoria (solo local).
- El webhook de Bold no se limita: ya exige firma HMAC y Bold reintenta si recibe error.

## 2026-11-09 — Belleza femenina, secciones y galería de fotos [agente: Claude]
- 20 productos nuevos de Dropi en la sección Belleza femenina (cabello, depilación, maquillaje, uñas y cuidado facial). Sin perfumes imitación, suplementos ni cosméticos que requieran INVIMA. Precios de venta propuestos por Claude y aprobados por el dueño el 2026-11-10.
- El inicio se divide en secciones (Cocina y Belleza femenina) con botones para saltar a cada una. El calentador de taza pasa de Hogar a Cocina.
- Cada producto tiene varias fotos (hasta 5, tomadas de la galería de Dropi) y la ficha muestra una galería con miniaturas. El contenedor de alimentos solo tiene 1 foto en Dropi.

## 2026-11-09 — Registro de ventas en Supabase y Google Sheets [agente: Claude]
- Cada pedido (contra entrega o pagado con Bold) se guarda en Supabase (tabla `pedidos`) y en una hoja de Google Sheets, después de responder al cliente (no lo demora).
- El webhook de Bold guarda cada evento en Supabase (tabla `pagos_bold`) para conciliar pagos.
- Esquema en `supabase/esquema.sql` (RLS activo, solo el servidor accede). Script de la hoja en `docs/google-sheets.gs`.
- Si un destino no está configurado o falla, la venta sigue igual por WhatsApp y el fallo queda en los logs.

## 2026-11-09 — 10 productos nuevos de Dropi [agente: Claude]
- Cocina y hogar: filtro de agua, papel air fryer, sartén panqueques, contenedor, dispensador aceite/vinagre, calentador de taza, afilador, molino de café, caldero 29 cm y cafetera moka.
- Precios de venta aprobados por el dueño; fotos del proveedor en Dropi.

## 2026-11-09 — Correcciones de la auditoría [agente: Claude]
- Un pago confirmado o un pedido contra entrega ya no se duplica en Dropi aunque la confirmación se repita en otra instancia de Vercel: registro compartido en Upstash Redis (`src/lib/unaVez.ts`, requiere `KV_REST_API_URL`/`KV_REST_API_TOKEN`).
- Envío: la tarifa principal ($18.000) aplica solo en Bogotá y las capitales (Medellín, Cali, Barranquilla, Bucaramanga, Pereira, Manizales, Armenia); los demás municipios pagan la tarifa nacional. El checkout pide la ciudad para cotizar.
- Si Dropi tarda demasiado, el log avisa que hay que buscar el pedido en Dropi antes de cargarlo a mano.
- El webhook de Bold rechaza la llave vacía en producción.
- Primeros tests (`npm test`) de lo que mueve plata: recaudo de Dropi, envío, firma del webhook, anti-duplicados. CI los corre.

## 2026-11-09 — Ajuste de diseño con la guía frontend-design [agente: Claude]
- Inicio con franja azul de marca: la picadora, su precio y la promesa "Paga cuando te llegue".
- Letras nuevas: Atkinson Hyperlegible (texto, fácil de leer) y Bricolage Grotesque (títulos y precios).
- Grises con tono azul de la marca; foco visible con teclado y respeto a "reducir movimiento".
- Menos adornos genéricos: sin etiquetas en mayúsculas, sin separadores "·", garantías en frases claras.

## 2026-11-09 — Cotización de envío por zonas [agente: Claude]
- Envío contra entrega según el departamento: $18.000 ciudades principales, $24.000 resto del país, $42.000 zonas apartadas (tabla en `src/lib/envios.ts`, basada en tarifas reales de Dropi).
- El checkout muestra el envío y el total apenas el cliente elige su departamento; el mensaje de WhatsApp incluye envío y total a pagar.
- El pedido a Dropi suma el envío al valor a recaudar (contra entrega). Pago en línea con Bold sigue con envío gratis.
- Política de envíos actualizada con los valores.

## 2026-11-09 — Pendientes cerrados [agente: Claude]
- `main` protegida en GitHub (PR obligatorio, sin force push ni borrado).
- Webhook de Bold en producción y llaves de producción en Vercel: el pago en línea queda activo en edmoga.com.
- TAREAS y ROADMAP actualizados.

## 2026-11-05 — Logo y colores de marca [agente: Claude]
- Logo oficial de EDMOGA (emblema + nombre) en el encabezado y logo completo en el pie.
- Ícono del sitio, ícono para iPhone e imagen para redes sociales con el emblema/logo.
- Colores del logo: azul marino #162944 para acciones principales y dorado #c0a261 como acento.
- Rediseño general (lienzo blanco, esquinas suaves, foto primero, tarjeta de compra fija, checkout en dos columnas).

## 2026-11-05 — Pago en línea con Bold [agente: Claude]
- Opción "Pagar en línea con Bold · envío gratis" en el checkout (solo aparece si están las llaves de Bold).
- Botón oficial de Bold con firma de integridad generada en el servidor; el monto lo calcula el servidor.
- Página /pago/resultado: verifica el pago consultando a Bold (no confía en la URL de retorno), compara monto y referencia.
- Pago aprobado → pedido en Dropi `SIN RECAUDO` con nota "PAGADO EN LÍNEA - NO COBRAR" y resumen por WhatsApp.
- Monto distinto → revisión manual; rechazado/fallido → no se despacha. Reintentos no duplican pedidos.
- Webhook /api/bold/webhook con verificación de firma `x-bold-signature` (HMAC-SHA256).
- CSP permite *.bold.co. Probado con servidores Bold y Dropi falsos (16 pruebas).

## 2026-11-05 — Corrección urgente: WhatsApp de EDMOGA [agente: Claude]
- El número de WhatsApp de ventas estaba mal: era el de otro negocio, copiado por error del documento modelo.
- Ahora es 573185168451 (EDMOGA). Marketing usa el mismo número hasta definir uno propio.
- Aprobado por el dueño en chat; publicado directo a `main` por urgencia (excepción al flujo de PR).

## 2026-11-04 — Pedido automático a Dropi [agente: Claude]
- El checkout registra el pedido en Dropi (contra entrega, `CON RECAUDO`) cuando existe `DROPI_TOKEN`.
- Código de pedido `EDM-XXXXXXXX` en Dropi y en el mensaje de WhatsApp.
- Idempotencia: doble clic o reintento no crea pedidos duplicados.
- Si Dropi falla o no hay token, el cliente igual llega a WhatsApp (la venta nunca se pierde).
- Departamento como lista (nombres que entiende Dropi). Foto real del producto desde Dropi.
- Pendiente: Dropi responde 401 con el token de la integración EDMOGA; caso abierto con soporte de Dropi.

## 2026-11-04 — Fase 0 / Fase 1 base [agente: Claude]
- Proyecto Next.js 15 + TypeScript + Tailwind.
- Archivos de coordinación: AGENTS.md, ROADMAP.md, TAREAS.md, DECISIONES.md, .env.example.
- CI en GitHub Actions (lint, typecheck, build), plantillas de PR e issues, Dependabot.
- Tienda: inicio, ficha de la picadora manual (Dropi 2181739, 60.000 COP), checkout de un paso que deriva el cierre a WhatsApp.
- Botón flotante de WhatsApp, páginas legales (Ley 1581/2012, Ley 1480/2011), cabeceras de seguridad, SEO y Open Graph.
