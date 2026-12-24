"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import type { Variantes } from "@/lib/catalogo";
import { medir } from "@/lib/medicion";
import { MAX_PRODUCTOS, carritoVisible, limitar, limpiarCarrito, limpiarFavoritos, mismo, type ItemCarrito } from "@/lib/carritoGuardado";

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

function leer(clave: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(clave) ?? "null");
  } catch {
    return null;
  }
}

function guardar(clave: string, valor: unknown) {
  try {
    localStorage.setItem(clave, JSON.stringify(valor));
  } catch {
    /* sin almacenamiento (modo privado): el carrito vive mientras la pestaña esté abierta */
  }
}

export function TiendaProvider({ productos, envioGratis, children }: { productos: ProductoResumen[]; envioGratis: boolean; children: React.ReactNode }) {
  const catalogo = useMemo(() => Object.fromEntries(productos.map((p) => [p.slug, p])), [productos]);
  const [listo, setListo] = useState(false);
  // Lo guardado puede traer productos que esta pestaña no conoce; se conservan pero no se muestran.
  const [guardados, setCarrito] = useState<ItemCarrito[]>([]);
  const [favoritosGuardados, setFavoritos] = useState<string[]>([]);
  const carrito = useMemo(() => carritoVisible(guardados, catalogo), [guardados, catalogo]);
  const favoritos = useMemo(() => favoritosGuardados.filter((s) => catalogo[s]), [favoritosGuardados, catalogo]);
  const [panelAbierto, setPanelAbierto] = useState(false);

  // Carga lo guardado y descarta lo que ya no está a la venta o viene dañado.
  useEffect(() => {
    setCarrito(limpiarCarrito(leer(CLAVE_CARRITO), catalogo));
    setFavoritos(limpiarFavoritos(leer(CLAVE_FAVORITOS), catalogo));
    setListo(true);
  }, [catalogo]);

  useEffect(() => {
    if (listo) guardar(CLAVE_CARRITO, guardados);
  }, [listo, guardados]);
  useEffect(() => {
    if (listo) guardar(CLAVE_FAVORITOS, favoritosGuardados);
  }, [listo, favoritosGuardados]);

  // Otra pestaña cambió el carrito o los favoritos: se sincroniza sin filtrar, para no borrarle
  // un producto publicado después de abrir esta.
  useEffect(() => {
    const alCambiar = (e: StorageEvent) => {
      if (e.key === CLAVE_CARRITO) setCarrito(limpiarCarrito(leer(CLAVE_CARRITO)));
      if (e.key === CLAVE_FAVORITOS) setFavoritos(limpiarFavoritos(leer(CLAVE_FAVORITOS)));
    };
    window.addEventListener("storage", alCambiar);
    return () => window.removeEventListener("storage", alCambiar);
  }, []);

  const agregar = useCallback(
    (slug: string, variante?: string) => {
      if (!catalogo[slug]) return false;
      const existe = guardados.some((i) => mismo(i, slug, variante));
      if (!existe && guardados.length >= MAX_PRODUCTOS) return false;
      setCarrito((actual) =>
        actual.some((i) => mismo(i, slug, variante))
          ? actual.map((i) => (mismo(i, slug, variante) ? { ...i, cantidad: limitar(i.cantidad + 1) } : i))
          : [...actual, { slug, ...(variante ? { variante } : {}), cantidad: 1 }],
      );
      const p = catalogo[slug];
      medir({ tipo: "agregar_carrito", item: { slug, nombre: p.nombre, precio: p.precio } });
      return true;
    },
    [catalogo, guardados],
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
