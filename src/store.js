const fs = require('fs');
const path = require('path');

const DATA_FILE = process.env.DB_FILE || path.join(__dirname, '..', 'data', 'db.json');

function defaultData() {
  return {
    habitaciones: [],
    clientes: [],
    reservas: [],
    contadores: { habitaciones: 0, clientes: 0, reservas: 0 }
  };
}

let data = load();

function load() {
  try {
    if (fs.existsSync(DATA_FILE)) {
      return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
    }
  } catch (e) {
    console.warn('[store] No se pudo leer la base de datos, se crea una nueva:', e.message);
  }
  return defaultData();
}

function save() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function nextId(coleccion) {
  data.contadores[coleccion] += 1;
  return data.contadores[coleccion];
}

const store = {
  get data() {
    return data;
  },

  listar(coleccion) {
    return data[coleccion];
  },

  buscar(coleccion, id) {
    return data[coleccion].find((item) => item.id === id) || null;
  },

  crear(coleccion, item) {
    const id = nextId(coleccion);
    const nuevo = { id, ...item };
    data[coleccion].push(nuevo);
    save();
    return nuevo;
  },

  actualizar(coleccion, id, cambios) {
    const item = data[coleccion].find((el) => el.id === id);
    if (!item) return null;
    Object.assign(item, cambios);
    save();
    return item;
  },

  eliminar(coleccion, id) {
    const idx = data[coleccion].findIndex((el) => el.id === id);
    if (idx === -1) return false;
    data[coleccion].splice(idx, 1);
    save();
    return true;
  },

  reset() {
    data = defaultData();
    save();
  }
};

module.exports = store;
