import { NextResponse } from "next/server";
import { supabaseConfigurado, tocarSupabase } from "@/lib/registro";

// Cron diario (vercel.json): mantiene activo el proyecto gratis de Supabase.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  // Vercel manda "Bearer <CRON_SECRET>" si la variable existe. Sin ella, la ruta solo lee un id.
  const secreto = process.env.CRON_SECRET;
  if (secreto && req.headers.get("authorization") !== `Bearer ${secreto}`) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }
  if (!supabaseConfigurado()) return NextResponse.json({ ok: false, motivo: "sin_supabase" });
  try {
    await tocarSupabase();
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("cron_supabase_fallo", { error: String(e) });
    return NextResponse.json({ ok: false }, { status: 502 });
  }
}
