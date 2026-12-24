"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { pedidoSchema } from "@/lib/pedido";
import { ciudadesDe } from "@/lib/ciudades";
import { formatoCOP } from "@/lib/config";
import { DEPARTAMENTOS, type Departamento } from "@/lib/departamentos";
import { costoEnvioPedido } from "@/lib/envios";
import { BotonBold, type ParametrosBold } from "@/components/BotonBold";
import { ImagenProducto } from "@/components/ImagenProducto";
import { SelectorCantidad } from "@/components/Carrito";
import { varianteDe } from "@/lib/carritoGuardado";
import { useTienda } from "@/components/TiendaProvider";
import { medir } from "@/lib/medicion";

type Props = {
  /** Compra directa de un producto ("Comprar ahora"). Sin esto, se pide lo que hay en el carrito. */
  directo?: string;
  varianteDirecta?: string;
  pagoEnLinea: boolean;
  transferencia: boolean;
};
type Metodo = "contraentrega" | "bold" | "transferencia";
type PagoTransferencia = { codigo: string; llave: string; titular: string | null; total: number; whatsapp: string };

const OPCIONES_PAGO = [
  ["contraentrega", "Pago contra entrega", "Pagas en efectivo al recibir. El envío depende de tu ciudad."],
  ["bold", "Pagar en línea", "Tarjeta, PSE, Nequi y más. Pago seguro procesado por Bold."],
  ["transferencia", "Transferencia con llave Bre-B", "Transfieres desde tu banco o billetera y nos mandas el comprobante por WhatsApp."],
] as const;
type Errores = Partial<Record<string, string[]>>;

const campos = [
  { name: "nombre", label: "Nombre completo", type: "text", autoComplete: "name", ancho: "" },
  { name: "telefono", label: "Celular (WhatsApp)", type: "tel", autoComplete: "tel-national", inputMode: "numeric" as const, ancho: "" },
  { name: "direccion", label: "Dirección completa (barrio, casa/apto)", type: "text", autoComplete: "street-address", ancho: "sm:col-span-2" },
];

function Error({ campo, texto }: { campo: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={`error-${campo}`} className="mt-1.5 text-sm text-error">
      {texto}
    </p>
  );
}

export function FormularioPedido({ directo, varianteDirecta, pagoEnLinea, transferencia }: Props) {
  const tienda = useTienda();
  const [cantidadDirecta, setCantidadDirecta] = useState(1);
  const [metodo, setMetodo] = useState<Metodo>("contraentrega");
  const [departamento, setDepartamento] = useState<Departamento | "">("");
  const [ciudad, setCiudad] = useState("");
  const [bold, setBold] = useState<ParametrosBold | null>(null);
  const [pagoTransf, setPagoTransf] = useState<PagoTransferencia | null>(null);
  const [copiado, setCopiado] = useState(false);
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  /** Pedido registrado: enlace de WhatsApp, por si no se abre solo. */
  const [hecho, setHecho] = useState("");
  const formulario = useRef<HTMLFormElement>(null);
  const enfocarError = useRef(false);
  // Mismo id mientras los datos no cambien: un doble clic o reintento no duplica el pedido.
  const idSolicitud = useRef<string | null>(null);

  function mostrarErrores(e: Errores) {
    enfocarError.current = true;
    setErrores(e);
  }
  // Al fallar el envío, el foco va al primer campo con error (no mientras el cliente los corrige).
  useEffect(() => {
    if (!enfocarError.current) return;
    enfocarError.current = false;
    formulario.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [errores]);

  const items = directo ? [{ slug: directo, variante: varianteDirecta, cantidad: cantidadDirecta }] : tienda.carrito;
  const lineas = items.flatMap((i) => {
    const p = tienda.catalogo[i.slug];
    return p ? [{ ...p, variante: varianteDe(p, i.variante), cantidad: i.cantidad }] : [];
  });

  const medidos = lineas.map((l) => ({ slug: l.slug, nombre: l.nombre, precio: l.precio, cantidad: l.cantidad }));
  const valorProductos = lineas.reduce((s, l) => s + l.precio * l.cantidad, 0);

  // Inicio del pedido: una vez, cuando ya se sabe qué lleva (el carrito se lee del navegador).
  const inicioMedido = useRef(false);
  const paraMedir = useRef({ medidos, valorProductos });
  paraMedir.current = { medidos, valorProductos };
  const hayLineas = medidos.length > 0;
  useEffect(() => {
    if (inicioMedido.current || !hayLineas) return;
    const t = setTimeout(() => {
      inicioMedido.current = true;
      const { medidos: items, valorProductos: valor } = paraMedir.current;
      medir({ tipo: "iniciar_pedido", items, valor });
    }, 1500);
    return () => clearTimeout(t);
  }, [hayLineas]);

  const ciudades = departamento ? ciudadesDe(departamento) : [];

  /** La ciudad anterior no sirve en otro departamento. Si solo hay una (Bogotá), queda elegida. */
  function cambiarDepartamento(nuevo: Departamento) {
    const lista = ciudadesDe(nuevo);
    setDepartamento(nuevo);
    setCiudad(lista.length === 1 ? lista[0].nombre : "");
    setErrores((actual) => ({ ...actual, ciudad: undefined }));
  }

  // Cambió el pedido: nueva solicitud y el botón de Bold anterior ya no sirve.
  function reiniciar() {
    idSolicitud.current = null;
    setBold(null);
    setPagoTransf(null);
  }
  function cambiarCantidad(slug: string, variante: string | undefined, n: number) {
    if (directo) setCantidadDirecta(Math.max(1, Math.min(10, n)));
    else tienda.cambiarCantidad(slug, variante, n);
    reiniciar();
  }

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    setMensaje("");
    idSolicitud.current ??= crypto.randomUUID();
    const fd = new FormData(e.currentTarget);
    const datos = {
      idSolicitud: idSolicitud.current,
      items: lineas.map((l) => ({ producto: l.slug, variante: l.variante?.id, cantidad: l.cantidad })),
      nombre: fd.get("nombre"),
      telefono: String(fd.get("telefono") ?? "").replace(/\D/g, ""),
      departamento: fd.get("departamento"),
      ciudad, // del estado: un campo deshabilitado no viaja en el formulario
      direccion: fd.get("direccion"),
      notas: fd.get("notas") || undefined,
      metodo: metodo === "transferencia" ? "transferencia" : "contraentrega",
      autorizaDatos: fd.get("autorizaDatos") === "on",
    };

    const local = pedidoSchema.safeParse(datos);
    if (!local.success) {
      const e: Errores = local.error.flatten().fieldErrors;
      mostrarErrores(e);
      setMensaje(e.items ? e.items[0] : "Revisa los campos marcados en rojo.");
      return;
    }
    setErrores({});
    setEnviando(true);

    if (metodo === "bold") {
      try {
        const res = await fetch("/api/pago/iniciar", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(local.data),
        });
        const json = await res.json();
        if (!res.ok) {
          mostrarErrores(json.campos ?? {});
          setMensaje(json.error ?? "No pudimos preparar el pago.");
          return;
        }
        // Los datos de entrega se guardan solo en este navegador para confirmar al volver de Bold.
        try {
          sessionStorage.setItem(`edmoga-pago-${json.orden}`, JSON.stringify(local.data));
          // Si el pago sale bien y venía del carrito, el carrito se vacía al volver.
          if (!directo) sessionStorage.setItem(`edmoga-pago-${json.orden}-carrito`, "1");
        } catch {
          /* sin almacenamiento: el asesor completa por WhatsApp */
        }
        setBold(json);
        setMensaje(`Pedido ${json.codigo} listo. Paga con el botón de Bold para terminar.`);
      } catch {
        setMensaje("Error de conexión. Intenta de nuevo.");
      } finally {
        setEnviando(false);
      }
      return;
    }

    try {
      const res = await fetch("/api/pedido", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(local.data),
      });
      const json = await res.json();
      if (!res.ok) {
        mostrarErrores(json.campos ?? {});
        setMensaje(json.error ?? "No pudimos procesar tu pedido.");
        return;
      }
      medir({ tipo: "pedido_whatsapp", items: medidos, valor: valorProductos, codigo: json.codigo });
      if (json.transferencia) {
        setPagoTransf({ codigo: json.codigo, whatsapp: json.whatsapp, ...json.transferencia });
        setMensaje(`Pedido ${json.codigo} registrado. Transfiere y envíanos el comprobante para despacharlo.`);
        return;
      }
      setMensaje(`¡Listo! Tu pedido ${json.codigo} quedó registrado. Te abrimos WhatsApp para confirmarlo.`);
      setHecho(json.whatsapp);
      if (!directo) tienda.vaciar();
      window.location.href = json.whatsapp;
    } catch {
      setMensaje("Error de conexión. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  if (!directo && !tienda.listo) return <p className="mt-8 text-base text-muted">Cargando tu carrito…</p>;

  if (hecho) {
    return (
      <div className="mt-8">
        <p role="status" className="rounded-sm bg-surface-soft p-4 text-base text-ink">
          {mensaje}
        </p>
        <a href={hecho} className="btn-primary mt-4">
          Abrir WhatsApp
        </a>
      </div>
    );
  }

  if (lineas.length === 0) {
    return (
      <div className="mt-8">
        <p className="text-base text-body">Tu carrito está vacío.</p>
        <Link href="/#productos" className="btn-primary mt-6">
          Ver productos
        </Link>
      </div>
    );
  }

  const subtotal = lineas.reduce((suma, l) => suma + l.precio * l.cantidad, 0);
  const paquetes = lineas.length;
  // Contra entrega: un envío por producto distinto, según departamento y ciudad.
  // Pago anticipado (Bold o transferencia): envío gratis.
  const anticipado = metodo !== "contraentrega";
  const envio = anticipado
    ? 0
    : departamento && ciudad ? costoEnvioPedido(departamento, ciudad, paquetes) : null;
  const textoEnvio = anticipado ? "Gratis" : envio === null ? "Elige departamento y ciudad" : formatoCOP(envio);
  const opciones = OPCIONES_PAGO.filter(
    ([valor]) => valor === "contraentrega" || (valor === "bold" ? pagoEnLinea : transferencia),
  );
  const total = `${formatoCOP(subtotal + (envio ?? 0))}${envio === null ? " + envío" : ""}`;

  async function copiarLlave(llave: string) {
    try {
      await navigator.clipboard.writeText(llave);
      setCopiado(true);
    } catch {
      /* sin portapapeles: el cliente la copia a mano */
    }
  }

  return (
    <form
      ref={formulario}
      onSubmit={enviar}
      onChange={(e) => {
        const campo = e.target;
        // El error desaparece apenas se corrige ese campo.
        const { name } = campo as unknown as HTMLInputElement;
        if (errores[name]) setErrores((actual) => ({ ...actual, [name]: undefined }));
        reiniciar();
      }}
      noValidate
      className="mt-6 grid gap-8 md:grid-cols-[minmax(0,1fr)_380px] lg:gap-16"
    >
      {/* Columna del formulario */}
      <div className="space-y-10">
        {opciones.length > 1 && (
          <section>
            <h2 className="text-xl font-semibold tracking-[-0.18px] text-ink">Forma de pago</h2>
            <div className="mt-4 overflow-hidden rounded-sm border border-border-strong">
              {opciones.map(([valor, titulo, detalle], i) => (
                <label
                  key={valor}
                  className={`flex cursor-pointer items-start justify-between gap-4 px-4 py-4 ${
                    i > 0 ? "border-t border-border-strong" : ""
                  } ${metodo === valor ? "bg-surface-soft" : "bg-canvas"}`}
                >
                  <span>
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-base font-bold text-ink">
                      {titulo}
                      {valor !== "contraentrega" && (
                        <span className="rounded-xs bg-primary px-2 py-1 text-[13px] leading-none text-white">Envío gratis</span>
                      )}
                    </span>
                    <span className="mt-0.5 block text-sm text-muted">{detalle}</span>
                  </span>
                  <input
                    type="radio"
                    name="metodo"
                    value={valor}
                    checked={metodo === valor}
                    onChange={() => {
                      setMetodo(valor);
                      reiniciar();
                    }}
                    className="mt-1 h-5 w-5 shrink-0 accent-ink"
                  />
                </label>
              ))}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold tracking-[-0.18px] text-ink">Datos de entrega</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="departamento" className="etiqueta">
                Departamento
              </label>
              <select
                id="departamento"
                name="departamento"
                value={departamento}
                onChange={(e) => cambiarDepartamento(e.target.value as Departamento)}
                autoComplete="address-level1"
                aria-invalid={Boolean(errores.departamento)}
                aria-describedby={errores.departamento && "error-departamento"}
                className="campo"
              >
                <option value="" disabled>
                  Elige tu departamento
                </option>
                {DEPARTAMENTOS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <Error campo="departamento" texto={errores.departamento?.[0]} />
            </div>

            <div>
              <label htmlFor="ciudad" className="etiqueta">
                Ciudad o municipio
              </label>
              <select
                id="ciudad"
                name="ciudad"
                value={ciudad}
                onChange={(e) => setCiudad(e.target.value)}
                disabled={!departamento}
                autoComplete="address-level2"
                aria-invalid={Boolean(departamento && errores.ciudad)}
                aria-describedby={departamento && errores.ciudad ? "error-ciudad ayuda-ciudad" : "ayuda-ciudad"}
                className="campo"
              >
                <option value="" disabled>
                  {departamento ? "Elige tu ciudad o municipio" : "Primero elige el departamento"}
                </option>
                {ciudades.map((c) => (
                  <option key={c.nombre} value={c.nombre}>
                    {c.nombre}
                  </option>
                ))}
              </select>
              {departamento && <Error campo="ciudad" texto={errores.ciudad?.[0]} />}
              <p id="ayuda-ciudad" className="mt-1.5 text-sm text-muted">
                {departamento
                  ? "¿Corregimiento o vereda? Elige el municipio y escríbelo en la dirección."
                  : "La lista aparece al elegir el departamento."}
              </p>
            </div>

            {campos.map((c) => (
              <div key={c.name} className={c.ancho}>
                <label htmlFor={c.name} className="etiqueta">
                  {c.label}
                </label>
                <input
                  id={c.name}
                  name={c.name}
                  type={c.type}
                  autoComplete={c.autoComplete}
                  inputMode={c.inputMode}
                  aria-invalid={Boolean(errores[c.name])}
                  aria-describedby={errores[c.name] && `error-${c.name}`}
                  className="campo"
                />
                <Error campo={c.name} texto={errores[c.name]?.[0]} />
              </div>
            ))}

            <div className="sm:col-span-2">
              <label htmlFor="notas" className="etiqueta">
                Notas para la entrega <span className="font-normal text-muted">(opcional)</span>
              </label>
              <textarea id="notas" name="notas" rows={2} maxLength={200} className="campo" />
            </div>
          </div>
        </section>

        <section className="space-y-4 border-t border-hairline pt-8">
          <label className="flex items-start gap-3 text-sm text-body">
            <input
              type="checkbox"
              name="autorizaDatos"
              aria-invalid={Boolean(errores.autorizaDatos)}
              aria-describedby={errores.autorizaDatos && "error-autorizaDatos"}
              className="mt-0.5 h-5 w-5 shrink-0 accent-ink" />
            <span>
              Autorizo el tratamiento de mis datos personales según la{" "}
              <Link href="/legal/datos" className="font-medium text-ink underline" target="_blank">
                política de tratamiento de datos
              </Link>{" "}
              (Ley 1581 de 2012).
            </span>
          </label>
          <Error campo="autorizaDatos" texto={errores.autorizaDatos?.[0]} />

          {mensaje && (
            <p role="status" className="rounded-sm bg-surface-soft p-4 text-sm text-ink">
              {mensaje}
            </p>
          )}

          {metodo === "bold" && bold ? (
            <div className="rounded-md border border-hairline p-5 text-center shadow-card">
              <p className="text-base font-semibold text-ink">Total a pagar: {formatoCOP(bold.monto)}</p>
              <div className="mt-3">
                <BotonBold p={bold} />
              </div>
              <p className="mt-3 text-sm text-muted">
                Al pagar, Bold te devuelve a EDMOGA y verificamos tu pago antes de despachar.
              </p>
            </div>
          ) : metodo === "transferencia" && pagoTransf ? (
            <div className="rounded-md border border-hairline p-5 shadow-card">
              <p className="text-base font-semibold text-ink">Transfiere {formatoCOP(pagoTransf.total)}</p>
              <p className="mt-3 text-sm text-muted">Llave Bre-B</p>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <span className="break-all text-lg font-semibold text-ink">{pagoTransf.llave}</span>
                <button
                  type="button"
                  onClick={() => copiarLlave(pagoTransf.llave)}
                  className="rounded-full border border-border-strong px-3 py-1 text-sm text-ink"
                >
                  {copiado ? "Copiada" : "Copiar"}
                </button>
              </div>
              {pagoTransf.titular && <p className="mt-2 text-sm text-body">A nombre de: {pagoTransf.titular}</p>}
              <p className="mt-2 text-sm text-body">
                En la descripción escribe tu código: <strong className="text-ink">{pagoTransf.codigo}</strong>
              </p>
              <a
                href={pagoTransf.whatsapp}
                onClick={() => {
                  if (!directo) tienda.vaciar();
                }}
                className="btn-primary mt-5 w-full text-center sm:w-auto"
              >
                Ya transferí: enviar comprobante por WhatsApp
              </a>
            </div>
          ) : (
            <>
            <p className="flex items-baseline justify-between gap-4 md:hidden">
              <span className="text-base text-body">Total</span>
              <span className="font-titulos text-xl font-extrabold text-primary">{total}</span>
            </p>
            <button type="submit" disabled={enviando} className="btn-primary w-full sm:w-auto">
              {enviando
                ? "Enviando…"
                : metodo === "bold"
                  ? "Continuar al pago"
                  : metodo === "transferencia"
                    ? "Ver datos para transferir"
                    : "Confirmar pedido por WhatsApp"}
            </button>
            </>
          )}
          <p className="text-sm text-muted">
            {metodo === "bold"
              ? "Solo despachamos cuando Bold confirma que el pago entró."
              : metodo === "transferencia"
                ? "Despachamos cuando verificamos que la transferencia entró a nuestra cuenta."
                : "No pagas nada ahora. Tu pedido queda confirmado cuando un asesor de EDMOGA te responde por WhatsApp."}
          </p>
        </section>
      </div>

      {/* Resumen del pedido */}
      <aside className="order-first md:order-none">
        <div className="rounded-md border border-hairline bg-canvas p-4 shadow-card sm:p-6 md:sticky md:top-[136px]">
          <h2 className="text-lg font-bold text-ink">Tu pedido</h2>
          <ul className="mt-2 divide-y divide-hairline">
            {lineas.map((l) => (
              <li key={`${l.slug}|${l.variante?.id ?? ""}`} className="flex gap-3 py-4">
                <ImagenProducto src={l.variante?.imagen ?? l.imagen} alt={l.nombre} className="h-16 w-16 shrink-0" sizes="64px" />
                <div className="min-w-0 flex-1">
                  <p className="text-base font-semibold leading-tight text-ink">{l.nombre}</p>
                  {l.variante && <p className="mt-0.5 text-sm text-body">{l.variante.nombre}</p>}
                  {l.variantes && !l.variante && (
                    <Link href={`/producto/${l.slug}`} className="mt-0.5 block text-sm font-medium text-error underline">
                      Falta elegir {l.variantes.etiqueta.toLowerCase()}
                    </Link>
                  )}
                  <p className="mt-0.5 font-titulos text-sm text-muted">{formatoCOP(l.precio)} por unidad</p>
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <SelectorCantidad cantidad={l.cantidad} alCambiar={(n) => cambiarCantidad(l.slug, l.variante?.id, n)} nombre={l.nombre} />
                    {!directo && (
                      <button
                        type="button"
                        onClick={() => {
                          tienda.quitar(l.slug, l.variante?.id);
                          reiniciar();
                        }}
                        className="text-sm font-medium text-muted underline hover:text-error"
                      >
                        Quitar
                      </button>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <dl className="[&_dd]:font-titulos space-y-3 border-t border-hairline pt-5 text-base">
            <div className="flex justify-between text-body">
              <dt>Productos</dt>
              <dd>{formatoCOP(subtotal)}</dd>
            </div>
            <div className="flex justify-between gap-4 text-body">
              <dt>Envío{!anticipado && paquetes > 1 ? ` (${paquetes} paquetes)` : ""}</dt>
              <dd className="text-right">{textoEnvio}</dd>
            </div>
            <div className="flex justify-between border-t border-hairline pt-3 font-semibold text-ink">
              <dt>Total</dt>
              <dd>{total}</dd>
            </div>
          </dl>
          {!anticipado && envio !== null && opciones.length > 1 && (
            <p className="mt-4 rounded-sm bg-oro-suave p-3 text-sm text-ink">
              Si pagas por adelantado te ahorras <strong className="font-titulos">{formatoCOP(envio)}</strong> de envío.
            </p>
          )}
          {paquetes > 1 && (
            <p className="mt-4 text-sm text-muted">
              Cada producto distinto llega en un paquete aparte
              {anticipado ? "." : ", con su propio envío, y lo pagas al recibirlo."}
            </p>
          )}
        </div>
      </aside>
    </form>
  );
}
