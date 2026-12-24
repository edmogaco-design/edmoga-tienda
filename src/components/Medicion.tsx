"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { GA4_ID, META_PIXEL_ID, medir, type ItemMedido } from "@/lib/medicion";

/** Carga Vercel Analytics y, si hay identificadores, el Pixel de Meta y Google Analytics 4. */
export function Medicion() {
  const ruta = usePathname();
  const primera = useRef(true);

  // La tienda cambia de página sin recargar: cada cambio de ruta cuenta como una visita.
  useEffect(() => {
    if (primera.current) {
      primera.current = false;
      return; // la primera visita la cuentan los propios scripts al cargar
    }
    const w = window as Window & { fbq?: (...a: unknown[]) => void; gtag?: (...a: unknown[]) => void };
    w.fbq?.("track", "PageView");
    if (GA4_ID) w.gtag?.("event", "page_view", { page_path: ruta });
  }, [ruta]);

  return (
    <>
      <Analytics />
      {META_PIXEL_ID && (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`}
        </Script>
      )}
      {GA4_ID && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA4_ID}');`}
          </Script>
        </>
      )}
    </>
  );
}

/** Cuenta una vista de producto (ficha). */
export function MedirVista({ item }: { item: ItemMedido }) {
  const { slug, nombre, precio } = item;
  useEffect(() => {
    // Espera a que carguen los scripts de afterInteractive.
    const t = setTimeout(() => medir({ tipo: "ver_producto", item: { slug, nombre, precio } }), 1500);
    return () => clearTimeout(t);
  }, [slug, nombre, precio]);
  return null;
}
