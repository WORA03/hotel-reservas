# Evidencia de ejecución y demostración

- **Fecha de ejecución:** 15 de agosto de 2026
- **Framework:** Jest 29 + Supertest 7
- **Resultado:** 4 suites aprobadas, **38/38 casos aprobados**, 0 fallidos.

## Archivos de evidencia

| Archivo | Descripción |
| --- | --- |
| `salida-npm-test.txt` | Salida de consola de `npm run test:verbose` (38 casos, 38 PASS) |
| `reporte-jest.json` | Reporte JSON generado con `jest --json --outputFile` (detalle por caso) |
| `captura-habitaciones.png` | Captura del módulo de Habitaciones en ejecución |
| `captura-reservas.png` | Captura del módulo de Reservas (reserva creada) |
| `captura-reporte.png` | Captura del reporte de ocupación generado |

## Resumen por suite

| Suite | Estado | Casos |
| --- | --- | --- |
| tests/habitaciones.test.js | PASS | 9/9 |
| tests/clientes.test.js | PASS | 8/8 |
| tests/reservas.test.js | PASS | 12/12 |
| tests/disponibilidad.test.js | PASS | 9/9 |
| **Total** | **PASS** | **38/38** |

## Cómo reproducir

```bash
npm install
npm test                 # suite completa (38 casos)
npm run test:verbose     # ver cada caso individual
npm start                # levantar el sistema en http://localhost:3000
```

## Cómo regenerar esta evidencia

```bash
npm test -- --json --outputFile=docs/evidencia-pruebas/reporte-jest.json
npm run test:verbose *> docs/evidencia-pruebas/salida-npm-test.txt
node scripts/captura-sistema.js     # regenera las capturas del sistema
```
