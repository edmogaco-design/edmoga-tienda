// Tests de opiniones: nombre público, compra verificada, promedio y validación.
// Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { PRODUCTOS } from "./catalogo";
import { compraIncluye, nombrePublico, resenaSchema, resumenResenas } from "./resenas";

test("nombre público: nombre y la inicial del apellido", () => {
  assert.equal(nombrePublico("laura marcela GÓMEZ"), "Laura G.");
  assert.equal(nombrePublico("  ana  "), "Ana");
  assert.equal(nombrePublico(""), "Cliente");
});

test("compra verificada: el pedido incluye el producto, sin importar tildes ni color", () => {
  assert.ok(compraIncluye("Picadora manual de presión x1 + Sartén (Negro) x2", "Picadora manual de presion"));
  assert.ok(compraIncluye("Sartén (Negro) x2", "Sartén"));
  assert.ok(!compraIncluye("Sartén (Negro) x2", "Picadora manual de presión"));
});

test("promedio con un decimal", () => {
  assert.deepEqual(resumenResenas([]), { cantidad: 0, promedio: 0 });
  assert.deepEqual(resumenResenas([{ estrellas: 5 }, { estrellas: 4 }, { estrellas: 4 }]), { cantidad: 3, promedio: 4.3 });
});

test("validación: código EDM, celular con o sin 57, 1 a 5 estrellas", () => {
  const base = { slug: PRODUCTOS[0].slug, codigo: "edm-1a2b3c4d", telefono: "+57 300 123 4567", nombre: "Ana", estrellas: 5, texto: "Muy buen producto, llegó rápido." };
  const ok = resenaSchema.parse(base);
  assert.equal(ok.codigo, "EDM-1A2B3C4D");
  assert.equal(ok.telefono, "3001234567");
  assert.ok(!resenaSchema.safeParse({ ...base, codigo: "EDM-123" }).success);
  assert.ok(!resenaSchema.safeParse({ ...base, estrellas: 6 }).success);
  assert.ok(!resenaSchema.safeParse({ ...base, texto: "bien" }).success);
  assert.ok(!resenaSchema.safeParse({ ...base, slug: "no-existe" }).success);
});
