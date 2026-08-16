# 2. Metodología Scrum

Documento: `00-documento-completo.md` (sección 2) para la versión íntegra.

## 2.1 Tareas a ejecutar

- **Sprint 1 (17–28 ago):** configuración del entorno, capa de datos, CRUD de habitaciones (T-01 a T-06).
- **Sprint 2 (31 ago–11 sep):** reservas, disponibilidad, estados y total automático (T-07 a T-11).
- **Sprint 3 (14–25 sep):** reportes, interfaz completa, regresión y entregables (T-12 a T-15).

## 2.2 Equipo de trabajo

| Rol | Responsabilidades |
| --- | --- |
| Product Owner | Definir y priorizar historias, validar el incremento |
| Scrum Master | Facilitar ceremonias y eliminar impedimentos |
| Desarrollador Full Stack | Implementar las historias (Node.js, Express, frontend) |
| QA / Tester | Diseñar, automatizar y ejecutar pruebas |

*Nota: proyecto académico individual; el integrante asume varios roles.*

## 2.3 Herramientas

Jira (gestión ágil), GitHub (repositorio), VS Code, Node.js/npm, Express, Jest + Supertest, Postman, OBS/Clipchamp.

## 2.4 Épicas

- EP-01 Gestión de Habitaciones → HU-01 a HU-04
- EP-02 Gestión de Clientes → HU-05, HU-06
- EP-03 Gestión de Reservas → HU-07 a HU-10
- EP-04 Reportes → HU-11
- EP-05 Interfaz de Usuario → HU-12

## 2.5 Ceremonias

| Ceremonia | Frecuencia | Fecha |
| --- | --- | --- |
| Sprint Planning | Inicio de sprint | 17 ago, 31 ago, 14 sep 2026 (9:00 AM) |
| Daily Stand-up | Diaria | Lunes a viernes (9:00 AM, 15 min) |
| Sprint Review | Cierre de sprint | 28 ago, 11 sep, 25 sep 2026 (3:00 PM) |
| Sprint Retrospective | Después del review | 28 ago, 11 sep, 25 sep 2026 (4:00 PM) |

## 2.6 Historias de usuario (12)

| Historia | Título | Épica | Puntos |
| --- | --- | --- | --- |
| HU-01 | Registrar habitación | EP-01 | 3 |
| HU-02 | Consultar listado de habitaciones | EP-01 | 2 |
| HU-03 | Actualizar precio de una habitación | EP-01 | 2 |
| HU-04 | Eliminar habitación | EP-01 | 2 |
| HU-05 | Registrar cliente | EP-02 | 3 |
| HU-06 | Consultar y administrar clientes | EP-02 | 3 |
| HU-07 | Crear reserva | EP-03 | 8 |
| HU-08 | Consultar habitaciones disponibles | EP-03 | 5 |
| HU-09 | Confirmar y cancelar reservas | EP-03 | 3 |
| HU-10 | Evitar doble reserva | EP-03 | 5 |
| HU-11 | Reporte de ocupación e ingresos | EP-04 | 5 |
| HU-12 | Interfaz web del sistema | EP-05 | 5 |
| | **Total** | | **46** |

Cada historia incluye criterios de aceptación (formato «Dado / Cuando / Entonces») — ver sección 2.6 del documento completo.
