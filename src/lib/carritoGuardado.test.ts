// Tests del carrito que comparten varias pestañas. Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { carritoVisible, limpiarCarrito, limpiarFavoritos } from "./carritoGuardado";

const color = (...ids: string[]) => ({ variantes: { etiqueta: "Color" as const, opciones: ids.map((id) => ({ id, nombre: id })) } });
const viejo = { moka: {}, mug: color("negro") };
const nuevo = { ...viejo, filtros: {}, mug: color("negro", "verde") };
const guardado = [
  { slug: "moka", cantidad: 1 },
  { slug: "filtros", cantidad: 2 },
  { slug: "mug", variante: "verde", cantidad: 1 },
];

test("una pestaña vieja conserva lo que no conoce y solo muestra lo que sí", () => {
  const enVieja = limpiarCarrito(guardado);
  assert.deepEqual(enVieja, guardado); // es lo que vuelve a guardar
  assert.deepEqual(carritoVisible(enVieja, viejo), [guardado[0]]);
  assert.deepEqual(carritoVisible(enVieja, nuevo), guardado);
});

test("leer lo guardado dos veces da lo mismo: las pestañas no se responden sin fin", () => {
  const una = limpiarCarrito([...guardado, guardado[0], { slug: "moka", cantidad: 99, variante: "" }, null, { cantidad: 3 }]);
  assert.equal(JSON.stringify(limpiarCarrito(JSON.parse(JSON.stringify(una)))), JSON.stringify(una));
  assert.equal(JSON.stringify(una), JSON.stringify(guardado));
});

test("al abrir la página se quita lo que ya no se vende y la opción que ya no existe", () => {
  assert.deepEqual(limpiarCarrito(guardado, viejo), [guardado[0], { slug: "mug", cantidad: 1 }]);
  assert.deepEqual(limpiarCarrito("dañado", viejo), []);
  assert.deepEqual(limpiarCarrito([{ slug: "moka", cantidad: "x" }], viejo), [{ slug: "moka", cantidad: 1 }]);
});

test("los favoritos siguen la misma regla", () => {
  assert.deepEqual(limpiarFavoritos(["moka", "filtros", "moka", 3]), ["moka", "filtros"]);
  assert.deepEqual(limpiarFavoritos(["moka", "filtros"], viejo), ["moka"]);
});
