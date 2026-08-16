const express = require('express');
const store = require('../src/store');
const { validarHabitacion, validarRangoFechas, habitacionesDisponibles } = require('../src/validation');

const router = express.Router();

router.get('/', (req, res) => {
  res.json(store.listar('habitaciones'));
});

router.get('/disponibles', (req, res) => {
  const { checkin, checkout } = req.query;
  const error = validarRangoFechas(checkin, checkout);
  if (error) return res.status(400).json({ error });
  res.json(habitacionesDisponibles(checkin, checkout));
});

router.get('/:id', (req, res) => {
  const habitacion = store.buscar('habitaciones', Number(req.params.id));
  if (!habitacion) return res.status(404).json({ error: 'Habitación no encontrada.' });
  res.json(habitacion);
});

router.post('/', (req, res) => {
  const errores = validarHabitacion(req.body);
  if (errores.length) return res.status(400).json({ errores });
  const habitacion = store.crear('habitaciones', {
    numero: String(req.body.numero),
    tipo: req.body.tipo,
    precio: Number(req.body.precio)
  });
  res.status(201).json(habitacion);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!store.buscar('habitaciones', id)) {
    return res.status(404).json({ error: 'Habitación no encontrada.' });
  }
  const errores = validarHabitacion({ ...req.body, id });
  if (errores.length) return res.status(400).json({ errores });
  const habitacion = store.actualizar('habitaciones', id, {
    numero: String(req.body.numero),
    tipo: req.body.tipo,
    precio: Number(req.body.precio)
  });
  res.json(habitacion);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const tieneReservas = store
    .listar('reservas')
    .some((r) => r.habitacionId === id && r.estado !== 'cancelada');
  if (tieneReservas) {
    return res.status(409).json({
      error: 'No se puede eliminar la habitación porque tiene reservas activas.'
    });
  }
  if (!store.eliminar('habitaciones', id)) {
    return res.status(404).json({ error: 'Habitación no encontrada.' });
  }
  res.status(204).send();
});

module.exports = router;
