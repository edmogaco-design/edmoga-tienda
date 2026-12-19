import { NextResponse } from "next/server";
import { supabaseConfigurado, tocarSupabase } from "@/lib/registro";
import { redisConfigurado, tocarRedis } from "@/lib/unaVez";

// Cron diario (vercel.json): los planes gratis de Supabase y Upstash pausan o archivan la base
// tras días sin uso. Sin Supabase no se guardan pedidos; sin Upstash no se confirman pagos Bold.
export const dynamic = "force-dynamic";

type Estado = "ok" | "sin_configurar" | "fallo";

async function tocar(nombre: string, configurado: boolean, consulta: () => Promise<void>): Promise<Estado> {
  if (!configurado) return "sin_configurar";
  try {
    await consulta();
    return "ok";
  } catch (e) {
    console.error("cron_base_fallo", { base: nombre, error: String(e) });
    return "fallo";
  }
}

export async function GET(req: Request) {
  // Vercel manda "Bearer <CRON_SECRET>" si la variable existe. Sin ella, la ruta es inofensiva:
  // lee un id de Supabase y escribe siempre la misma clave en Redis.
  const secreto = process.env.CRON_SECRET;
  if (secreto && req.headers.get("authorization") !== `Bearer ${secreto}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  // Cada base por separado: si una falla, la otra igual se mantiene activa.
  const [supabase, upstash] = await Promise.all([
    tocar("supabase", supabaseConfigurado(), tocarSupabase),
    tocar("upstash", redisConfigurado(), tocarRedis),
  ]);
  const ok = supabase === "ok" && upstash === "ok";
  const fallo = supabase === "fallo" || upstash === "fallo";
  return NextResponse.json({ ok, supabase, upstash }, { status: fallo ? 502 : 200 });
}
