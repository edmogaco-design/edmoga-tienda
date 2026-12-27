"use client";

import { useEffect, useState } from "react";
import type { Variantes } from "@/lib/catalogo";
import { ImagenProducto } from "./ImagenProducto";
import { useVariante } from "./Variantes";

// Foto grande y miniaturas debajo para cambiarla. Con una sola foto no muestra miniaturas.
export function GaleriaProducto({ imagenes, alt, variantes }: { imagenes: string[]; alt: string; variantes?: Variantes }) {
  const [actual, setActual] = useState(0);
  const { variante } = useVariante();
  const foto = imagenes.indexOf(variantes?.opciones.find((v) => v.id === variante)?.imagen ?? "");

  // Al elegir un color se muestra su foto, si la tiene.
  useEffect(() => {
    if (foto >= 0) setActual(foto);
  }, [foto]);

  return (
    <div>
      <ImagenProducto src={imagenes[actual]} alt={alt} className="aspect-square" prioridad completa sizes="(min-width: 1024px) 640px, 100vw" />
      {imagenes.length > 1 && (
        <ul className="sin-barra mt-3 flex gap-2 overflow-x-auto" aria-label="Más fotos">
          {imagenes.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => setActual(i)}
                aria-label={`Ver foto ${i + 1} de ${imagenes.length}`}
                aria-current={i === actual}
                className={`block rounded-[16px] border-2 ${i === actual ? "border-primary" : "border-transparent"}`}
              >
                <ImagenProducto src={src} alt="" className="h-16 w-16 bg-white sm:h-20 sm:w-20" sizes="80px" completa />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
