const express = require('express');
const path = require('path');

const habitaciones = require('../routes/habitaciones');
const clientes = require('../routes/clientes');
const reservas = require('../routes/reservas');
const reportes = require('../routes/reportes');

function crearApp() {
  const app = express();

  app.use(express.json());
  app.use(express.static(path.join(__dirname, '..', 'public')));

  app.get('/api/salud', (req, res) => {
    res.json({ estado: 'ok', servicio: 'Hotel Sereno - API de Reservas' });
  });

  app.use('/api/habitaciones', habitaciones);
  app.use('/api/clientes', clientes);
  app.use('/api/reservas', reservas);
  app.use('/api/reportes', reportes);

  app.use((req, res) => {
    res.status(404).json({ error: 'Ruta no encontrada.' });
  });

  app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
      return res.status(400).json({ error: 'El cuerpo de la solicitud tiene un JSON inválido.' });
    }
    console.error(err);
    res.status(500).json({ error: 'Error interno del servidor.' });
  });

  return app;
}

module.exports = { crearApp };
