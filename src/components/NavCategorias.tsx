"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Franja azul con las secciones. En celular se desliza; marca la sección en la que estás. */
export function NavCategorias({ categorias }: { categorias: { href: string; texto: string }[] }) {
  const ruta = usePathname();
  return (
    <nav className="bg-primary" aria-label="Categorías">
      <ul className="sin-barra mx-auto flex max-w-[1280px] overflow-x-auto px-1 sm:px-3 lg:justify-between lg:px-7">
        {categorias.map((e) => (
          <li key={e.href} className="shrink-0">
            <Link
              href={e.href}
              aria-current={ruta === e.href ? "page" : undefined}
              className={`block border-b-2 px-3 pb-2.5 pt-3 text-sm font-medium text-white -outline-offset-4 hover:border-oro lg:text-[15px] ${
                ruta === e.href ? "border-oro" : "border-transparent"
              }`}
            >
              {e.texto}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
