// Copia a public/productos/dropi las fotos del catálogo que todavía se cargan desde Dropi
// (cloudfront) y cambia sus direcciones en src/lib/catalogo.ts. Así una foto no se rompe si
// Dropi la cambia o la borra, y carga más rápido (webp de máximo 1200 px).
// Correr después de agregar productos con fotos de Dropi: npm run fotos (y luego npm run miniaturas).
import fs from "node:fs";
import crypto from "node:crypto";
import sharp from "sharp";

const CATALOGO = "src/lib/catalogo.ts";
const DESTINO = "public/productos/dropi";
const texto = fs.readFileSync(CATALOGO, "utf8");
const urls = [...new Set(texto.match(/https:\/\/d39ru7awumhhs2\.cloudfront\.net\/[^"'\s]+/g) ?? [])];
fs.mkdirSync(DESTINO, { recursive: true });

let nuevo = texto;
let hechas = 0;
const fallidas = [];
for (const url of urls) {
  const id = url.match(/\/products\/(\d+)\//)?.[1] ?? "x";
  const nombre = `${id}-${crypto.createHash("sha1").update(url).digest("hex").slice(0, 10)}.webp`;
  const archivo = `${DESTINO}/${nombre}`;
  try {
    if (!fs.existsSync(archivo)) {
      const res = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const tipo = res.headers.get("content-type") ?? "";
      if (!tipo.startsWith("image/")) throw new Error(`no es imagen: ${tipo}`);
      const datos = Buffer.from(await res.arrayBuffer());
      await sharp(datos).rotate().resize({ width: 1200, height: 1200, fit: "inside", withoutEnlargement: true }).webp({ quality: 78 }).toFile(archivo);
      hechas++;
    }
    nuevo = nuevo.replaceAll(url, `/productos/dropi/${nombre}`);
  } catch (e) {
    fallidas.push(`${url} → ${e.message}`);
  }
}
fs.writeFileSync(CATALOGO, nuevo);
console.log(`${urls.length} fotos de Dropi: ${hechas} descargadas, ${fallidas.length} fallidas`);
for (const f of fallidas) console.log("  FALLÓ", f);
