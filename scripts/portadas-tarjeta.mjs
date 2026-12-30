// Rehace portadas "modo tarjeta" mostrando la foto del proveedor completa, sin recortarla.
// Uso: node scripts/portadas-tarjeta.mjs <slug>=<foto-fuente> ...   (rutas desde /public)
// Después: npm run miniaturas.
import sharp from "sharp";

const LADO = 1200;
const CAJA = 900; // la foto cabe dentro de 900 x 900
const RADIO = 36;

const fondo = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${LADO}" height="${LADO}">
  <defs><radialGradient id="g" cx="50%" cy="45%" r="75%">
    <stop offset="0" stop-color="#f8f7f3"/><stop offset="1" stop-color="#ebe8e1"/>
  </radialGradient></defs>
  <rect width="100%" height="100%" fill="url(#g)"/></svg>`);

for (const arg of process.argv.slice(2)) {
  const [slug, fuente] = arg.split("=");
  const foto = await sharp(`public${fuente}`).rotate()
    .resize(CAJA, CAJA, { fit: "inside", withoutEnlargement: false }).png().toBuffer();
  const { width: w, height: h } = await sharp(foto).metadata();
  const mascara = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" rx="${RADIO}" fill="#fff"/></svg>`);
  const tarjeta = await sharp(foto).ensureAlpha().composite([{ input: mascara, blend: "dest-in" }]).png().toBuffer();
  const sombra = await sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w + 120}" height="${h + 120}"><rect x="60" y="72" width="${w}" height="${h}" rx="${RADIO}" fill="rgba(60,50,35,0.28)"/></svg>`)).blur(22).png().toBuffer();
  const x = Math.round((LADO - w) / 2), y = Math.round((LADO - h) / 2) - 10;
  await sharp(fondo).composite([
    { input: sombra, left: x - 60, top: y - 60 },
    { input: tarjeta, left: x, top: y },
  ]).webp({ quality: 82 }).toFile(`public/productos/${slug}.webp`);
  console.log("ok", slug, `${w}x${h}`);
}
