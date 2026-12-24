// Medición de visitas y compras para anuncios (Meta Pixel y Google Analytics 4). Solo navegador.
// Los identificadores viven en variables de entorno públicas; sin ellas no se carga nada y estas
// funciones no hacen nada. Nunca se envían datos personales (nombre, celular, dirección).

export const META_PIXEL_ID = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").replace(/\D/g, "");
export const GA4_ID = (process.env.NEXT_PUBLIC_GA4_ID ?? "").replace(/[^A-Z0-9-]/gi, "");

export type ItemMedido = { slug: string; nombre: string; precio: number; cantidad?: number };

type Evento =
  | { tipo: "ver_producto"; item: ItemMedido }
  | { tipo: "agregar_carrito"; item: ItemMedido }
  | { tipo: "iniciar_pedido"; items: ItemMedido[]; valor: number }
  // Pedido contra entrega o por transferencia enviado a WhatsApp: todavía no es venta.
  | { tipo: "pedido_whatsapp"; items: ItemMedido[]; valor: number; codigo: string }
  // Pago aprobado por Bold: venta real.
  | { tipo: "compra"; valor: number; orden: string };

type Ventana = Window & {
  fbq?: (...args: unknown[]) => void;
  gtag?: (...args: unknown[]) => void;
};

const metaItems = (items: ItemMedido[]) => ({
  content_ids: items.map((i) => i.slug),
  contents: items.map((i) => ({ id: i.slug, quantity: i.cantidad ?? 1, item_price: i.precio })),
  content_type: "product",
  num_items: items.reduce((n, i) => n + (i.cantidad ?? 1), 0),
});

const gaItems = (items: ItemMedido[]) =>
  items.map((i) => ({ item_id: i.slug, item_name: i.nombre, price: i.precio, quantity: i.cantidad ?? 1 }));

/** Registra un evento en Meta y Google. Nunca lanza: medir no debe romper la compra. */
export function medir(e: Evento): void {
  if (typeof window === "undefined") return;
  const w = window as Ventana;
  try {
    const moneda = { currency: "COP" };
    switch (e.tipo) {
      case "ver_producto":
        w.fbq?.("track", "ViewContent", { ...metaItems([e.item]), value: e.item.precio, ...moneda });
        w.gtag?.("event", "view_item", { ...moneda, value: e.item.precio, items: gaItems([e.item]) });
        break;
      case "agregar_carrito":
        w.fbq?.("track", "AddToCart", { ...metaItems([e.item]), value: e.item.precio, ...moneda });
        w.gtag?.("event", "add_to_cart", { ...moneda, value: e.item.precio, items: gaItems([e.item]) });
        break;
      case "iniciar_pedido":
        w.fbq?.("track", "InitiateCheckout", { ...metaItems(e.items), value: e.valor, ...moneda });
        w.gtag?.("event", "begin_checkout", { ...moneda, value: e.valor, items: gaItems(e.items) });
        break;
      case "pedido_whatsapp":
        w.fbq?.("track", "Lead", { ...metaItems(e.items), value: e.valor, ...moneda }, { eventID: e.codigo });
        w.gtag?.("event", "generate_lead", { ...moneda, value: e.valor, transaction_id: e.codigo, items: gaItems(e.items) });
        break;
      case "compra":
        w.fbq?.("track", "Purchase", { value: e.valor, ...moneda }, { eventID: e.orden });
        w.gtag?.("event", "purchase", { ...moneda, value: e.valor, transaction_id: e.orden });
        break;
    }
  } catch {
    /* un bloqueador de anuncios o un script caído no afecta la tienda */
  }
}
