"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import type { Variante, Variantes } from "@/lib/catalogo";

/** Lo que el navegador necesita saber de cada producto. Los precios llegan del servidor. */
export type ProductoResumen = {
  slug: string;
  nombre: string;
  precio: number;
  categoria: string;
  imagen?: string;
  variantes?: Variantes;
  agotado?: boolean;
};
/** `variante` falta en carritos guardados antes de existir las opciones: el carrito pide elegirla. */
export type ItemCarrito = { slug: string; variante?: string; cantidad: number };

export function varianteDe(p: ProductoResumen | undefined, id?: string): Variante | undefined {
  return id ? p?.variantes?.opciones.find((v) => v.id === id) : undefined;
}
const mismo = (i: ItemCarrito, slug: string, variante?: string) => i.slug === slug && i.variante === variante;

const MAX_UNIDADES = 10; // igual que en lib/pedido.ts
const MAX_PRODUCTOS = 10;
const CLAVE_CARRITO = "edmoga-carrito";
const CLAVE_FAVORITOS = "edmoga-favoritos";

type Tienda = {
  catalogo: Record<string, ProductoResumen>;
  /** Hay pago por adelantado con envío gratis. */
  envioGratis: boolean;
  /** false hasta leer lo guardado en este navegador. */
  listo: boolean;
  carrito: ItemCarrito[];
  unidades: number;
  subtotal: number;
  favoritos: string[];
  panelAbierto: boolean;
  abrirPanel: () => void;
  cerrarPanel: () => void;
  /** Suma al carrito. false si ya no caben más productos distintos. */
  agregar: (slug: string, variante?: string) => boolean;
  cambiarCantidad: (slug: string, variante: string | undefined, cantidad: number) => void;
  quitar: (slug: string, variante?: string) => void;
  vaciar: () => void;
  alternarFavorito: (slug: string) => void;
};

const Contexto = createContext<Tienda | null>(null);

export function useTienda(): Tienda {
  const t = useContext(Contexto);
  if (!t) throw new Error("useTienda se usa dentro de <TiendaProvider>");
  return t;
}

function leer<T>(clave: string, porDefecto: T): T {
  try {
    const v = localStorage.getItem(clave);
    return v ? (JSON.parse(v) as T) : porDefecto;
  } catch {
    return porDefecto;
  }
}

function guardar(clave: string, valor: unknown) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin almacenamiento (modo privado): el carrito vive mientras la pestaña esté abierta */
  }
}

const limitar = (n: number) => Math.max(1, Math.min(MAX_UNIDADES, Math.floor(n) || 1));

/** Carrito guardado, sin lo que ya no está a la venta, lo repetido ni lo dañado. */
function leerCarrito(catalogo: Record<string, ProductoResumen>): ItemCarrito[] {
  const c = leer<unknown>(CLAVE_CARRITO, []);
  const limpio: ItemCarrito[] = [];
  for (const i of Array.isArray(c) ? c : []) {
    const p = typeof i?.slug === "string" ? catalogo[i.slug] : undefined;
    if (!p) continue;
    const variante = varianteDe(p, i.variante)?.id;
    if (limpio.some((x) => mismo(x, p.slug, variante))) continue;
    limpio.push({ slug: p.slug, ...(variante ? { variante } : {}), cantidad: limitar(Number(i.cantidad)) });
  }
  return limpio.slice(0, MAX_PRODUCTOS);
}

export function TiendaProvider({ productos, envioGratis, children }: { productos: ProductoResumen[]; envioGratis: boolean; children: React.ReactNode }) {
  const catalogo = useMemo(() => Object.fromEntries(productos.map((p) => [p.slug, p])), [productos]);
  const [listo, setListo] = useState(false);
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [favoritos, setFavoritos] = useState<string[]>([]);
  const [panelAbierto, setPanelAbierto] = useState(false);

  // Carga lo guardado y descarta lo que ya no está a la venta o viene dañado.
  useEffect(() => {
    const f = leer<unknown>(CLAVE_FAVORITOS, []);
    setCarrito(leerCarrito(catalogo));
    setFavoritos([...new Set((Array.isArray(f) ? f : []).filter((s): s is string => typeof s === "string" && Boolean(catalogo[s])))]);
    setListo(true);
  }, [catalogo]);

  useEffect(() => {
    if (listo) guardar(CLAVE_CARRITO, carrito);
  }, [listo, carrito]);
  useEffect(() => {
    if (listo) guardar(CLAVE_FAVORITOS, favoritos);
  }, [listo, favoritos]);

  // Otra pestaña cambió el carrito o los favoritos: se sincroniza.
  useEffect(() => {
    const alCambiar = (e: StorageEvent) => {
      if (e.key === CLAVE_CARRITO) setCarrito(leerCarrito(catalogo));
      if (e.key === CLAVE_FAVORITOS) setFavoritos(leer<string[]>(CLAVE_FAVORITOS, []).filter((s) => catalogo[s]));
    };
    window.addEventListener("storage", alCambiar);
    return () => window.removeEventListener("storage", alCambiar);
  }, [catalogo]);

  const agregar = useCallback(
    (slug: string, variante?: string) => {
      if (!catalogo[slug]) return false;
      const existe = carrito.some((i) => mismo(i, slug, variante));
      if (!existe && carrito.length >= MAX_PRODUCTOS) return false;
      setCarrito((actual) =>
        actual.some((i) => mismo(i, slug, variante))
          ? actual.map((i) => (mismo(i, slug, variante) ? { ...i, cantidad: limitar(i.cantidad + 1) } : i))
          : [...actual, { slug, ...(variante ? { variante } : {}), cantidad: 1 }],
      );
      return true;
    },
    [catalogo, carrito],
  );
  const cambiarCantidad = useCallback((slug: string, variante: string | undefined, cantidad: number) => {
    setCarrito((actual) => actual.map((i) => (mismo(i, slug, variante) ? { ...i, cantidad: limitar(cantidad) } : i)));
  }, []);
  const quitar = useCallback(
    (slug: string, variante?: string) => setCarrito((actual) => actual.filter((i) => !mismo(i, slug, variante))),
    [],
  );
  const vaciar = useCallback(() => setCarrito([]), []);
  const alternarFavorito = useCallback((slug: string) => {
    setFavoritos((actual) => (actual.includes(slug) ? actual.filter((s) => s !== slug) : [...actual, slug]));
  }, []);
  const abrirPanel = useCallback(() => setPanelAbierto(true), []);
  const cerrarPanel = useCallback(() => setPanelAbierto(false), []);

  const valor = useMemo<Tienda>(
    () => ({
      catalogo,
      envioGratis,
      listo,
      carrito,
      unidades: carrito.reduce((n, i) => n + i.cantidad, 0),
      subtotal: carrito.reduce((suma, i) => suma + (catalogo[i.slug]?.precio ?? 0) * i.cantidad, 0),
      favoritos,
      panelAbierto,
      abrirPanel,
      cerrarPanel,
      agregar,
      cambiarCantidad,
      quitar,
      vaciar,
      alternarFavorito,
    }),
    [catalogo, envioGratis, listo, carrito, favoritos, panelAbierto, abrirPanel, cerrarPanel, agregar, cambiarCantidad, quitar, vaciar, alternarFavorito],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}
