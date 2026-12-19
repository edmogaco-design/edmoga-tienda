import assert from "node:assert/strict";
import { after, beforeEach, test } from "node:test";

// unaVez.ts lee estas variables al cargarse: van antes del import dinámico.
process.env.KV_REST_API_URL = "https://redis.test";
process.env.KV_REST_API_TOKEN = "prueba";
process.env.SUPABASE_URL = "https://supabase.test";
process.env.SUPABASE_SERVICE_ROLE_KEY = "prueba";

const fetchReal = globalThis.fetch;
let llamadas: string[] = [];
let caida = "";
globalThis.fetch = (async (url: string | URL | Request) => {
  const host = new URL(String(url)).host;
  llamadas.push(host);
  if (host === caida) throw new TypeError("fetch failed");
  return Response.json(host === "redis.test" ? { result: "OK" } : []);
}) as typeof fetch;
after(() => {
  globalThis.fetch = fetchReal;
});

beforeEach(() => {
  llamadas = [];
  caida = "";
  delete process.env.CRON_SECRET;
});

async function llamar(autorizacion?: string) {
  const { GET } = await import("../app/api/cron/mantener-activo/route");
  const res = await GET(
    new Request("https://edmoga.test/api/cron/mantener-activo", {
      headers: autorizacion ? { authorization: autorizacion } : {},
    }),
  );
  return { status: res.status, cuerpo: await res.json() };
}

test("cron: usa las dos bases", async () => {
  assert.deepEqual(await llamar(), { status: 200, cuerpo: { ok: true, supabase: "ok", upstash: "ok" } });
  assert.deepEqual(llamadas.sort(), ["redis.test", "supabase.test"]);
});

test("cron: si una base falla, la otra igual se usa", async () => {
  caida = "supabase.test";
  assert.deepEqual(await llamar(), { status: 502, cuerpo: { ok: false, supabase: "fallo", upstash: "ok" } });
  caida = "redis.test";
  assert.deepEqual(await llamar(), { status: 502, cuerpo: { ok: false, supabase: "ok", upstash: "fallo" } });
});

test("cron: con CRON_SECRET solo responde a Vercel", async () => {
  process.env.CRON_SECRET = "secreto-de-prueba";
  assert.equal((await llamar()).status, 401);
  assert.equal(llamadas.length, 0);
  assert.equal((await llamar("Bearer secreto-de-prueba")).status, 200);
});
