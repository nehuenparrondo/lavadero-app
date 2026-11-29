# src/modules/customerMessages

<!-- Generado por npm run docs. -->

Reclamos y devoluciones persistentes. El cliente ve los propios; Administración responde una vez. La devolución queda vinculada al parte y su autor.

## Archivos y responsabilidades

| Archivo                                            | Responsabilidad                                                                 |
| -------------------------------------------------- | ------------------------------------------------------------------------------- |
| [mensajes.esquema.ts](mensajes.esquema.ts)         | Reclamo general o devolución del titular sobre un lavado finalizado.            |
| [mensajes.repositorio.ts](mensajes.repositorio.ts) | Bandeja paginada. clientId nulo corresponde únicamente a Administración.        |
| [mensajes.rutas.ts](mensajes.rutas.ts)             | La bandeja está disponible únicamente para clientes y Administración.           |
| [mensajes.servicio.ts](mensajes.servicio.ts)       | Administración ve la bandeja completa; el cliente solo ve sus propios mensajes. |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
