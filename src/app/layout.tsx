import type { Metadata, Viewport } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import "./globals.css";
import { SITE } from "@/lib/config";
import { Encabezado } from "@/components/Encabezado";
import { PiePagina } from "@/components/PiePagina";
import { BotonWhatsApp } from "@/components/BotonWhatsApp";
import { TiendaProvider } from "@/components/TiendaProvider";
import { PanelCarrito } from "@/components/Carrito";
import { Medicion } from "@/components/Medicion";
import { aTarjeta } from "@/components/TarjetaProducto";
import { envioGratisActivo } from "@/lib/pagos";
import { catalogoVigente } from "@/lib/precios";

// Texto: Atkinson Hyperlegible, pensada para leerse fácil en celular y por cualquier persona.
// Títulos y precios: Bricolage Grotesque, con carácter para la voz de la marca.
const texto = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});
// Código que da Meta (Configuración del negocio → Seguridad de la marca → Dominios) para verificar edmoga.com.
const verificacionMeta = (process.env.META_DOMAIN_VERIFICATION ?? "").replace(/[^a-z0-9]/gi, "");

const titulos = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "EDMOGA — Tienda en línea con pago contra entrega", template: "%s | EDMOGA" },
  description: SITE.descripcion,
  openGraph: {
    type: "website",
    locale: "es_CO",
    siteName: "EDMOGA",
    title: "EDMOGA — Tienda en línea con pago contra entrega",
    description: SITE.descripcion,
    url: SITE.url,
  },
  robots: { index: true, follow: true },
  ...(verificacionMeta && { verification: { other: { "facebook-domain-verification": verificacionMeta } } }),
};

export const viewport: Viewport = { themeColor: "#162944" };

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const productos = (await catalogoVigente()).map(aTarjeta);
  // Las letras van en <html>: globals.css las lee desde :root para el texto y los títulos.
  return (
    <html lang="es-CO" className={`${texto.variable} ${titulos.variable}`}>
      <body className="flex min-h-screen flex-col bg-fondo text-ink">
        <TiendaProvider productos={productos} envioGratis={envioGratisActivo()}>
          <a href="#contenido" className="salto">
            Saltar al contenido
          </a>
          <Encabezado />
          <main id="contenido" tabIndex={-1} className="flex-1 outline-none">{children}</main>
          <PiePagina />
          <BotonWhatsApp />
          <PanelCarrito />
        </TiendaProvider>
        <Medicion />
      </body>
    </html>
  );
}
