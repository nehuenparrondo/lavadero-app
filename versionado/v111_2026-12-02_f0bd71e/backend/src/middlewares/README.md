# src/middlewares

<!-- Generado por npm run docs. -->

Frontera HTTP: autenticación, autorización, validación, CORS y manejo central de errores.

## Archivos y responsabilidades

| Archivo                                          | Responsabilidad                                                                               |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| [autenticar.ts](autenticar.ts)                   | Verifica JWT y permisos actuales; desactivar o cambiar rol invalida inmediatamente el access. |
| [crearCors.ts](crearCors.ts)                     | Permite orígenes web exactos y apps nativas, que no envían cabecera Origin.                   |
| [exigirRol.ts](exigirRol.ts)                     | Restringe una ruta a roles vigentes, después de authenticate.                                 |
| [exigirTitularidad.ts](exigirTitularidad.ts)     | Restringe acceso por propietario y oculta existencia de recursos ajenos.                      |
| [manejadorErrores.ts](manejadorErrores.ts)       | Único punto de respuesta de errores; conserva el contrato uniforme de la API.                 |
| [mantenimientoGuarda.ts](mantenimientoGuarda.ts) | Pausa la API durante la copia final; las sondas de salud quedan disponibles.                  |
| [validar.ts](validar.ts)                         | Valida y elimina campos no admitidos antes de llegar al controller.                           |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
