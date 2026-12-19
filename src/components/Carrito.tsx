"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatoCOP } from "@/lib/config";
import { ImagenProducto } from "./ImagenProducto";
import { varianteDe } from "@/lib/carritoGuardado";
import { useTienda } from "./TiendaProvider";
import { useVariante } from "./Variantes";

/** − cantidad +, compartido por el panel del carrito y el resumen del checkout. */
export function SelectorCantidad({ cantidad, alCambiar, nombre }: { cantidad: number; alCambiar: (n: number) => void; nombre: string }) {
  const boton = "flex h-11 w-11 items-center justify-center rounded-full border border-border-strong text-lg text-ink disabled:opacity-30";
  return (
    <div className="flex items-center gap-2">
      <button type="button" className={boton} onClick={() => alCambiar(cantidad - 1)} disabled={cantidad <= 1} aria-label={`Quitar una unidad de ${nombre}`}>
        −
      </button>
      <span className="w-6 text-center text-base text-ink" aria-live="polite">
        {cantidad}
      </span>
      <button type="button" className={boton} onClick={() => alCambiar(cantidad + 1)} disabled={cantidad >= 10} aria-label={`Agregar una unidad de ${nombre}`}>
        +
      </button>
    </div>
  );
}

/** Iconos del encabezado: favoritos y carrito, con su contador. */
export function AccionesEncabezado() {
  const { listo, unidades, favoritos, abrirPanel } = useTienda();
  const globo = "absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-oro px-1 text-xs font-bold text-primary";
  const icono = "relative flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-soft";
  return (
    <div className="flex items-center gap-1">
      <Link href="/favoritos" className={icono} aria-label={`Favoritos${listo && favoritos.length ? `, ${favoritos.length}` : ""}`}>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" strokeLinejoin="round" />
        </svg>
        {listo && favoritos.length > 0 && <span className={globo}>{favoritos.length}</span>}
      </Link>
      <button type="button" onClick={abrirPanel} className={icono} aria-label={`Abrir carrito${listo && unidades ? `, ${unidades} productos` : ""}`}>
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M3 4h2.2l2.3 11h10.2l2-8H6.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="9" cy="19.5" r="1.4" />
          <circle cx="16.5" cy="19.5" r="1.4" />
        </svg>
        {listo && unidades > 0 && <span className={globo}>{unidades}</span>}
      </button>
    </div>
  );
}

/**
 * Panel lateral del carrito. Se cierra con Esc, con la X o tocando fuera.
 * Es un <dialog>: el navegador encierra el foco y lo devuelve al cerrar.
 */
export function PanelCarrito() {
  const { catalogo, carrito, subtotal, panelAbierto, cerrarPanel, cambiarCantidad, quitar, envioGratis } = useTienda();
  const dialogo = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (panelAbierto && !d.open) d.showModal();
    if (!panelAbierto && d.open) d.close();
  }, [panelAbierto]);

  return (
    <dialog
      ref={dialogo}
      onClose={cerrarPanel}
      onClick={(e) => e.target === e.currentTarget && cerrarPanel()}
      aria-label="Carrito de compras"
      className="panel-carrito"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-hairline px-5 py-3">
          <h2 className="text-xl font-bold text-ink">Tu carrito</h2>
          <button type="button" onClick={cerrarPanel} aria-label="Cerrar carrito" className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-surface-soft">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {carrito.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="text-base text-body">Tu carrito está vacío.</p>
            <Link href="/#productos" onClick={cerrarPanel} className="btn-primary">
              Ver productos
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-hairline overflow-y-auto overscroll-contain px-5">
              {carrito.map((item) => {
                const p = catalogo[item.slug];
                if (!p) return null;
                const v = varianteDe(p, item.variante);
                return (
                  <li key={`${item.slug}|${item.variante ?? ""}`} className="flex gap-4 py-4">
                    <Link href={`/producto/${p.slug}`} onClick={cerrarPanel} className="shrink-0">
                      <ImagenProducto src={v?.imagen ?? p.imagen} alt={p.nombre} className="h-20 w-20" sizes="80px" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold leading-tight text-ink">{p.nombre}</p>
                      {v && <p className="mt-0.5 text-sm text-body">{v.nombre}</p>}
                      {p.variantes && !v && (
                        <Link href={`/producto/${p.slug}`} onClick={cerrarPanel} className="mt-0.5 block text-sm font-medium text-error underline">
                          Falta elegir {p.variantes.etiqueta.toLowerCase()}
                        </Link>
                      )}
                      <p className="mt-1 font-titulos text-base font-bold text-primary">
                        {formatoCOP(p.precio * item.cantidad)}
                        {item.cantidad > 1 && <span className="text-sm font-normal text-muted"> ({formatoCOP(p.precio)} c/u)</span>}
                      </p>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <SelectorCantidad cantidad={item.cantidad} alCambiar={(n) => cambiarCantidad(p.slug, item.variante, n)} nombre={p.nombre} />
                        <button type="button" onClick={() => quitar(p.slug, item.variante)} aria-label={`Quitar ${p.nombre} del carrito`} className="min-h-11 px-1 text-sm font-medium text-muted underline hover:text-error">
                          Quitar
                        </button>
                      </div>
                    </div>

                  </li>
                );
              })}
            </ul>
            <div className="border-t border-hairline px-5 pb-4 pt-4">
              <div className="flex items-baseline justify-between">
                <span className="text-base text-body">Subtotal</span>
                <span className="font-titulos text-2xl font-extrabold text-primary">{formatoCOP(subtotal)}</span>
              </div>
              <p className="mt-1 text-sm text-body">
                {envioGratis ? "Envío gratis si pagas en línea. Contra entrega, depende de tu ciudad." : "El envío se calcula al finalizar, según tu ciudad."}
              </p>
              <Link href="/checkout" onClick={cerrarPanel} className="btn-primary mt-4 w-full">
                Finalizar pedido
              </Link>
              <button type="button" onClick={cerrarPanel} className="mt-1 min-h-11 w-full text-base font-bold text-primary underline underline-offset-4">
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}

/** Botón "Agregar al carrito": suma el producto y abre el panel. */
export function BotonAgregar({ slug, className = "btn-primary", texto = "Agregar al carrito", nombre }: { slug: string; className?: string; texto?: string; nombre?: string }) {
  const { catalogo, agregar, quitar, abrirPanel } = useTienda();
  const { variante, pedirEleccion } = useVariante();
  const p = catalogo[slug];
  if (p?.agotado) {
    return (
      <button type="button" disabled className={className}>
        Agotado
      </button>
    );
  }
  return (
    <button
      type="button"
      className={className}
      aria-label={nombre && `Agregar ${nombre} al carrito`}
      onClick={() => {
        if (p?.variantes && !variante) return pedirEleccion();
        // Ya eligió: sale el renglón de un carrito viejo que no tenía opción.
        if (variante) quitar(slug);
        if (!agregar(slug, variante)) alert("Tu carrito ya tiene 10 productos distintos. Finaliza ese pedido o quita alguno.");
        abrirPanel();
      }}
    >
      {texto}
    </button>
  );
}

/** Corazón de favoritos. `flotante`: redondo y blanco, para ir sobre la foto de la tarjeta. */
export function BotonFavorito({ slug, nombre, flotante }: { slug: string; nombre: string; flotante?: boolean }) {
  const { listo, favoritos, alternarFavorito } = useTienda();
  const activo = listo && favoritos.includes(slug);
  return (
    <button
      type="button"
      onClick={() => alternarFavorito(slug)}
      aria-pressed={activo}
      aria-label={activo ? `Quitar ${nombre} de favoritos` : `Guardar ${nombre} en favoritos`}
      className={
        flotante
          ? "flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-primary shadow-card transition-transform hover:scale-110"
          : "btn-secondary gap-2"
      }
    >
      <svg viewBox="0 0 24 24" className={`h-5 w-5 ${activo ? "text-error" : ""}`} fill={activo ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" strokeLinejoin="round" />
      </svg>
      {!flotante && (activo ? "Guardado" : "Guardar")}
    </button>
  );
}
