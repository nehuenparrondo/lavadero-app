# src/modules/health

<!-- Generado por npm run docs. -->

Liveness, readiness e información pública del sistema; no mostrar credenciales ni mensajes del driver.

## Archivos y responsabilidades

| Archivo                                      | Responsabilidad                                                                          |
| -------------------------------------------- | ---------------------------------------------------------------------------------------- |
| [informacion.rutas.ts](informacion.rutas.ts) | Publica el aviso de uso de datos necesario para la configuración de identidad.           |
| [salud.controlador.ts](salud.controlador.ts) | Devuelve salud del proceso sin depender de MySQL.                                        |
| [salud.repositorio.ts](salud.repositorio.ts) | Comprueba disponibilidad y esquema requerido sin escribir ni consultar datos personales. |
| [salud.rutas.ts](salud.rutas.ts)             | Expone sondas públicas sin incluir datos sensibles.                                      |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
