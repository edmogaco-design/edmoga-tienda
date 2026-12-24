import type { Metadata } from "next";
import { PaginaLegal } from "@/components/PaginaLegal";
import { formatoCOP } from "@/lib/config";
import { ZONAS } from "@/lib/envios";

export const metadata: Metadata = { title: "Política de envíos", description: "Cuánto vale el envío, cuánto tarda y cómo funciona el pago contra entrega en EDMOGA.", alternates: { canonical: "/legal/envios" } };

export default function Envios() {
  return (
    <PaginaLegal titulo="Política de envíos">
      <h2>Cobertura</h2>
      <p>Enviamos a toda Colombia a través de transportadoras aliadas.</p>
      <h2>Tiempos</h2>
      <p>
        Ciudades principales: 2 a 5 días hábiles. Municipios y zonas rurales: 4 a 8 días hábiles,
        contados desde la confirmación del pedido.
      </p>
      <h2>Costo</h2>
      <p>
        Pago contra entrega: el valor del envío depende de la ciudad y se muestra en el checkout
        antes de confirmar: {formatoCOP(ZONAS.principal.valor)} en ciudades principales (Bogotá,
        Medellín, Cali, Barranquilla, Bucaramanga, Pereira, Manizales y Armenia),{" "}
        {formatoCOP(ZONAS.lejana.valor)} en zonas apartadas (Amazonas, San Andrés, Guainía, Guaviare,
        Vaupés y Vichada) y {formatoCOP(ZONAS.nacional.valor)} en el resto del país. Pago en línea: el
        envío es gratis.
      </p>
      <h2>Pago contra entrega</h2>
      <p>Pagas en efectivo al recibir el producto, directamente a la transportadora. Si llega dañado o no es lo que pediste, escríbenos por WhatsApp y lo solucionamos según la política de devoluciones y garantía.</p>
      <h2>Seguimiento</h2>
      <p>Al despachar te enviamos el número de guía para que sigas tu pedido.</p>
    </PaginaLegal>
  );
}
