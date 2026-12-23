// Buscador de productos: busca en el catálogo cargado en el código (sin base de datos).
import { PRODUCTOS, type Producto } from "./catalogo";

export const MAX_BUSQUEDA = 60;

/** Minúsculas y sin tildes: "Café" → "cafe". */
function normalizar(texto: string): string {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}

/** Quita el plural simple para que "cafeteras" encuentre "cafetera". */
function raiz(palabra: string): string {
  if (palabra.length > 4 && palabra.endsWith("es")) return palabra.slice(0, -2);
  if (palabra.length > 4 && palabra.endsWith("s")) return palabra.slice(0, -1);
  return palabra;
}

/** Distancia de edición (letras cambiadas, de más o de menos), cortando al pasar de `max`. */
function distancia(a: string, b: string, max: number): number {
  if (Math.abs(a.length - b.length) > max) return max + 1;
  let previa = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const fila = [i];
    let menor = i;
    for (let j = 1; j <= b.length; j++) {
      fila[j] = Math.min(previa[j] + 1, fila[j - 1] + 1, previa[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      menor = Math.min(menor, fila[j]);
    }
    if (menor > max) return max + 1;
    previa = fila;
  }
  return previa[b.length];
}

/** Errores de escritura que se perdonan: ninguno en palabras cortas, 1 hasta 6 letras, 2 desde 7. */
const tolerancia = (palabra: string) => (palabra.length < 4 ? 0 : palabra.length < 7 ? 1 : 2);

/** La palabra buscada se parece a alguna palabra del texto ("cafetra" ≈ "cafetera"). */
function parecida(palabra: string, texto: string): boolean {
  const max = tolerancia(palabra);
  if (max === 0) return false;
  return texto.split(/[^a-z0-9ñ]+/).some((t) => t.length >= 3 && distancia(palabra, raiz(t), max) <= max);
}

/**
 * Productos a la venta que contienen TODAS las palabras buscadas (en nombre, sección,
 * resumen o beneficios). Perdona errores de escritura. Primero los que coinciden en el nombre.
 */
export function buscarProductos(texto: string, productos: Producto[] = PRODUCTOS): Producto[] {
  const exactos = buscar(texto, productos, false);
  // Solo si lo escrito no aparece tal cual se buscan palabras parecidas: así no se mezclan resultados.
  return exactos.length > 0 ? exactos : buscar(texto, productos, true);
}

function buscar(texto: string, productos: Producto[], perdonar: boolean): Producto[] {
  const palabras = normalizar(texto.slice(0, MAX_BUSQUEDA))
    .split(/[^a-z0-9ñ]+/)
    .filter(Boolean)
    .map(raiz);
  if (palabras.length === 0) return [];

  return productos
    .map((p) => {
      const nombre = normalizar(p.nombre);
      const resto = normalizar([p.categoria, p.resumen, ...p.beneficios].join(" "));
      let puntos = 0;
      for (const palabra of palabras) {
        if (nombre.includes(palabra)) puntos += 2;
        else if (resto.includes(palabra)) puntos += 1;
        else if (perdonar && parecida(palabra, nombre)) puntos += 1;
        else if (perdonar && parecida(palabra, resto)) puntos += 0.5;
        else return null;
      }
      return { p, puntos };
    })
    .filter((x): x is { p: Producto; puntos: number } => x !== null)
    .sort((a, b) => b.puntos - a.puntos)
    .map((x) => x.p);
}
