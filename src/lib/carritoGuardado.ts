// Carrito y favoritos guardados en el navegador. Los comparten todas las pestañas de la tienda, y una
// pestaña abierta antes de publicar un producto no lo conoce: nunca debe borrar lo que no reconoce.
import type { Variante, Variantes } from "./catalogo";

/** `variante` falta en carritos guardados antes de existir las opciones: el carrito pide elegirla. */
export type ItemCarrito = { slug: string; variante?: string; cantidad: number };
type ConVariantes = { variantes?: Variantes };
type Catalogo = Record<string, ConVariantes>;

export const MAX_UNIDADES = 10; // igual que en lib/pedido.ts
export const MAX_PRODUCTOS = 10;

export const limitar = (n: number) => Math.max(1, Math.min(MAX_UNIDADES, Math.floor(n) || 1));
export const mismo = (i: ItemCarrito, slug: string, variante?: string) => i.slug === slug && i.variante === variante;

export function varianteDe(p: ConVariantes | undefined, id?: string): Variante | undefined {
  return id ? p?.variantes?.opciones.find((v) => v.id === id) : undefined;
}

/**
 * Carrito guardado sin lo repetido ni lo dañado. Con `catalogo` (al abrir la página, que trae el más
 * reciente) también quita lo que ya no está a la venta. Lo que llega de otra pestaña se lee sin él.
 */
export function limpiarCarrito(dato: unknown, catalogo?: Catalogo): ItemCarrito[] {
  const limpio: ItemCarrito[] = [];
  for (const i of Array.isArray(dato) ? dato : []) {
    if (typeof i?.slug !== "string" || (catalogo && !catalogo[i.slug])) continue;
    const guardada = typeof i.variante === "string" && i.variante ? i.variante : undefined;
    const variante = catalogo ? varianteDe(catalogo[i.slug], guardada)?.id : guardada;
    if (limpio.some((x) => mismo(x, i.slug, variante))) continue;
    limpio.push({ slug: i.slug, ...(variante ? { variante } : {}), cantidad: limitar(Number(i.cantidad)) });
  }
  return limpio.slice(0, MAX_PRODUCTOS);
}

/** Lo que esta pestaña puede mostrar y cobrar. El resto sigue guardado para la pestaña que sí lo conoce. */
export function carritoVisible(carrito: ItemCarrito[], catalogo: Catalogo): ItemCarrito[] {
  return carrito.filter((i) => catalogo[i.slug] && (!i.variante || varianteDe(catalogo[i.slug], i.variante)));
}

/** Favoritos guardados, con la misma regla de `catalogo` que el carrito. */
export function limpiarFavoritos(dato: unknown, catalogo?: Catalogo): string[] {
  const slugs = (Array.isArray(dato) ? dato : []).filter((s): s is string => typeof s === "string");
  return [...new Set(slugs)].filter((s) => !catalogo || catalogo[s]);
}
