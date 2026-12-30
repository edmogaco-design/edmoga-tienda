# TAREAS

| Tarea | Responsable | Estado | Fecha |
|---|---|---|---|
| Estructura del proyecto y archivos de coordinación | Claude | hecho | 2026-11-04 |
| Tienda base: inicio, producto, checkout, legales | Claude | hecho | 2026-11-04 |
| Conectar edmoga.com a Vercel (DNS en Squarespace) | Dueño + Claude | hecho | 2026-11-04 |
| Pedido automático a Dropi (código) | Claude | hecho | 2026-11-04 |
| Cargar `DROPI_TOKEN` en Vercel | Dueño | hecho | 2026-11-05 |
| Diagnóstico del 401 de Dropi (token válido, Dropi lo rechaza fuera de WordPress) | Claude | hecho | 2026-11-05 |
| Solicitar acceso API a Dropi (marcos.amado@dropi.co, cc juan.caicedo@dropi.co) | Dueño | pendiente | |
| Pago en línea con Bold (código) | Claude | hecho | 2026-11-05 |
| Cuenta Bold, Botón de pagos y llaves de prueba en Vercel (Preview) | Dueño | hecho | 2026-11-05 |
| Pago de prueba con Bold verificado en preview | Dueño + Claude | hecho | 2026-11-05 |
| Webhook en Bold: https://edmoga.com/api/bold/webhook (producción, 4 eventos) | Claude | hecho | 2026-11-05 |
| Llaves de producción de Bold en Vercel (Production) | Dueño | hecho | 2026-11-05 |
| Corrección del número de WhatsApp (573185168451) | Claude | hecho | 2026-11-05 |
| Rediseño visual y logo/colores de marca | Claude | hecho | 2026-11-05 |
| Proteger rama `main` en GitHub (PR obligatorio, sin force push ni borrado) | Dueño + Claude | hecho | 2026-11-05 |
| Generar códigos de respaldo nuevos en Squarespace y borrar el archivo viejo | Dueño | pendiente | |
| Borrar rama temporal `fix/dropi-diagnostico` | Dueño | pendiente | |
| Cotización de envío por zonas (departamento) en el checkout | Claude | hecho | 2026-11-09 |
| Correcciones de la auditoría (anti-duplicados, envío por capital, tests) | Claude | hecho | 2026-11-09 |
| Conectar Upstash Redis al proyecto en Vercel (crea `KV_REST_API_URL`/`TOKEN`) | Dueño + Claude | hecho | 2026-11-09 |
| Cotización de envío en vivo con Dropi (cuando habiliten la API) | Claude | pendiente | |
| Supabase (base de datos con RLS) y guardar pagos/pedidos del webhook (código) | Claude | hecho | 2026-11-09 |
| Conectar Supabase en Vercel y correr `supabase/esquema.sql` | Dueño + Claude | hecho | 2026-11-09 |
| Registro de ventas en Google Sheets (código) | Claude | hecho | 2026-11-09 |
| Instalar `docs/google-sheets.gs` y poner `SHEETS_WEBHOOK_URL`/`SECRET` en Vercel | Dueño | hecho | 2026-11-09 |
| www.edmoga.com → redirección a edmoga.com | Claude | hecho | 2026-12-24 |
| 10 productos nuevos de Dropi en el catálogo | Claude | hecho | 2026-11-09 |
| 20 productos de belleza femenina, secciones y galería de fotos | Claude | hecho | 2026-11-09 |
| Aprobar precios de venta de los productos de belleza | Dueño | hecho | 2026-11-10 |
| Sección Cafeteros con la cafetera tipo Chemex 600 ml | Claude | hecho | 2026-11-10 |
| 16 productos de skincare y maquillaje Trendy; sección renombrada a Skincare y belleza | Claude | hecho | 2026-11-10 |
| Aprobar precios de los productos Trendy | Dueño | hecho | 2026-11-10 |
| Consultar en InvimÁgil los registros de la marca Trendy | Dueño + Claude | hecho | 2026-11-10 |
| Pedir al proveedor de Dropi el INVIMA de los 7 productos Trendy ocultos (tónico, exfoliante, bruma, polvos compactos, contorno con rubor, espuma, bronzer) | Dueño | pendiente | |
| Confirmar el número exacto de INVIMA de primer, pestañina, delineador, paletas e iluminador Trendy (su tipo está registrado) | Dueño | pendiente | |
| Fotos adicionales de productos Trendy (7 con galería; tónico, exfoliante, primer, paleta Kitty y lápiz de cejas solo tienen 1 foto en Dropi) | Claude | hecho | 2026-11-10 |
| Aprobar precio de la cafetera Chemex ($69.900) | Dueño | hecho | 2026-11-10 |
| Pago por transferencia con llave Bre-B (código) | Claude | hecho | 2026-11-10 |
| Poner `TRANSFERENCIA_LLAVE_BREB` y `TRANSFERENCIA_TITULAR` en Vercel y volver a correr `supabase/esquema.sql` | Dueño | hecho | 2026-12-18 |
| Buscador de productos (`/buscar` y encabezado) | Claude | hecho | 2026-11-13 |
| Fotos propias de los productos | Grok / Dueño | pendiente | |
| Revisión legal de textos | Dueño | pendiente | |
| Rediseño (paleta 60-30-10), páginas por categoría con filtros y SEO con datos estructurados | Claude | hecho | 2026-11-12 |
| 8 productos nuevos de Dropi: secciones Gimnasio y Tecnología | Claude | hecho | 2026-11-12 |
| Aprobar precios de los 8 productos de Gimnasio y Tecnología | Dueño | hecho | 2026-11-12 |
| Carrito de varios productos (pedido, Bold y registro) y lista de deseos | Claude | hecho | 2026-11-12 |
| Portada sin la foto de la picadora | Claude | hecho | 2026-11-12 |
| Modo administrador en /admin para cambiar precios (código) | Claude | hecho | 2026-11-12 |
| Sección Audífonos con 4 productos de Dropi | Claude | hecho | 2026-11-12 |
| Crear `ADMIN_CLAVE` en Vercel (10 caracteres o más) y volver a desplegar | Dueño | hecho | 2026-12-18 |
| Crear la tabla `precios` en Supabase | Dueño + Claude | hecho | 2026-11-12 |
| Aprobar precios de los 4 audífonos | Dueño | hecho | 2026-11-12 |
| Probar en preview un pedido de 2 productos contra entrega (EDM-D170AA73, fila de prueba por borrar) | Claude | hecho | 2026-11-12 |
| Probar en preview un pago con Bold de varios productos y un cambio de precio en /admin | Dueño | pendiente | |
| Variantes de producto (color, talla) en ficha, carrito y pedido | Claude | hecho | 2026-12-19 |
| Existencias de Dropi: tope y "Agotado" con datos consultados a mano | Claude | hecho | 2026-12-19 |
| Sincronización automática de existencias (cuando Dropi acepte el token) | Claude | pendiente | |
| Pedir a Vidan Dreams el INVIMA vigente de sus body mist (15 productos ocultos) | Dueño | pendiente | |
| Pedido de prueba local con Boreal, Praia y productos con color | Claude | hecho | 2026-12-19 |
| Pedido de prueba real en Dropi (despacha un paquete) | Dueño + Claude | pendiente | |
| Portadas de producto con fondo de estudio (48 de 53) | Claude | hecho | 2026-12-18 |
| Unir Audífonos a Tecnología y pasar productos de café a Cafeteros | Claude | hecho | 2026-12-18 |
| Secciones Casa, Niños y Mascotas con 20 productos de Dropi cada una y portadas de estudio | Claude | hecho | 2026-12-18 |
| Portada en modo tarjeta para cosmetiquera, shaker, cargador magnético y audífonos XO EV53 y V02 | Claude | hecho | 2026-12-18 |
| Revisar precios de los 60 productos nuevos (regla 1,8 × costo, mínimo $34.900) | Dueño | pendiente | |
| Sección Perfumes con 23 fragancias de marca con INVIMA y 7 ambientadores | Claude | hecho | 2026-12-18 |
| Mínimo 30 productos por sección, proteínas en Gimnasio y 49 descripciones ampliadas | Claude | hecho | 2026-12-18 |
| Revisar precios de los 166 productos nuevos (regla 1,8 × costo, mínimo $34.900) | Dueño | pendiente | |
| Filtros Chemex x40 en Cafeteros | Claude | hecho | 2026-12-18 |
| Aprobar precio de los filtros Chemex x40 ($54.900) | Dueño | hecho | 2026-11-10 |
| Confirmar existencias de los filtros Chemex x40 (el proveedor tenía 3 unidades en noviembre) para dejar de ocultarlos | Dueño | pendiente | |
| Cron diario que mantiene activas las bases gratis de Supabase y Upstash | Claude | hecho | 2026-12-19 |
| Auditoría de la tienda y mejoras de portada, tarjetas, ficha, carrito y checkout | Claude | hecho | 2026-12-19 |
| Ciudad o municipio de una lista según el departamento en el checkout | Claude | hecho | 2026-12-19 |
| Aprobar en el preview las mejoras de interfaz y pasarlas a producción | Dueño | pendiente | |
| Primera tanda: almohada cervical, cepillo eléctrico, patillera T9, pistola de masaje y repetidor wifi | Claude | en revisión | 2026-12-19 |
| Aprobar precios de la primera tanda de 5 productos | Dueño | hecho | 2026-12-19 |
| Pasar a producción la primera tanda de 5 productos | Dueño | hecho | 2026-12-24 |
| Confirmar con el proveedor cómo se carga la pistola de masaje (2130445) y qué clavija trae el repetidor (2220315) | Dueño | pendiente | |
| Filtros de papel tipo V60 x100 en Cafeteros (Dropi 2340912) | Claude | hecho | 2026-12-19 |
| Carrito: una pestaña vieja borraba los productos recién publicados | Claude | en revisión | 2026-12-19 |
| Arreglos de la auditoría: texto del paquete, buscador con errores de escritura, descripciones para Google, fotos de Dropi guardadas en la tienda, precio de la picadora | Claude | hecho | 2026-12-23 |
| Medición (Vercel Analytics, Pixel de Meta, GA4) y opiniones verificadas con aprobación en /admin (código) | Claude | hecho | 2026-12-23 |
| Correr `supabase/esquema.sql` (tabla `resenas`), activar Analytics en Vercel y poner `NEXT_PUBLIC_META_PIXEL_ID` / `NEXT_PUBLIC_GA4_ID` | Dueño + Claude | hecho | 2026-12-24 |
| Verificación del dominio en Meta: etiqueta por `META_DOMAIN_VERIFICATION` (código) | Claude | hecho | 2026-12-25 |
| Crear portafolio comercial de Meta, copiar el código de verificación del dominio, ponerlo en Vercel y volver a desplegar | Dueño + Claude | pendiente | — |
| Fotos de producto sin recortes (19 portadas y miniaturas de la galería) | Claude | hecho | 2026-12-26 |
| Medidas del proveedor en 20 productos de Casa, Niños y Mascotas | Claude | hecho | 2026-12-29 |
| Revisar catálogo contra Dropi: 36 ocultos, 22 nuevos, 19 agotados | Claude | hecho | 2026-12-29 |
| Repetir la revisión contra Dropi cada mes (los proveedores retiran productos sin aviso) | Claude | pendiente | |
| Ocultar los 20 productos agotados y agregar medidas a 6 productos | Claude | hecho | 2026-12-29 |
| Medidas pendientes: 13 productos sin medidas en Dropi (siguen con el aviso de WhatsApp); medirlos al recibir una muestra o pedirlas al proveedor | Dueño | pendiente | |
| Lámpara solar con panel (Dropi 150931) oculta: ya no aparece en Dropi | Claude | hecho | 2026-12-29 |
| Auditoría de seguridad (18 puntos) y librerías actualizadas | Claude | hecho | 2026-12-30 |
| Crear `CRON_SECRET` en Vercel (clave larga al azar) | Dueño | pendiente | |
| Pasar a next 16 y zod 4 | Claude | pendiente | |
