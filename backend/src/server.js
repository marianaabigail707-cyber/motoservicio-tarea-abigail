const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let pedidos = [
  {
    id: 1,
    nombre: "Valeria",
    fecha: "2026-11-29",
    estatus: "Pendiente",
    estado_id: 1,
    categoria_id: 1,
    cliente_id: 1,
    precio: 28.75,
    direccion_destino: "Av. Benavides 245 #420",
  },
];

let clientes = [
  {
    id: 1,
    nombre: "Ana",
    apellido_paterno: "Lopez",
    telefono: "0000000001",
    direccion: "Direccion de ejemplo 1",
    correo: "ana.lopez@example.com",
  },
];

let categorias = [
  { id: 1, nombre: "Repuestos" },
  { id: 2, nombre: "Accesorios" },
];

// Cancelar pedido
app.patch("/api/pedidos/:id/cancelar", (req, res) => {
  const id = Number(req.params.id);
  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) {
    return res.status(404).json({ mensaje: "Pedido no encontrado" });
  }

  pedido.estatus = "Cancelado";
  pedido.estado_id = 4;

  return res.json({ mensaje: "Pedido cancelado", pedido });
});

// Modificar pedido (PATCH = parcial, PUT = completo)
app.patch("/api/pedidos/:id", (req, res) => {
  const id = Number(req.params.id);
  const pedido = pedidos.find((p) => p.id === id);

  if (!pedido) {
    return res.status(404).json({ mensaje: "Pedido no encontrado" });
  }

  Object.assign(pedido, req.body);
  return res.json({ mensaje: "Pedido actualizado parcialmente (PATCH)", pedido });
});

app.put("/api/pedidos/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = pedidos.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Pedido no encontrado" });
  }

  pedidos[index] = { id, ...req.body };
  return res.json({ mensaje: "Pedido reemplazado completo (PUT)", pedido: pedidos[index] });
});

// Modificar cliente (PATCH = parcial, PUT = completo)
app.patch("/api/clientes/:id", (req, res) => {
  const id = Number(req.params.id);
  const cliente = clientes.find((c) => c.id === id);

  if (!cliente) {
    return res.status(404).json({ mensaje: "Cliente no encontrado" });
  }

  Object.assign(cliente, req.body);
  return res.json({ mensaje: "Cliente actualizado parcialmente (PATCH)", cliente });
});

app.put("/api/clientes/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = clientes.findIndex((c) => c.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Cliente no encontrado" });
  }

  clientes[index] = { id, ...req.body };
  return res.json({ mensaje: "Cliente reemplazado completo (PUT)", cliente: clientes[index] });
});

// Modificar categoria (PATCH = parcial, PUT = completo)
app.patch("/api/categorias/:id", (req, res) => {
  const id = Number(req.params.id);
  const categoria = categorias.find((cat) => cat.id === id);

  if (!categoria) {
    return res.status(404).json({ mensaje: "Categoria no encontrada" });
  }

  Object.assign(categoria, req.body);
  return res.json({ mensaje: "Categoria actualizada parcialmente (PATCH)", categoria });
});

app.put("/api/categorias/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = categorias.findIndex((cat) => cat.id === id);

  if (index === -1) {
    return res.status(404).json({ mensaje: "Categoria no encontrada" });
  }

  categorias[index] = { id, ...req.body };
  return res.json({ mensaje: "Categoria reemplazada completa (PUT)", categoria: categorias[index] });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});