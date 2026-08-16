const API = '/api';

async function pedir(url, opciones = {}) {
  const respuesta = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones
  });
  const cuerpo = respuesta.status === 204 ? null : await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    const detalle = cuerpo && (cuerpo.error || (cuerpo.errores && cuerpo.errores.join(' ')));
    throw new Error(detalle || 'Error del servidor.');
  }
  return cuerpo;
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('activo'));
    document.querySelectorAll('.pestana').forEach((p) => p.classList.remove('activo'));
    btn.classList.add('activo');
    document.getElementById(`pestana-${btn.dataset.pestana}`).classList.add('activo');
    cargarTodo();
  });
});

const TIPOS = { individual: 'Individual', doble: 'Doble', suite: 'Suite', familiar: 'Familiar' };
const ESTADOS = { pendiente: 'Pendiente', confirmada: 'Confirmada', cancelada: 'Cancelada', completada: 'Completada' };

function filaEliminar(id, fn) {
  const td = document.createElement('td');
  const boton = document.createElement('button');
  boton.className = 'mini danger';
  boton.textContent = 'Eliminar';
  boton.addEventListener('click', async () => {
    try {
      await fn(id);
      cargarTodo();
    } catch (e) {
      alert(e.message);
    }
  });
  td.appendChild(boton);
  return td;
}

async function cargarHabitaciones() {
  const habitaciones = await pedir(`${API}/habitaciones`);
  const tbody = document.querySelector('#tabla-habitaciones tbody');
  tbody.innerHTML = '';
  for (const h of habitaciones) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${h.id}</td><td>${h.numero}</td><td>${TIPOS[h.tipo] || h.tipo}</td><td>RD$ ${h.precio}</td>`;
    tr.appendChild(filaEliminar(h.id, (id) => pedir(`${API}/habitaciones/${id}`, { method: 'DELETE' })));
    tbody.appendChild(tr);
  }
}

async function cargarClientes() {
  const clientes = await pedir(`${API}/clientes`);
  const tbody = document.querySelector('#tabla-clientes tbody');
  tbody.innerHTML = '';
  for (const c of clientes) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${c.id}</td><td>${c.nombre}</td><td>${c.email}</td><td>${c.telefono}</td>`;
    tr.appendChild(filaEliminar(c.id, (id) => pedir(`${API}/clientes/${id}`, { method: 'DELETE' })));
    tbody.appendChild(tr);
  }
}

async function cargarReservas() {
  const reservas = await pedir(`${API}/reservas`);
  const tbody = document.querySelector('#tabla-reservas tbody');
  tbody.innerHTML = '';
  for (const r of reservas) {
    const tr = document.createElement('tr');
    const tdEstado = document.createElement('td');
    const span = document.createElement('span');
    span.className = `estado ${r.estado}`;
    span.textContent = ESTADOS[r.estado] || r.estado;
    tdEstado.appendChild(span);

    const tdAcciones = document.createElement('td');
    if (r.estado === 'pendiente') {
      const confirmar = document.createElement('button');
      confirmar.className = 'mini';
      confirmar.textContent = 'Confirmar';
      confirmar.addEventListener('click', () => cambiarEstado(r.id, 'confirmada'));
      tdAcciones.appendChild(confirmar);
    }
    if (r.estado === 'confirmada') {
      const cancelar = document.createElement('button');
      cancelar.className = 'mini danger';
      cancelar.textContent = 'Cancelar';
      cancelar.addEventListener('click', () => cambiarEstado(r.id, 'cancelada'));
      tdAcciones.appendChild(cancelar);
    }

    tr.innerHTML = `<td>${r.id}</td><td>${r.habitacion}</td><td>${r.cliente}</td><td>${r.checkin}</td><td>${r.checkout}</td><td>RD$ ${r.total}</td>`;
    tr.appendChild(tdEstado);
    tr.appendChild(tdAcciones);
    tbody.appendChild(tr);
  }
}

async function cambiarEstado(id, estado) {
  try {
    await pedir(`${API}/reservas/${id}/estado`, {
      method: 'PATCH',
      body: JSON.stringify({ estado })
    });
    cargarTodo();
  } catch (e) {
    alert(e.message);
  }
}

async function cargarOpciones() {
  const [habitaciones, clientes] = await Promise.all([
    pedir(`${API}/habitaciones`),
    pedir(`${API}/clientes`)
  ]);
  const selHab = document.getElementById('res-habitacion');
  const selCli = document.getElementById('res-cliente');
  selHab.innerHTML = '<option value="">Seleccione habitación</option>';
  selCli.innerHTML = '<option value="">Seleccione cliente</option>';
  for (const h of habitaciones) {
    selHab.innerHTML += `<option value="${h.id}">${h.numero} - ${TIPOS[h.tipo] || h.tipo}</option>`;
  }
  for (const c of clientes) {
    selCli.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
  }
}

async function cargarTodo() {
  try {
    await Promise.all([cargarHabitaciones(), cargarClientes(), cargarReservas(), cargarOpciones()]);
  } catch (e) {
    console.error(e);
  }
}

document.getElementById('hab-crear').addEventListener('click', async () => {
  try {
    await pedir(`${API}/habitaciones`, {
      method: 'POST',
      body: JSON.stringify({
        numero: document.getElementById('hab-numero').value,
        tipo: document.getElementById('hab-tipo').value,
        precio: Number(document.getElementById('hab-precio').value)
      })
    });
    cargarTodo();
  } catch (e) {
    alert(e.message);
  }
});

document.getElementById('cli-crear').addEventListener('click', async () => {
  try {
    await pedir(`${API}/clientes`, {
      method: 'POST',
      body: JSON.stringify({
        nombre: document.getElementById('cli-nombre').value,
        email: document.getElementById('cli-email').value,
        telefono: document.getElementById('cli-telefono').value
      })
    });
    cargarTodo();
  } catch (e) {
    alert(e.message);
  }
});

const mensajeReserva = document.getElementById('res-mensaje');

document.getElementById('res-crear').addEventListener('click', async () => {
  mensajeReserva.className = 'mensaje';
  mensajeReserva.textContent = '';
  try {
    const reserva = await pedir(`${API}/reservas`, {
      method: 'POST',
      body: JSON.stringify({
        habitacionId: Number(document.getElementById('res-habitacion').value),
        clienteId: Number(document.getElementById('res-cliente').value),
        checkin: document.getElementById('res-checkin').value,
        checkout: document.getElementById('res-checkout').value
      })
    });
    mensajeReserva.className = 'mensaje ok';
    mensajeReserva.textContent = `Reserva #${reserva.id} creada. Total: RD$ ${reserva.total}`;
    cargarTodo();
  } catch (e) {
    mensajeReserva.className = 'mensaje error';
    mensajeReserva.textContent = e.message;
  }
});

document.getElementById('rep-generar').addEventListener('click', async () => {
  const checkin = document.getElementById('rep-checkin').value;
  const checkout = document.getElementById('rep-checkout').value;
  const caja = document.getElementById('rep-resultado');
  if (!checkin || !checkout) {
    caja.innerHTML = '<p class="error">Seleccione ambas fechas.</p>';
    return;
  }
  try {
    const r = await pedir(`${API}/reportes/ocupacion?checkin=${checkin}&checkout=${checkout}`);
    caja.innerHTML = `
      <p>Ocupación del <strong>${checkin}</strong> al <strong>${checkout}</strong></p>
      <p><span class="numero">${r.porcentajeOcupacion}%</span> de ocupación</p>
      <p>Habitaciones ocupadas: <strong>${r.habitacionesOcupadas}</strong> de ${r.totalHabitaciones}</p>
      <p>Habitaciones disponibles: <strong>${r.habitacionesDisponibles}</strong></p>
      <p>Ingresos esperados: <strong>RD$ ${r.ingresosEsperados}</strong></p>`;
  } catch (e) {
    caja.innerHTML = `<p class="error">${e.message}</p>`;
  }
});

cargarTodo();
