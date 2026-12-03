# src/modules/appointments

<!-- Generado por npm run docs. -->

Agenda y contratos históricos. Compartir el lock de settings para reservar/asignar/cambiar estado; no confiar en precios del cliente.

## Archivos y responsabilidades

| Archivo                                                                    | Responsabilidad                                                                                                            |
| -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| [alcanceAgenda.repositorio.ts](alcanceAgenda.repositorio.ts)               | Define próximas visitas por día local y separa la jornada actual del historial.                                            |
| [avisosEquipo.repositorio.ts](avisosEquipo.repositorio.ts)                 | Evento persistente compartido por el equipo; cada cuenta confirma su propia lectura.                                       |
| [avisosEquipo.rutas.ts](avisosEquipo.rutas.ts)                             | Monta los avisos antes de /:id para evitar interpretar el nombre como un turno.                                            |
| [avisosEquipo.servicio.ts](avisosEquipo.servicio.ts)                       | Lista avisos de la agenda compartida exclusivamente para el equipo.                                                        |
| [cambio.servicio.ts](cambio.servicio.ts)                                   | Cambia estado con permisos, horario de finalización, cancelación previa al inicio y bloqueo de agenda.                     |
| [cancelacion.repositorio.ts](cancelacion.repositorio.ts)                   | Aviso propio pendiente de lectura; el motivo proviene del turno cancelado.                                                 |
| [cancelacion.rutas.ts](cancelacion.rutas.ts)                               | Registra antes de /:id los avisos del cliente y su confirmación de lectura.                                                |
| [cancelacion.servicio.ts](cancelacion.servicio.ts)                         | Guarda el motivo validado dentro de la misma transacción del cambio de estado.                                             |
| [cancelacionHistorial.repositorio.ts](cancelacionHistorial.repositorio.ts) | Evento inmutable, independiente del estado actual del turno.                                                               |
| [cancelacionHistorial.servicio.ts](cancelacionHistorial.servicio.ts)       | Presenta la auditoría con tiempos UTC y segundos numéricos.                                                                |
| [cancelacionTiempo.ts](cancelacionTiempo.ts)                               | Clasifica el intervalo exacto desde el alta; nunca afirma el motivo real del cliente.                                      |
| [clienteEmpleado.rutas.ts](clienteEmpleado.rutas.ts)                       | Monta limpieza visual privada y cierre cobrado con permisos distintos.                                                     |
| [cotizacionReserva.servicio.ts](cotizacionReserva.servicio.ts)             | Cotiza desde el tipo seleccionado o desde un vehículo ya registrado.                                                       |
| [detallesTurno.repositorio.ts](detallesTurno.repositorio.ts)               | Vincula el vehículo ya validado sin cambiar los servicios ni el horario contratados.                                       |
| [disponibilidad.motivo.ts](disponibilidad.motivo.ts)                       | Explica un resultado vacío sin confundir un día cerrado con un cupo ocupado.                                               |
| [disponibilidad.servicio.ts](disponibilidad.servicio.ts)                   | Genera opciones de inicio respetando duración completa, capacidad y vehículo.                                              |
| [equipoCapacidad.ts](equipoCapacidad.ts)                                   | Revalida capacidad física y vehículo al activar un turno, sin exclusividad por empleado.                                   |
| [fechasAgenda.repositorio.ts](fechasAgenda.repositorio.ts)                 | Convierte un rango inclusivo de días argentinos en límites UTC indexables.                                                 |
| [finalizacionPagada.servicio.ts](finalizacionPagada.servicio.ts)           | Finaliza directamente un lavado cobrado por su responsable, con parte y hora verificables.                                 |
| [horarioReserva.servicio.ts](horarioReserva.servicio.ts)                   | Comparte la regla de agenda entre las opciones visibles y la reserva efectiva.                                             |
| [horarios.ts](horarios.ts)                                                 | Interpreta un DATETIME de MySQL como UTC sin depender de la zona del servidor.                                             |
| [ingresoSinTurno.esquema.ts](ingresoSinTurno.esquema.ts)                   | Alta presencial mínima; el servidor decide horario, importes y responsable.                                                |
| [ingresoSinTurno.horario.ts](ingresoSinTurno.horario.ts)                   | Elige la primera ventana de hoy bajo el mismo lock que las reservas de clientes.                                           |
| [ingresoSinTurno.repositorio.ts](ingresoSinTurno.repositorio.ts)           | Busca un reintento para no duplicar un ingreso al reenviar la solicitud.                                                   |
| [ingresoSinTurno.rutas.ts](ingresoSinTurno.rutas.ts)                       | Monta el alta presencial antes de las rutas con parámetro id.                                                              |
| [ingresoSinTurno.servicio.ts](ingresoSinTurno.servicio.ts)                 | Registra llegada, contrato y observaciones atómicamente; nunca crea cuentas ficticias.                                     |
| [inicioLimpiar.servicio.ts](inicioLimpiar.servicio.ts)                     | Oculta las visitas del inicio propio; no cancela ni elimina reservas o cobros.                                             |
| [intervalos.ts](intervalos.ts)                                             | Convierte filas SQL UTC al formato único del cálculo de capacidad.                                                         |
| [lavado.repositorio.ts](lavado.repositorio.ts)                             | El parte guarda el responsable real, su declaración y la decisión administrativa.                                          |
| [lavado.servicio.ts](lavado.servicio.ts)                                   | Flujo de revisión conservado para compatibilidad; el cierre actual del empleado usa finalizacionPagada.servicio.           |
| [observaciones.repositorio.ts](observaciones.repositorio.ts)               | Lee notas atribuidas a su autor, después de autorizar el turno en service.                                                 |
| [reprogramacion.esquema.ts](reprogramacion.esquema.ts)                     | Fechas y versión son los únicos datos editables; no acepta un ID nuevo ni autor.                                           |
| [reprogramacion.repositorio.ts](reprogramacion.repositorio.ts)             | Cambia fecha sobre el mismo ID y conserva el evento anterior en otra tabla.                                                |
| [reprogramacion.rutas.ts](reprogramacion.rutas.ts)                         | Monta auditoría y reprogramación antes del detalle genérico /:id.                                                          |
| [reprogramacion.servicio.ts](reprogramacion.servicio.ts)                   | Busca disponibilidad con la duración contratada, aunque el catálogo haya cambiado.                                         |
| [reserva.servicio.ts](reserva.servicio.ts)                                 | Reserva y guarda el contrato histórico bajo el bloqueo compartido de agenda.                                               |
| [responsabilidad.repositorio.ts](responsabilidad.repositorio.ts)           | Asigna un empleado activo y libre, dando prioridad a quien lleva más tiempo sin asignación.                                |
| [trabajo.esquema.ts](trabajo.esquema.ts)                                   | Datos adicionales del auto ingresados después de confirmar.                                                                |
| [trabajo.rutas.ts](trabajo.rutas.ts)                                       | Cambios del auto, envío del responsable y decisión exclusiva de Administración.                                            |
| [transiciones.ts](transiciones.ts)                                         | Autoriza el cambio genérico; finalizar y revisar tienen sus propios servicios y controles.                                 |
| [turnos.acceso.ts](turnos.acceso.ts)                                       | Oculta turnos de otros clientes; el equipo comparte la agenda operativa.                                                   |
| [turnos.controlador.ts](turnos.controlador.ts)                             | Lista por rol y filtros.                                                                                                   |
| [turnos.escritura.repositorio.ts](turnos.escritura.repositorio.ts)         | Inserta turno pendiente. El llamador mantiene lock de agenda y snapshot de precios.                                        |
| [turnos.esquema.ts](turnos.esquema.ts)                                     | Valores únicos y acotados evitan consultas y totales ambiguos.                                                             |
| [turnos.filtros.repositorio.ts](turnos.filtros.repositorio.ts)             | Construye únicamente predicados cerrados; los datos siempre viajan como parámetros.                                        |
| [turnos.repositorio.ts](turnos.repositorio.ts)                             | Busca un turno sin revelar datos fuera del servicio autorizado.                                                            |
| [turnos.rutas.ts](turnos.rutas.ts)                                         | Turnos con controles adicionales de propiedad/asignación dentro de cada servicio.                                          |
| [turnos.servicio.ts](turnos.servicio.ts)                                   | Lista turnos propios para clientes y agenda compartida para el equipo y admite filtros administrativos sin ampliar acceso. |
| [turnos.tipos.ts](turnos.tipos.ts)                                         | Flujo compartido por rutas y reglas del módulo.                                                                            |
| [vehiculoDetalle.servicio.ts](vehiculoDetalle.servicio.ts)                 | El titular agrega observaciones al turno confirmado, sin cambiar lo contratado.                                            |
| [vincularVehiculo.servicio.ts](vincularVehiculo.servicio.ts)               | Vincula un vehículo a un turno ya confirmado bajo el mismo bloqueo que usa la agenda.                                      |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
