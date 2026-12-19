import Link from "next/link";
import type { Producto } from "@/lib/catalogo";
import { formatoCOP } from "@/lib/config";
import { agotado } from "@/lib/existencias";
import { ImagenProducto } from "./ImagenProducto";
import { BotonAgregar, BotonFavorito } from "./Carrito";
import type { ProductoResumen } from "./TiendaProvider";

/** Lo mínimo que necesita la tarjeta (así las listas con filtros no cargan todo el producto). */
export type ProductoTarjeta = ProductoResumen;

export function aTarjeta(p: Producto): ProductoTarjeta {
  return {
    slug: p.slug,
    nombre: p.nombre,
    precio: p.precio,
    categoria: p.categoria,
    imagen: p.imagenes[0],
    ...(p.variantes ? { variantes: p.variantes } : {}),
    ...(agotado(p) ? { agotado: true } : {}),
  };
}

/** Cuadrícula de tarjetas: dos por fila en celular, cuatro en computador. */
export const CUADRICULA = "grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-4";

// Tarjeta foto primero: foto, nombre, precio y un botón para agregar sin salir de la lista.
export function TarjetaProducto({ p, prioridad, conSeccion }: { p: ProductoTarjeta; prioridad?: boolean; conSeccion?: boolean }) {
  return (
    <article className="relative flex h-full flex-col">
      <div className="absolute right-2 top-2 z-10">
        <BotonFavorito slug={p.slug} nombre={p.nombre} flotante />
      </div>
      <Link href={`/producto/${p.slug}`} className="group block flex-1" aria-label={`${p.nombre}, ${formatoCOP(p.precio)}`}>
        <ImagenProducto src={p.imagen} alt={p.nombre} className="aspect-square" insignia={p.agotado ? "Agotado" : undefined} prioridad={prioridad} />
        <div className="mt-3">
          {conSeccion && <p className="text-sm text-muted">{p.categoria}</p>}
          <h3 className="line-clamp-3 font-sans text-base font-bold leading-tight tracking-normal text-ink group-hover:underline sm:text-lg sm:leading-tight">
            {p.nombre}
          </h3>
          <p className="mt-1 font-titulos text-xl font-bold text-primary">{formatoCOP(p.precio)}</p>
        </div>
      </Link>
      {p.variantes && !p.agotado ? (
        <Link href={`/producto/${p.slug}`} className="btn-tarjeta mt-3" aria-label={`Elegir ${p.variantes.etiqueta.toLowerCase()} de ${p.nombre}`}>
          Elegir {p.variantes.etiqueta.toLowerCase()}
        </Link>
      ) : (
        <BotonAgregar slug={p.slug} className="btn-tarjeta mt-3" texto="Agregar" nombre={p.nombre} />
      )}
    </article>
  );
}
