const request = require('supertest');
const { crearApp } = require('../src/app');
const store = require('../src/store');
const { sembrar } = require('../src/seed');

const app = crearApp();

beforeEach(() => {
  store.reset();
  sembrar();
});

describe('Disponibilidad y Reportes', () => {
  test('Una habitación ocupada no aparece en habitaciones disponibles', async () => {
    await request(app).post('/api/reservas').send({
      habitacionId: 1,
      clienteId: 1,
      checkin: '2026-09-01',
      checkout: '2026-09-04'
    });
    const respuesta = await request(app)
      .get('/api/habitaciones/disponibles')
      .query({ checkin: '2026-09-02', checkout: '2026-09-03' });
    const numeros = respuesta.body.map((h) => h.numero);
    expect(respuesta.status).toBe(200);
    expect(numeros).not.toContain('101');
  });

  test('Rango adyacente (misma fecha de salida/entrada) no se considera solapamiento', async () => {
    await request(app).post('/api/reservas').send({
      habitacionId: 1,
      clienteId: 1,
      checkin: '2026-09-01',
      checkout: '2026-09-04'
    });
    const respuesta = await request(app)
      .get('/api/habitaciones/disponibles')
      .query({ checkin: '2026-09-04', checkout: '2026-09-06' });
    expect(respuesta.body.some((h) => h.numero === '101')).toBe(true);
  });

  test('GET /api/reportes/ocupacion calcula porcentaje e ingresos', async () => {
    const creada = await request(app).post('/api/reservas').send({
      habitacionId: 1,
      clienteId: 1,
      checkin: '2026-09-01',
      checkout: '2026-09-04'
    });
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'confirmada' });
    const respuesta = await request(app)
      .get('/api/reportes/ocupacion')
      .query({ checkin: '2026-09-01', checkout: '2026-09-05' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.habitacionesOcupadas).toBe(1);
    expect(respuesta.body.porcentajeOcupacion).toBeGreaterThan(0);
    expect(respuesta.body.ingresosEsperados).toBe(4500);
  });

  test('GET /api/reportes/ocupacion valida fechas', async () => {
    const respuesta = await request(app)
      .get('/api/reportes/ocupacion')
      .query({ checkin: 'no-valida', checkout: '2026-09-05' });
    expect(respuesta.status).toBe(400);
  });

  test('Una reserva cancelada no cuenta como ocupación', async () => {
    const creada = await request(app).post('/api/reservas').send({
      habitacionId: 1,
      clienteId: 1,
      checkin: '2026-09-01',
      checkout: '2026-09-04'
    });
    await request(app).patch(`/api/reservas/${creada.body.id}/estado`).send({ estado: 'cancelada' });
    const respuesta = await request(app)
      .get('/api/reportes/ocupacion')
      .query({ checkin: '2026-09-01', checkout: '2026-09-05' });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.habitacionesOcupadas).toBe(0);
  });

  test('GET /api/salud indica que el servicio responde', async () => {
    const respuesta = await request(app).get('/api/salud');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.estado).toBe('ok');
  });

  test('Ruta inexistente devuelve 404', async () => {
    const respuesta = await request(app).get('/api/inexistente');
    expect(respuesta.status).toBe(404);
  });
});
