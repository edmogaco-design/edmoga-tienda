// Tests de la lista de municipios del checkout: datos, validación, tarifas y pagos anteriores.
// Correr: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { PRODUCTOS } from "./catalogo";
import { buscarCiudad, ciudadDropi, ciudadesDe, ciudadRegistro } from "./ciudades";
import { DEPARTAMENTOS, normalizarDropi, type Departamento } from "./departamentos";
import { cuerpoPedidoDropi } from "./dropi";
import { costoEnvio } from "./envios";
import { codigoDesde, lineasDe, pedidoPagadoSchema, pedidoSchema } from "./pedido";

const pedido = {
  idSolicitud: "123e4567-e89b-12d3-a456-426614174000",
  items: [{ producto: PRODUCTOS[0].slug, cantidad: 1 }],
  nombre: "Ana María Pérez",
  telefono: "3001234567",
  departamento: "Antioquia" as Departamento,
  ciudad: "Medellín",
  direccion: "Calle 10 # 20-30",
  autorizaDatos: true,
};
const validar = (departamento: string, ciudad: string) => pedidoSchema.safeParse({ ...pedido, departamento, ciudad });

test("ciudades: cada departamento tiene las suyas, sin duplicados ni nombres ambiguos", () => {
  let total = 0;
  for (const d of DEPARTAMENTOS) {
    const lista = ciudadesDe(d);
    total += lista.length;
    assert.ok(lista.length > 0, d);
    assert.equal(new Set(lista.map((c) => normalizarDropi(c.nombre))).size, lista.length, `${d}: nombre repetido`);
    assert.equal(new Set(lista.map((c) => c.dropi)).size, lista.length, `${d}: nombre de Dropi repetido`);
    for (const c of lista) {
      // Cada nombre, el de la tienda o el de Dropi, lleva a su propia ciudad y pasa la validación.
      assert.deepEqual(buscarCiudad(d, c.nombre), c);
      assert.deepEqual(buscarCiudad(d, c.dropi), c);
      assert.equal(validar(d, c.nombre).success, true, `${d}: ${c.nombre}`);
    }
  }
  assert.equal(total, 1106);
});

test("ciudades: Bogotá es la única de su departamento y no se repite en Cundinamarca", () => {
  assert.deepEqual(ciudadesDe("Bogotá D.C."), [{ nombre: "Bogotá", dropi: "BOGOTA" }]);
  assert.equal(buscarCiudad("Cundinamarca", "Bogotá"), undefined);
  assert.deepEqual(ciudadesDe("San Andrés y Providencia").map((c) => c.nombre), ["San Andrés", "Providencia"]);
});

test("pedido: rechaza una ciudad de otro departamento o inventada, con el error en el campo ciudad", () => {
  for (const [d, c] of [["Antioquia", "Cali"], ["Cundinamarca", "Bogotá"], ["Quindío", "Medellín"], ["Huila", "Ciudad Gótica"]]) {
    const r = validar(d, c);
    assert.equal(r.success, false, `${d}: ${c}`);
    assert.deepEqual(!r.success && r.error.issues.map((i) => i.path.join(".")), ["ciudad"]);
  }
});

test("pedido: otras formas de escribir la ciudad quedan con el nombre de la lista", () => {
  for (const [d, escrito, nombre] of [
    ["Valle del Cauca", "Santiago de Cali", "Cali"],
    ["Antioquia", " medellin ", "Medellín"],
    ["Bogotá D.C.", "Bogotá D.C.", "Bogotá"],
    ["Cauca", "Patía", "Patía (El Bordo)"],
  ]) {
    const r = validar(d, escrito);
    assert.equal(r.success && r.data.ciudad, nombre);
  }
});

test("Dropi recibe su nombre exacto y el registro lo muestra cuando es distinto", () => {
  const cuerpo = (departamento: Departamento, ciudad: string) => {
    const p = pedidoPagadoSchema.parse({ ...pedido, departamento, ciudad });
    return cuerpoPedidoDropi(p, lineasDe(p.items, PRODUCTOS)![0], "EDM-1");
  };
  assert.deepEqual([cuerpo("Bogotá D.C.", "Bogotá").state, cuerpo("Bogotá D.C.", "Bogotá").city], ["CUNDINAMARCA", "BOGOTA"]);
  assert.equal(cuerpo("Quindío", "Armenia").city, "ARMENIA (Q)");
  assert.equal(cuerpo("Antioquia", "Armenia").city, "ARMENIA");
  assert.equal(cuerpo("Antioquia", "Vereda El Salado").city, "VEREDA EL SALADO"); // escrita a mano, sin lista
  assert.equal(ciudadDropi("Nariño", "Los Andes (Sotomayor)"), "SOTOMAYOR");
  assert.equal(ciudadRegistro("Norte de Santander", "Cúcuta"), "Cúcuta");
  assert.equal(ciudadRegistro("Quindío", "Armenia"), "Armenia [Dropi: ARMENIA (Q)]");
});

test("envío: las tarifas de toda la lista son las mismas de antes", () => {
  const principales = [
    "Antioquia|Medellín", "Atlántico|Barranquilla", "Bogotá D.C.|Bogotá", "Caldas|Manizales",
    "Quindío|Armenia", "Risaralda|Pereira", "Santander|Bucaramanga", "Valle del Cauca|Cali",
  ];
  const apartados = ["Amazonas", "Guainía", "Guaviare", "San Andrés y Providencia", "Vaupés", "Vichada"];
  for (const d of DEPARTAMENTOS)
    for (const { nombre } of ciudadesDe(d)) {
      const valor = principales.includes(`${d}|${nombre}`) ? 18000 : apartados.includes(d) ? 42000 : 24000;
      assert.equal(costoEnvio(d, nombre), valor, `${d}: ${nombre}`);
    }
});

test("pago con Bold iniciado con la ciudad escrita a mano: la ruta de confirmar no lo rechaza", async (t) => {
  const viejo = { ...pedido, ciudad: "medellin, barrio Laureles" };
  assert.equal(pedidoSchema.safeParse(viejo).success, false);
  const orden = `${codigoDesde(pedido.idSolicitud)}-ABCD1234`;
  // Bold simulado: no sale ninguna petición real.
  t.mock.method(globalThis, "fetch", async () => Response.json({ payment_status: "PENDING", reference_id: orden }));
  const { POST } = await import("../app/api/pago/confirmar/route");
  const { items, ...resto } = viejo;
  for (const cuerpo of [viejo, { ...resto, producto: items[0].producto, cantidad: 1 }]) {
    const res = await POST(new Request("http://localhost", { method: "POST", body: JSON.stringify({ orden, pedido: cuerpo }) }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).estado, "PENDING");
  }
});
