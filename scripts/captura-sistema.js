const { spawn } = require('child_process');
const puppeteer = require('puppeteer-core');

const EDGE = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const SALIDA = 'C:\\Users\\ASUS\\hotel-reservas\\docs\\evidencia-pruebas\\';
const PUERTO = 3222;

async function esperarServidor() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://localhost:${PUERTO}/api/salud`);
      if (r.ok) return;
    } catch (e) {}
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('El servidor no arrancó a tiempo.');
}

async function main() {
  const servidor = spawn('node', ['server.js'], {
    cwd: 'C:\\Users\\ASUS\\hotel-reservas',
    env: { ...process.env, PORT: String(PUERTO), DB_FILE: 'C:\\Users\\ASUS\\hotel-reservas\\data\\db.json' },
    stdio: 'ignore'
  });

  try {
    await esperarServidor();

    await fetch(`http://localhost:${PUERTO}/api/reservas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ habitacionId: 2, clienteId: 2, checkin: '2026-09-05', checkout: '2026-09-07' })
    });

    const navegador = await puppeteer.launch({ executablePath: EDGE, headless: 'new' });
    const pagina = await navegador.newPage();
    await pagina.setViewport({ width: 1280, height: 800 });
    await pagina.goto(`http://localhost:${PUERTO}`, { waitUntil: 'networkidle0' });
    await new Promise((r) => setTimeout(r, 800));
    await pagina.screenshot({ path: SALIDA + 'captura-habitaciones.png' });

    await pagina.click('button[data-pestana="reservas"]');
    await new Promise((r) => setTimeout(r, 800));
    await pagina.screenshot({ path: SALIDA + 'captura-reservas.png' });

    await pagina.click('button[data-pestana="reportes"]');
    await new Promise((r) => setTimeout(r, 300));
    await pagina.type('#rep-checkin', '2026-09-01');
    await pagina.type('#rep-checkout', '2026-09-08');
    await pagina.click('#rep-generar');
    await new Promise((r) => setTimeout(r, 600));
    await pagina.screenshot({ path: SALIDA + 'captura-reporte.png' });

    await navegador.close();
    console.log('Capturas guardadas en', SALIDA);
  } finally {
    servidor.kill();
  }
}

main().catch((e) => {
  console.error('Error:', e.message);
  process.exit(1);
});
