# database

Migraciones SQL inmutables, semillas idempotentes y esquema agregado de referencia. Los comandos se ejecutan con el directorio actual en `backend`; leen la conexión privada del entorno, nunca una contraseña incluida en el código.

| Pieza                                               | Responsabilidad                                                                                   |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `migrar.ts`, `migracion.repositorio.ts`             | Orden, verificación y aplicación de archivos, con registro en `migraciones_esquema`.              |
| `huellaMigracion.ts`                                | Hash normalizado de saltos de línea y compatibilidad de checksums históricos.                     |
| `separarSqlSentencias.ts`, `sqlDialecto.ts`         | Separación explícita de sentencias y adaptación de sintaxis histórica a MariaDB.                  |
| `conMigracionBloqueo.ts`                            | Lock de sesión por base; se libera incluso ante fallos.                                           |
| `exigirBaseDeDatos.ts`, `ejecutarConBaseDeDatos.ts` | Conexión validada y liberación/cierre del pool del comando.                                       |
| `cargarDatosIniciales.ts`, `seeds`                  | Catálogos/configuración ausentes y administrador inicial, sin sobrescribir ediciones existentes.  |
| `enTransaccion.ts`                                  | Commit/rollback para DML; no promete rollback general de DDL.                                     |
| `retirarAnterioresVistas.ts`                        | Retira únicamente alias de compatibilidad después de completar el cambio de nombres.              |
| `esquema.sql`                                       | Referencia agregada hasta la migración 018; alternativa de instalación sin registro de versiones. |

Consultar [parámetros y firmas](../docs/source-map.md), [modelo](../docs/database.md) y [configuración](../../docs/configuration.md). No mezclar la ejecución de `esquema.sql` con el migrador sobre una misma instalación. Una migración aplicada es inmutable: para cambiar el esquema crear otra y probarla en QA, nunca reemplazar su checksum para ocultar diferencias.
