// Unidades disponibles en Dropi, por id de producto de Dropi. Consulta manual del 2026-12-19.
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
  981415: 300, // Almohada cervical ergonómica de 74 x 48 cm
  2119743: 1270, // Cepillo eléctrico de limpieza con 3 cabezales
  2219496: 400, // Máquina patillera T9 recargable
  2130445: 100, // Pistola de masaje muscular con 4 cabezales
  2220315: 929, // Repetidor de señal wifi de 300 Mbps
};

/** Unidades del producto (o de la opción elegida). `undefined` = no se ha consultado. */
export function unidadesDe(p: Pick<Producto, "dropiId">, variante?: Variante): number | undefined {
  return EXISTENCIAS[variante?.dropiId ?? p.dropiId];
}

/** Agotado: sin unidades; si tiene opciones, cuando ninguna tiene. */
export function agotado(p: Pick<Producto, "dropiId" | "variantes">): boolean {
  return p.variantes ? p.variantes.opciones.every((v) => unidadesDe(p, v) === 0) : unidadesDe(p) === 0;
}
