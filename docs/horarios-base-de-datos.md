# Fechas del lavadero y del gestor SQL

El negocio trabaja de **09:30 a 21:30**, de lunes a sábado, en `America/Argentina/Buenos_Aires`. Los turnos se guardan como instantes UTC y la app los presenta en Argentina.

## Origen del adelanto

El servidor compartido de alwaysdata utiliza `SYSTEM`: CET en invierno y CEST en verano. Eso equivale a cuatro o cinco horas de diferencia con Argentina. Las columnas `DATETIME` guardan el valor escrito: cambiar `time_zone` por sí solo no convierte los turnos existentes.

La API ya configura la sesión en UTC y utiliza `timezone: 'Z'` y `dateStrings: true`. Se conserva ese contrato para mantener correctos turnos, registros de actividad y vencimientos de autenticación.

## Corrección del gestor

Ambos perfiles de Adminer fijan también su sesión SQL en **UTC**, de modo que los valores automáticos de nuevas filas coincidan con la API. La extensión del gestor convierte las celdas `DATETIME` y `TIMESTAMP` a **Argentina** al mostrar tablas. Los formularios muestran Argentina y convierten a UTC al guardar valores explícitos, conservando las fracciones de segundo. Los campos `DATE` y `TIME`, los valores vacíos y los inválidos no se convierten.

Un turno guardado como `2026-11-10 13:10:00.000` aparece como **10:10** en las tablas del gestor y en la app. Consultar no modifica la fila. No se restaron horas en bloque ni se desplazaron reservas.

**El comando SQL, los filtros y las exportaciones usan UTC.** Las funciones SQL como `NOW()` también operan en UTC. Para un reporte convertido explícitamente, devolvé el resultado como texto para que el gestor no aplique otra conversión de presentación:

```sql
SELECT id,
  CAST(starts_at AS CHAR) AS guardado_utc,
  CAST(CONVERT_TZ(starts_at, '+00:00', '-03:00') AS CHAR) AS horario_argentina
FROM turnos
ORDER BY starts_at DESC
LIMIT 30;
```

Comprobación de zonas sin cambiar datos:

```sql
SELECT @@global.time_zone AS zona_global,
       @@session.time_zone AS zona_sesion,
       @@system_time_zone AS zona_del_alojamiento,
       UTC_TIMESTAMP(3) AS ahora_utc,
       CAST(CONVERT_TZ(UTC_TIMESTAMP(3), '+00:00', '-03:00') AS CHAR) AS ahora_argentina;
```

El gestor y la API deben indicar `+00:00` en la sesión. La zona global del alojamiento puede seguir en `SYSTEM`: no es necesario modificar el reloj de un servidor compartido. Las pruebas del conversor se ejecutan con `php tools/database-admin/horario.test.php`, sin base de datos.
