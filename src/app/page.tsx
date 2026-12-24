import type { Metadata } from "next";
import Link from "next/link";
import { CATEGORIAS, SECCIONES, fotoSeccion } from "@/lib/catalogo";
import { catalogoVigente } from "@/lib/precios";
import { CUADRICULA, TarjetaProducto, aTarjeta } from "@/components/TarjetaProducto";
import { ImagenProducto } from "@/components/ImagenProducto";

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Lo que más le preocupa a quien compra por internet en Colombia, dicho en una frase cada uno.
const garantias = [
  { titulo: "Pagas cuando te llega", texto: "En efectivo, cuando el paquete llega a tu casa. No pagas nada por adelantado." },
  { titulo: "Envíos a todo el país", texto: "El valor depende de tu departamento y lo ves antes de confirmar." },
  { titulo: "Pagos protegidos", texto: "Si prefieres pagar en línea, lo haces con Bold: tarjeta, PSE y más." },
  { titulo: "Te responde una persona", texto: "Confirmamos cada pedido por WhatsApp antes de despacharlo." },
];

// Es un proceso real en orden, por eso va numerado.
const pasos = [
  { titulo: "Elige tu producto", texto: "Mira fotos, beneficios y precio final." },
  { titulo: "Deja tus datos de entrega", texto: "Sin crear cuenta ni pagar nada todavía." },
  { titulo: "Confirma y recibe", texto: "Te escribimos por WhatsApp y despachamos." },
];

const POR_SECCION = 4;

export default async function Inicio() {
  const PRODUCTOS = await catalogoVigente();

  return (
    <>
      {/* Franja azul: la promesa de la tienda y todas las secciones con el mismo peso */}
      <section className="bg-primary text-white">
        <div className="mx-auto grid max-w-[1280px] gap-8 px-4 py-8 sm:px-6 md:py-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-10 xl:grid-cols-[minmax(0,1fr)_600px] lg:px-10">
          <div>
            <h1 className="text-[34px] font-extrabold leading-[1.04] tracking-[-0.03em] sm:text-[48px] lg:text-[44px] xl:text-[58px]">
              Lo que te hace la vida más fácil. Pagas cuando te llegue.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              Productos elegidos para tu casa, tu rutina y tu día a día, con envío a cualquier lugar de Colombia.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/#productos" className="btn-oro">
                Ver productos
              </Link>
              <Link href="/legal/envios" className="hidden py-2 font-bold text-white underline underline-offset-4 sm:inline-block">
                Cómo funcionan los envíos
              </Link>
            </div>
          </div>

          <nav aria-label="Compra por categoría">
            <ul className="grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-4">
              {SECCIONES.map((s) => (
                <li key={s}>
                  <Link href={`/categoria/${CATEGORIAS[s].slug}`} className="group block">
                    <ImagenProducto src={fotoSeccion(s)} alt="" className="aspect-[4/3]" sizes="(min-width: 1024px) 190px, 33vw" prioridad />
                    <span className="mt-1.5 block text-sm font-bold leading-tight text-white group-hover:underline sm:text-base">{s}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-10">
        {/* Garantías de compra */}
        <section aria-label="Cómo te protegemos al comprar" className="grid grid-cols-2 gap-x-4 gap-y-6 border-b border-hairline py-8 sm:gap-x-8 lg:grid-cols-4">
          {garantias.map((g) => (
            <div key={g.titulo} className="border-t-2 border-oro pt-3">
              <h2 className="text-base font-bold leading-tight text-primary sm:text-lg">{g.titulo}</h2>
              <p className="mt-1 text-sm text-body sm:text-base">{g.texto}</p>
            </div>
          ))}
        </section>

        {/* Productos: una muestra de cada sección */}
        <div id="productos" className="pb-14">
          {SECCIONES.map((s) => {
            const todos = PRODUCTOS.filter((p) => p.categoria === s);
            const c = CATEGORIAS[s];
            return (
              <section key={s} className="pt-10 sm:pt-14">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <h2 className="text-[28px] font-bold leading-tight text-ink">{s}</h2>
                    <p className="mt-1 text-base text-muted">{c.lema}</p>
                  </div>
                  {todos.length > POR_SECCION && (
                    <Link href={`/categoria/${c.slug}`} className="shrink-0 font-bold text-primary underline underline-offset-4">
                      Ver los {todos.length}
                    </Link>
                  )}
                </div>
                <div className={`mt-6 ${CUADRICULA}`}>
                  {todos.slice(0, POR_SECCION).map((p) => (
                    <TarjetaProducto key={p.slug} p={aTarjeta(p)} />
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* Cómo comprar */}
        <section className="border-t border-hairline py-14">
          <h2 className="text-[28px] font-bold leading-tight text-ink">Así compras</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-3">
            {pasos.map((s, i) => (
              <li key={s.titulo} className="flex gap-4">
                <span aria-hidden="true" className="font-titulos text-[44px] font-extrabold leading-none text-oro">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-ink">{s.titulo}</h3>
                  <p className="mt-1 text-base text-muted">{s.texto}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </>
  );
}
