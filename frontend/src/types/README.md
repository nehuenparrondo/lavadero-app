# src/types

<!-- Generado por npm run docs. -->

DTOs del contrato y vocabulario visual. Son propios del frontend y no importan código backend.

## Archivos y responsabilidades

| Archivo                                        | Responsabilidad                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------- |
| [avisosEquipo.ts](avisosEquipo.ts)             | Aviso del cliente, persistente y con lectura independiente para cada integrante del equipo. |
| [cancelacion.ts](cancelacion.ts)               | Aviso de cancelación del equipo, pendiente de lectura por el titular.                       |
| [entidades.ts](entidades.ts)                   | Roles enviados y verificados por la API, sin código importado desde el backend.             |
| [formulario.ts](formulario.ts)                 | Opción de catálogo o filtro sin dependencia del sistema visual.                             |
| [guardadaCredencial.ts](guardadaCredencial.ts) | Persistencia sin perfil ni permisos: el backend valida identidad y rol al reabrir.          |
| [icono.ts](icono.ts)                           | Vocabulario visual local. No depende de fuentes, red ni glifos del sistema.                 |
| [navegacion.ts](navegacion.ts)                 | Destino visible de un rol; las guardas raíz y la API siguen controlando el acceso.          |
| [operaciones.ts](operaciones.ts)               | Parte del responsable; los datos de revisión interna solo llegan al equipo.                 |
| [salud.ts](salud.ts)                           | Contrato propio del frontend, documentado en OpenAPI v0.1.0 del backend.                    |
| [turno.ts](turno.ts)                           | Proyección de una reserva según el rol. Importes pueden faltar para empleados sin cobros.   |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
