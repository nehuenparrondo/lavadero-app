# src/utils

<!-- Generado por npm run docs. -->

Transformaciones puras o infraestructura puntual. Mantener unidades explícitas: centavos, minutos y UTC.

## Archivos y responsabilidades

| Archivo                                  | Responsabilidad                                                                  |
| ---------------------------------------- | -------------------------------------------------------------------------------- |
| [baseDeDatos.ts](baseDeDatos.ts)         | Ejecutor SQL utilizado exclusivamente por repositories e infraestructura.        |
| [coloresVehiculo.ts](coloresVehiculo.ts) | Colores de carrocería admitidos para nuevas altas y cambios explícitos de color. |
| [contrasena.ts](contrasena.ts)           | Límite por bytes: bcrypt admite como máximo 72 bytes sin truncar.                |
| [datosContacto.ts](datosContacto.ts)     | Teléfono opcional: solo dígitos ASCII, hasta 17; el vacío permite omitirlo.      |
| [http.ts](http.ts)                       | Adapta un controller async al sobre REST estándar.                               |
| [paginacion.ts](paginacion.ts)           | Paginación limitada y búsqueda opcional para listas administrativas.             |
| [transaccion.ts](transaccion.ts)         | Ejecuta el caso de uso en una conexión y siempre libera el recurso.              |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
