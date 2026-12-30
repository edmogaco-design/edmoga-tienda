// Unidades disponibles en Dropi, por id de producto de Dropi. Consulta manual del 2026-12-19; agotados revisados el 2026-12-29.
// La tienda no puede leerlas sola mientras Dropi rechace DROPI_TOKEN (401): se actualizan aquí.
// Lo que no está en la lista no se ha consultado y se vende normal. Con 0 queda "Agotado".
import type { Producto, Variante } from "./catalogo";

export const EXISTENCIAS: Record<number, number> = {
  2013136: 14, // Boreal
  1834280: 21, // Praia
  // Soporte de celular: verde menta, blanco, negro y rosado
  2357671: 100,
  2357709: 100,
  2357656: 100,
  2357689: 100,
  // Neceser: gris, rosado y verde menta
  2370510: 100,
  2370531: 100,
  2370711: 100,
  2034523: 50, // Mug térmico
  2154899: 100, // Botilito Plivi
  2039871: 120, // Set de cuchillos
  2340912: 300, // Filtros de papel V60 x100
  981415: 0, // Almohada cervical ergonómica de 74 x 48 cm
  2119743: 1270, // Cepillo eléctrico de limpieza con 3 cabezales
  2219496: 400, // Máquina patillera T9 recargable
  2130445: 100, // Pistola de masaje muscular con 4 cabezales
  2220315: 929, // Repetidor de señal wifi de 300 Mbps
  // Sin unidades en Dropi el 2026-12-29: se muestran como Agotado.
  2181739: 0, // Picadora manual de presión
  1672654: 0, // Masajeador facial en V
  2296808: 0, // Protector y organizador de gorras
  1577881: 0, // Centrifugador de verduras
  2103698: 0, // Picatodo eléctrico 1,5 L
  2287087: 0, // Organizador de utensilios 304
  1842535: 0, // Dispensador giratorio de cápsulas
  963016: 0, // Proteína Hyper 2 lb
  963157: 0, // Proteína Hyper 6 lb
  962676: 0, // Proteína ISO 1 lb
  962712: 0, // Proteína ISO 3 lb
  982485: 0, // Proteína Clean 908 g
  2292601: 0, // Proteína Whey Complex 454 g
  2168993: 0, // Medias antideslizantes yoga
  2183004: 0, // Soporte magnético con ventosa
  2237739: 0, // Cargador de pared 6 puertos
  2275606: 0, // Soporte para espejo retrovisor
  2110469: 0, // Dispensador doble de jabón
  834266: 0, // Bebedero comedero 4 en 1 (verde y rosa en 0)
};

/** Unidades del producto (o de la opción elegida). `undefined` = no se ha consultado. */
export function unidadesDe(p: Pick<Producto, "dropiId">, variante?: Variante): number | undefined {
  return EXISTENCIAS[variante?.dropiId ?? p.dropiId];
}

/** Agotado: sin unidades; si tiene opciones, cuando ninguna tiene. */
export function agotado(p: Pick<Producto, "dropiId" | "variantes">): boolean {
  return p.variantes ? p.variantes.opciones.every((v) => unidadesDe(p, v) === 0) : unidadesDe(p) === 0;
}
