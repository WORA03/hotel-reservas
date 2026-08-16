const store = require('./store');

const DATOS_INICIALES = {
  habitaciones: [
    { numero: '101', tipo: 'individual', precio: 1500 },
    { numero: '102', tipo: 'individual', precio: 1500 },
    { numero: '201', tipo: 'doble', precio: 2200 },
    { numero: '202', tipo: 'doble', precio: 2200 },
    { numero: '301', tipo: 'suite', precio: 4500 },
    { numero: '401', tipo: 'familiar', precio: 3500 }
  ],
  clientes: [
    { nombre: 'Ana Rodríguez', email: 'ana.rodriguez@example.com', telefono: '809-555-0101' },
    { nombre: 'Luis Martínez', email: 'luis.martinez@example.com', telefono: '809-555-0102' },
    { nombre: 'Carmen Díaz', email: 'carmen.diaz@example.com', telefono: '809-555-0103' }
  ]
};

function sembrar() {
  store.reset();
  for (const h of DATOS_INICIALES.habitaciones) {
    store.crear('habitaciones', h);
  }
  for (const c of DATOS_INICIALES.clientes) {
    store.crear('clientes', c);
  }
  console.log('Base de datos sembrada con datos de demostración.');
  console.log(`- ${store.listar('habitaciones').length} habitaciones`);
  console.log(`- ${store.listar('clientes').length} clientes`);
}

if (require.main === module) {
  sembrar();
}

module.exports = { sembrar, DATOS_INICIALES };
