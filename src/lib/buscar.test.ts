// Tests del buscador: plurales, tildes y errores de escritura.
// Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { buscarProductos } from "./buscar";

const hay = (q: string) => buscarProductos(q).length > 0;

test("encuentra con errores de escritura", () => {
  for (const q of ["cafetra", "audifnos", "licuadra", "picadra", "perfme"]) assert.ok(hay(q), q);
});

test("tildes y plurales", () => {
  assert.ok(hay("audífonos"));
  assert.ok(hay("cafeteras"));
});

test("lo exacto va primero y lo que no existe no trae nada", () => {
  assert.match(buscarProductos("cafetera")[0].nombre.toLowerCase(), /cafetera/);
  assert.equal(buscarProductos("zzzz qqqq").length, 0);
});
