const request = require('supertest');
const { crearApp } = require('../src/app');
const store = require('../src/store');
const { sembrar } = require('../src/seed');

const app = crearApp();

beforeEach(() => {
  store.reset();
  sembrar();
});

function reservaValida() {
  return {
    habitacionId: 1,
    clienteId: 1,
    checkin: '2026-09-01',
    checkout: '2026-09-04'
  };
}

describe('API de Reservas', () => {
  test('POST /api/reservas crea una reserva pendiente y calcula el total', async () => {
    const respuesta = await request(app).post('/api/reservas').send(reservaValida());
    expect(respuesta.status).toBe(201);
    expect(respuesta.body.estado).toBe('pendiente');
    expect(respuesta.body.total).toBe(4500); // 1500 * 3 noches
    expect(respuesta.body).toHaveProperty('habitacion', '101');
    expect(respuesta.body).toHaveProperty('cliente', 'Ana Rodríguez');
  });

  test('POST /api/reservas rechaza fechas invertidas', async () => {
    const respuesta = await request(app).post('/api/reservas').send({
      ...reservaValida(),
      checkin: '2026-09-04',
      checkout: '2026-09-01'
    });
    expect(respuesta.status).toBe(400);
  });

  test('POST /api/reservas rechaza habitación inexistente', async () => {
    const respuesta = await request(app).post('/api/reservas').send({
      ...reservaValida(),
      habitacionId: 999
    });
    expect(respuesta.status).toBe(400);
  });

  test('POST /api/reservas rechaza una habitación ya reservada en el rango', async () => {
    await request(app).post('/api/reservas').send(reservaValida());
    const respuesta = await request(app).post('/api/reservas').send(reservaValida());
    expect(respuesta.status).toBe(400);
    expect(respuesta.body.errores.join()).toContain('disponible');
  });

  test('POST /api/reservas permite reservar fechas no solapadas', async () => {
    await request(app).post('/api/reservas').send(reservaValida());
    const respuesta = await request(app).post('/api/reservas').send({
      ...reservaValida(),
      checkin: '2026-09-05',
      checkout: '2026-09-06'
    });
    expect(respuesta.status).toBe(201);
  });

  test('GET /api/reservas filtra por estado', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'confirmada' });
    const respuesta = await request(app).get('/api/reservas').query({ estado: 'confirmada' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBe(1);
    expect(respuesta.body[0].estado).toBe('confirmada');
  });

  test('PATCH /api/reservas/:id/estado confirma una reserva', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    const respuesta = await request(app)
      .patch(`/api/reservas/${creada.body.id}/estado`)
      .send({ estado: 'confirmada' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.estado).toBe('confirmada');
  });

  test('PATCH /api/reservas/:id/estado rechaza estados inválidos', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    const respuesta = await request(app)
      .patch(`/api/reservas/${creada.body.id}/estado`)
      .send({ estado: 'inexistente' });
    expect(respuesta.status).toBe(400);
  });

  test('PATCH /api/reservas/:id/estado cancela una reserva confirmada', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'confirmada' });
    const respuesta = await request(app)
      .patch(`/api/reservas/${creada.body.id}/estado`)
      .send({ estado: 'cancelada' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.estado).toBe('cancelada');
  });

  test('Una reserva cancelada libera la habitación para nuevas reservas', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'cancelada' });
    const respuesta = await request(app).post('/api/reservas').send(reservaValida());
    expect(respuesta.status).toBe(201);
  });

  test('PUT /api/reservas/:id permite modificar fechas sin conflicto', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    const respuesta = await request(app).put(`/api/reservas/${creada.body.id}`).send({
      habitacionId: 1,
      checkin: '2026-10-01',
      checkout: '2026-10-03'
    });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.checkin).toBe('2026-10-01');
    expect(respuesta.body.total).toBe(3000);
  });

  test('DELETE /api/reservas/:id no permite eliminar una reserva confirmada', async () => {
    const creada = await request(app).post('/api/reservas').send(reservaValida());
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'confirmada' });
    const respuesta = await request(app).delete(`/api/reservas/${creada.body.id}`);
    expect(respuesta.status).toBe(409);
  });

  test('GET /api/reservas/999 devuelve 404', async () => {
    const respuesta = await request(app).get('/api/reservas/999');
    expect(respuesta.status).toBe(404);
  });
});
