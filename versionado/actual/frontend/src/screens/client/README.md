# src/screens/client

<!-- Generado por npm run docs. -->

Experiencia del cliente y pantallas de recursos compartidos con administración. Cada componente sigue el alcance del hook recibido.

## Archivos y responsabilidades

| Archivo                                                  | Responsabilidad                                                                               |
| -------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [PantallaCancelarTurnos.tsx](PantallaCancelarTurnos.tsx) | Ofrece cancelación con motivo, conservando el plazo y la autorización del backend.            |
| [PantallaDetalleTurno.tsx](PantallaDetalleTurno.tsx)     | Detalle de reserva con controles del rol, notas y comprobante histórico.                      |
| [PantallaInicio.tsx](PantallaInicio.tsx)                 | Composición del cliente. useHome conserva la obtención y selección de visitas.                |
| [PantallaPerfil.tsx](PantallaPerfil.tsx)                 | Perfil compartido por los tres roles, contraseña local y salida confirmada desde la cabecera. |
| [PantallaReclamos.tsx](PantallaReclamos.tsx)             | Los clientes envían reclamos y Administración revisa y responde desde su bandeja.             |
| [PantallaReserva.tsx](PantallaReserva.tsx)               | Reserva por pasos, con servicios separados y total siempre verificable.                       |
| [PantallaServicios.tsx](PantallaServicios.tsx)           | Catálogo del cliente y ABML administrativo reutilizando componentes.                          |
| [PantallaTurnos.tsx](PantallaTurnos.tsx)                 | Lista de turnos con filtros, estados y navegación a detalles.                                 |
| [PantallaVehiculos.tsx](PantallaVehiculos.tsx)           | Vehículos propios o administración de titulares, con ABML y búsqueda.                         |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
