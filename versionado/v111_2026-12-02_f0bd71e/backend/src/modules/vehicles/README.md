# src/modules/vehicles

<!-- Generado por npm run docs. -->

Vehículos y ownership. La baja es lógica y no se permite transferir el titular de un registro histórico.

## Archivos y responsabilidades

| Archivo                                                          | Responsabilidad                                                                                         |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [recalculoTurnos.repositorio.ts](recalculoTurnos.repositorio.ts) | Turno abierto bloqueado para impedir que un pago compita con el recálculo.                              |
| [recalculoTurnos.servicio.ts](recalculoTurnos.servicio.ts)       | Recalcula únicamente contratos sin iniciar; cualquier rechazo revierte también la edición del vehículo. |
| [vehiculos.controlador.ts](vehiculos.controlador.ts)             | Lista visibles para el actor, con búsqueda/paginación.                                                  |
| [vehiculos.esquema.ts](vehiculos.esquema.ts)                     | Filtros validados; el servicio ignora ownerId para actores que no son administradores.                  |
| [vehiculos.repositorio.ts](vehiculos.repositorio.ts)             | Vehículo con IDs serializables y campos propios.                                                        |
| [vehiculos.rutas.ts](vehiculos.rutas.ts)                         | Vehículos: clientes propietarios y administración; empleados excluidos.                                 |
| [vehiculos.servicio.ts](vehiculos.servicio.ts)                   | Delimita el listado por identidad antes de consultar SQL.                                               |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
