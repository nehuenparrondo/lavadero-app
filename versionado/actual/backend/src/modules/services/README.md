# src/modules/services

<!-- Generado por npm run docs. -->

Descripción/duración de servicios y precios por categoría. Los contratos ya reservados no se recalculan al editar catálogo.

## Archivos y responsabilidades

| Archivo                                              | Responsabilidad                                                       |
| ---------------------------------------------------- | --------------------------------------------------------------------- |
| [catalogoReglas.ts](catalogoReglas.ts)               | El lavado de moto y el catálogo de los demás vehículos no se mezclan. |
| [servicios.controlador.ts](servicios.controlador.ts) | Catálogo según rol.                                                   |
| [servicios.esquema.ts](servicios.esquema.ts)         | Servicio administrable con duración explícita en minutos.             |
| [servicios.repositorio.ts](servicios.repositorio.ts) | Servicio de catálogo.                                                 |
| [servicios.rutas.ts](servicios.rutas.ts)             | Catálogo autenticado y escritura administrativa.                      |
| [servicios.servicio.ts](servicios.servicio.ts)       | Retorna catálogo con tarifas por tipo y duración estimada.            |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
