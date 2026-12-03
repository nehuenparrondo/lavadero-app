# src/modules/reports

<!-- Generado por npm run docs. -->

Períodos de calendario del negocio y agregación de lavados/cobros. No mezclar fecha del lavado con fecha del cobro.

## Archivos y responsabilidades

| Archivo                                            | Responsabilidad                                                                  |
| -------------------------------------------------- | -------------------------------------------------------------------------------- |
| [informeAgrupacion.ts](informeAgrupacion.ts)       | Completa días vacíos y acumula trabajo e ingresos según sus fechas respectivas.  |
| [informeSemanas.ts](informeSemanas.ts)             | Agrupa los días locales en semanas ISO, incluyendo ceros y semanas parciales.    |
| [informes.controlador.ts](informes.controlador.ts) | Reporte administrativo.                                                          |
| [informes.esquema.ts](informes.esquema.ts)         | Período calendario local del negocio.                                            |
| [informes.repositorio.ts](informes.repositorio.ts) | Trabajos finalizados según fin agendado, no según la hora real del cierre.       |
| [informes.rutas.ts](informes.rutas.ts)             | Reportes de ingresos solo admin; resumen de jornada solo empleado.               |
| [informes.servicio.ts](informes.servicio.ts)       | Reporte administrativo: lavados, ingresos, populares y rendimiento por empleado. |
| [informes.ventana.ts](informes.ventana.ts)         | Resuelve límites de un día/semana/mes con calendario y zona IANA del negocio.    |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
