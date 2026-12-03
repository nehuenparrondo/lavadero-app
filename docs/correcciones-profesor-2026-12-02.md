# Correcciones del profesor — 2 de diciembre de 2026

## Valoración del lavado

El cliente elige de una a cinco estrellas después de finalizar el lavado. No hay una calificación preseleccionada. `LavadoDevolucionFormulario.tsx` compone el selector accesible `ValoracionEstrellas.tsx`; `useLavadoDevolucion.ts` envía `rating` a `/customer-messages` con `kind=feedback` y `appointmentId`.

`mensajes.esquema.ts` exige un entero entre 1 y 5. El servicio comprueba titularidad, parte y estado finalizado y bloquea el turno para evitar duplicados concurrentes. La migración 021 agrega `mensajes_cliente.rating`; los mensajes anteriores conservan texto y `rating=NULL`. El equipo ve la valoración en el parte; Administración también la ve en Reclamos y valoraciones. Los reclamos generales mantienen texto y respuesta administrativa.

## Grilla y fechas

`TurnosGrilla.tsx`, `TurnoGrillaFila.tsx` y `agenda.estilos.ts` presentan fecha/hora, cliente, vehículo, servicio y estado. Cada fila abre el detalle. En móvil la grilla se desplaza horizontalmente dentro de su contenedor. Está en Mi agenda, Historial, Turnos y Lavados pendientes del Resumen.

`AgendaRangoFiltros.tsx` combina patente, Desde y Hasta; los extremos son inclusivos y pueden utilizarse por separado. `useAgendaLista.ts` envía los filtros al servidor; no se filtra solo la página descargada. `fechasAgenda.repositorio.ts` convierte el rango argentino a límites UTC y rechaza fechas inexistentes o rangos invertidos. La paginación se reinicia al cambiar filtros. El Resumen consulta solicitudes sin iniciar y su contador usa el mismo rango. Sin rango explícito la bandeja administrativa conserva el criterio desde hoy.

## Reserva y colores

`useRecursosReserva.ts` elige automáticamente el único lavado base activo con tarifa de la categoría, incluida Moto; no elige extras ni confirma un horario. Cambiar la categoría o el servicio invalida la hora guardada.

Garaje, vinculación posterior e ingreso presencial reutilizan `vehiculoColores.ts`. La API normaliza colores reconocidos y rechaza valores inventados, números o HTML mediante `coloresVehiculo.ts`. El color opcional del ingreso presencial puede omitirse. No se actualizan registros anteriores; una edición parcial sin color conserva el histórico.

## Comunicación y cancelación

El cliente titular y el equipo pueden escribir en **Mensajes y observaciones del turno**. `/appointments/:id/notes` guarda texto, autor autenticado y fecha en `notas_turno`. Un mensaje del cliente agrega su aviso en `avisos_equipo` dentro de la misma transacción. Los reclamos y valoraciones se mantienen en `mensajes_cliente`; no se sustituyen por almacenamiento local.

El cliente dispone de **Cancelar turno**. Abre su reserva, escribe un motivo obligatorio y confirma. Se conserva la anticipación configurada (120 minutos inicialmente), la autoría, el estado y el historial existentes. El motivo queda en `turnos.cancellation_reason` y el aviso se crea en la misma transacción. Los avisos no se pierden cuando un turno cancelado sale de pendientes.

**Mensajes pendientes**, con icono de conversación en Mi agenda y Turnos, muestra motivos y mensajes. `/appointments/team-notices` es exclusivo del equipo y devuelve contador y hasta 50 avisos. `/appointments/team-notices/:id/read` confirma lectura por cuenta en `lecturas_avisos_equipo`; un empleado no oculta los avisos de los demás. Al leer se cargan los siguientes. Se consulta al volver y cada 15 segundos con la pantalla visible; es una notificación dentro de la app, sin servicio push externo.

## Icono y entrega

`assets/logo-gota.svg` conserva el trazo de la gotita de `iconoRutas.ts`; de él se obtuvieron icono PNG, primer plano adaptativo Android, versión monocromática, fondo, favicon y recurso de inicio. `app.config.ts` declara el icono adaptativo y prepara **1.2.2, código 10**.

Hay que publicar backend (incluida migración 021) y frontend web, y generar un APK nuevo para llevar estas pantallas y el icono al teléfono. El APK instalado 1.2.1/9 no cambia al actualizar Render. La configuración EAS y las credenciales privadas se conservan. La carpeta descargada no incluye historial Git; aplicar los cambios al repositorio antes de desplegar. Las verificaciones locales no publican ni generan por sí solas un APK firmado.

## Verificación reproducible

- `npm run typecheck`, `npm run lint`, `npm test`, `npm run audit:source` en cada aplicación.
- `npm run docs` y `npm run docs:check` en la raíz.
- `npm --prefix backend run docs:schemas` y `npm run build` en la raíz.
- Suite adicional: `backend/tests/comunicacion-valoracion.integration.ts`, únicamente contra una MariaDB QA descartable.
- `npm --prefix frontend run export:android` valida el bundle, sin generar un APK firmado.

Los casos nuevos verifican límites y duplicados de estrellas, colores válidos, rango argentino inclusivo, mensajes de clientes, permisos por titular y lectura independiente de avisos. La revisión de navegador cubre escritorio y móvil. La base QA es local y no utiliza credenciales ni datos de alwaysdata o Render.

## Publicación web y comprobación del esquema

Las correcciones se publicaron en `main` mediante el [commit 4277cb7](https://github.com/nehuenparrondo/lavadero-app/commit/4277cb7b579cca9f13f97537597c57fb6f12c211) y Render actualizó automáticamente API y web. Los controles de backend y frontend en GitHub Actions pasaron. Por indicación del propietario, el APK nuevo queda postergado: el profesor corregirá la versión web.

La sonda `/ready` comprueba con SELECT que exista el registro de migración 021 y que estén disponibles `mensajes_cliente.rating`, `avisos_equipo` y `lecturas_avisos_equipo`. No agrega datos de prueba ni devuelve registros privados. `/health` informa el SHA público desplegado en `X-Lavadero-Revision`, usando `RENDER_GIT_COMMIT`, sin cambiar su cuerpo ni las configuraciones privadas. Esto permite verificar una publicación sin depender del panel de Render.
