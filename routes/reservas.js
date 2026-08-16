const express = require('express');
const store = require('../src/store');
const {
  validarReserva,
  validarEstado,
  habitacionDisponible
} = require('../src/validation');

const router = express.Router();

function enriquecer(reserva) {
  const habitacion = store.buscar('habitaciones', reserva.habitacionId);
  const cliente = store.buscar('clientes', reserva.clienteId);
  return {
    ...reserva,
    habitacion: habitacion ? habitacion.numero : null,
    cliente: cliente ? cliente.nombre : null
  };
}

function calcularTotal(checkin, checkout, precio) {
  const dias = Math.max(0, (new Date(checkout) - new Date(checkin)) / 86400000);
  return Math.round(precio * dias);
}

router.get('/', (req, res) => {
  const { estado } = req.query;
  let reservas = store.listar('reservas');
  if (estado) {
    reservas = reservas.filter((r) => r.estado === estado);
  }
  res.json(reservas.map(enriquecer));
});

router.get('/:id', (req, res) => {
  const reserva = store.buscar('reservas', Number(req.params.id));
  if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada.' });
  res.json(enriquecer(reserva));
});

router.post('/', (req, res) => {
  const errores = validarReserva(req.body);
  if (errores.length) return res.status(400).json({ errores });

  const habitacion = store.buscar('habitaciones', req.body.habitacionId);
  const total = calcularTotal(req.body.checkin, req.body.checkout, habitacion.precio);

  const reserva = store.crear('reservas', {
    habitacionId: req.body.habitacionId,
    clienteId: req.body.clienteId,
    checkin: req.body.checkin,
    checkout: req.body.checkout,
    estado: 'pendiente',
    total,
    creadaEn: new Date().toISOString()
  });
  res.status(201).json(enriquecer(reserva));
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const reserva = store.buscar('reservas', id);
  if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada.' });
  if (reserva.estado === 'cancelada') {
    return res.status(409).json({ error: 'No se puede modificar una reserva cancelada.' });
  }
  const habitacionId = req.body.habitacionId || reserva.habitacionId;
  const clienteId = req.body.clienteId || reserva.clienteId;
  const errores = validarReserva({ ...req.body, habitacionId, clienteId }, id);
  if (errores.length) return res.status(400).json({ errores });

  const habitacion = store.buscar('habitaciones', habitacionId);
  const total = calcularTotal(req.body.checkin, req.body.checkout, habitacion.precio);

  const actualizada = store.actualizar('reservas', id, {
    habitacionId,
    clienteId,
    checkin: req.body.checkin,
    checkout: req.body.checkout,
    total
  });
  res.json(enriquecer(actualizada));
});

router.patch('/:id/estado', (req, res) => {
  const id = Number(req.params.id);
  const reserva = store.buscar('reservas', id);
  if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada.' });

  const error = validarEstado(req.body.estado);
  if (error) return res.status(400).json({ error });

  if (req.body.estado === 'confirmada' && !habitacionDisponible(reserva.habitacionId, reserva.checkin, reserva.checkout, id)) {
    return res.status(409).json({ error: 'No se puede confirmar: la habitación ya no está disponible.' });
  }

  const actualizada = store.actualizar('reservas', id, { estado: req.body.estado });
  res.json(enriquecer(actualizada));
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const reserva = store.buscar('reservas', id);
  if (!reserva) return res.status(404).json({ error: 'Reserva no encontrada.' });
  if (reserva.estado === 'confirmada') {
    return res.status(409).json({ error: 'Una reserva confirmada solo puede cancelarse.' });
  }
  if (!store.eliminar('reservas', id)) {
    return res.status(404).json({ error: 'Reserva no encontrada.' });
  }
  res.status(204).send();
});

module.exports = router;
