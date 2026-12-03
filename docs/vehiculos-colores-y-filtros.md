# Vehículos de una reserva, colores y filtros compactos

Actualizado al 2 de diciembre de 2026.

## Completar el vehículo después de reservar

La categoría se elige al reservar y permanece fija al completar la identidad del vehículo. `useVehiculoTurno.ts` carga el garaje propio, `vehiculoReserva.ts` filtra por `vehicleTypeId` y vuelve a validar la elección antes de enviar. Una categoría ausente nunca habilita todos los vehículos. La lista se revalida al regresar y mientras la pantalla está visible; los datos ya cargados no se desmontan durante las consultas silenciosas.

`TurnoVehiculoVinculacion.tsx` informa la categoría contratada. `TurnoVehiculoFormulario.tsx` ofrece **Mis vehículos** o **Registrar nuevo**, mostrando un solo formulario por vez. Si no hay vehículos compatibles, explica qué categoría hace falta. El alta solicita patente, marca, modelo y color; no permite elegir otra categoría ni titular.

La API conserva la autoridad: `vincularVehiculo.servicio.ts` comprueba propiedad y categoría del vehículo existente; al crear uno nuevo aplica el tipo guardado en el turno. Intentar elegir otro tipo devuelve `409 VEHICLE_TYPE_MISMATCH`. Incluir una categoría manipulada en los datos del alta devuelve 400 por el esquema estricto. El rechazo no cambia fecha, precio ni vehículo del turno.

## Descripción y observaciones

El cliente ya no ve el panel duplicado **Descripción del vehículo / Detalles para el equipo**. Se mantiene **Mensajes y observaciones del turno**, su historial y sus permisos existentes. No se borran observaciones ni descripciones guardadas anteriormente. El componente anterior conserva únicamente lectura condicional para vistas del equipo, sin el formulario duplicado.

## Selector de color

`ColorEntrada.tsx` es el campo compacto común para garaje, alta vinculada y **Auto sin turno**. Ocupa 44 puntos cerrado y abre un diálogo con diecisiete colores identificados por nombre y muestra. Los nombres disponibles provienen del mismo catálogo que valida la API. No se ofrece texto libre; cancelar conserva el valor anterior y Auto sin turno permite dejarlo Sin informar.

La base recibe el nombre canónico como texto, respetando la validación de colores incorporada por las correcciones del profesor. Los registros anteriores no se reescriben. La muestra reconoce variantes antiguas como Roja/Rojo y Marron/Marrón sin modificar por sí sola lo guardado. En Auto sin turno el color está visible en la sección principal; los datos de contacto siguen siendo opcionales y plegables.

## Filtros

`FiltroGrilla.tsx` distribuye controles iguales según el ancho real. Búsqueda, Desde/Hasta y accesos de turnos comparten escala compacta de 44 puntos, con dos columnas cuando hay espacio móvil y tres en escritorio; en anchos pequeños vuelven a una columna. Las fechas conservan el contexto accesible aunque el texto visible sea más corto. El calendario sigue abriéndose en un diálogo.

El historial del empleado y Turnos del administrador reutilizan los mismos controles. Se conservan la grilla de agenda, los rangos inclusivos, los avisos y las valoraciones ya publicados. Los filtros avanzados de estado/cliente/empleado mantienen diálogos buscables. Usuarios agrupa la búsqueda y los roles en un panel compacto, con dos columnas de roles en celular y cuatro en escritorio. Filtrar no modifica permisos ni roles.

## Verificación

- Frontend: pruebas de filtrado de categorías, revalidación al enviar, alta con tipo fijo y colores válidos, rechazo de valores fuera del catálogo y muestras históricas.
- MariaDB QA: `npm --prefix backend run test:vehicle-category`, con escenarios de rechazo sin alterar el contrato, vinculación compatible y persistencia del color en vehículos e ingresos presenciales. No ejecutar contra producción.
- Navegador: vinculación real de un auto guardado, alta nueva con paleta, categoría incompatible ausente, bloque duplicado ausente y observaciones presentes. Paleta en Auto sin turno. Filtros del administrador y empleado medidos con la misma altura y anchura; grilla de usuarios de dos columnas a 390 píxeles y cuatro en escritorio.

Los cambios corresponden a la fuente y a la web publicada tras desplegar. El APK 1.2.1 registrado en `frontend/docs/apk-1.2.1.json` conserva la fuente de su compilación; requiere un APK nuevo para incorporar estas modificaciones. No se modificó la base de producción ni se reescribieron reservas históricas.
