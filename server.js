const { crearApp } = require('./src/app');
const { sembrar } = require('./src/seed');

const PORT = process.env.PORT || 3000;

const existeDato = require('./src/store').listar('habitaciones').length > 0;
if (!existeDato) {
  sembrar();
}

const app = crearApp();

app.listen(PORT, () => {
  console.log('========================================');
  console.log('  HOTEL SERENO - Sistema de Reservas');
  console.log(`  API disponible en: http://localhost:${PORT}`);
  console.log('========================================');
});
