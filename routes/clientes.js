const express = require('express');
const store = require('../src/store');
const { validarCliente } = require('../src/validation');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.listar('clientes'));
});

router.get('/:id', (req, res) => {
  const cliente = store.buscar('clientes', Number(req.params.id));
  if (!cliente) return res.status(404).json({ error: 'Cliente no encontrado.' });
  res.json(cliente);
});

router.post('/', (req, res) => {
  const errores = validarCliente(req.body);
  if (errores.length) return res.status(400).json({ errores });
  const cliente = store.crear('clientes', {
    nombre: String(req.body.nombre),
    email: String(req.body.email),
    telefono: String(req.body.telefono)
  });
  res.status(201).json(cliente);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!store.buscar('clientes', id)) {
    return res.status(404).json({ error: 'Cliente no encontrado.' });
  }
  const errores = validarCliente(req.body);
  if (errores.length) return res.status(400).json({ errores });
  const cliente = store.actualizar('clientes', id, {
    nombre: String(req.body.nombre),
    email: String(req.body.email),
    telefono: String(req.body.telefono)
  });
  res.json(cliente);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const tieneReservas = store
    .listar('reservas')
    .some((r) => r.clienteId === id && r.estado !== 'cancelada');
  if (tieneReservas) {
    return res.status(409).json({
      error: 'No se puede eliminar el cliente porque tiene reservas activas.'
    });
  }
  if (!store.eliminar('clientes', id)) {
    return res.status(404).json({ error: 'Cliente no encontrado.' });
  }
  res.status(204).send();
});

module.exports = router;
