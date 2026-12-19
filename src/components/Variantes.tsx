"use client";

import Link from "next/link";
import { createContext, useContext, useId, useMemo, useState } from "react";
import type { Variantes } from "@/lib/catalogo";
import { useTienda } from "./TiendaProvider";

// La ficha muestra el selector y los botones de compra dos veces (tarjeta en computador, barra en
// celular): todos comparten la opción elegida por este contexto.
type Seleccion = {
  variante?: string;
  elegir: (id: string) => void;
  /** El cliente intentó comprar sin elegir. */
  falta: boolean;
  pedirEleccion: () => void;
};
const Contexto = createContext<Seleccion>({ elegir: () => {}, falta: false, pedirEleccion: () => {} });
export const useVariante = () => useContext(Contexto);

export function ProveedorVariante({ children }: { children: React.ReactNode }) {
  const [variante, setVariante] = useState<string>();
  const [falta, setFalta] = useState(false);
  const valor = useMemo<Seleccion>(
    () => ({
      variante,
      falta,
      elegir: (id) => {
        setVariante(id);
        setFalta(false);
      },
      pedirEleccion: () => {
        setFalta(true);
        // En celular el selector puede estar fuera de la pantalla: se lleva al que esté visible.
        const visible = [...document.querySelectorAll<HTMLElement>("[data-variantes]")].find((e) => e.offsetParent);
        visible?.scrollIntoView({ behavior: "smooth", block: "center" });
      },
    }),
    [variante, falta],
  );
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function SelectorVariante({ variantes, agotadas }: { variantes: Variantes; agotadas: string[] }) {
  const { variante, elegir, falta } = useVariante();
  const grupo = useId();
  const etiqueta = variantes.etiqueta.toLowerCase();
  return (
    <fieldset data-variantes>
      <legend className="text-base font-bold text-ink">Elige {etiqueta}</legend>
      <div className="mt-2 flex flex-wrap gap-2">
        {variantes.opciones.map((o) => {
          const sinUnidades = agotadas.includes(o.id);
          return (
            <label
              key={o.id}
              className={`flex min-h-11 items-center rounded-sm border px-3.5 text-sm font-medium focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2 ${
                variante === o.id ? "border-primary bg-primary text-white" : "border-border-strong bg-canvas text-ink"
              } ${sinUnidades ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
            >
              <input
                type="radio"
                name={grupo}
                value={o.id}
                checked={variante === o.id}
                disabled={sinUnidades}
                onChange={() => elegir(o.id)}
                className="sr-only"
              />
              {o.nombre}
              {sinUnidades && " (agotado)"}
            </label>
          );
        })}
      </div>
      {variantes.opciones.some((o) => !o.dropiId) && (
        <p className="mt-2 text-sm text-muted">Confirmamos que haya de tu {etiqueta} por WhatsApp antes de despachar.</p>
      )}
      {falta && (
        <p role="alert" className="mt-2 text-sm text-error">
          Elige {etiqueta} para continuar.
        </p>
      )}
    </fieldset>
  );
}

/** Enlace "Comprar ahora": va directo al checkout con la opción elegida. */
export function BotonComprar({ slug, className }: { slug: string; className: string }) {
  const { catalogo } = useTienda();
  const { variante, pedirEleccion } = useVariante();
  const p = catalogo[slug];
  if (!p || p.agotado) return null;
  if (p.variantes && !variante) {
    return (
      <button type="button" onClick={pedirEleccion} className={className}>
        Comprar ahora
      </button>
    );
  }
  return (
    <Link href={`/checkout?producto=${slug}${variante ? `&variante=${variante}` : ""}`} className={className}>
      Comprar ahora
    </Link>
  );
}
