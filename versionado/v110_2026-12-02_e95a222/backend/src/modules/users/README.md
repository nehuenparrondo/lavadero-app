# src/modules/users

<!-- Generado por npm run docs. -->

Perfiles, roles y administración de cuentas. Conservar al último admin y revocar sesiones al cambiar permisos.

## Archivos y responsabilidades

| Archivo                                                        | Responsabilidad                                                           |
| -------------------------------------------------------------- | ------------------------------------------------------------------------- |
| [administracion.repositorio.ts](administracion.repositorio.ts) | Serializa todos los cambios que podrían eliminar el último administrador. |
| [administracion.servicio.ts](administracion.servicio.ts)       | Impide autoexclusión y pérdida del último admin bajo lock común.          |
| [usuarios.controlador.ts](usuarios.controlador.ts)             | Devuelve perfil de sesión.                                                |
| [usuarios.esquema.ts](usuarios.esquema.ts)                     | Perfil propio sin campos de privilegios.                                  |
| [usuarios.repositorio.ts](usuarios.repositorio.ts)             | Obtiene identidad interna por ID, incluyendo estado lógico.               |
| [usuarios.rutas.ts](usuarios.rutas.ts)                         | Perfil para todos; gestión de cuentas exclusivamente administrativa.      |
| [usuarios.servicio.ts](usuarios.servicio.ts)                   | Lee perfil por ID y exige que la cuenta exista.                           |
| [usuarios.tipos.ts](usuarios.tipos.ts)                         | Registro interno de identidad. passwordHash nunca se serializa.           |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
