# src/api

<!-- Generado por npm run docs. -->

Transporte, memoria de sesión e interceptores. Solo los servicios conocen cómo enviar solicitudes; la UI consume hooks.

## Archivos y responsabilidades

| Archivo                                                              | Responsabilidad                                                                         |
| -------------------------------------------------------------------- | --------------------------------------------------------------------------------------- |
| [almacenSesion.ts](almacenSesion.ts)                                 | Lee sesión solo en memoria; componentes consumen AuthContext.                           |
| [almacenamientoSesion.ts](almacenamientoSesion.ts)                   | Lee la credencial cifrada nativa; reconoce tokens legados hasta su primera renovación.  |
| [almacenamientoSesion.web.ts](almacenamientoSesion.web.ts)           | Lee la credencial local; la API valida cuenta, sesión y permisos al reabrir.            |
| [backendConexion.ts](backendConexion.ts)                             | Espera al servidor antes de enviar credenciales o una operación de escritura.           |
| [cliente.ts](cliente.ts)                                             | Transporte autenticado; espera disponibilidad antes de enviar una escritura.            |
| [conexionEstado.ts](conexionEstado.ts)                               | Estado externo de la conexión inicial compartida.                                       |
| [configuracion.ts](configuracion.ts)                                 | Origen público validado; no contiene credenciales.                                      |
| [disponibilidadServidorControl.ts](disponibilidadServidorControl.ts) | Agrupa el despertar del servidor para evitar una solicitud por cada selector.           |
| [renovarSolicitud.ts](renovarSolicitud.ts)                           | Marca la identidad de origen para no repetir peticiones de otra cuenta.                 |
| [sesionBloqueo.ts](sesionBloqueo.ts)                                 | Serializa aceptación, cierre y rotación dentro de la instancia nativa.                  |
| [sesionBloqueo.web.ts](sesionBloqueo.web.ts)                         | Serializa rotaciones entre pestañas mediante Web Locks, liberados también ante fallos.  |
| [sesionRevision.ts](sesionRevision.ts)                               | Lee la generación de identidad, distinta de la rotación del token de la misma cuenta.   |
| [transporte.ts](transporte.ts)                                       | Transporte público; la preparación de conexión nunca reenvía una mutación.              |
| [validarRespuesta.ts](validarRespuesta.ts)                           | Impide interpretar HTML de arranque o proxy como datos de negocio.                      |
| [webCredencialAlmacen.ts](webCredencialAlmacen.ts)                   | Almacenamiento del origen, separado de la clave de pestaña de las versiones anteriores. |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
