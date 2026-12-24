import { NextResponse } from "next/server";
import { supabaseConfigurado } from "@/lib/registro";
import { guardarResena, resenaSchema } from "@/lib/resenas";
import { ipCliente, limitado } from "@/lib/unaVez";

const MENSAJES = {
  sin_pedido: "No encontramos un pedido con ese código y ese celular. Revisa el mensaje de WhatsApp de tu compra.",
  otro_producto: "Ese pedido no incluye este producto. Deja tu opinión en la página del producto que compraste.",
  repetida: "Ya recibimos tu opinión de este producto. ¡Gracias!",
} as const;

export async function POST(req: Request) {
  let datos: unknown;
  try {
    datos = await req.json();
  } catch {
    return NextResponse.json({ error: "Solicitud inválida" }, { status: 400 });
  }

  const r = resenaSchema.safeParse(datos);
  if (!r.success) {
    return NextResponse.json({ error: "Revisa los campos marcados", campos: r.error.flatten().fieldErrors }, { status: 400 });
  }

  // 5 intentos por hora por IP: nadie puede probar códigos de pedido al azar.
  if (await limitado(`resena:${ipCliente(req)}`, 5, 3600)) {
    return NextResponse.json({ error: "Demasiados intentos. Intenta de nuevo más tarde." }, { status: 429 });
  }

  if (!supabaseConfigurado()) {
    return NextResponse.json({ error: "Por ahora no podemos recibir opiniones. Escríbenos por WhatsApp." }, { status: 503 });
  }

  try {
    const resultado = await guardarResena(r.data);
    if (resultado !== "ok") {
      return NextResponse.json({ error: MENSAJES[resultado] }, { status: resultado === "repetida" ? 409 : 400 });
    }
  } catch (e) {
    console.error("resena_no_guardada", { slug: r.data.slug, error: String(e) });
    return NextResponse.json({ error: "No pudimos guardar tu opinión. Intenta de nuevo en unos minutos." }, { status: 502 });
  }

  console.info("resena_recibida", { slug: r.data.slug, estrellas: r.data.estrellas });
  return NextResponse.json({ ok: true });
}
