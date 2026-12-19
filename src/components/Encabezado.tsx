import Link from "next/link";
import { CATEGORIAS, SECCIONES } from "@/lib/catalogo";
import { envioGratisActivo } from "@/lib/pagos";
import { Logo } from "./Logo";
import { Buscador, Lupa } from "./Buscador";
import { AccionesEncabezado } from "./Carrito";
import { NavCategorias } from "./NavCategorias";

const categorias = SECCIONES.map((s) => ({ href: `/categoria/${CATEGORIAS[s].slug}`, texto: s }));

// Dos filas: logo, buscador y carrito arriba; las secciones abajo, con espacio para todas.
export function Encabezado() {
  return (
    <>
      <p className="bg-oro-suave px-4 py-2 text-center text-[13px] font-bold leading-tight text-primary sm:text-sm">
        {envioGratisActivo() ? "Paga al recibir, o paga en línea y el envío es gratis" : "Paga al recibir, en toda Colombia"}
      </p>
      <header className="sticky top-0 z-30 bg-canvas">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 md:gap-8 lg:h-[72px] lg:px-10">
          <Link href="/" aria-label="EDMOGA, inicio" className="shrink-0">
            <span className="sm:hidden">
              <Logo alto={34} />
            </span>
            <span className="hidden sm:inline">
              <Logo alto={42} />
            </span>
          </Link>
          <Buscador className="hidden max-w-xl flex-1 md:flex" />
          <div className="flex items-center gap-1">
            <Link
              href="/buscar"
              aria-label="Buscar productos"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-surface-soft md:hidden"
            >
              <Lupa />
            </Link>
            <AccionesEncabezado />
          </div>
        </div>
        <NavCategorias categorias={categorias} />
      </header>
    </>
  );
}
