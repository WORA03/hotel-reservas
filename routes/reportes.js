const express = require('express');
const store = require('../src/store');
const { validarRangoFechas } = require('../src/validation');

const router = express.Router();

router.get('/ocupacion', (req, res) => {
  const { checkin, checkout } = req.query;
  const error = validarRangoFechas(checkin, checkout);
  if (error) return res.status(400).json({ error });

  const habitaciones = store.listar('habitaciones');
  const totalHabitaciones = habitaciones.length;

  const reservas = store
    .listar('reservas')
    .filter((r) => r.estado !== 'cancelada');

  const ocupadas = habitaciones.filter((h) =>
    reservas.some(
      (r) =>
        r.habitacionId === h.id &&
        r.checkin < checkout &&
        checkin < r.checkout
    )
  );

  const ingresos = reservas
    .filter((r) => r.estado === 'confirmada' && r.checkin >= checkin && r.checkin < checkout)
    .reduce((suma, r) => suma + r.total, 0);

  res.json({
    rango: { checkin, checkout },
    totalHabitaciones,
    habitacionesOcupadas: ocupadas.length,
    habitacionesDisponibles: totalHabitaciones - ocupadas.length,
    porcentajeOcupacion: totalHabitaciones === 0 ? 0 : Math.round((ocupadas.length / totalHabitaciones) * 100),
    ingresosEsperados: ingresos
  });
});

module.exports = router;
