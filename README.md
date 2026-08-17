# Sistema de Gestión de Reservas «Hotel Sereno»

Proyecto Final — Programación III
**Estudiante:** Wellin Osvaldo Romero Alcantara — **Matrícula:** 20210598

Aplicación web (API REST + interfaz) para la gestión de reservas de un hotel: administra habitaciones, clientes y reservas, valida la disponibilidad en fechas y genera reportes de ocupación e ingresos. Desarrollado con **Node.js + Express** aplicando la metodología **Agile-Scrum** y con **pruebas automatizadas (Jest + Supertest)**.

## Tecnologías

JavaScript (Node.js) · Express · almacenamiento JSON · HTML/CSS/JS · Jest · Supertest · Git/GitHub · Jira

## Estructura del proyecto

```
hotel-reservas/
├── server.js                  # Punto de entrada (arranca el servidor)
├── src/
│   ├── app.js                 # Construcción de la aplicación Express
│   ├── store.js               # Capa de almacenamiento (JSON)
│   ├── validation.js          # Reglas de negocio y validaciones
│   └── seed.js                # Datos de demostración
├── routes/                    # Endpoints de la API
│   ├── habitaciones.js
│   ├── clientes.js
│   ├── reservas.js
│   └── reportes.js
├── public/                    # Interfaz web
├── tests/                     # Pruebas automatizadas (38 casos)
└── docs/                      # Documentación del proyecto
```

## Requisitos previos

- Node.js 18 o superior (`node --version`)

## Instalación y ejecución

```bash
npm install
npm start
node server.js
```

Abrir en el navegador: http://localhost:3000

### Sembrar datos de demostración

```bash
npm run seed
```

### Ejecutar las pruebas automatizadas

```bash
npm test                 # suite completa (38 casos)
npm run test:verbose     # muestra cada caso
node node_modules/jest/bin/jest.js
```

Resultado esperado: **38/38 casos aprobados** (evidencia en `docs/evidencia-pruebas/`).

## API (resumen)

| Método | Ruta | Descripción |
| --- | --- | --- |
| GET | `/api/salud` | Estado del servicio |
| GET/POST | `/api/habitaciones` | Listar / crear habitaciones |
| GET/PUT/DELETE | `/api/habitaciones/:id` | Consultar / actualizar / eliminar habitación |
| GET | `/api/habitaciones/disponibles?checkin=&checkout=` | Habitaciones disponibles en fechas |
| GET/POST | `/api/clientes` | Listar / crear clientes |
| GET/PUT/DELETE | `/api/clientes/:id` | Consultar / actualizar / eliminar cliente |
| GET/POST | `/api/reservas` | Listar / crear reservas |
| GET/PUT/DELETE | `/api/reservas/:id` | Consultar / modificar / eliminar reserva |
| PATCH | `/api/reservas/:id/estado` | Cambiar estado (pendiente, confirmada, cancelada, completada) |
| GET | `/api/reportes/ocupacion?checkin=&checkout=` | Reporte de ocupación e ingresos |

## Documentación

- `docs/00-documento-completo.md` — documento íntegro del proyecto (planificación, Scrum, plan de pruebas, entregables, conclusiones y bibliografía).
- `docs/01-planificacion.md` … `docs/04-demostracion-y-entregables.md` — secciones individuales.
- `docs/evidencia-pruebas/` — reporte real de la ejecución de las pruebas.

## Links funcionales

| Entregable | Enlace |
| --- | --- |
| Repositorio | https://github.com/WORA03/hotel-reservas |
| Jira (historias) | https://itla-team-p3-c226.atlassian.net/jira/software/projects/WORA/boards/5|
| Pruebas automatizadas | `tests/` de este repositorio |

> Acceso concedido a `ktejada@itla.edu.do` y `20186927@itla.edu.do` antes del cierre de la tarea.
