// Crea la versión pequeña (480 px) de cada foto de public/productos en public/productos/mini.
// Correr después de agregar fotos: npm run miniaturas. La prueba del catálogo avisa si falta alguna.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ORIGEN = "public/productos";
const DESTINO = `${ORIGEN}/mini`;
const fotos = fs.readdirSync(ORIGEN, { recursive: true }).map((f) => f.replaceAll("\\", "/")).filter((f) => f.endsWith(".webp") && !f.startsWith("mini/"));
let nuevas = 0;
for (const f of fotos) {
  const salida = `${DESTINO}/${f}`;
  if (fs.existsSync(salida)) continue;
  fs.mkdirSync(path.dirname(salida), { recursive: true });
  await sharp(`${ORIGEN}/${f}`).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 74 }).toFile(salida);
  nuevas++;
}
console.log(`${nuevas} miniaturas nuevas de ${fotos.length} fotos`);
