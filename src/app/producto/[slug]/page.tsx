import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIAS, PRODUCTOS } from "@/lib/catalogo";
import { SITE, enlaceWhatsApp, formatoCOP } from "@/lib/config";
import { envioGratisActivo } from "@/lib/pagos";
import { Confianza } from "@/components/Confianza";
import { TarjetaProducto, aTarjeta } from "@/components/TarjetaProducto";
import { GaleriaProducto } from "@/components/GaleriaProducto";
import { BotonAgregar, BotonFavorito } from "@/components/Carrito";
import { BotonComprar, ProveedorVariante, SelectorVariante } from "@/components/Variantes";
import { agotado, unidadesDe } from "@/lib/existencias";
import { catalogoVigente, productoVigente } from "@/lib/precios";
import { resenasDe, resumenResenas } from "@/lib/resenas";
import { Estrellas, FormularioResena } from "@/components/Resenas";
import { MedirVista } from "@/components/Medicion";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return PRODUCTOS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await productoVigente(slug);
  if (!p) return {};
  const descripcion = descripcionGoogle(p.resumen, p.precio);
  return {
    title: p.nombre,
    description: descripcion,
    alternates: { canonical: `/producto/${p.slug}` },
    openGraph: {
      url: `/producto/${p.slug}`,
      title: `${p.nombre} | EDMOGA`,
      description: descripcion,
      images: p.imagenes.length ? [p.imagenes[0]] : undefined,
    },
  };
}

/** Texto que muestra Google bajo el título: qué es, precio y cómo se paga (máximo ~160 letras). */
function descripcionGoogle(resumen: string, precio: number): string {
  const base = resumen.trim().replace(/\.?$/, ".");
  const extra = envioGratisActivo()
    ? ` ${formatoCOP(precio)}. Pagas al recibir o en línea con envío gratis. Envíos a toda Colombia.`
    : ` ${formatoCOP(precio)}. Pagas al recibir. Envíos a toda Colombia.`;
  const corta = ` ${formatoCOP(precio)}. Pago contra entrega en toda Colombia.`;
  if ((base + extra).length <= 160) return base + extra;
  if ((base + corta).length <= 160) return base + corta;
  return base;
}

function Check() {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-5 w-5 shrink-0 text-oro" fill="none" stroke="currentColor" strokeWidth="2.25" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default async function FichaProducto({ params }: Props) {
  const { slug } = await params;
  const p = await productoVigente(slug);
  if (!p) notFound();
  const agotadas = p.variantes?.opciones.filter((v) => unidadesDe(p, v) === 0).map((v) => v.id) ?? [];
  const categoria = CATEGORIAS[p.categoria];
  const url = `${SITE.url}/producto/${p.slug}`;
  // Los 4 que siguen en la sección (al llegar al final, vuelve al comienzo): cada ficha muestra otros.
  const seccion = (await catalogoVigente()).filter((x) => x.categoria === p.categoria);
  const pos = seccion.findIndex((x) => x.slug === p.slug);
  const relacionados = [...seccion.slice(pos + 1), ...seccion.slice(0, pos)].filter((x) => !agotado(x)).slice(0, 4);
  // Solo opiniones reales y aprobadas por el dueño (compras verificadas).
  const resenas = await resenasDe(p.slug);
  const resumen = resumenResenas(resenas);
  // Datos estructurados (schema.org). La calificación solo aparece si hay opiniones aprobadas.
  const calificacion =
    resumen.cantidad > 0
      ? {
          aggregateRating: { "@type": "AggregateRating", ratingValue: resumen.promedio, reviewCount: resumen.cantidad, bestRating: 5, worstRating: 1 },
          review: resenas.slice(0, 5).map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.nombre },
            datePublished: r.creado.slice(0, 10),
            reviewBody: r.texto,
            reviewRating: { "@type": "Rating", ratingValue: r.estrellas, bestRating: 5, worstRating: 1 },
          })),
        }
      : {};
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        name: p.nombre,
        description: p.descripcion,
        image: p.imagenes.map((i) => new URL(i, SITE.url).href),
        sku: String(p.dropiId),
        category: p.categoria,
        url,
        ...calificacion,
        offers: {
          "@type": "Offer",
          url,
          price: p.precio,
          priceCurrency: "COP",
          availability: `https://schema.org/${agotado(p) ? "OutOfStock" : "InStock"}`,
          itemCondition: "https://schema.org/NewCondition",
          seller: { "@type": "Organization", name: SITE.nombre },
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Inicio", item: SITE.url },
          { "@type": "ListItem", position: 2, name: p.categoria, item: `${SITE.url}/categoria/${categoria.slug}` },
          { "@type": "ListItem", position: 3, name: p.nombre, item: url },
        ],
      },
    ],
  };

  return (
    <>
    <ProveedorVariante>
    <div className="mx-auto max-w-[1080px] px-4 pb-10 pt-3 sm:px-6">
      <script
        type="application/ld+json"
        // "<" escapado para que ningún texto del catálogo pueda cerrar la etiqueta.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <MedirVista item={{ slug: p.slug, nombre: p.nombre, precio: p.precio }} />
      <nav aria-label="Ruta" className="text-sm text-muted">
        <Link href="/" className="inline-block py-2 hover:underline">
          Inicio
        </Link>{" "}
        /{" "}
        <Link href={`/categoria/${categoria.slug}`} className="inline-block py-2 font-bold text-primary hover:underline">
          {p.categoria}
        </Link>
      </nav>

      <div className="mt-2 grid gap-x-10 gap-y-6 md:grid-cols-[minmax(0,1fr)_340px] md:grid-rows-[auto_1fr] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-x-14">
        <div className="relative min-w-0">
          <div className="absolute right-3 top-3 z-10">
            <BotonFavorito slug={p.slug} nombre={p.nombre} flotante />
          </div>
          <GaleriaProducto imagenes={p.imagenes} alt={p.nombre} variantes={p.variantes} />
        </div>

        {/* Compra: debajo de la foto en celular, a la derecha y fija en computador */}
        <div className="min-w-0 md:row-span-2">
          <div className="md:sticky md:top-[136px]">
            <h1 className="text-[28px] font-extrabold leading-[1.1] text-ink sm:text-[34px]">{p.nombre}</h1>
            {resumen.cantidad > 0 && (
              <a href="#opiniones" className="mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-body underline-offset-4 hover:underline">
                <Estrellas valor={resumen.promedio} tamano="h-4 w-4" />
                {resumen.promedio.toLocaleString("es-CO")} · {resumen.cantidad} {resumen.cantidad === 1 ? "opinión" : "opiniones"}
              </a>
            )}
            <p className="mt-2 text-base text-body">{p.resumen}</p>
            <p className="mt-4 font-titulos text-[34px] font-extrabold leading-none text-primary">{formatoCOP(p.precio)}</p>

            {p.variantes && (
              <div className="mt-5">
                <SelectorVariante variantes={p.variantes} agotadas={agotadas} />
              </div>
            )}
            <div className="mt-5 hidden gap-3 md:grid">
              <BotonComprar slug={p.slug} className="btn-primary w-full" />
              <BotonAgregar slug={p.slug} className="btn-secondary w-full" />
            </div>

            <div className="mt-6">
              <Confianza envioGratis={envioGratisActivo()} />
            </div>
            <a
              href={enlaceWhatsApp(`Hola EDMOGA, tengo una pregunta sobre este producto: ${p.nombre} ${url}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4"
            >
              Pregunta por este producto en WhatsApp
            </a>
          </div>
        </div>

        {/* Detalles */}
        <div className="min-w-0">
          <section className="border-t border-hairline py-7">
            <h2 className="text-xl font-bold text-ink">Por qué te va a servir</h2>
            <ul className="mt-3 grid gap-x-8 sm:grid-cols-2">
              {p.beneficios.map((b) => (
                <li key={b} className="flex gap-3 py-2 text-base text-ink">
                  <Check />
                  {b}
                </li>
              ))}
            </ul>
          </section>

          <section className="border-t border-hairline py-7">
            <h2 className="text-xl font-bold text-ink">Cómo es</h2>
            <p className="mt-3 max-w-prose text-base leading-relaxed text-body">{p.descripcion}</p>
          </section>

          <section className="grid gap-6 border-t border-hairline py-7 text-base text-body sm:grid-cols-2">
            <div>
              <h2 className="text-xl font-bold text-ink">Qué recibes</h2>
              <ul className="mt-2 space-y-1">
                {p.incluye.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-bold text-ink">Garantía</h2>
              <p className="mt-2">{p.garantia}</p>
              {p.invima && <p className="mt-1">Registro INVIMA: {p.invima}</p>}
            </div>
          </section>

          <section id="opiniones" aria-labelledby="titulo-opiniones" className="scroll-mt-28 border-t border-hairline py-7">
            <h2 id="titulo-opiniones" className="text-xl font-bold text-ink">
              Opiniones de clientes
            </h2>
            {resumen.cantidad > 0 ? (
              <>
                <p className="mt-2 flex items-center gap-2 text-base text-body">
                  <Estrellas valor={resumen.promedio} />
                  <span>
                    <strong className="text-ink">{resumen.promedio.toLocaleString("es-CO")}</strong> de 5 · {resumen.cantidad}{" "}
                    {resumen.cantidad === 1 ? "opinión" : "opiniones"} de compras verificadas
                  </span>
                </p>
                <ul className="mt-4 divide-y divide-hairline">
                  {resenas.slice(0, 20).map((r) => (
                    <li key={r.id} className="py-4">
                      <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <Estrellas valor={r.estrellas} tamano="h-4 w-4" />
                        <span className="sr-only">{r.estrellas} de 5 estrellas.</span>
                        <span className="font-bold text-ink">{r.nombre}</span>
                        <span className="text-sm text-muted">
                          {r.ciudad} · {new Date(r.creado).toLocaleDateString("es-CO", { month: "long", year: "numeric" })}
                        </span>
                      </p>
                      <p className="mt-1.5 max-w-prose text-base leading-relaxed text-body">{r.texto}</p>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="mt-2 text-base text-body">Todavía no hay opiniones. ¿Ya lo compraste? Sé el primero en contarnos.</p>
            )}
            <details className="mt-4">
              <summary className="inline-flex min-h-11 cursor-pointer items-center font-bold text-primary underline underline-offset-4">
                Deja tu opinión
              </summary>
              <FormularioResena slug={p.slug} />
            </details>
          </section>
        </div>
      </div>

      {/* Barra inferior fija (móvil) */}
      <div className="barra-compra fixed inset-x-0 bottom-0 z-30 border-t border-hairline bg-canvas px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-2 md:hidden">
        <p className="flex items-baseline justify-between gap-3">
          <span className="font-titulos text-lg font-extrabold text-primary">{formatoCOP(p.precio)}</span>
          <span className="text-sm text-body">Pagas al recibir</span>
        </p>
        <div className="mt-1.5 grid auto-cols-fr grid-flow-col gap-2">
          <BotonAgregar slug={p.slug} className="btn-secondary px-2" texto="Al carrito" nombre={p.nombre} />
          <BotonComprar slug={p.slug} className="btn-primary px-2" />
        </div>
      </div>
    </div>
    </ProveedorVariante>

    {/* Fuera de ProveedorVariante: el color elegido arriba no debe pasar a estos productos */}
    {relacionados.length > 0 && (
      <section aria-labelledby="titulo-relacionados" className="mx-auto max-w-[1080px] px-4 pb-32 sm:px-6 md:pb-6">
        <div className="flex items-end justify-between gap-4 border-t border-hairline pt-10">
          <h2 id="titulo-relacionados" className="text-2xl font-bold leading-tight text-ink">
            Más de {p.categoria}
          </h2>
          <Link href={`/categoria/${categoria.slug}`} className="shrink-0 py-1 font-bold text-primary underline underline-offset-4">
            Ver todo
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 md:grid-cols-4">
          {relacionados.map((r) => (
            <li key={r.slug}>
              <TarjetaProducto p={aTarjeta(r)} />
            </li>
          ))}
        </ul>
      </section>
    )}
    </>
  );
}
