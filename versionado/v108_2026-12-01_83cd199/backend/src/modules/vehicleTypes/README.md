# src/modules/vehicleTypes

<!-- Generado por npm run docs. -->

Categorías activas de vehículo que determinan las tarifas; conservar referencias históricas al desactivar.

## Archivos y responsabilidades

| Archivo                                                      | Responsabilidad                                           |
| ------------------------------------------------------------ | --------------------------------------------------------- |
| [vehiculoTipos.controlador.ts](vehiculoTipos.controlador.ts) | Catálogo de tipos.                                        |
| [vehiculoTipos.esquema.ts](vehiculoTipos.esquema.ts)         | Tipo de vehículo administrable con código estable.        |
| [vehiculoTipos.repositorio.ts](vehiculoTipos.repositorio.ts) | Consulta la categoría de una cotización o una tarifa.     |
| [vehiculoTipos.rutas.ts](vehiculoTipos.rutas.ts)             | Tipos visibles para todos, administrables solo por admin. |
| [vehiculoTipos.servicio.ts](vehiculoTipos.servicio.ts)       | Catálogo con booleanos serializables.                     |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
