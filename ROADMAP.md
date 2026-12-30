# ROADMAP — EDMOGA

| Fase | Descripción | Estado |
|---|---|---|
| 0 — Cimientos | Repo, ramas, archivos de coordinación, CI, Vercel + GitHub, dominio edmoga.com, `main` protegida, marca y diseño | hecho |
| 1 — Un producto | Tienda mínima con la picadora (Dropi 2181739), checkout contra entrega → Dropi + WhatsApp, páginas legales | en curso (Dropi rechaza el token con 401: esperando acceso API de Dropi; envío cotizado por zonas; ciudad elegida de la lista de municipios de Dropi; registro en Supabase y Sheets activo) |
| 2 — Pagos | Bold con webhook firmado, transferencias con comprobante, conciliación | en curso (Bold en producción con webhook; anti-duplicados con Upstash y pagos guardados en Supabase; transferencia con llave Bre-B y comprobante por WhatsApp; la conciliación de transferencias es manual) |
| 3 — Catálogo | Sincronización con Dropi, categorías, buscador, +100 productos | en curso (284 productos a la venta (7 ocultos sin INVIMA, los filtros Chemex ocultos hasta confirmar existencias y la lámpara solar oculta porque salió de Dropi) en 9 secciones con página propia, filtros y orden: Cocina, Casa, Skincare y belleza, Perfumes, Cafeteros, Niños, Mascotas, Gimnasio y Tecnología (incluye audífonos); fotos principales con fondo de estudio; carrito de varios productos y lista de deseos; buscador en `/buscar` (perdona errores de escritura); todas las fotos servidas desde la tienda; elección de color en 5 productos; existencias de Dropi a mano en 18 referencias; portada por secciones, ficha y checkout mejorados para comprar desde el celular; 15 fragancias Vidan ocultas sin INVIMA vigente; portadas sin recortes y medidas del proveedor en las fichas de Casa, Niños y Mascotas; falta la sincronización automática, bloqueada por el 401) |
| 4 — Admin | Panel con roles, revisión antes de publicar, tablero de ventas | en curso (modo administrador en /admin para cambiar precios y aprobar opiniones de clientes; medición con Vercel Analytics, Pixel de Meta y GA4, con verificación de dominio en Meta; faltan roles y tablero de ventas) |
| 5 — Isis y Biblioteca | Chatbot y PDFs | pendiente |
| 6 — Escalar | Otros países de Dropi, marca propia, temporadas | pendiente |
