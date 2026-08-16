const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');
const { marked } = require('marked');

const RUTA_MD = path.join(__dirname, '..', 'docs', '00-documento-completo.md');
const RUTA_HTML = path.join(__dirname, '..', 'docs', 'documento-temporal.html');
const RUTA_PDF = path.join(__dirname, '..', 'docs', 'PROYECTO-FINAL-Programacion-III-HotelSereno.pdf');

const RUTAS_EDGE = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
];

function encontrarEdge() {
  for (const ruta of RUTAS_EDGE) {
    if (fs.existsSync(ruta)) return ruta;
  }
  return null;
}

function dividirPortada(md) {
  const limite = md.indexOf('# ÍNDICE');
  const portada = md.slice(0, limite);
  const resto = md.slice(limite);
  return { portada, resto };
}

const PLANTILLA = (contenido) => `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<style>
  @page { size: A4; margin: 2cm 2.2cm; }
  * { box-sizing: border-box; }
  body {
    font-family: Calibri, 'Segoe UI', Arial, sans-serif;
    font-size: 11pt;
    line-height: 1.15;
    color: #1a1a1a;
    margin: 0;
  }
  p { text-align: justify; margin: 0 0 8px 0; }

  .portada {
    min-height: 24.5cm;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-align: center;
    page-break-after: always;
  }
  .portada .institucion { font-size: 16pt; color: #0f4c5c; font-weight: bold; }
  .portada .asignatura { font-size: 13pt; margin: 4px 0 28px 0; }
  .portada .titulo {
    font-family: 'Calibri Light', Calibri, sans-serif;
    font-size: 24pt;
    font-weight: 600;
    color: #0f4c5c;
    margin: 0 0 6px 0;
  }
  .portada .subtitulo { font-size: 13pt; margin-bottom: 36px; }
  .portada .datos { font-size: 12pt; line-height: 1.8; }
  .portada .fecha { margin-top: 28px; font-size: 11pt; }

  h1 {
    font-family: 'Calibri Light', Calibri, sans-serif;
    font-size: 16pt;
    color: #0f4c5c;
    border-bottom: 2px solid #0f4c5c;
    padding-bottom: 4px;
    margin: 18px 0 10px 0;
    page-break-after: avoid;
  }
  h2 {
    font-family: 'Calibri Light', Calibri, sans-serif;
    font-size: 16pt;
    color: #123e4a;
    margin: 16px 0 8px 0;
    page-break-after: avoid;
  }
  h3 {
    font-family: 'Calibri Light', Calibri, sans-serif;
    font-size: 13pt;
    color: #123e4a;
    margin: 12px 0 6px 0;
    page-break-after: avoid;
  }
  strong { color: #0f4c5c; }

  table {
    width: 100%;
    border-collapse: collapse;
    margin: 8px 0 12px 0;
    font-size: 9pt;
    page-break-inside: auto;
  }
  th, td {
    border: 1px solid #9aa7b0;
    padding: 4px 6px;
    vertical-align: top;
    text-align: left;
  }
  th { background: #e6ecef; font-weight: bold; }
  tr { page-break-inside: avoid; }

  blockquote {
    margin: 8px 0;
    padding: 6px 12px;
    background: #f2f6f8;
    border-left: 4px solid #0f4c5c;
    font-size: 10pt;
  }
  code {
    font-family: Consolas, monospace;
    font-size: 9pt;
    background: #f2f2f2;
    padding: 1px 4px;
    border-radius: 3px;
  }
  pre {
    background: #f5f5f5;
    padding: 8px 10px;
    font-size: 9pt;
    white-space: pre-wrap;
    page-break-inside: avoid;
  }
  pre code { background: none; padding: 0; }
  hr { border: none; border-top: 1px solid #c0c8cf; margin: 14px 0; }
  ul, ol { margin: 0 0 8px 0; padding-left: 22px; }
  li { text-align: justify; margin-bottom: 3px; }
</style>
</head>
<body>
${contenido}
</body>
</html>`;

async function generar() {
  const edge = encontrarEdge();
  if (!edge) {
    console.error('No se encontró Microsoft Edge. Instale Edge o ajuste RUTAS_EDGE.');
    process.exit(1);
  }

  const md = fs.readFileSync(RUTA_MD, 'utf8');
  const { portada, resto } = dividirPortada(md);
  const htmlResto = marked.parse(resto);

  const portadaHtml = `
  <section class="portada">
    <div class="institucion">Instituto Tecnológico de Las Américas (ITLA)</div>
    <div class="asignatura">Programación III — Proyecto Final</div>
    <div class="titulo">Sistema de Gestión de Reservas<br>«Hotel Sereno»</div>
    <div class="subtitulo">Documento del Proyecto</div>
    <div class="datos">
      Estudiante: <strong>Wellin Osvaldo Romero Alcantara</strong><br>
      Matrícula: <strong>20210598</strong>
    </div>
    <div class="fecha">Fecha de entrega: 15 de agosto de 2026</div>
  </section>`;

  const html = PLANTILLA(`${portadaHtml}${htmlResto}`);
  fs.writeFileSync(RUTA_HTML, html, 'utf8');

  const navegador = await puppeteer.launch({
    executablePath: edge,
    headless: 'new'
  });
  const pagina = await navegador.newPage();
  await pagina.goto('file:///' + RUTA_HTML.replace(/\\/g, '/'), {
    waitUntil: 'networkidle0'
  });
  await pagina.emulateMediaType('print');

  await pagina.pdf({
    path: RUTA_PDF,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate:
      '<div style="width:100%;text-align:center;font-family:Calibri,sans-serif;font-size:9px;color:#666;">' +
      'Página <span class="pageNumber"></span> de <span class="totalPages"></span>' +
      '</div>',
    margin: { top: '2cm', bottom: '2cm', left: '2.2cm', right: '2.2cm' }
  });

  await navegador.close();
  fs.unlinkSync(RUTA_HTML);
  console.log('PDF generado:', RUTA_PDF);
}

generar().catch((err) => {
  console.error('Error al generar el PDF:', err);
  process.exit(1);
});
