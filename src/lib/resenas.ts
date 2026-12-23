// Opiniones de clientes. Solo servidor.
// Solo opina quien compró: el cliente escribe el código de su pedido (EDM-XXXXXXXX, va en su
// mensaje de WhatsApp) y su celular, y se comprueba en la tabla `pedidos` que ese pedido existe
// y que incluye el producto. Cada opinión queda "pendiente" hasta que el dueño la aprueba en /admin.
// Nunca se inventan opiniones ni se muestran sin aprobar.
import { unstable_cache } from "next/cache";
import { z } from "zod";
import { PRODUCTOS } from "./catalogo";
import { supabaseConfigurado } from "./registro";

export const ETIQUETA_RESENAS = "resenas";
const TIEMPO_MAX_MS = 4000;

const slugs = PRODUCTOS.map((p) => p.slug) as [string, ...string[]];

export const resenaSchema = z.object({
  slug: z.enum(slugs),
  codigo: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^EDM-[A-Z0-9]{8}$/, "Escribe el código de tu pedido, por ejemplo EDM-1A2B3C4D"),
  telefono: z
    .string()
    .transform((t) => t.replace(/\D/g, "").replace(/^57(?=3\d{9}$)/, ""))
    .pipe(z.string().regex(/^3\d{9}$/, "Escribe el celular con el que hiciste el pedido")),
  nombre: z.string().trim().min(2, "Escribe tu nombre").max(40),
  estrellas: z.coerce.number().int().min(1, "Elige de 1 a 5 estrellas").max(5),
  texto: z.string().trim().min(10, "Cuéntanos un poco más (mínimo 10 letras)").max(600),
});
export type DatosResena = z.infer<typeof resenaSchema>;

export type Resena = {
  id: number;
  creado: string;
  slug: string;
  nombre: string;
  ciudad: string;
  estrellas: number;
  texto: string;
};
export type ResenaPendiente = Resena & { codigo: string };

/** "laura marcela gómez" → "Laura G.": se muestra el nombre y la inicial del apellido. */
export function nombrePublico(nombre: string): string {
  const partes = nombre.trim().split(/\s+/).filter(Boolean);
  const may = (s: string) => s.charAt(0).toLocaleUpperCase("es-CO") + s.slice(1).toLocaleLowerCase("es-CO");
  if (partes.length === 0) return "Cliente";
  const primero = may(partes[0]);
  return partes.length > 1 ? `${primero} ${partes[partes.length - 1].charAt(0).toLocaleUpperCase("es-CO")}.` : primero;
}

const sinTildes = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

/** El pedido (texto "Producto x1 + Otro (Rojo) x2") incluye este producto. */
export function compraIncluye(productoPedido: string, nombreProducto: string): boolean {
  return sinTildes(productoPedido).includes(sinTildes(nombreProducto));
}

export function resumenResenas(lista: Pick<Resena, "estrellas">[]): { cantidad: number; promedio: number } {
  if (lista.length === 0) return { cantidad: 0, promedio: 0 };
  const suma = lista.reduce((s, r) => s + r.estrellas, 0);
  return { cantidad: lista.length, promedio: Math.round((suma / lista.length) * 10) / 10 };
}

function supabase(tabla: string) {
  const llave = process.env.SUPABASE_SERVICE_ROLE_KEY!;
  const base = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  return {
    url: `${base}/rest/v1/${tabla}`,
    cabeceras: { apikey: llave, Authorization: `Bearer ${llave}`, "Content-Type": "application/json" },
  };
}

async function pedir<T>(tabla: string, consulta: string, init: RequestInit = {}): Promise<T> {
  const { url, cabeceras } = supabase(tabla);
  const res = await fetch(`${url}?${consulta}`, {
    ...init,
    headers: { ...cabeceras, ...(init.headers as Record<string, string> | undefined) },
    cache: "no-store",
    signal: AbortSignal.timeout(TIEMPO_MAX_MS),
  });
  if (!res.ok) throw new Error(`supabase ${tabla} HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (res.status === 204 ? null : await res.json()) as T;
}

export type ResultadoEnvio = "ok" | "sin_pedido" | "otro_producto" | "repetida";

/** Comprueba la compra y guarda la opinión como pendiente. Lanza si Supabase falla. */
export async function guardarResena(d: DatosResena): Promise<ResultadoEnvio> {
  const producto = PRODUCTOS.find((p) => p.slug === d.slug)!;
  const pedidos = await pedir<{ producto: string; ciudad: string }[]>(
    "pedidos",
    `select=producto,ciudad&codigo=eq.${encodeURIComponent(d.codigo)}&telefono=eq.${d.telefono}&limit=5`,
  );
  if (pedidos.length === 0) return "sin_pedido";
  const compra = pedidos.find((p) => compraIncluye(p.producto, producto.nombre));
  if (!compra) return "otro_producto";

  const { url, cabeceras } = supabase("resenas");
  const res = await fetch(url, {
    method: "POST",
    headers: { ...cabeceras, Prefer: "return=minimal" },
    body: JSON.stringify({
      slug: d.slug,
      codigo: d.codigo,
      nombre: nombrePublico(d.nombre),
      ciudad: compra.ciudad,
      estrellas: d.estrellas,
      texto: d.texto,
      estado: "pendiente",
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(TIEMPO_MAX_MS),
  });
  if (res.status === 409) return "repetida"; // ya opinó sobre este producto con este pedido
  if (!res.ok) throw new Error(`supabase resenas HTTP ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return "ok";
}

const CAMPOS = "id,creado,slug,nombre,ciudad,estrellas,texto";

async function leerAprobadas(): Promise<Resena[]> {
  return pedir<Resena[]>("resenas", `select=${CAMPOS}&estado=eq.aprobada&order=creado.desc&limit=2000`);
}
// En caché; se renueva al instante cuando el dueño aprueba o retira una opinión (revalidateTag).
const aprobadasEnCache = unstable_cache(leerAprobadas, ["resenas-v1"], { tags: [ETIQUETA_RESENAS], revalidate: 3600 });

/** Opiniones aprobadas de un producto, las más nuevas primero. Si Supabase falla, ninguna. */
export async function resenasDe(slug: string): Promise<Resena[]> {
  if (!supabaseConfigurado()) return [];
  try {
    return (await aprobadasEnCache()).filter((r) => r.slug === slug);
  } catch (e) {
    console.error("resenas_no_disponibles", { error: String(e) });
    return [];
  }
}

/** Para /admin: opiniones esperando aprobación. Lanza si Supabase falla. */
export async function resenasPendientes(): Promise<ResenaPendiente[]> {
  return pedir<ResenaPendiente[]>("resenas", `select=${CAMPOS},codigo&estado=eq.pendiente&order=creado.asc&limit=100`);
}

/** Para /admin: aprobar o rechazar una opinión. */
export async function moderarResena(id: number, estado: "aprobada" | "rechazada"): Promise<void> {
  await pedir<null>("resenas", `id=eq.${id}`, {
    method: "PATCH",
    headers: { Prefer: "return=minimal" },
    body: JSON.stringify({ estado, moderado: new Date().toISOString() }),
  });
}
