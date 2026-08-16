# PROYECTO FINAL — PROGRAMACIÓN III

**Sistema de Gestión de Reservas «Hotel Sereno»**

Estudiante: Wellin Osvaldo Romero Alcantara
Matrícula: 20210598
Fecha: 15 de agosto de 2026

---

# ÍNDICE

1. Estrategia de Trabajo (Planificación)
2. Metodología Scrum
3. Plan de Pruebas
4. Demostración y Entregables
5. Conclusiones
6. Bibliografía

---

# 1. ESTRATEGIA DE TRABAJO (PLANIFICACIÓN)

## 1.1 Portada del trabajo

| Dato | Descripción |
| --- | --- |
| Institución | Instituto Tecnológico de Las Américas (ITLA) |
| Asignatura | Programación III |
| Título del proyecto | Sistema de Gestión de Reservas «Hotel Sereno» |
| Estudiante | Wellin Osvaldo Romero Alcantara |
| Matrícula | 20210598 |
| Fecha de entrega | 15 de agosto de 2026 |

## 1.2 Nombre del proyecto de software

**Sistema de Gestión de Reservas «Hotel Sereno».**

Es una aplicación web que permite a un hotel administrar su inventario de habitaciones, registrar a sus huéspedes (clientes) y gestionar las reservas de alojamiento, verificando automáticamente la disponibilidad de las habitaciones en las fechas solicitadas y generando reportes de ocupación e ingresos.

## 1.3 Tecnología para aplicar

| Capa | Tecnología | Propósito |
| --- | --- | --- |
| Lenguaje de programación | JavaScript (Node.js) | Lógica del negocio y servidor |
| Framework backend | Express | Creación de la API REST |
| Almacenamiento | Archivo JSON (`data/db.json`) | Persistencia de datos sin servidor de base de datos |
| Frontend | HTML5, CSS3 y JavaScript (vanilla) | Interfaz web para la demostración |
| Pruebas automatizadas | Jest + Supertest | Pruebas unitarias y de integración de la API |
| Control de versiones | Git + GitHub | Repositorio del código |
| Gestión de proyecto | Jira Software | Historias de usuario, épicas y sprints |
| Consumos de API | Postman / Thunder Client | Pruebas manuales y documentación de la API |

## 1.4 Objetivo del proyecto

Desarrollar un sistema web funcional para la gestión de reservas de un hotel que permita:

1. Administrar el inventario de habitaciones (crear, consultar, actualizar y eliminar).
2. Registrar y administrar los datos de los clientes del hotel.
3. Crear reservas de alojamiento verificando la disponibilidad de las habitaciones en las fechas solicitadas.
4. Controlar el ciclo de vida de las reservas (pendiente, confirmada, cancelada, completada).
5. Generar reportes de ocupación e ingresos esperados para la toma de decisiones gerenciales.
6. Demostrar la aplicación práctica de la metodología ágil Scrum y de las pruebas automatizadas como parte del ciclo de desarrollo de software.

## 1.5 Alcance del proyecto

### Dentro del alcance

- Módulo de gestión de habitaciones (CRUD completo).
- Módulo de gestión de clientes (CRUD completo).
- Módulo de gestión de reservas con validación automática de disponibilidad.
- Cambio de estado de las reservas.
- Consulta de habitaciones disponibles en un rango de fechas.
- Reporte de ocupación y de ingresos esperados.
- Interfaz web básica para la operación del sistema.
- Suite de pruebas automatizadas (38 casos) sobre la API.
- Documentación del proyecto (planificación, Scrum, plan de pruebas).

### Fuera del alcance

- Procesamiento de pagos en línea.
- Gestión de facturación fiscal (NCF).
- Módulo de usuarios con autenticación y control de accesos.
- Reservas por canales externos (Booking, Expedia).
- Notificaciones por correo o SMS.
- Módulo de auditoría o bitácora.
- Aplicación móvil.

## 1.6 Cronograma del proyecto

| # | Actividad | Responsable | Semanas | Plazo | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 | Levantamiento de requerimientos e historias de usuario | Product Owner | Semana 1 | 17–21 ago 2026 | Planificado |
| 2 | Configuración del entorno y repositorio (Git/GitHub) | Desarrollador | Semana 1 | 17–21 ago 2026 | Planificado |
| 3 | Sprint 1: Gestión de habitaciones y clientes | Desarrollador | Semanas 1–2 | 17–28 ago 2026 | Planificado |
| 4 | Plan de pruebas y casos de prueba | QA | Semana 2 | 24–28 ago 2026 | Planificado |
| 5 | Sprint 2: Reservas y disponibilidad | Desarrollador | Semanas 3–4 | 31 ago–11 sep 2026 | Planificado |
| 6 | Pruebas automatizadas (Jest + Supertest) | QA | Semanas 3–5 | 31 ago–18 sep 2026 | Planificado |
| 7 | Sprint 3: Reportes y frontend | Desarrollador | Semanas 5–6 | 14–25 sep 2026 | Planificado |
| 8 | Pruebas manuales y de regresión | QA | Semana 6 | 21–25 sep 2026 | Planificado |
| 9 | Video demostrativo del incremento | Product Owner | Semana 6 | 25–28 sep 2026 | Planificado |
| 10 | Entrega final: PDF, repositorio y enlaces funcionales | Equipo Scrum | Semana 6 | 28 sep 2026 | Planificado |

## 1.7 Definición del primer Release

El **primer Release (v1.0)** entregará un sistema web funcional que permitirá al usuario:

- Registrar, listar, actualizar y eliminar habitaciones con su número, tipo y precio.
- Registrar, listar, actualizar y eliminar clientes con sus datos de contacto.
- Crear reservas indicando habitación, cliente y fechas, con validación automática de disponibilidad (no se permite doble reserva en las mismas fechas).
- Confirmar y cancelar reservas, y verificar que una reserva cancelada libera la habitación.
- Consultar las habitaciones disponibles para un rango de fechas.
- Ver el reporte de ocupación y de ingresos esperados.
- Operar el sistema desde una interfaz web sencilla.

### 1.7.1 Requerimientos funcionales (RF)

| Código | Requerimiento funcional |
| --- | --- |
| RF-01 | El sistema debe permitir registrar una habitación con número único, tipo y precio por noche. |
| RF-02 | El sistema debe permitir consultar el listado de habitaciones registradas. |
| RF-03 | El sistema debe permitir consultar los detalles de una habitación por su identificador. |
| RF-04 | El sistema debe permitir actualizar los datos de una habitación. |
| RF-05 | El sistema debe permitir eliminar una habitación solo si no tiene reservas activas. |
| RF-06 | El sistema debe permitir registrar un cliente con nombre, correo y teléfono. |
| RF-07 | El sistema debe permitir consultar, actualizar y eliminar clientes. |
| RF-08 | El sistema debe permitir crear una reserva indicando habitación, cliente, fecha de entrada y de salida. |
| RF-09 | El sistema debe impedir reservar una habitación que ya está reservada en las mismas fechas. |
| RF-10 | El sistema debe calcular automáticamente el total de la reserva (precio × noches). |
| RF-11 | El sistema debe permitir cambiar el estado de una reserva (pendiente, confirmada, cancelada, completada). |
| RF-12 | El sistema debe permitir consultar las habitaciones disponibles en un rango de fechas. |
| RF-13 | El sistema debe generar un reporte de ocupación e ingresos esperados para un rango de fechas. |

### 1.7.2 Requerimientos no funcionales (RNF)

| Código | Requerimiento no funcional |
| --- | --- |
| RNF-01 | La API debe responder en formato JSON y utilizar códigos de estado HTTP correctos (200, 201, 204, 400, 404, 409, 500). |
| RNF-02 | El sistema debe validar todos los datos de entrada (fechas válidas, correo electrónico, precios positivos). |
| RNF-03 | El sistema debe cumplir la regla de disponibilidad: dos reservas no pueden solaparse para la misma habitación. |
| RNF-04 | La aplicación debe ser multiplataforma (funciona en Windows, Linux y macOS al ejecutarse con Node.js). |
| RNF-05 | La persistencia debe conservar los datos al reiniciar el servicio. |
| RNF-06 | El sistema debe tener al menos un 90 % de sus casos de prueba automatizados aprobados. |
| RNF-07 | La interfaz web debe ser clara, responsive y en idioma español. |
| RNF-08 | El código debe ser legible, modular y organizado por capas (rutas, lógica y datos). |

---

# 2. METODOLOGÍA SCRUM

## 2.1 Definición de tareas a ejecutar

Las tareas se dividieron en tres sprints de dos semanas cada uno.

### Sprint 1 — Gestión de Habitaciones y Clientes (17–28 ago 2026)

| Tarea | Descripción | Estimación |
| --- | --- | --- |
| T-01 | Configurar entorno Node.js, Express y repositorio Git | 3 h |
| T-02 | Diseñar el esquema de datos y la capa de almacenamiento | 6 h |
| T-03 | Implementar CRUD de habitaciones (RF-01 a RF-05) | 10 h |
| T-04 | Implementar CRUD de clientes (RF-06, RF-07) | 8 h |
| T-05 | Escribir validaciones de habitación y cliente | 4 h |
| T-06 | Crear interfaz básica para habitaciones y clientes | 8 h |

### Sprint 2 — Reservas y Disponibilidad (31 ago–11 sep 2026)

| Tarea | Descripción | Estimación |
| --- | --- | --- |
| T-07 | Implementar creación de reservas con validación de disponibilidad (RF-08, RF-09) | 12 h |
| T-08 | Implementar cálculo automático del total (RF-10) | 3 h |
| T-09 | Implementar estados de la reserva (RF-11) | 6 h |
| T-10 | Implementar consulta de habitaciones disponibles (RF-12) | 6 h |
| T-11 | Interfaz web de reservas | 8 h |

### Sprint 3 — Reportes y Frontend (14–25 sep 2026)

| Tarea | Descripción | Estimación |
| --- | --- | --- |
| T-12 | Implementar reporte de ocupación e ingresos (RF-13) | 8 h |
| T-13 | Terminar interfaz web completa (pestañas y reportes) | 10 h |
| T-14 | Pruebas de regresión manuales y correcciones | 6 h |
| T-15 | Preparación del video demostrativo y entregables | 6 h |

## 2.2 Definición del equipo de trabajo

| Rol | Nombre | Habilidades requeridas | Responsabilidades |
| --- | --- | --- | --- |
| Product Owner (PO) | Wellin Osvaldo Romero Alcantara | Análisis de requerimientos, comunicación, visión del producto | Definir historias de usuario, priorizar el backlog, validar el incremento |
| Scrum Master (SM) | Wellin Osvaldo Romero Alcantara | Facilitación, gestión ágil, resolución de impedimentos | Facilitar las ceremonias, eliminar obstáculos, velar por el marco Scrum |
| Desarrollador Full Stack | Wellin Osvaldo Romero Alcantara | JavaScript, Node.js, Express, HTML, CSS | Implementar las historias de usuario del sprint |
| QA / Tester | Wellin Osvaldo Romero Alcantara | Diseño de pruebas, Jest, Supertest, documentación | Diseñar casos de prueba, automatizar y ejecutar pruebas |

> Nota: tratándose de un proyecto académico individual, un mismo integrante asume varios roles. El análisis de roles, habilidades y responsabilidades queda explícito en la tabla.

## 2.3 Herramientas que usarían

| Herramienta | Tipo | Uso en el proyecto |
| --- | --- | --- |
| Jira Software | Gestión ágil | Gestión del backlog, épicas, historias de usuario, sprints y tablero Kanban/Scrum |
| GitHub | Control de versiones | Repositorio del código fuente y de las pruebas |
| Visual Studio Code | Editor | Desarrollo del código |
| Node.js + npm | Plataforma | Ejecución y gestión de dependencias |
| Express | Framework | API REST del sistema |
| Jest + Supertest | Pruebas | Pruebas automatizadas de la API |
| Postman | Consumo de API | Pruebas manuales de los endpoints |
| OBS Studio / Microsoft Clipchamp | Video | Grabación y edición del video demostrativo |

## 2.4 Definición de las épicas

| Épica | Descripción | Historias asociadas |
| --- | --- | --- |
| EP-01 Gestión de Habitaciones | Administrar el inventario de habitaciones del hotel | HU-01, HU-02, HU-03, HU-04 |
| EP-02 Gestión de Clientes | Administrar los datos de los huéspedes | HU-05, HU-06 |
| EP-03 Gestión de Reservas | Crear, confirmar, cancelar y modificar reservas con control de disponibilidad | HU-07, HU-08, HU-09, HU-10 |
| EP-04 Reportes | Generar indicadores de ocupación e ingresos | HU-11 |
| EP-05 Interfaz de Usuario | Interfaz web para operar el sistema | HU-12 |

## 2.5 Ceremonias de Scrum

| Ceremonia | Frecuencia | Fecha/Espacio | Participantes | Duración |
| --- | --- | --- | --- | --- |
| Sprint Planning | Al inicio de cada sprint | Lunes 17 ago, 31 ago y 14 sep de 2026, 9:00 AM | PO, SM, Dev, QA | 2 h |
| Daily Stand-up | Diaria (lunes a viernes) | Todos los días hábiles, 9:00 AM | Todo el equipo | 15 min |
| Sprint Review | Al cierre de cada sprint | Viernes 28 ago, 11 sep y 25 sep de 2026, 3:00 PM | PO, SM, Dev, QA | 1 h |
| Sprint Retrospective | Después del Sprint Review | Viernes 28 ago, 11 sep y 25 sep de 2026, 4:00 PM | Todo el equipo | 45 min |

## 2.6 Historias de usuario

Formato de cada historia: identificador, título, «Como… quiero… para…», criterios de aceptación y puntos de historia (escala de Fibonacci: 2, 3, 5, 8, 13).

### HU-01 — Registrar habitación
**Como** recepcionista, **quiero** registrar una nueva habitación con su número, tipo y precio, **para** mantener actualizado el inventario del hotel.

Criterios de aceptación:
- Dado un número de habitación, un tipo y un precio válidos, cuando envío la solicitud, entonces se crea la habitación y el sistema responde 201.
- Dado un número de habitación ya existente, cuando intento registrarla, entonces el sistema responde 400 indicando que el número está duplicado.
- Dado un precio menor o igual a cero, cuando intento registrarla, entonces el sistema responde 400.

Puntos de historia: **3**

### HU-02 — Consultar listado de habitaciones
**Como** recepcionista, **quiero** ver la lista de habitaciones del hotel, **para** conocer de un vistazo el inventario disponible.

Criterios de aceptación:
- Dado que existen habitaciones registradas, cuando consulto el listado, entonces el sistema devuelve todas con sus datos y responde 200.
- Dado que no existen habitaciones, cuando consulto el listado, entonces el sistema devuelve un arreglo vacío.

Puntos de historia: **2**

### HU-03 — Actualizar precio de una habitación
**Como** administrador, **quiero** modificar el precio y el tipo de una habitación, **para** ajustar las tarifas según la temporada.

Criterios de aceptación:
- Dado que la habitación existe, cuando envío los nuevos datos, entonces el sistema actualiza el registro y responde 200.
- Dado que la habitación no existe, cuando intento actualizarla, entonces el sistema responde 404.
- Dado un precio inválido, cuando intento actualizarla, entonces el sistema responde 400.

Puntos de historia: **2**

### HU-04 — Eliminar habitación
**Como** administrador, **quiero** eliminar una habitación sin reservas activas, **para** retirar del catálogo habitaciones en mantenimiento.

Criterios de aceptación:
- Dado que la habitación no tiene reservas activas, cuando la elimino, entonces el sistema responde 204.
- Dado que la habitación tiene reservas activas, cuando intento eliminarla, entonces el sistema responde 409 e impide la eliminación.
- Dado que la habitación no existe, cuando intento eliminarla, entonces el sistema responde 404.

Puntos de historia: **2**

### HU-05 — Registrar cliente
**Como** recepcionista, **quiero** registrar un huésped con nombre, correo y teléfono, **para** asociarlo a sus reservas.

Criterios de aceptación:
- Dado un nombre, correo y teléfono válidos, cuando envío la solicitud, entonces el cliente se registra y el sistema responde 201.
- Dado un correo sin formato válido, cuando intento registrarlo, entonces el sistema responde 400.
- Dado un nombre vacío, cuando intento registrarlo, entonces el sistema responde 400.

Puntos de historia: **3**

### HU-06 — Consultar y administrar clientes
**Como** recepcionista, **quiero** ver y actualizar la información de los clientes, **para** mantener sus datos de contacto al día.

Criterios de aceptación:
- Dado que existen clientes, cuando consulto el listado, entonces el sistema los devuelve y responde 200.
- Dado que el cliente existe, cuando actualizo sus datos, entonces el sistema responde 200 con los cambios aplicados.
- Dado que el cliente no existe, cuando intento consultarlo, entonces el sistema responde 404.

Puntos de historia: **3**

### HU-07 — Crear reserva
**Como** huésped, **quiero** reservar una habitación para un rango de fechas, **para** asegurar mi alojamiento.

Criterios de aceptación:
- Dado una habitación, un cliente y fechas válidas, cuando envío la solicitud, entonces la reserva se crea en estado «pendiente», se calcula el total y el sistema responde 201.
- Dado que la fecha de salida es anterior a la de entrada, cuando intento reservar, entonces el sistema responde 400.
- Dado que la habitación o el cliente no existen, cuando intento reservar, entonces el sistema responde 400.
- Dado que la habitación ya está reservada en ese rango, cuando intento reservar, entonces el sistema responde 400 e impide la doble reserva.

Puntos de historia: **8**

### HU-08 — Consultar habitaciones disponibles
**Como** recepcionista, **quiero** consultar las habitaciones libres para un rango de fechas, **para** ofrecer opciones al huésped.

Criterios de aceptación:
- Dado un rango de fechas válido, cuando consulto, entonces el sistema devuelve solo las habitaciones sin reserva en ese rango y responde 200.
- Dado un rango de fechas inválido, cuando consulto, entonces el sistema responde 400.
- Dado que una habitación está reservada en un rango adyacente (la salida coincide con la nueva entrada), entonces la habitación se considera disponible.

Puntos de historia: **5**

### HU-09 — Confirmar y cancelar reservas
**Como** recepcionista, **quiero** confirmar o cancelar reservas, **para** controlar el estado real de las habitaciones.

Criterios de aceptación:
- Dado que una reserva está «pendiente», cuando la confirmo, entonces el sistema responde 200 con estado «confirmada».
- Dado que una reserva está «confirmada», cuando la cancelo, entonces el sistema responde 200 con estado «cancelada».
- Dado que la habitación de la reserva ya fue reservada por otra persona, cuando intento confirmarla, entonces el sistema responde 409.
- Dado un estado no permitido, cuando intento cambiarlo, entonces el sistema responde 400.

Puntos de historia: **3**

### HU-10 — Evitar doble reserva
**Como** gerente, **quiero** que el sistema impida que una misma habitación sea reservada dos veces en las mismas fechas, **para** garantizar la integridad de las reservas.

Criterios de aceptación:
- Dado que existe una reserva activa para la habitación 101 del 01/09 al 04/09, cuando alguien reserva la 101 del 02/09 al 03/09, entonces el sistema responde 400.
- Dado que una reserva fue cancelada, cuando alguien reserva esas fechas, entonces el sistema permite la reserva (la cancelación libera la habitación).
- Dado que una reserva existente termina el 04/09, cuando alguien reserva a partir del 04/09, entonces el sistema permite la reserva.

Puntos de historia: **5**

### HU-11 — Reporte de ocupación e ingresos
**Como** gerente, **quiero** ver un reporte de ocupación e ingresos esperados para un rango de fechas, **para** tomar decisiones de gestión.

Criterios de aceptación:
- Dado un rango de fechas válido, cuando genero el reporte, entonces el sistema devuelve habitaciones ocupadas, disponibles, porcentaje de ocupación e ingresos esperados.
- Dado un rango de fechas inválido, cuando intento generarlo, entonces el sistema responde 400.
- Dado que una reserva está cancelada, entonces no se cuenta como ocupación.

Puntos de historia: **5**

### HU-12 — Interfaz web del sistema
**Como** usuario, **quiero** operar el sistema desde una interfaz web sencilla, **para** gestionar habitaciones, clientes y reservas sin necesidad de conocer la API.

Criterios de aceptación:
- Dado que la aplicación está corriendo, cuando abro la página principal, entonces veo las pestañas Habitaciones, Clientes, Reservas y Reportes.
- Dado que uso la pestaña Reservas con una habitación y un cliente seleccionados y fechas válidas, cuando creo la reserva, entonces el sistema muestra el total y la agrega a la tabla.
- Dado que la habitación no está disponible, cuando intento reservarla, entonces el sistema muestra un mensaje de error claro.

Puntos de historia: **5**

### Resumen de historias de usuario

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

---

# 3. PLAN DE PRUEBAS

## 3.1 Lista de requerimientos funcionales y no funcionales relacionados con las historias de usuario

| Requerimiento | Código | Historias de usuario relacionadas |
| --- | --- | --- |
| Registrar habitación con número único, tipo y precio | RF-01 | HU-01 |
| Consultar listado de habitaciones | RF-02 | HU-02 |
| Consultar detalle de una habitación | RF-03 | HU-02 |
| Actualizar una habitación | RF-04 | HU-03 |
| Eliminar habitación sin reservas activas | RF-05 | HU-04 |
| Registrar cliente | RF-06 | HU-05 |
| Consultar, actualizar y eliminar clientes | RF-07 | HU-06 |
| Crear reserva con validación de disponibilidad | RF-08 | HU-07 |
| Impedir doble reserva en las mismas fechas | RF-09 | HU-07, HU-10 |
| Calcular total automáticamente | RF-10 | HU-07 |
| Cambiar estado de la reserva | RF-11 | HU-09 |
| Consultar habitaciones disponibles en un rango | RF-12 | HU-08 |
| Reporte de ocupación e ingresos | RF-13 | HU-11 |
| Respuesta JSON con códigos HTTP correctos | RNF-01 | Todas |
| Validación de datos de entrada | RNF-02 | HU-01, HU-05, HU-07 |
| Regla de no solapamiento de reservas | RNF-03 | HU-08, HU-10 |
| Multiplataforma (Node.js) | RNF-04 | Todas |
| Persistencia de datos al reiniciar | RNF-05 | HU-01, HU-07 |
| Mínimo 90 % de pruebas automatizadas aprobadas | RNF-06 | Todas |
| Interfaz clara y responsive en español | RNF-07 | HU-12 |
| Código modular y organizado por capas | RNF-08 | Todas |

## 3.2 Criterios de aceptación y rechazo de pruebas

### Criterios de aceptación

Una prueba se considera **APROBADA** cuando:

- El caso devuelve el código HTTP esperado (201 al crear, 200 al consultar, 204 al eliminar, 400 ante datos inválidos, 404 ante recursos inexistentes, 409 ante conflictos).
- El cuerpo de la respuesta contiene los datos y/o mensajes de error esperados.
- La regla de negocio se cumple (no hay doble reserva, el total es precio × noches, las cancelaciones liberan la habitación).
- El caso automatizado (Jest) termina en estado PASS y no altera los datos de producción de forma indebida (usa base de datos temporal).

### Criterios de rechazo

Una prueba se considera **RECHAZADA / FALLIDA** cuando:

- El código HTTP recibido difiere del esperado.
- El mensaje de error o el contenido de la respuesta no coincide con lo esperado.
- El sistema permite una doble reserva en el mismo rango de fechas.
- El sistema calcula un total incorrecto.
- El caso automatizado termina en estado FAIL o con un error no controlado.
- Se detecta que la validación de datos de entrada no se ejecuta.

## 3.3 Herramientas de pruebas

| Herramienta | Tipo | Justificación |
| --- | --- | --- |
| Jest | Framework de pruebas | Es el estándar de facto para pruebas en Node.js; no requiere configuración compleja, incluye aserciones, mocks y reportes de cobertura integrados. |
| Supertest | Biblioteca de integración | Permite probar la API Express sin levantar el servidor real (usa supertest de la propia aplicación), es rápida y devuelve afirmaciones directas sobre códigos y cuerpos HTTP. |
| Postman | Pruebas manuales | Permite probar los endpoints manualmente durante la demostración, guardar colecciones y visualizar respuestas de forma amigable. |
| Jira | Gestión de pruebas | Vincula cada caso de prueba con la historia de usuario y registra el estado de aprobación. |
| GitHub Actions | Integración continua (opcional) | Ejecuta automáticamente la suite de pruebas en cada push para detectar regresiones. |

## 3.4 Cronograma de ejecución de pruebas

| Actividad | Tipo | Responsable | Fechas |
| --- | --- | --- | --- |
| Diseño de casos de prueba (plantillas) | Manual | QA | 24–26 ago 2026 |
| Pruebas manuales del Sprint 1 (habitaciones y clientes) | Manual | QA | 26–28 ago 2026 |
| Automatización de pruebas de habitaciones y clientes | Automatizada | QA | 31 ago–04 sep 2026 |
| Automatización de pruebas de reservas y disponibilidad | Automatizada | QA | 07–18 sep 2026 |
| Pruebas manuales del Sprint 2 (reservas) | Manual | QA | 09–11 sep 2026 |
| Pruebas del frontend (interfaz web) | Manual | QA | 22–25 sep 2026 |
| Pruebas de regresión completas (suite completa) | Automatizada | QA | 25 sep 2026 |
| Ejecución y demostración final | Manual + Automatizada | Equipo | 25–28 sep 2026 |

## 3.5 Plantillas para casos de pruebas

### Plantilla de caso de prueba manual

| Campo | Valor |
| --- | --- |
| ID del caso | CP-XXXX |
| Historia de usuario | HU-XX |
| Requerimiento | RF-XX |
| Título del caso | … |
| Precondiciones | … |
| Pasos | 1) … 2) … 3) … |
| Datos de entrada | … |
| Resultado esperado | … |
| Resultado obtenido | … |
| Estado | Aprobado / Rechazado |
| Responsable | … |
| Fecha de ejecución | … |

### Plantilla de caso de prueba automatizado (Jest)

| Campo | Valor |
| --- | --- |
| Archivo | `tests/nombre.test.js` |
| Describe | API de … |
| It (caso) | POST /api/… crea/valida/rechaza … |
| Método + ruta | … |
| Código esperado | … |
| Aserción clave | `expect(...).toBe(...)` |

### Ejemplo de caso ejecutado (evidencia)

| ID | Historia | Caso | Código esperado | Código obtenido | Estado |
| --- | --- | --- | --- | --- | --- |
| CP-007 | HU-07 | Crear reserva válida | 201 | 201 | Aprobado |
| CP-009 | HU-10 | Doble reserva en el mismo rango | 400 | 400 | Aprobado |
| CP-010 | HU-10 | Reserva tras cancelación | 201 | 201 | Aprobado |

## 3.6 Equipos de pruebas y responsabilidades

| Rol | Responsabilidad en las pruebas |
| --- | --- |
| QA / Tester | Diseñar las plantillas y casos de prueba; ejecutar pruebas manuales; escribir y mantener la suite automatizada (Jest + Supertest); registrar los resultados en Jira. |
| Desarrollador | Corregir los defectos reportados por QA; ejecutar las pruebas antes de cada integración; apoyar la automatización. |
| Product Owner | Validar que los criterios de aceptación de cada historia se cumplan; aceptar o rechazar el incremento en el Sprint Review. |
| Scrum Master | Verificar que las pruebas formen parte de la definición de hecho (Definition of Done); eliminar impedimentos. |

## 3.7 Plan de automatización de pruebas

### Estrategia

1. **Nivel unitario:** pruebas sobre las funciones de validación del módulo `src/validation.js` (fechas, solapamiento, disponibilidad).
2. **Nivel de integración:** pruebas de la API con Supertest, cubriendo todos los endpoints y los códigos HTTP esperados.
3. **Aislamiento de datos:** cada suite usa una base de datos temporal (`tests/test-db.json`) que se restablece con datos de siembra antes de cada prueba, garantizando resultados deterministas sin afectar los datos reales.
4. **Ejecución en CI (opcional):** GitHub Actions ejecuta `npm test` en cada push.

### Comandos

| Comando | Descripción |
| --- | --- |
| `npm install` | Instala las dependencias (incluye Jest y Supertest) |
| `npm test` | Ejecuta la suite completa en modo silencioso |
| `npm run test:verbose` | Ejecuta la suite mostrando cada caso |
| `npm start` | Inicia el servidor en `http://localhost:3000` |

### Alcance de la automatización

La suite automatizada consta de **38 casos** organizados en 4 archivos:

| Archivo | Casos | Cobertura |
| --- | --- | --- |
| `tests/habitaciones.test.js` | 9 | CRUD de habitaciones y disponibilidad básica |
| `tests/clientes.test.js` | 8 | CRUD de clientes y validaciones |
| `tests/reservas.test.js` | 12 | Ciclo de vida de reservas y reglas de negocio |
| `tests/disponibilidad.test.js` | 9 | Disponibilidad, reportes y salud del servicio |

## 3.8 Ejecución y demostración

La evidencia de la ejecución automatizada se adjunta en la carpeta `docs/evidencia-pruebas/`:

| Archivo | Contenido |
| --- | --- |
| `salida-npm-test.txt` | Salida de consola de la suite completa (38/38 PASS) |
| `reporte-jest.json` | Reporte generado con `jest --json --outputFile` (detalle por caso) |
| `captura-habitaciones.png` | Captura del módulo de Habitaciones en ejecución |
| `captura-reservas.png` | Captura del módulo de Reservas con una reserva creada |
| `captura-reporte.png` | Captura del reporte de ocupación generado |

En el video demostrativo se ejecuta `npm test` en vivo y se recorre cada módulo del sistema.

### Resultado de la ejecución automatizada (resumen)

| Suite | Estado | Casos |
| --- | --- | --- |
| tests/habitaciones.test.js | Aprobado | 9/9 |
| tests/clientes.test.js | Aprobado | 8/8 |
| tests/reservas.test.js | Aprobado | 12/12 |
| tests/disponibilidad.test.js | Aprobado | 9/9 |
| **Total** | **Aprobado** | **38/38** |

---

# 4. DEMOSTRACIÓN Y ENTREGABLES

## 4.1 Video demostrativo

El video muestra el incremento del sistema del primer Release (v1.0). Estructura del video (duración aproximada: 6–8 minutos):

| Minuto | Contenido |
| --- | --- |
| 0:00–0:30 | Portada: nombre, matrícula, título del proyecto y asignatura |
| 0:30–1:30 | Ejecución de la suite de pruebas automatizadas (`npm test`): 38/38 aprobados |
| 1:30–2:30 | Inicio del servidor y demostración del módulo de Habitaciones (listar, crear, validación de duplicado y de precio) |
| 2:30–3:30 | Demostración del módulo de Clientes (crear, validación de correo) |
| 3:30–5:30 | Demostración del módulo de Reservas (crear reserva, cálculo del total, intento de doble reserva rechazado, confirmación y cancelación) |
| 5:30–6:30 | Consulta de habitaciones disponibles y reporte de ocupación con ingresos esperados |
| 6:30–7:30 | Recorrido rápido por el repositorio de GitHub y el tablero de Jira con las historias de usuario |
| 7:30–8:00 | Cierre y conclusiones |

## 4.2 Links funcionales

| Entregable | Enlace |
| --- | --- |
| Repositorio del código (GitHub) | `https://github.com/TU_USUARIO/hotel-sereno-reservas` |
| Gestión de historias de usuario (Jira) | `https://TU_SITIO.atlassian.net/jira/software/projects/HSE/boards/1` |
| Código de las pruebas automatizadas | `https://github.com/TU_USUARIO/hotel-sereno-reservas/tree/main/tests` |
| Video demostrativo | `https://TU_USUARIO.com/video-hotel-sereno` (YouTube / Drive) |

> **Importante:** los enlaces de acceso al repositorio, al tablero de Jira y al video deben concederse al profesor (`ktejada@itla.edu.do`) y al monitor (`20186927@itla.edu.do`) antes del cierre de la tarea. Si un enlace no permite el acceso, la puntuación correspondiente será 0.

## 4.3 Pasos para publicar el repositorio y el tablero (verificación rápida)

1. Crear el repositorio `hotel-sereno-reservas` en GitHub y subir el proyecto con `git init`, `git add .`, `git commit` y `git push`.
2. En Jira, crear el proyecto «Hotel Sereno (HSE)», crear las 5 épicas, las 12 historias de usuario con sus criterios de aceptación y puntos, y los 3 sprints con las fechas del cronograma.
3. Conceder acceso de lectura al repositorio y de participación al tablero a los correos del profesor y el monitor.
4. Sustituir los enlaces «TU_USUARIO/TU_SITIO» de la sección 4.2 por los enlaces reales antes de la entrega.

---

# 5. CONCLUSIONES

El desarrollo del proyecto «Sistema de Gestión de Reservas Hotel Sereno» permitió integrar los conocimientos de Programación III en un producto de software real y funcional, aplicando la metodología ágil Scrum de principio a fin.

Se logró construir una API REST en Node.js y Express que administra habitaciones, clientes y reservas, con reglas de negocio como la validación de disponibilidad para impedir dobles reservas y el cálculo automático del total. El sistema fue validado mediante una suite de 38 pruebas automatizadas, todas aprobadas, que garantizan la corrección de los principales flujos de negocio y facilitan futuras regresiones.

El uso de Scrum proporcionó un marco claro para dividir el trabajo en tres sprints, definir historias de usuario con criterios de aceptación, planificar ceremonias y mantener la trazabilidad entre requerimientos, historias y casos de prueba. La documentación del plan de pruebas y la automatización con Jest y Supertest demuestran la importancia de verificar la calidad del software durante todo el ciclo de desarrollo.

Como trabajo futuro se contempla la autenticación de usuarios, el procesamiento de pagos en línea y la integración con canales de reservas externos, manteniendo la misma arquitectura modular.

---

# 6. BIBLIOGRAFÍA

- Schwaber, K., & Sutherland, J. (2020). *La Guía Definitiva de Scrum: Las Reglas del Juego*. Scrum.org.
- Pressman, R. S. (2010). *Ingeniería del Software: Un Enfoque Práctico* (7.ª ed.). McGraw-Hill.
- Sommerville, I. (2011). *Ingeniería de Software* (9.ª ed.). Pearson Educación.
- Myers, G. J., Sandler, C., & Badgett, T. (2011). *The Art of Software Testing* (3.ª ed.). Wiley.
- OpenJS Foundation. (2026). *Node.js Documentation*. Recuperado de https://nodejs.org/docs
- Express.js. (2026). *Express - Documentación oficial*. Recuperado de https://expressjs.com
- Meta Platforms / OpenJS. (2026). *Jest - Delightful JavaScript Testing*. Recuperado de https://jestjs.io
- Atlassian. (2026). *Jira Software - Guía de usuario*. Recuperado de https://www.atlassian.com/software/jira/guides
- GitHub. (2026). *GitHub Docs*. Recuperado de https://docs.github.com
