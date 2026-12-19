// Fotos del catálogo: que existan, que no pesen de más y que cada sección tenga portada.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { CATEGORIAS, PRODUCTOS, SECCIONES, fotoSeccion } from "./catalogo";

test("cada foto propia existe y tiene miniatura (npm run miniaturas)", () => {
  for (const p of PRODUCTOS) {
    for (const foto of p.imagenes.filter((i) => i.startsWith("/productos/"))) {
      assert.ok(existsSync(`public${foto}`), foto);
      assert.ok(existsSync(`public${foto.replace("/productos/", "/productos/mini/")}`), `falta miniatura: ${foto}`);
    }
  }
});

test("la portada de cada sección es un producto a la venta de esa sección", () => {
  for (const s of SECCIONES) {
    const p = PRODUCTOS.find((x) => x.slug === CATEGORIAS[s].portada);
    assert.equal(p?.categoria, s);
    assert.equal(fotoSeccion(s), p?.imagenes[0]);
  }
});
