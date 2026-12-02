# src/modules/payments

<!-- Generado por npm run docs. -->

Registro contable de cobros, no ejecución de transferencias. Bloquear turno, respetar saldo y conservar la clave al reintentar.

## Archivos y responsabilidades

| Archivo                                        | Responsabilidad                                                             |
| ---------------------------------------------- | --------------------------------------------------------------------------- |
| [cobros.controlador.ts](cobros.controlador.ts) | Cobros del turno autorizado.                                                |
| [cobros.esquema.ts](cobros.esquema.ts)         | Cobro idempotente en centavos ARS. Clave estable al reintentar desde móvil. |
| [cobros.repositorio.ts](cobros.repositorio.ts) | Lista cobros del turno sin datos de autenticación.                          |
| [cobros.rutas.ts](cobros.rutas.ts)             | Rutas anidadas que conservan appointment id por mergeParams.                |
| [cobros.servicio.ts](cobros.servicio.ts)       | Consulta los cobros después de comprobar acceso al turno.                   |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
