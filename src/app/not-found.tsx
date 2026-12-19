import type { Metadata } from "next";
import Link from "next/link";
import { Buscador } from "@/components/Buscador";
import { CATEGORIAS, SECCIONES } from "@/lib/catalogo";

export const metadata: Metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <div className="mx-auto max-w-[720px] px-4 py-14 sm:px-6">
      <h1 className="text-[32px] font-extrabold leading-tight text-ink">Esta página ya no está</h1>
      <p className="mt-2 text-base text-body">Puede que el producto haya salido de la tienda. Búscalo por su nombre o entra a una sección.</p>
      <Buscador grande className="mt-6" />
      <ul className="mt-8 flex flex-wrap gap-2">
        {SECCIONES.map((s) => (
          <li key={s}>
            <Link href={`/categoria/${CATEGORIAS[s].slug}`} className="flex min-h-11 items-center rounded-sm border border-border-strong bg-canvas px-4 font-bold text-primary hover:bg-surface-soft">
              {s}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
