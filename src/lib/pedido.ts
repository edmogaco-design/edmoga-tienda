import { z } from "zod";
import { PRODUCTOS, type Producto, type Variante } from "./catalogo";
import { buscarCiudad } from "./ciudades";
import { formatoCOP } from "./config";
import { DEPARTAMENTOS } from "./departamentos";
import { unidadesDe } from "./existencias";

const slugs = PRODUCTOS.map((p) => p.slug) as [string, ...string[]];

export const MAX_UNIDADES = 10;
export const MAX_PRODUCTOS = 10;

const itemSchema = z.object({
  producto: z.enum(slugs),
  // Opción elegida (color, talla). Se valida contra el catálogo en `lineasDe`.
  variante: z.string().max(40).optional(),
  cantidad: z.coerce.number().int().min(1, "Mínimo 1").max(MAX_UNIDADES, `Máximo ${MAX_UNIDADES} por producto`),
});

/** El mismo producto en dos colores son dos renglones: cada combinación tiene su clave. */
export const claveItem = (producto: string, variante?: string) => (variante ? `${producto}|${variante}` : producto);

/**
 * Pedidos con la forma anterior ({ producto, cantidad }): un cliente que pagó con Bold justo antes
 * de esta versión vuelve con esos datos guardados en su navegador y debe poder confirmar su pago.
 */
function aItems(datos: unknown): unknown {
  if (datos && typeof datos === "object" && !("items" in datos) && "producto" in datos) {
    const { producto, cantidad, ...resto } = datos as Record<string, unknown>;
    return { ...resto, items: [{ producto, cantidad: cantidad ?? 1 }] };
  }
  return datos;
}

/** Pedido nuevo: la ciudad debe ser un municipio del departamento y queda con su nombre de la lista. */
export const pedidoSchema = z.preprocess(
  aItems,
  pedidoBase().transform((p, ctx) => {
    const ciudad = buscarCiudad(p.departamento, p.ciudad);
    if (ciudad) return { ...p, ciudad: ciudad.nombre };
    ctx.addIssue({ code: "custom", path: ["ciudad"], message: "Elige una ciudad o municipio de tu departamento" });
    return z.NEVER;
  }),
);

/**
 * Solo para confirmar un pago ya hecho: acepta la ciudad escrita a mano, como era antes de la lista.
 * Un pago que ya entró nunca se rechaza por la ciudad.
 */
export const pedidoPagadoSchema = z.preprocess(aItems, pedidoBase());

function pedidoBase() {
  return z.object({
  // Identificador único por envío del formulario: evita pedidos duplicados por doble clic o reintento.
  idSolicitud: z.string().uuid(),
  // Uno o varios productos (carrito). Cada producto distinto viaja en su propio paquete.
  items: z
    .array(itemSchema)
    .min(1, "Tu carrito está vacío")
    .max(MAX_PRODUCTOS, `Máximo ${MAX_PRODUCTOS} productos distintos por pedido`)
    .refine(
      (items) => new Set(items.map((i) => claveItem(i.producto, i.variante))).size === items.length,
      "Hay un producto repetido",
    ),
  nombre: z.string().trim().min(3, "Escribe tu nombre completo").max(80),
  telefono: z
    .string()
    .trim()
    .regex(/^3\d{9}$/, "Celular colombiano de 10 dígitos que empiece por 3"),
  ciudad: z.string().trim().min(3, "Elige tu ciudad o municipio").max(60),
  departamento: z.enum(DEPARTAMENTOS, { errorMap: () => ({ message: "Elige tu departamento" }) }),
  direccion: z.string().trim().min(6, "Escribe tu dirección completa").max(150),
  notas: z.string().trim().max(200).optional(),
  // Pedidos sin pago en línea. Bold usa su propia ruta (/api/pago/iniciar).
  metodo: z.enum(["contraentrega", "transferencia"]).default("contraentrega"),
  autorizaDatos: z.literal(true, {
    errorMap: () => ({ message: "Debes autorizar el tratamiento de datos" }),
  }),
  });
}

export type Pedido = z.infer<ReturnType<typeof pedidoBase>>;
export type ItemPedido = Pedido["items"][number];

/** Un renglón del pedido ya con su producto (precio vigente) y su valor. */
export type Linea = { producto: Producto; variante?: Variante; cantidad: number; subtotal: number };

/**
 * Convierte los items del pedido en renglones con el precio de `productos` (el catálogo vigente).
 * Devuelve null si algún producto no está a la venta o la opción elegida no existe.
 * Si falta la opción no falla: un cliente que ya pagó debe poder confirmar (ver `problemaLineas`).
 */
export function lineasDe(items: ItemPedido[], productos: Producto[]): Linea[] | null {
  const lineas: Linea[] = [];
  for (const item of items) {
    const producto = productos.find((p) => p.slug === item.producto);
    if (!producto) return null;
    const variante = item.variante ? producto.variantes?.opciones.find((v) => v.id === item.variante) : undefined;
    if (item.variante && !variante) return null;
    lineas.push({
      producto,
      ...(variante ? { variante } : {}),
      cantidad: item.cantidad,
      subtotal: producto.precio * item.cantidad,
    });
  }
  return lineas;
}

/**
 * Lo que impide hacer un pedido nuevo: falta elegir color o talla, o no hay unidades suficientes.
 * null si está bien. Se revisa antes de pedir o pagar, nunca al confirmar un pago ya hecho.
 */
export function problemaLineas(lineas: Linea[]): string | null {
  // Varios colores pueden salir del mismo producto de Dropi: las unidades se suman.
  const pedidas = new Map<number, number>();
  for (const l of lineas) {
    const { variantes, nombre, dropiId } = l.producto;
    if (variantes && !l.variante) return `Elige ${variantes.etiqueta.toLowerCase()} para: ${nombre}`;
    const id = l.variante?.dropiId ?? dropiId;
    const total = (pedidas.get(id) ?? 0) + l.cantidad;
    pedidas.set(id, total);
    const hay = unidadesDe(l.producto, l.variante);
    if (hay === 0) return `${nombreLinea(l)} está agotado`;
    if (hay !== undefined && total > hay) return `Solo quedan ${hay} unidades de ${nombreLinea(l)}`;
  }
  return null;
}

/** "Soporte plegable (Negro)". */
export function nombreLinea(l: Pick<Linea, "producto" | "variante">): string {
  return l.variante ? `${l.producto.nombre} (${l.variante.nombre})` : l.producto.nombre;
}

export function subtotalDe(lineas: Linea[]): number {
  return lineas.reduce((suma, l) => suma + l.subtotal, 0);
}

/** "Picadora x2 + Cafetera x1": texto corto para el registro de ventas y la descripción del pago. */
export function resumenLineas(lineas: Linea[]): string {
  return lineas.map((l) => `${nombreLinea(l)} x${l.cantidad}`).join(" + ");
}

/** Código visible del pedido: EDM-XXXXXXXX (derivado de idSolicitud). */
export function codigoDesde(idSolicitud: string): string {
  return `EDM-${idSolicitud.replace(/-/g, "").slice(0, 8).toUpperCase()}`;
}

const renglones = (lineas: Linea[]) =>
  lineas.map((l) => `• ${nombreLinea(l)} x${l.cantidad} — ${formatoCOP(l.subtotal)}`);

export function mensajePedidoPagado(
  p: Pedido,
  lineas: Linea[],
  codigoPedido: string,
  transaccion: string | null,
): string {
  return [
    `Hola EDMOGA, ya PAGUÉ en línea mi pedido ${codigoPedido}:`,
    ...renglones(lineas),
    `• Pagado: ${formatoCOP(subtotalDe(lineas))} (envío gratis)`,
    transaccion ? `• Transacción Bold: ${transaccion}` : "",
    `• Nombre: ${p.nombre}`,
    `• Celular: ${p.telefono}`,
    `• Ciudad: ${p.ciudad}, ${p.departamento}`,
    `• Dirección: ${p.direccion}`,
    p.notas ? `• Notas: ${p.notas}` : "",
    "¿Me confirman el despacho?",
  ]
    .filter(Boolean)
    .join("\n");
}

export function mensajePedidoTransferencia(p: Pedido, lineas: Linea[], codigoPedido: string): string {
  return [
    `Hola EDMOGA, hice mi pedido ${codigoPedido} por transferencia (llave Bre-B). Te envío el comprobante:`,
    ...renglones(lineas),
    `• Total transferido: ${formatoCOP(subtotalDe(lineas))} (envío gratis)`,
    `• Nombre: ${p.nombre}`,
    `• Celular: ${p.telefono}`,
    `• Ciudad: ${p.ciudad}, ${p.departamento}`,
    `• Dirección: ${p.direccion}`,
    p.notas ? `• Notas: ${p.notas}` : "",
    "¿Me confirman el pago y el despacho?",
  ]
    .filter(Boolean)
    .join("\n");
}

/** `envio`: total del envío (ya multiplicado por el número de paquetes). */
export function mensajePedido(p: Pedido, lineas: Linea[], envio: number, codigoPedido: string): string {
  const subtotal = subtotalDe(lineas);
  const paquetes = lineas.length;
  return [
    `Hola EDMOGA, quiero confirmar mi pedido ${codigoPedido} (pago contra entrega):`,
    ...renglones(lineas),
    `• Envío: ${formatoCOP(envio)}${paquetes > 1 ? ` (${paquetes} paquetes)` : ""}`,
    `• Total a pagar al recibir: ${formatoCOP(subtotal + envio)}`,
    paquetes > 1 ? "• Entiendo que cada producto llega en un paquete aparte y se paga al recibirlo." : "",
    `• Nombre: ${p.nombre}`,
    `• Celular: ${p.telefono}`,
    `• Ciudad: ${p.ciudad}, ${p.departamento}`,
    `• Dirección: ${p.direccion}`,
    p.notas ? `• Notas: ${p.notas}` : "",
    "¿Me confirman el pedido?",
  ]
    .filter(Boolean)
    .join("\n");
}
