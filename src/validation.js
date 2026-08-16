const store = require('./store');

const TIPOS_HABITACION = ['individual', 'doble', 'suite', 'familiar'];
const ESTADOS_RESERVA = ['pendiente', 'confirmada', 'cancelada', 'completada'];

function esFechaValida(fecha) {
  if (typeof fecha !== 'string') return false;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  const [anio, mes, dia] = fecha.split('-').map(Number);
  const d = new Date(Date.UTC(anio, mes - 1, dia));
  return d.getUTCFullYear() === anio && d.getUTCMonth() === mes - 1 && d.getUTCDate() === dia;
}

function validarRangoFechas(checkin, checkout) {
  if (!esFechaValida(checkin) || !esFechaValida(checkout)) {
    return 'Las fechas deben tener formato AAAA-MM-DD y ser válidas.';
  }
  if (checkout <= checkin) {
    return 'La fecha de salida debe ser posterior a la de entrada.';
  }
  return null;
}

function validarHabitacion(datos) {
  const errores = [];
  if (!datos.numero || String(datos.numero).trim() === '') {
    errores.push('El número de habitación es obligatorio.');
  }
  if (!datos.tipo || !TIPOS_HABITACION.includes(datos.tipo)) {
    errores.push(`El tipo debe ser uno de: ${TIPOS_HABITACION.join(', ')}.`);
  }
  if (!Number.isFinite(datos.precio) || datos.precio <= 0) {
    errores.push('El precio debe ser un número mayor que 0.');
  }
  const duplicado = store
    .listar('habitaciones')
    .find((h) => h.numero === String(datos.numero) && h.id !== datos.id);
  if (duplicado) {
    errores.push('Ya existe una habitación con ese número.');
  }
  return errores;
}

function validarCliente(datos) {
  const errores = [];
  if (!datos.nombre || String(datos.nombre).trim() === '') {
    errores.push('El nombre es obligatorio.');
  }
  if (!datos.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.email)) {
    errores.push('El correo electrónico no es válido.');
  }
  if (!datos.telefono || String(datos.telefono).trim() === '') {
    errores.push('El teléfono es obligatorio.');
  }
  return errores;
}

function seSolapan(entradaA, salidaA, entradaB, salidaB) {
  return entradaA < salidaB && entradaB < salidaA;
}

function reservasActivasDe(habitacionId) {
  return store
    .listar('reservas')
    .filter((r) => r.habitacionId === habitacionId && r.estado !== 'cancelada');
}

function habitacionDisponible(habitacionId, checkin, checkout, excluirReservaId = null) {
  return !reservasActivasDe(habitacionId).some(
    (r) => r.id !== excluirReservaId && seSolapan(checkin, checkout, r.checkin, r.checkout)
  );
}

function habitacionesDisponibles(checkin, checkout) {
  return store
    .listar('habitaciones')
    .filter((h) => habitacionDisponible(h.id, checkin, checkout));
}

function validarReserva(datos, idEditar = null) {
  const errores = [];
  const errorFechas = validarRangoFechas(datos.checkin, datos.checkout);
  if (errorFechas) errores.push(errorFechas);
  if (!datos.habitacionId) {
    errores.push('Debe indicar la habitación.');
  }
  if (!datos.clienteId) {
    errores.push('Debe indicar el cliente.');
  }
  if (datos.habitacionId && !store.buscar('habitaciones', datos.habitacionId)) {
    errores.push('La habitación indicada no existe.');
  }
  if (datos.clienteId && !store.buscar('clientes', datos.clienteId)) {
    errores.push('El cliente indicado no existe.');
  }
  if (!errores.includes('La habitación indicada no existe.') && errorFechas === null) {
    if (!habitacionDisponible(datos.habitacionId, datos.checkin, datos.checkout, idEditar)) {
      errores.push('La habitación no está disponible en el rango de fechas solicitado.');
    }
  }
  return errores;
}

function validarEstado(nuevoEstado) {
  if (!ESTADOS_RESERVA.includes(nuevoEstado)) {
    return `El estado debe ser uno de: ${ESTADOS_RESERVA.join(', ')}.`;
  }
  return null;
}

module.exports = {
  TIPOS_HABITACION,
  ESTADOS_RESERVA,
  esFechaValida,
  validarRangoFechas,
  validarHabitacion,
  validarCliente,
  validarReserva,
  validarEstado,
  habitacionDisponible,
  habitacionesDisponibles,
  seSolapan
};
