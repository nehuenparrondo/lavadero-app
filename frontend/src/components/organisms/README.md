# src/components/organisms

<!-- Generado por npm run docs. -->

Bloques de una tarea completa. Componen moléculas y conectan acciones recibidas de hooks; no usan HTTP directamente.

## Archivos y responsabilidades

| Archivo                                                                        | Responsabilidad                                                                                       |
| ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| [AdministracionColaEnlaces.tsx](AdministracionColaEnlaces.tsx)                 | Lleva directamente a las dos bandejas que requieren atención administrativa.                          |
| [AdministracionMenu.tsx](AdministracionMenu.tsx)                               | Menú administrativo móvil basado en el mismo catálogo que la barra lateral.                           |
| [AdministracionRapidoAcciones.tsx](AdministracionRapidoAcciones.tsx)           | Accesos operativos que complementan la navegación administrativa.                                     |
| [AdministracionReclamoAccesoRapido.tsx](AdministracionReclamoAccesoRapido.tsx) | Hace visibles los reclamos nuevos desde el resumen sin esperar una recarga manual.                    |
| [AgendaAvisosEquipo.tsx](AgendaAvisosEquipo.tsx)                               | Acceso de mensajes pendientes que permanece visible aunque la cancelación salga de la grilla.         |
| [AgendaRangoFiltros.tsx](AgendaRangoFiltros.tsx)                               | Combina patente y extremos independientes del calendario, sin ignorar uno al escribir otro.           |
| [AsignacionResponsable.tsx](AsignacionResponsable.tsx)                         | Asigna un empleado activo sin mezclar esa acción con confirmar el turno.                              |
| [BarraLateralNavegacion.tsx](BarraLateralNavegacion.tsx)                       | Selección de destinos basada en rol y ruta, sin estado de navegación duplicado.                       |
| [BienvenidaPanel.tsx](BienvenidaPanel.tsx)                                     | Presentación inicial del producto.                                                                    |
| [CancelacionAvisoTarjeta.tsx](CancelacionAvisoTarjeta.tsx)                     | Cancelación del equipo con contexto, motivo completo y dos acciones inequívocas.                      |
| [CatalogoCategorias.tsx](CatalogoCategorias.tsx)                               | Selección del catálogo activo y eliminación administrativa de la categoría actual.                    |
| [ClienteCancelacionAvisos.tsx](ClienteCancelacionAvisos.tsx)                   | Avisos visibles en Inicio hasta que el cliente confirme haberlos leído.                               |
| [ClienteCancelacionesLista.tsx](ClienteCancelacionesLista.tsx)                 | Distingue una consulta fallida de una lista vacía de reservas propias.                                |
| [ClienteMensajeTarjeta.tsx](ClienteMensajeTarjeta.tsx)                         | Muestra la conversación y, en devoluciones, el responsable y su descripción histórica.                |
| [ClienteRapidoAcciones.tsx](ClienteRapidoAcciones.tsx)                         | Tareas de preparación antes de reservar; no duplica consultas del catálogo.                           |
| [ClienteVisitaCabecera.tsx](ClienteVisitaCabecera.tsx)                         | Limpieza confirmada del inicio propio sin cancelar las visitas del cliente.                           |
| [ClienteVisitaLista.tsx](ClienteVisitaLista.tsx)                               | Visitas autorizadas, con carga/error separados del estado vacío.                                      |
| [ColeccionEstado.tsx](ColeccionEstado.tsx)                                     | Estados consistentes de lista: carga inicial, error recuperable y vacío.                              |
| [ContrasenaRestablecerFormulario.tsx](ContrasenaRestablecerFormulario.tsx)     | Campos de confirmación separados de la navegación y del enlace privado.                               |
| [DesplazamientoSuperficie.tsx](DesplazamientoSuperficie.tsx)                   | Superficie acotada que mantiene los controles fuera del contenido desplazable.                        |
| [DialogoCerrarSesion.tsx](DialogoCerrarSesion.tsx)                             | La cuenta permanece abierta hasta confirmar; cancelar o cerrar el diálogo no revoca la sesión.        |
| [EmpleadoTrabajoAccion.tsx](EmpleadoTrabajoAccion.tsx)                         | Inicia el lavado; la finalización se compone por separado con el parte y el saldo.                    |
| [EmpleadoTurnoResultados.tsx](EmpleadoTurnoResultados.tsx)                     | Filtros y resultados compartidos por agenda e historial del equipo.                                   |
| [EntidadFormulario.tsx](EntidadFormulario.tsx)                                 | Formulario RHF + Zod con errores por campo y callback sin HTTP propio.                                |
| [EquipoMensajeDetalle.tsx](EquipoMensajeDetalle.tsx)                           | Muestra el mensaje completo y distingue navegar de confirmar su lectura.                              |
| [EspacioTrabajoBarraLateral.tsx](EspacioTrabajoBarraLateral.tsx)               | Estructura lateral independiente del catálogo de destinos y de su selección.                          |
| [EspacioTrabajoCabecera.tsx](EspacioTrabajoCabecera.tsx)                       | Cabecera visual común; su área interactiva conserva su propio estado de menú.                         |
| [EspacioTrabajoCabeceraAcciones.tsx](EspacioTrabajoCabeceraAcciones.tsx)       | Área de interacción de cabecera, separada del posicionamiento visual.                                 |
| [EspacioTrabajoMarco.tsx](EspacioTrabajoMarco.tsx)                             | Estructura común independiente del contenido y de las consultas de cada pantalla.                     |
| [FinalizarLavadoCobrado.tsx](FinalizarLavadoCobrado.tsx)                       | El cobro completo habilita el cierre directo, conservando descripción y responsable.                  |
| [FormularioIngreso.tsx](FormularioIngreso.tsx)                                 | Valida email y contraseña y delega el acceso en useSignIn.                                            |
| [HorariosSelector.tsx](HorariosSelector.tsx)                                   | Horarios y total provienen del backend; no calcula precios en el cliente.                             |
| [InformeResumen.tsx](InformeResumen.tsx)                                       | Compone indicadores, ingresos semanales y servicios desde un único reporte.                           |
| [IngresoSinTurnoConfirmacion.tsx](IngresoSinTurnoConfirmacion.tsx)             | Distingue la estimación de disponibilidad del turno ya guardado.                                      |
| [IngresoSinTurnoServicios.tsx](IngresoSinTurnoServicios.tsx)                   | Reutiliza reglas de lavado único y adicionales por categoría, con precios visibles.                   |
| [IngresoSinTurnoVehiculo.tsx](IngresoSinTurnoVehiculo.tsx)                     | Solicita solo patente y categoría; los datos de contacto son opcionales.                              |
| [IngresosPorSemana.tsx](IngresosPorSemana.tsx)                                 | Compara semanas con cifras recalculadas por el servidor, sin metas ficticias.                         |
| [LavadoDevolucionFormulario.tsx](LavadoDevolucionFormulario.tsx)               | Valora una sola vez un lavado finalizado y conserva devoluciones históricas.                          |
| [MarcaInicio.tsx](MarcaInicio.tsx)                                             | Hace que la marca permita regresar al menú tanto en celular como en escritorio.                       |
| [MarcoAutenticacion.tsx](MarcoAutenticacion.tsx)                               | Acota el acceso al espacio visible y mantiene una sola región desplazable.                            |
| [ModalContenido.tsx](ModalContenido.tsx)                                       | Panel desplazable; los controles flotantes quedan fuera para no tapar el formulario.                  |
| [ModalPanel.tsx](ModalPanel.tsx)                                               | Diálogo nativo con tema y volver arriba disponibles sin salir del formulario.                         |
| [OauthEnlaceFormulario.tsx](OauthEnlaceFormulario.tsx)                         | Confirma la contraseña local una sola vez antes de unir ambas formas de ingreso.                      |
| [Pantalla.tsx](Pantalla.tsx)                                                   | Marco de todos los roles con controles flotantes y actualización al regresar.                         |
| [PantallaContenido.tsx](PantallaContenido.tsx)                                 | Contenido común con espacio reservado para los controles flotantes.                                   |
| [PantallaRecuperacion.tsx](PantallaRecuperacion.tsx)                           | Mantiene legibles los formularios de acceso en teléfono y escritorio.                                 |
| [PendientesTurnos.tsx](PendientesTurnos.tsx)                                   | Solicitudes pendientes del tablero y acceso a la gestión completa.                                    |
| [PerfilCabecera.tsx](PerfilCabecera.tsx)                                       | Cabecera común de Cliente, Empleado y Administrador con salida en la esquina superior derecha.        |
| [PerfilContrasenaFormulario.tsx](PerfilContrasenaFormulario.tsx)               | Confirma la contraseña actual y solicita la nueva al servidor.                                        |
| [PerfilIdentidad.tsx](PerfilIdentidad.tsx)                                     | Identifica la sesión propia con nombre, email y avatar opcional.                                      |
| [PresentacionIngreso.tsx](PresentacionIngreso.tsx)                             | Presentación de acceso que comparte la identidad del resto de la aplicación.                          |
| [ReservaClienteCampo.tsx](ReservaClienteCampo.tsx)                             | Selecciona titular para una reserva asistida por administración.                                      |
| [ReservaHorarios.tsx](ReservaHorarios.tsx)                                     | Ofrece calendario y rueda sobre una sola cotización vigente.                                          |
| [ReservaHorariosGuardar.tsx](ReservaHorariosGuardar.tsx)                       | Agrega al resumen únicamente la hora elegida y todavía ofrecida por el servidor.                      |
| [ReservaInvitacion.tsx](ReservaInvitacion.tsx)                                 | Composición de la acción principal del cliente, sin información comercial fija.                       |
| [ReservaInvitacionCopiar.tsx](ReservaInvitacionCopiar.tsx)                     | Contenido editorial de la portada de reserva, independiente de navegación e ilustración.              |
| [ReservaResumen.tsx](ReservaResumen.tsx)                                       | Confirma únicamente una cotización y un horario que siguen vigentes.                                  |
| [ReservaResumenHorarios.tsx](ReservaResumenHorarios.tsx)                       | Identifica el horario guardado; nunca anuncia que ya existe un turno antes de confirmar.              |
| [ReservaServiciosCampo.tsx](ReservaServiciosCampo.tsx)                         | Ofrece un lavado base y adicionales separados para el tipo cotizado.                                  |
| [ReservaTipoCampo.tsx](ReservaTipoCampo.tsx)                                   | Solicita solo la categoría que determina la cotización.                                               |
| [ResumenEncabezado.tsx](ResumenEncabezado.tsx)                                 | Presentación del tablero y su acción prioritaria de ingreso presencial.                               |
| [ResumenIndicadores.tsx](ResumenIndicadores.tsx)                               | Métricas diarias y pendientes desde hoy; un recurso no disponible muestra un guion.                   |
| [ResumenPendientes.tsx](ResumenPendientes.tsx)                                 | Turnos por atender del negocio; un fallo de consulta no se anuncia como lista vacía.                  |
| [SemanalActividad.tsx](SemanalActividad.tsx)                                   | Muestra semanas del mes y demanda de servicios con actualización automática.                          |
| [ServicioColeccion.tsx](ServicioColeccion.tsx)                                 | Cuadrícula de catálogo con acciones administrativas cuando están habilitadas.                         |
| [ServicioEditarDialogo.tsx](ServicioEditarDialogo.tsx)                         | Edita descripción y duración del servicio, separadas de sus precios.                                  |
| [ServicioEditores.tsx](ServicioEditores.tsx)                                   | Edición de servicio, tarifa por tipo y confirmación de baja lógica.                                   |
| [ServicioEliminarDialogo.tsx](ServicioEliminarDialogo.tsx)                     | Confirma la baja lógica del servicio preservando contratos anteriores.                                |
| [ServicioPrecioDialogo.tsx](ServicioPrecioDialogo.tsx)                         | Edita una tarifa para la pareja servicio/tipo de vehículo.                                            |
| [SocialIngresoBoton.tsx](SocialIngresoBoton.tsx)                               | Botón OAuth de un proveedor configurado, con su propia solicitud PKCE.                                |
| [SocialIngresos.tsx](SocialIngresos.tsx)                                       | Muestra proveedores y deshabilita los que el negocio todavía no configuró.                            |
| [SolicitadosServicios.tsx](SolicitadosServicios.tsx)                           | Presenta frecuencias reales de servicios en el período consultado.                                    |
| [TurnoAcciones.tsx](TurnoAcciones.tsx)                                         | Acciones del rol visible; el servidor vuelve a validarlas con propiedad/asignación.                   |
| [TurnoAgendaPredefinidos.tsx](TurnoAgendaPredefinidos.tsx)                     | Accesos de una pulsación que aplican un conjunto coherente de filtros.                                |
| [TurnoAvanzadosFiltros.tsx](TurnoAvanzadosFiltros.tsx)                         | Mantiene los filtros de administración disponibles sin ocultar los resultados.                        |
| [TurnoCancelacionDialogo.tsx](TurnoCancelacionDialogo.tsx)                     | Solicita motivo y confirma la cancelación mediante el comando del turno.                              |
| [TurnoCancelacionesHistorial.tsx](TurnoCancelacionesHistorial.tsx)             | El servidor incluye este historial solamente al administrador.                                        |
| [TurnoClienteFiltro.tsx](TurnoClienteFiltro.tsx)                               | Selector administrativo de titular; no se ofrece a otros roles.                                       |
| [TurnoCobroAccion.tsx](TurnoCobroAccion.tsx)                                   | Ofrece registrar cobro solo con las capacidades vigentes.                                             |
| [TurnoCobroDialogo.tsx](TurnoCobroDialogo.tsx)                                 | Recoge importe, medio y referencia para registrar un cobro idempotente.                               |
| [TurnoCobros.tsx](TurnoCobros.tsx)                                             | Muestra cobros registrados y saldo de la proyección autorizada.                                       |
| [TurnoComprobanteDialogo.tsx](TurnoComprobanteDialogo.tsx)                     | Presenta el comprobante histórico; no constituye factura fiscal.                                      |
| [TurnoDialogos.tsx](TurnoDialogos.tsx)                                         | Confirmaciones, cobro y comprobante histórico sin exponer datos de otros turnos.                      |
| [TurnoEmpleadoFiltro.tsx](TurnoEmpleadoFiltro.tsx)                             | Selector administrativo de empleado para restringir la consulta de turnos.                            |
| [TurnoEstadoEditor.tsx](TurnoEstadoEditor.tsx)                                 | Confirma reservas antiguas que quedaron pendientes antes de la confirmación automática.               |
| [TurnoEstadoFiltro.tsx](TurnoEstadoFiltro.tsx)                                 | Filtra la consulta por estado sin cambiar ningún turno.                                               |
| [TurnoFiltros.tsx](TurnoFiltros.tsx)                                           | Filtros por experiencia; cliente no puede seleccionar titulares ajenos.                               |
| [TurnoInformacion.tsx](TurnoInformacion.tsx)                                   | Presenta el contrato del lavado sin modificar la reserva.                                             |
| [TurnoLavadoEnviar.tsx](TurnoLavadoEnviar.tsx)                                 | El responsable explica qué hizo y deja el turno listo para una inspección.                            |
| [TurnoLavadoInforme.tsx](TurnoLavadoInforme.tsx)                               | Detalle del parte con acciones para el responsable, la administración o el titular.                   |
| [TurnoLavadoRevision.tsx](TurnoLavadoRevision.tsx)                             | La decisión siempre identifica el parte revisado para evitar aprobar un envío posterior.              |
| [TurnoLista.tsx](TurnoLista.tsx)                                               | Compone la página actual y distingue carga, error y ausencia de turnos.                               |
| [TurnoObservaciones.tsx](TurnoObservaciones.tsx)                               | Lista observaciones de trabajo y conecta la carga de una nueva nota.                                  |
| [TurnoPaginacion.tsx](TurnoPaginacion.tsx)                                     | Adapta la paginación del recurso sin repetirla entre experiencias.                                    |
| [TurnoReprogramacionDialogo.tsx](TurnoReprogramacionDialogo.tsx)               | Monta el formulario solo al abrirlo para descartar elecciones de operaciones previas.                 |
| [TurnoResultados.tsx](TurnoResultados.tsx)                                     | Contenido de listado separado del ciclo de actualización de la pantalla.                              |
| [TurnoTarjeta.tsx](TurnoTarjeta.tsx)                                           | Resumen compartido por los tres roles; no amplía los datos recibidos de la API.                       |
| [TurnoVehiculoDetalle.tsx](TurnoVehiculoDetalle.tsx)                           | Conserva la lectura de descripciones históricas para el equipo, sin duplicar formularios del cliente. |
| [TurnoVehiculoFormulario.tsx](TurnoVehiculoFormulario.tsx)                     | Presenta una sola vía de carga por vez y deja fija la categoría en ambas.                             |
| [TurnoVehiculoVinculacion.tsx](TurnoVehiculoVinculacion.tsx)                   | El cliente completa el vehículo de su turno confirmado, con la categoría que eligió al reservar.      |
| [TurnosGrilla.tsx](TurnosGrilla.tsx)                                           | Tabla operativa contenida en el ancho disponible del teléfono o escritorio.                           |
| [UsuarioColeccion.tsx](UsuarioColeccion.tsx)                                   | Presenta la página autorizada de usuarios y los estados de consulta.                                  |
| [UsuarioEditarDialogo.tsx](UsuarioEditarDialogo.tsx)                           | Comparte campos de creación y edición de cuentas administradas.                                       |
| [UsuarioEliminarDialogo.tsx](UsuarioEliminarDialogo.tsx)                       | Confirma la baja lógica de una cuenta conservando su historial.                                       |
| [UsuarioFiltros.tsx](UsuarioFiltros.tsx)                                       | Reúne la búsqueda y los roles en un panel pequeño con la misma escala que los turnos.                 |
| [UsuarioRolFiltro.tsx](UsuarioRolFiltro.tsx)                                   | Filtra cuentas por rol sin modificar sus permisos.                                                    |
| [UsuarioTabla.tsx](UsuarioTabla.tsx)                                           | Usuarios en una planilla de la misma escala que Turnos, sin tarjetas por usuario.                     |
| [VehiculoColeccion.tsx](VehiculoColeccion.tsx)                                 | Cuadrícula de vehículos autorizados con edición y baja confirmada.                                    |
| [VehiculoEditarDialogo.tsx](VehiculoEditarDialogo.tsx)                         | Formulario del vehículo con titular controlado por rol y servidor.                                    |
| [VehiculoEditor.tsx](VehiculoEditor.tsx)                                       | Formularios y confirmación de baja con datos del vehículo seleccionado.                               |
| [VehiculoEliminarDialogo.tsx](VehiculoEliminarDialogo.tsx)                     | Confirma la baja lógica; el servidor rechaza trabajos pendientes.                                     |
| [VehiculoTipoDialogo.tsx](VehiculoTipoDialogo.tsx)                             | Formulario administrativo de categorías utilizadas por las tarifas.                                   |
| [VehiculoTipoEliminarDialogo.tsx](VehiculoTipoEliminarDialogo.tsx)             | Confirmación compartida por Servicios, Vehículos y Configuración.                                     |
| [VehiculoTipoGestor.tsx](VehiculoTipoGestor.tsx)                               | Categorías registradas y formularios administrativos sin exponer SQL ni identificadores técnicos.     |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
