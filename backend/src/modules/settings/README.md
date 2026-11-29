# src/modules/settings

<!-- Generado por npm run docs. -->

Configuración operativa compartida. Los cambios se serializan con reservas y no reprograman turnos existentes.

## Archivos y responsabilidades

| Archivo                                                      | Responsabilidad                                             |
| ------------------------------------------------------------ | ----------------------------------------------------------- |
| [configuracion.controlador.ts](configuracion.controlador.ts) | Consulta configuración del negocio.                         |
| [configuracion.esquema.ts](configuracion.esquema.ts)         | Configuración tipada de agenda de una única sucursal.       |
| [configuracion.repositorio.ts](configuracion.repositorio.ts) | Configuración interna de una sucursal.                      |
| [configuracion.rutas.ts](configuracion.rutas.ts)             | Todos pueden conocer horarios; solo admin puede editarlos.  |
| [configuracion.servicio.ts](configuracion.servicio.ts)       | Lee configuración pública de operación, sin datos privados. |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
