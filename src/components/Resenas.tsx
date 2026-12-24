"use client";

import { useState } from "react";

function Estrella({ llena, tamano }: { llena: boolean; tamano: string }) {
  return (
    <svg viewBox="0 0 24 24" className={tamano} fill={llena ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z" strokeLinejoin="round" />
    </svg>
  );
}

export function Estrellas({ valor, tamano = "h-5 w-5" }: { valor: number; tamano?: string }) {
  return (
    <span className="inline-flex text-oro" aria-hidden="true">
      {[1, 2, 3, 4, 5].map((n) => (
        <Estrella key={n} llena={n <= Math.round(valor)} tamano={tamano} />
      ))}
    </span>
  );
}

type Errores = Partial<Record<string, string[]>>;

/** Formulario para que un cliente que ya compró deje su opinión. */
export function FormularioResena({ slug }: { slug: string }) {
  const [estrellas, setEstrellas] = useState(0);
  const [errores, setErrores] = useState<Errores>({});
  const [mensaje, setMensaje] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [hecho, setHecho] = useState(false);

  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (enviando) return;
    const fd = new FormData(e.currentTarget);
    setEnviando(true);
    setMensaje("");
    try {
      const res = await fetch("/api/resena", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug,
          codigo: fd.get("codigo"),
          telefono: fd.get("telefono"),
          nombre: fd.get("nombre"),
          estrellas,
          texto: fd.get("texto"),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setErrores(json.campos ?? {});
        setMensaje(json.error ?? "No pudimos enviar tu opinión.");
        return;
      }
      setHecho(true);
    } catch {
      setMensaje("Error de conexión. Intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  }

  if (hecho) {
    return (
      <p role="status" className="mt-4 rounded-sm bg-surface-soft p-4 text-base text-ink">
        ¡Gracias por tu opinión! La publicamos en cuanto la revisemos.
      </p>
    );
  }

  const error = (campo: string) =>
    errores[campo]?.[0] ? (
      <p id={`error-resena-${campo}`} className="mt-1.5 text-sm text-error">
        {errores[campo]![0]}
      </p>
    ) : null;
  const props = (campo: string) => ({
    id: `resena-${campo}`,
    name: campo,
    "aria-invalid": errores[campo] ? true : undefined,
    "aria-describedby": errores[campo] ? `error-resena-${campo}` : undefined,
  });

  return (
    <form onSubmit={enviar} className="mt-4 grid gap-4 sm:grid-cols-2" noValidate>
      <p className="text-sm text-muted sm:col-span-2">
        Solo pueden opinar clientes que compraron este producto. El código de tu pedido (EDM-…) está en el mensaje de WhatsApp de tu compra.
      </p>
      <fieldset className="sm:col-span-2">
        <legend className="etiqueta">¿Qué tal te pareció?</legend>
        <div className="mt-1 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setEstrellas(n)}
              aria-pressed={estrellas === n}
              aria-label={`${n} de 5 estrellas`}
              className="flex h-11 w-11 items-center justify-center rounded-sm text-oro"
            >
              <Estrella llena={n <= estrellas} tamano="h-8 w-8" />
            </button>
          ))}
        </div>
        {error("estrellas")}
      </fieldset>
      <div>
        <label htmlFor="resena-codigo" className="etiqueta">
          Código del pedido
        </label>
        <input {...props("codigo")} type="text" placeholder="EDM-1A2B3C4D" autoCapitalize="characters" required className="campo" />
        {error("codigo")}
      </div>
      <div>
        <label htmlFor="resena-telefono" className="etiqueta">
          Celular del pedido
        </label>
        <input {...props("telefono")} type="tel" inputMode="numeric" autoComplete="tel-national" required className="campo" />
        {error("telefono")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="resena-nombre" className="etiqueta">
          Tu nombre
        </label>
        <input {...props("nombre")} type="text" autoComplete="name" required className="campo" />
        <p className="mt-1 text-sm text-muted">Mostramos solo tu nombre y la inicial del apellido.</p>
        {error("nombre")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="resena-texto" className="etiqueta">
          Tu opinión
        </label>
        <textarea {...props("texto")} rows={4} maxLength={600} required className="campo" />
        {error("texto")}
      </div>
      {mensaje && (
        <p role="alert" className="text-sm text-error sm:col-span-2">
          {mensaje}
        </p>
      )}
      <button type="submit" disabled={enviando} className="btn-primary sm:col-span-2 sm:justify-self-start">
        {enviando ? "Enviando…" : "Enviar opinión"}
      </button>
    </form>
  );
}
