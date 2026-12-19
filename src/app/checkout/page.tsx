import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { obtenerProducto } from "@/lib/catalogo";
import { boldConfigurado } from "@/lib/bold";
import { datosTransferencia } from "@/lib/config";
import { FormularioPedido } from "./FormularioPedido";

export const metadata: Metadata = { title: "Finalizar pedido", robots: { index: false } };

type Props = { searchParams: Promise<{ producto?: string; variante?: string }> };

// Con ?producto=slug es una compra directa de ese producto; sin él, se pide lo que hay en el carrito.
export default async function Checkout({ searchParams }: Props) {
  const { producto, variante } = await searchParams;
  const directo = producto ? obtenerProducto(producto) : undefined;
  if (producto && !directo) notFound();
  // Falta elegir color o talla (o el enlace trae una opción que no existe): se elige en la ficha.
  if (directo?.variantes && !directo.variantes.opciones.some((v) => v.id === variante)) redirect(`/producto/${directo.slug}`);
  const pagoEnLinea = boldConfigurado();
  const transferencia = datosTransferencia() !== null;
  const pagoAnticipado = pagoEnLinea || transferencia;

  return (
    <div className="pagina-checkout mx-auto max-w-[1080px] px-4 pb-16 pt-6 sm:px-6">
      <Link
        href={directo ? `/producto/${directo.slug}` : "/#productos"}
        className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-strong text-ink"
        aria-label={directo ? "Volver al producto" : "Seguir comprando"}
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
      <h1 className="mt-3 text-[28px] font-bold leading-tight text-ink">Finalizar pedido</h1>
      <p className="mt-1 max-w-2xl text-base text-muted">
        {pagoAnticipado
          ? "Paga contra entrega o por adelantado (envío gratis). Una persona de EDMOGA confirma tu pedido por WhatsApp."
          : "Llena tus datos y te abrimos WhatsApp con el pedido listo. Te confirmamos el envío y pagas al recibir."}
      </p>
      <FormularioPedido
        directo={directo?.slug}
        varianteDirecta={directo?.variantes ? variante : undefined}
        pagoEnLinea={pagoEnLinea}
        transferencia={transferencia}
      />
    </div>
  );
}
