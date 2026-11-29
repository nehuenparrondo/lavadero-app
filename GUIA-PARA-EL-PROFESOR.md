# Guía para encontrar el código y explicarlo al profesor

Actualizada al 29 de noviembre de 2026.

El proyecto está en `main`, con `backend` y `frontend` separados. Los archivos propios de código tienen nombres en español, sin tildes ni espacios para facilitar su uso entre Windows y Linux. El prefijo `use` identifica hooks de React; `.web`, `.test` y `.integration` conservan su significado técnico.

## Buscar por función de la aplicación

| Si el profesor pregunta por… | Backend: regla y guardado                                                                         | Frontend: pantalla o lógica                                                                |
| ---------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Arranque                     | [servidor.ts](backend/src/servidor.ts)                                                            | [NavegacionPrincipal.tsx](frontend/src/navigation/NavegacionPrincipal.tsx)                 |
| Inicio de sesión             | [autenticacion.servicio.ts](backend/src/modules/auth/autenticacion.servicio.ts)                   | [PantallaIngreso.tsx](frontend/src/screens/auth/PantallaIngreso.tsx)                       |
| Sesión persistente           | [sesion.servicio.ts](backend/src/modules/auth/sesion.servicio.ts)                                 | [ContextoAutenticacion.tsx](frontend/src/context/ContextoAutenticacion.tsx)                |
| Roles y permisos             | [exigirRol.ts](backend/src/middlewares/exigirRol.ts)                                              | [rutaAcceso.ts](frontend/src/utils/rutaAcceso.ts)                                          |
| Reservar un turno            | [reserva.servicio.ts](backend/src/modules/appointments/reserva.servicio.ts)                       | [PantallaReserva.tsx](frontend/src/screens/client/PantallaReserva.tsx)                     |
| Horas disponibles            | [disponibilidad.servicio.ts](backend/src/modules/appointments/disponibilidad.servicio.ts)         | [useRecursosReserva.ts](frontend/src/hooks/useRecursosReserva.ts)                          |
| Vehículo después de reservar | [vincularVehiculo.servicio.ts](backend/src/modules/appointments/vincularVehiculo.servicio.ts)     | [useVehiculoTurno.ts](frontend/src/hooks/useVehiculoTurno.ts)                              |
| Detalle del turno            | [turnos.servicio.ts](backend/src/modules/appointments/turnos.servicio.ts)                         | [PantallaDetalleTurno.tsx](frontend/src/screens/client/PantallaDetalleTurno.tsx)           |
| Responsable del lavado       | [cambio.servicio.ts](backend/src/modules/appointments/cambio.servicio.ts)                         | [AsignacionResponsable.tsx](frontend/src/components/organisms/AsignacionResponsable.tsx)   |
| Agenda y fechas              | [alcanceAgenda.repositorio.ts](backend/src/modules/appointments/alcanceAgenda.repositorio.ts)     | [PantallaAgendaEmpleado.tsx](frontend/src/screens/employee/PantallaAgendaEmpleado.tsx)     |
| Registrar un cobro           | [cobros.servicio.ts](backend/src/modules/payments/cobros.servicio.ts)                             | [useCobroTurno.ts](frontend/src/hooks/useCobroTurno.ts)                                    |
| Finalizar el lavado cobrado  | [finalizacionPagada.servicio.ts](backend/src/modules/appointments/finalizacionPagada.servicio.ts) | [FinalizarLavadoCobrado.tsx](frontend/src/components/organisms/FinalizarLavadoCobrado.tsx) |
| Reclamos y respuestas        | [mensajes.servicio.ts](backend/src/modules/customerMessages/mensajes.servicio.ts)                 | [PantallaReclamos.tsx](frontend/src/screens/client/PantallaReclamos.tsx)                   |
| Asistencia                   | [asistencia.servicio.ts](backend/src/modules/attendance/asistencia.servicio.ts)                   | [PantallaAsistencia.tsx](frontend/src/screens/admin/PantallaAsistencia.tsx)                |
| Servicios y precios          | [servicios.servicio.ts](backend/src/modules/services/servicios.servicio.ts)                       | [PantallaServicios.tsx](frontend/src/screens/client/PantallaServicios.tsx)                 |
| Reportes e ingresos          | [informes.servicio.ts](backend/src/modules/reports/informes.servicio.ts)                          | [PantallaInformes.tsx](frontend/src/screens/admin/PantallaInformes.tsx)                    |
| Usuarios                     | [administracion.servicio.ts](backend/src/modules/users/administracion.servicio.ts)                | [PantallaUsuarios.tsx](frontend/src/screens/admin/PantallaUsuarios.tsx)                    |
| Horarios y configuración     | [configuracion.servicio.ts](backend/src/modules/settings/configuracion.servicio.ts)               | [PantallaConfiguracion.tsx](frontend/src/screens/admin/PantallaConfiguracion.tsx)          |

## Recorrido sencillo para explicarlo

**Ejemplo: «¿Cómo se reserva un turno?»**

1. Abrí `PantallaReserva.tsx`: compone el formulario. Sus imports llevan a los hooks de selección, recursos y confirmación.
2. Abrí `useConfirmarReserva.ts`: envía la selección a la API; el precio de la pantalla no manda sobre el servidor.
3. Abrí `reserva.servicio.ts`: vuelve a cotizar, valida titular/horario y guarda la reserva dentro de una transacción.
4. Seguí sus imports a `turnos.repositorio.ts`: ahí se encuentran las consultas SQL. La interfaz se comunica con la API.
5. El servidor devuelve el resultado y el frontend muestra el turno confirmado. El cliente completa el vehículo después.

## Qué significa cada nombre

| Nombre o carpeta                   | Qué buscar allí                                                |
| ---------------------------------- | -------------------------------------------------------------- |
| `.rutas.ts`                        | URLs del backend, permisos y validación inicial.               |
| `.controlador.ts`                  | Adaptación de una solicitud HTTP a una llamada al servicio.    |
| `.servicio.ts`                     | Reglas, permisos sobre el recurso y transacciones.             |
| `.repositorio.ts`                  | Consultas y escrituras SQL parametrizadas.                     |
| `.esquema.ts`                      | Campos aceptados y validaciones de entrada.                    |
| `.tipos.ts`                        | Contratos de datos TypeScript.                                 |
| `Pantalla*.tsx`, carpeta `screens` | Presentación de una pantalla de cada rol.                      |
| `components`                       | Botones, formularios, tarjetas y diálogos reutilizables.       |
| `use*.ts`, carpeta `hooks`         | Selección, consultas, acciones y actualización de la interfaz. |
| `context`                          | Estado compartido de sesión y tema.                            |
| `api`                              | Comunicación HTTP y persistencia/renovación de sesión.         |
| `.estilos.ts`, carpeta `theme`     | Colores, espacios y adaptación visual.                         |
| `tests`                            | Pruebas del comportamiento.                                    |

Archivo y función son conceptos distintos: los archivos tienen nombres en español; las funciones exportadas y los campos de la API conservan sus identificadores. Abrí el archivo y seguí sus imports para recorrer la implementación.

## Base de datos y documentación

- Conexión privada del servidor: [baseDeDatos.ts](backend/src/config/baseDeDatos.ts).
- Estructura de tablas: [esquema.sql](backend/database/esquema.sql). Los datos reales viven en MariaDB/alwaysdata, no dentro de este archivo.
- [Mapa completo backend](backend/docs/source-map.md) y [mapa completo frontend](frontend/docs/source-map.md): cada archivo con sus contratos.
- [Manual de usuario](MANUAL-DE-USUARIO.md): cómo operan administrador, empleado y cliente.
- [Arquitectura](docs/architecture.md): comunicación entre pantallas, API y base de datos.
- [Equivalencias de nombres anteriores y actuales](docs/nombres-de-archivos.json): permite seguir referencias de explicaciones anteriores.

## Nombres que se conservan

`package.json`, `tsconfig.json`, `app.config.ts`, `eas.json`, README y otras configuraciones usan convenciones de las herramientas. En `frontend/src/app` los archivos adaptan rutas: su nombre forma parte de las URLs actuales y apuntan a las pantallas en español. `_layout.tsx`, `index.tsx` y `[id].tsx` tienen significado especial para Expo Router. [Notación oficial de Expo](https://docs.expo.dev/router/basics/notation/).

Las 20 migraciones SQL ya aplicadas conservan su nombre y contenido: el migrador las reconoce por ese nombre y checksum. Dependencias, recursos de terceros y compilaciones mantienen los nombres de sus autores. La guía y los mapas permiten encontrar la implementación propia sin modificar esos contratos.
