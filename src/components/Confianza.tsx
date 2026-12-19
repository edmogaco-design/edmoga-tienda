import Link from "next/link";
import { formatoCOP } from "@/lib/config";
import { ZONAS } from "@/lib/envios";

const ICONOS = {
  efectivo: "M3 7h18v10H3zM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  envio: "M2.5 6.5h11v10h-11zM13.5 10h4l4 3.5v3h-8M7 19a1.8 1.8 0 1 0 0-3.6A1.8 1.8 0 0 0 7 19zM17.5 19a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6z",
  tiempo: "M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17zM12 7.5V12l3 2",
  garantia: "M12 3l7.5 3v5.5c0 4.5-3 7.8-7.5 9.5-4.5-1.7-7.5-5-7.5-9.5V6zM8.5 12l2.5 2.5 4.5-5",
} as const;

function Fila({ icono, titulo, children }: { icono: keyof typeof ICONOS; titulo: string; children: React.ReactNode }) {
  return (
    <li className="flex gap-3 py-3">
      <svg viewBox="0 0 24 24" className="mt-0.5 h-6 w-6 shrink-0 text-primary" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONOS[icono]} />
      </svg>
      <span className="text-sm text-body">
        <span className="block text-base font-bold text-ink">{titulo}</span>
        {children}
      </span>
    </li>
  );
}

/** Lo que resuelve dudas antes de comprar. Todo sale de las políticas de la tienda: no prometer nada más aquí. */
export function Confianza({ envioGratis }: { envioGratis: boolean }) {
  return (
    <ul className="divide-y divide-hairline border-y border-hairline">
      <Fila icono="efectivo" titulo="Paga al recibir">
        En efectivo, en tu casa. El envío vale desde <span className="whitespace-nowrap font-titulos">{formatoCOP(ZONAS.principal.valor)}</span>, según tu ciudad.
      </Fila>
      {envioGratis && (
        <Fila icono="envio" titulo="Envío gratis si pagas en línea">
          Pagas por adelantado y te ahorras el envío.
        </Fila>
      )}
      <Fila icono="tiempo" titulo="Llega en 2 a 5 días hábiles">
        A ciudades principales. A otros municipios, de 4 a 8.
      </Fila>
      <Fila icono="garantia" titulo="Garantía y devoluciones">
        Garantía legal por defectos y 5 días hábiles para retractarte.{" "}
        <Link href="/legal/devoluciones" className="font-bold text-ink underline">
          Ver política
        </Link>
      </Fila>
    </ul>
  );
}
