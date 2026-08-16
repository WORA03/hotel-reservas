const request = require('supertest');
const { crearApp } = require('../src/app');
const store = require('../src/store');
const { sembrar } = require('../src/seed');

const app = crearApp();

beforeEach(() => {
  store.reset();
  sembrar();
});

describe('API de Habitaciones', () => {
  test('GET /api/habitaciones devuelve las habitaciones sembradas', async () => {
    const respuesta = await request(app).get('/api/habitaciones');
    expect(respuesta.status).toBe(200);
    expect(Array.isArray(respuesta.body)).toBe(true);
    expect(respuesta.body.length).toBeGreaterThanOrEqual(6);
  });

  test('GET /api/habitaciones/:id devuelve una habitación existente', async () => {
    const respuesta = await request(app).get('/api/habitaciones/1');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toHaveProperty('numero', '101');
    expect(respuesta.body).toHaveProperty('precio');
  });

  test('GET /api/habitaciones/999 devuelve 404 si no existe', async () => {
    const respuesta = await request(app).get('/api/habitaciones/999');
    expect(respuesta.status).toBe(404);
  });

  test('POST /api/habitaciones crea una habitación válida', async () => {
    const respuesta = await request(app).post('/api/habitaciones').send({
      numero: '501',
      tipo: 'suite',
      precio: 5000
    });
    expect(respuesta.status).toBe(201);
    expect(respuesta.body).toMatchObject({ numero: '501', tipo: 'suite', precio: 5000 });
  });

  test('POST /api/habitaciones rechaza un número duplicado', async () => {
    const respuesta = await request(app).post('/api/habitaciones').send({
      numero: '101',
      tipo: 'doble',
      precio: 2000
    });
    expect(respuesta.status).toBe(400);
    expect(respuesta.body.errores.join()).toContain('número');
  });

  test('POST /api/habitaciones rechaza un precio no positivo', async () => {
    const respuesta = await request(app).post('/api/habitaciones').send({
      numero: '502',
      tipo: 'doble',
      precio: 0
    });
    expect(respuesta.status).toBe(400);
  });

  test('PUT /api/habitaciones/:id actualiza una habitación', async () => {
    const respuesta = await request(app).put('/api/habitaciones/1').send({
      numero: '101',
      tipo: 'individual',
      precio: 1700
    });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.precio).toBe(1700);
  });

  test('DELETE /api/habitaciones/:id elimina una habitación sin reservas', async () => {
    const respuesta = await request(app).delete('/api/habitaciones/6');
    expect(respuesta.status).toBe(204);
  });

  test('GET /api/habitaciones/disponibles filtra por rango de fechas', async () => {
    const respuesta = await request(app)
      .get('/api/habitaciones/disponibles')
      .query({ checkin: '2026-09-01', checkout: '2026-09-05' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBeGreaterThanOrEqual(6);
  });

  test('GET /api/habitaciones/disponibles valida fechas inválidas', async () => {
    const respuesta = await request(app)
      .get('/api/habitaciones/disponibles')
      .query({ checkin: '01/09/2026', checkout: '2026-09-05' });
    expect(respuesta.status).toBe(400);
  });
});
