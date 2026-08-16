# 3. Plan de Pruebas

Documento: `00-documento-completo.md` (sección 3) para la versión íntegra.

## 3.1 Requerimientos

- **Funcionales (RF-01 a RF-13):** CRUD de habitaciones y clientes, reservas con validación de disponibilidad, total automático, estados, disponibilidad y reporte de ocupación.
- **No funcionales (RNF-01 a RNF-08):** JSON con códigos HTTP correctos, validación de entradas, regla de no solapamiento, multiplataforma, persistencia, ≥90 % de pruebas aprobadas, interfaz en español, código modular.

## 3.2 Criterios de aceptación y rechazo

**Aprobado:** código HTTP esperado, contenido de respuesta correcto, reglas de negocio cumplidas, caso Jest en PASS.

**Rechazado:** código HTTP incorrecto, mensaje/body erróneo, doble reserva permitida, total incorrecto, caso en FAIL o error no controlado.

## 3.3 Herramientas y justificación

| Herramienta | Justificación |
| --- | --- |
| Jest | Estándar en Node.js, aserciones, mocks y cobertura integradas |
| Supertest | Prueba la API Express sin levantar servidor, rápida y directa |
| Postman | Pruebas manuales y colecciones para la demostración |
| Jira | Trazabilidad entre casos de prueba e historias |
| GitHub Actions | CI opcional que ejecuta `npm test` en cada push |

## 3.4 Cronograma de pruebas

| Actividad | Tipo | Fechas |
| --- | --- | --- |
| Diseño de casos | Manual | 24–26 ago 2026 |
| Pruebas manuales Sprint 1 | Manual | 26–28 ago 2026 |
| Automatización habitaciones/clientes | Automatizada | 31 ago–04 sep 2026 |
| Automatización reservas/disponibilidad | Automatizada | 07–18 sep 2026 |
| Pruebas manuales Sprint 2 | Manual | 09–11 sep 2026 |
| Pruebas del frontend | Manual | 22–25 sep 2026 |
| Regresión completa | Automatizada | 25 sep 2026 |
| Demostración final | Manual + Automatizada | 25–28 sep 2026 |

## 3.5 Plantillas de casos de prueba

**Manual:** ID, HU, RF, título, precondiciones, pasos, datos, resultado esperado/obtenido, estado, responsable, fecha.

**Automatizado:** archivo de test, describe, caso (it), método + ruta, código esperado, aserción clave.

## 3.6 Equipo de pruebas y responsabilidades

QA/Tester (diseño, automatización y ejecución), Desarrollador (corrección de defectos), Product Owner (validación de criterios de aceptación), Scrum Master (Definition of Done).

## 3.7 Plan de automatización

- Nivel unitario sobre `src/validation.js` (fechas, solapamiento, disponibilidad).
- Nivel de integración sobre la API con Supertest.
- Base temporal (`tests/test-db.json`) para resultados deterministas.
- Comandos: `npm install`, `npm test`, `npm run test:verbose`, `npm start`.

**Suite:** 38 casos en 4 archivos (`habitaciones` 9, `clientes` 8, `reservas` 12, `disponibilidad` 9).

## 3.8 Ejecución y demostración

Resultado de `npm test`: **38/38 aprobados** (evidencia en `docs/evidencia-pruebas/` y en el video demostrativo).
