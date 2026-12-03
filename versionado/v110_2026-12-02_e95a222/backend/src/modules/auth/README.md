# src/modules/auth

<!-- Generado por npm run docs. -->

Acceso local/social, sesiones y PKCE. Persistir hashes de tokens y confirmar revocaciones/contadores antes de emitir errores.

## Archivos y responsabilidades

| Archivo                                                                                        | Responsabilidad                                                                                 |
| ---------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [autenticacion.controlador.ts](autenticacion.controlador.ts)                                   | Registra cuenta pública sin permisos elegibles.                                                 |
| [autenticacion.esquema.ts](autenticacion.esquema.ts)                                           | Registro público estricto: rol y habilitación de cobros no son aceptados.                       |
| [autenticacion.rutas.ts](autenticacion.rutas.ts)                                               | Rutas públicas de autenticación con límite por origen; sin estado de negocio en routes.         |
| [autenticacion.servicio.ts](autenticacion.servicio.ts)                                         | Crea una cuenta Cliente y su sesión; el rol nunca se toma de la solicitud.                      |
| [autenticacion.tipos.ts](autenticacion.tipos.ts)                                               | Devuelve solo el contrato de sesión; el ID interno de rotación no se publica.                   |
| [oauth.autorizacionesTemporales.repositorio.ts](oauth.autorizacionesTemporales.repositorio.ts) | Candidato verificado por el proveedor; aún no vinculado a la cuenta local.                      |
| [oauth.canje.servicio.ts](oauth.canje.servicio.ts)                                             | Canjea un grant de un solo uso con PKCE y confirma la vinculación local cuando corresponde.     |
| [oauth.controlador.ts](oauth.controlador.ts)                                                   | Disponibilidad de botones sociales.                                                             |
| [oauth.esquema.ts](oauth.esquema.ts)                                                           | Provider cerrado evita redirecciones y SSRF por URLs recibidas del cliente.                     |
| [oauth.identidad.servicio.ts](oauth.identidad.servicio.ts)                                     | Emite un código de un uso; una cuenta local requiere probar su contraseña antes de vincular.    |
| [oauth.regreso.ts](oauth.regreso.ts)                                                           | Retorna errores públicos únicamente al redirect de un estado ya validado y consumido.           |
| [oauth.repositorio.ts](oauth.repositorio.ts)                                                   | Persiste estado opaco con vencimiento corto.                                                    |
| [oauth.rutas.ts](oauth.rutas.ts)                                                               | Inicio, retorno y canje de códigos sociales; todos limitados por origen.                        |
| [oauth.servicio.ts](oauth.servicio.ts)                                                         | Metadatos públicos, solo habilitado/deshabilitado por proveedor.                                |
| [oauth.tipos.ts](oauth.tipos.ts)                                                               | Proveedores OAuth admitidos. URLs nunca se reciben del usuario.                                 |
| [pkce.ts](pkce.ts)                                                                             | Calcula el challenge S256 del verifier generado por el cliente.                                 |
| [proveedor.http.ts](proveedor.http.ts)                                                         | Consulta HTTP al proveedor con timeout; solo acepta respuesta JSON exitosa.                     |
| [proveedor.perfil.ts](proveedor.perfil.ts)                                                     | Selecciona un endpoint cerrado; el cliente no puede introducir URLs de proveedor.               |
| [proveedor.servicio.ts](proveedor.servicio.ts)                                                 | Canjea código solo en backend con client secret y PKCE del proveedor cuando es compatible.      |
| [recuperacion.cola.repositorio.ts](recuperacion.cola.repositorio.ts)                           | Cola con límite transaccional de tres solicitudes por correo y hora, exista o no.               |
| [recuperacion.entrega.ts](recuperacion.entrega.ts)                                             | Procesa un correo pendiente. Los fallos no se exponen al request ni se imprimen.                |
| [recuperacion.esquema.ts](recuperacion.esquema.ts)                                             | El retorno lo fija el servidor, jamás se acepta una URL del solicitante.                        |
| [recuperacion.limitador.ts](recuperacion.limitador.ts)                                         | Límite compartido entre solicitudes y consumo de tokens por dirección de red.                   |
| [recuperacion.mailtrap.ts](recuperacion.mailtrap.ts)                                           | Envía exclusivamente a la bandeja Sandbox por HTTPS; no utiliza puertos SMTP.                   |
| [recuperacion.repositorio.ts](recuperacion.repositorio.ts)                                     | Consulta un token por hash; el bloqueo se toma después del usuario para evitar deadlocks.       |
| [recuperacion.rutas.ts](recuperacion.rutas.ts)                                                 | Recuperación pública con límites por IP y correo y respuestas no almacenables.                  |
| [recuperacion.servicio.ts](recuperacion.servicio.ts)                                           | Respuesta idéntica para correos conocidos, desconocidos o limitados; no hace lookup de cuentas. |
| [recuperacion.tiempo.ts](recuperacion.tiempo.ts)                                               | MariaDB entrega strings UTC sin sufijo; nunca se interpretan en la zona local del servidor.     |
| [recuperacion.tipos.ts](recuperacion.tipos.ts)                                                 | Trabajo privado; nunca se serializa en una respuesta HTTP.                                      |
| [recuperacion.token.ts](recuperacion.token.ts)                                                 | Reconstruye el mismo secreto en los reintentos sin guardar el enlace en la base.                |
| [recuperacion.trabajador.ts](recuperacion.trabajador.ts)                                       | Trabajador duradero: el cierre del proceso deja el trabajo disponible tras vencer el bloqueo.   |
| [sesion.repositorio.ts](sesion.repositorio.ts)                                                 | Sesión interna bloqueada durante rotación.                                                      |
| [sesion.servicio.ts](sesion.servicio.ts)                                                       | Crea una sesión propia; el llamador debe haber comprobado que la cuenta siga activa.            |
| [token.servicio.ts](token.servicio.ts)                                                         | Emite JWT de quince minutos con audiencia e issuer restringidos.                                |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
