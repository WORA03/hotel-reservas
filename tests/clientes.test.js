const request = require('supertest');
const { crearApp } = require('../src/app');
const store = require('../src/store');
const { sembrar } = require('../src/seed');

const app = crearApp();

beforeEach(() => {
  store.reset();
  sembrar();
});

describe('API de Clientes', () => {
  test('GET /api/clientes devuelve los clientes sembrados', async () => {
    const respuesta = await request(app).get('/api/clientes');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.length).toBeGreaterThanOrEqual(3);
  });

  test('POST /api/clientes crea un cliente válido', async () => {
    const respuesta = await request(app).post('/api/clientes').send({
      nombre: 'Juan Pérez',
      email: 'juan.perez@example.com',
      telefono: '829-555-0199'
    });
    expect(respuesta.status).toBe(201);
    expect(respuesta.body).toHaveProperty('nombre', 'Juan Pérez');
  });

  test('POST /api/clientes rechaza un correo inválido', async () => {
    const respuesta = await request(app).post('/api/clientes').send({
      nombre: 'Pedro López',
      email: 'correo-invalido',
      telefono: '829-555-0198'
    });
    expect(respuesta.status).toBe(400);
  });

  test('POST /api/clientes rechaza un nombre vacío', async () => {
    const respuesta = await request(app).post('/api/clientes').send({
      nombre: '',
      email: 'x@example.com',
      telefono: '829-555-0197'
    });
    expect(respuesta.status).toBe(400);
  });

  test('GET /api/clientes/:id devuelve un cliente', async () => {
    const respuesta = await request(app).get('/api/clientes/1');
    expect(respuesta.status).toBe(200);
    expect(respuesta.body).toHaveProperty('nombre', 'Ana Rodríguez');
  });

  test('GET /api/clientes/999 devuelve 404', async () => {
    const respuesta = await request(app).get('/api/clientes/999');
    expect(respuesta.status).toBe(404);
  });

  test('PUT /api/clientes/:id actualiza un cliente', async () => {
    const respuesta = await request(app).put('/api/clientes/1').send({
      nombre: 'Ana Rodríguez',
      email: 'ana.rodriguez@example.com',
      telefono: '809-555-0181'
    });
    expect(respuesta.status).toBe(200);
    expect(respuesta.body.telefono).toBe('809-555-0181');
  });

  test('DELETE /api/clientes/:id elimina un cliente sin reservas', async () => {
    const respuesta = await request(app).delete('/api/clientes/3');
    expect(respuesta.status).toBe(204);
  });
});
