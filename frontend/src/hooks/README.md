# src/hooks

<!-- Generado por npm run docs. -->

Coordinación de consultas, filtros, selección y mutaciones. Separa el error de lectura del de escritura y descarta respuestas obsoletas.

## Archivos y responsabilidades

| Archivo                                                              | Responsabilidad                                                                                         |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| [perfilComandos.ts](perfilComandos.ts)                               | Operaciones propias; cambiar contraseña revoca sesiones e inicia nuevamente el acceso.                  |
| [turnoComandos.ts](turnoComandos.ts)                                 | Traduce acciones del detalle a comandos; la API vuelve a comprobar cada permiso.                        |
| [useAbrirCancelacion.ts](useAbrirCancelacion.ts)                     | Abre una sola vez el diálogo pedido desde Cancelar turno, luego de conocer los permisos.                |
| [useAccion.ts](useAccion.ts)                                         | Ejecuta una acción y publica carga/error/resultado sin propagar errores a la vista.                     |
| [useActualizarAlRegresar.ts](useActualizarAlRegresar.ts)             | Actualiza al regresar a la ruta/app y, opcionalmente, mientras se usa una agenda.                       |
| [useAgendaLista.ts](useAgendaLista.ts)                               | Traduce filtros visuales a la consulta; el servidor decide la visibilidad efectiva.                     |
| [useAgendaRecursos.ts](useAgendaRecursos.ts)                         | Recursos auxiliares de agenda, habilitados únicamente para la experiencia correspondiente.              |
| [useAlturaAcceso.ts](useAlturaAcceso.ts)                             | Tamaño disponible de la pantalla nativa; KeyboardAvoidingView descuenta el teclado.                     |
| [useAlturaAcceso.web.ts](useAlturaAcceso.web.ts)                     | Sigue tamaño y desplazamiento de Safari cuando el teclado mueve la ventana visual.                      |
| [useAsistencia.ts](useAsistencia.ts)                                 | Usa la fecha oficial del servidor y recarga el fichaje tras cada llegada.                               |
| [useAutenticacion.ts](useAutenticacion.ts)                           | Accede a sesión verificada. @throws Error si falta AuthProvider.                                        |
| [useAvisosEquipo.ts](useAvisosEquipo.ts)                             | Mantiene los avisos del equipo y confirma lectura solamente después del éxito del servidor.             |
| [useBuscarSeleccionar.ts](useBuscarSeleccionar.ts)                   | Maneja la búsqueda y cierra el diálogo al elegir una opción.                                            |
| [useCancelacionAvisos.ts](useCancelacionAvisos.ts)                   | Consulta avisos propios y confirma su lectura en el servidor.                                           |
| [useCatalogo.ts](useCatalogo.ts)                                     | Compone consulta, edición de servicio y edición de tarifa como responsabilidades separadas.             |
| [useCobroTurno.ts](useCobroTurno.ts)                                 | Mantiene la misma clave al reintentar un pago y la renueva solo tras su confirmación.                   |
| [useColorVehiculo.ts](useColorVehiculo.ts)                           | Publica solamente nombres del catálogo vigente y conserva el valor cuando se cancela.                   |
| [useConexionAviso.ts](useConexionAviso.ts)                           | Evita parpadeos en conexiones rápidas y explica esperas prolongadas en la app.                          |
| [useConfiguracion.ts](useConfiguracion.ts)                           | Configuración operativa con horario local y capacidad simultánea.                                       |
| [useConfirmacionCerrarSesion.ts](useConfirmacionCerrarSesion.ts)     | Pide confirmación antes de borrar la sesión persistente de cualquiera de los tres roles.                |
| [useConfirmacionReserva.ts](useConfirmacionReserva.ts)               | Guardar solo prepara el resumen; confirmar envía el turno y vuelve a validar en el servidor.            |
| [useConfirmarReserva.ts](useConfirmarReserva.ts)                     | Envía la intención de reserva sin confiar en el precio de la interfaz.                                  |
| [useConsulta.ts](useConsulta.ts)                                     | Mantiene datos de un recurso sin publicar respuestas de filtros anteriores o vistas desmontadas.        |
| [useDatosRemotos.ts](useDatosRemotos.ts)                             | Consulta un recurso sin conservar resultados de filtros anteriores.                                     |
| [useDesplazamientoControles.ts](useDesplazamientoControles.ts)       | Vincula los botones a su propia región; no desplaza la ventana ni otros diálogos.                       |
| [useDesplazamientoSolicitud.ts](useDesplazamientoSolicitud.ts)       | Un identificador nuevo representa un gesto explícito, nunca una recarga automática.                     |
| [useDetalleTurno.ts](useDetalleTurno.ts)                             | Compone datos, selección y acciones del detalle de turno con ownership en la API.                       |
| [useDiferidoValor.ts](useDiferidoValor.ts)                           | Evita una solicitud de búsqueda por cada tecla sin retrasar la escritura visible.                       |
| [useEditorEstado.ts](useEditorEstado.ts)                             | Mantiene exclusivamente la selección y apertura de un editor de entidad.                                |
| [useEntidadGestor.ts](useEntidadGestor.ts)                           | Une una colección paginada con el editor reutilizable; preserva error de lectura separado.              |
| [useEntradaFoco.ts](useEntradaFoco.ts)                               | Mejora el foco sin reemplazar los eventos de React Hook Form ni del control nativo.                     |
| [useEspacioTrabajoDistribucion.ts](useEspacioTrabajoDistribucion.ts) | Resuelve densidad y navegación a partir del espacio real, también al girar el teléfono.                 |
| [useEstadoApi.ts](useEstadoApi.ts)                                   | Consulta el backend y cancela la solicitud al desmontar.                                                |
| [useFocoAcceso.ts](useFocoAcceso.ts)                                 | En nativo el contenedor del teclado conserva el manejo de ScrollView.                                   |
| [useFocoAcceso.web.ts](useFocoAcceso.web.ts)                         | Reubica el campo enfocado después de que el teclado modifica la ventana y el scroll.                    |
| [useInformes.ts](useInformes.ts)                                     | Reporte por período calendario local y fecha elegida.                                                   |
| [useIngreso.ts](useIngreso.ts)                                       | Conecta formulario con registro/login y guarda refresh de forma segura.                                 |
| [useIngresoSinTurno.ts](useIngresoSinTurno.ts)                       | Compone selección, cotización y guardado del ingreso presencial sin mezclar responsabilidades.          |
| [useIngresoSinTurnoAcciones.ts](useIngresoSinTurnoAcciones.ts)       | Conserva el mismo UUID al reintentar; el servidor devuelve el turno ya guardado.                        |
| [useIngresoSinTurnoRecursos.ts](useIngresoSinTurnoRecursos.ts)       | Actualiza catálogo y disponibilidad sin descartar el texto que se está escribiendo.                     |
| [useIngresoSinTurnoSeleccion.ts](useIngresoSinTurnoSeleccion.ts)     | Conserva una clave de reintento hasta confirmar o comenzar otro ingreso.                                |
| [useIngresoSocial.ts](useIngresoSocial.ts)                           | Inicia AuthSession con PKCE; la API intercambia el código y emite su propia sesión.                     |
| [useIngresoSocial.web.ts](useIngresoSocial.web.ts)                   | Estado del botón web; la confirmación de vinculación ocurre en la ruta de retorno.                      |
| [useInicio.ts](useInicio.ts)                                         | Próximas tres visitas propias, ordenadas cronológicamente.                                              |
| [useInicioLimpiar.ts](useInicioLimpiar.ts)                           | Limpia solo el inicio después de confirmar; Mis turnos y la operación conservan los datos.              |
| [useLavadoDevolucion.ts](useLavadoDevolucion.ts)                     | Envía una devolución ligada al turno; el servidor recupera el parte y su autor.                         |
| [useMensajesCliente.ts](useMensajesCliente.ts)                       | Lista y mutaciones de atención; la API decide la bandeja permitida por rol.                             |
| [useNavegacionResumenReserva.ts](useNavegacionResumenReserva.ts)     | Tras guardar, muestra el resumen superior en escritorio y la tarjeta final en teléfono.                 |
| [useOpciones.ts](useOpciones.ts)                                     | Carga todas las páginas de un selector y permite actualizarlo al volver a la pantalla.                  |
| [useOpcionesReserva.ts](useOpcionesReserva.ts)                       | Recursos y recarga de los selectores, separados de la cotización dependiente.                           |
| [usePaginadaLista.ts](usePaginadaLista.ts)                           | Lista paginada con filtro y navegación entre páginas para no truncar datos.                             |
| [usePerfil.ts](usePerfil.ts)                                         | Perfil propio con formularios, sesión y comandos separados por responsabilidad.                         |
| [useProveedoresSociales.ts](useProveedoresSociales.ts)               | Consulta proveedores y permite reintentar si Render estaba despertando.                                 |
| [useRecuperarContrasena.ts](useRecuperarContrasena.ts)               | Coordina el formulario de solicitud sin revelar si el correo está registrado.                           |
| [useRecursoEditor.ts](useRecursoEditor.ts)                           | Compone selección, confirmaciones y persistencia para editores sin duplicar el ABML.                    |
| [useRecursosReserva.ts](useRecursosReserva.ts)                       | Cotiza por categoría y recarga las opciones vigentes cuando se vuelve al formulario.                    |
| [useRecursosTurno.ts](useRecursosTurno.ts)                           | Consultas del detalle; los recursos administrativos no se solicitan para otros roles.                   |
| [useReprogramarTurno.ts](useReprogramarTurno.ts)                     | Coordina una selección de horario libre y confirma el mismo registro.                                   |
| [useReserva.ts](useReserva.ts)                                       | Compone selección, consulta y confirmación sin lógica de negocio dentro de la pantalla.                 |
| [useRestablecerToken.ts](useRestablecerToken.ts)                     | Variante nativa: un enlace web puede abrir la pantalla de recuperación.                                 |
| [useRestablecerToken.web.ts](useRestablecerToken.web.ts)             | Retira el fragmento del historial después de capturarlo en memoria.                                     |
| [useRestaurarDestino.ts](useRestaurarDestino.ts)                     | Conserva el enlace solicitado mientras las guardas esperan la sesión.                                   |
| [useRestaurarSesion.ts](useRestaurarSesion.ts)                       | Conserva credenciales ante una caída de conexión y permite reintentar el arranque.                      |
| [useResumen.ts](useResumen.ts)                                       | Datos del tablero; refresca resumen y solicitudes como una sola acción de pantalla.                     |
| [useResumenPendientes.ts](useResumenPendientes.ts)                   | Aplica fechas y patente directamente sobre la grilla del Resumen.                                       |
| [useRetornoOAuthWeb.ts](useRetornoOAuthWeb.ts)                       | Consume el retorno web una vez, validando state/PKCE antes de guardar sesión.                           |
| [useSeleccionReserva.ts](useSeleccionReserva.ts)                     | Cada cambio de titular, categoría, servicios o día invalida el inicio elegido.                          |
| [useServicioEditor.ts](useServicioEditor.ts)                         | Separa la edición de la definición del servicio de sus tarifas por categoría.                           |
| [useServicioPrecio.ts](useServicioPrecio.ts)                         | Administra la tarifa por tipo de vehículo, independientemente del formulario de servicio.               |
| [useSincronizarSesion.ts](useSincronizarSesion.ts)                   | Comparte cierre y cambios de cuenta; una rotación ajena actualiza el refresh sin crear un bucle de red. |
| [useSocialCanje.ts](useSocialCanje.ts)                               | Canje compartido por web/APK; la contraseña se conserva solo mientras se envía.                         |
| [useSocialRespuesta.ts](useSocialRespuesta.ts)                       | Completa retornos nativos y muestra también cancelaciones y errores del proveedor.                      |
| [useTema.ts](useTema.ts)                                             | Retorna tema y selector. @throws Error fuera de ThemeProvider.                                          |
| [useTiempoRueda.ts](useTiempoRueda.ts)                               | Sincroniza arrastre, rueda del mouse y botones sin inventar horas libres.                               |
| [useTurnoCambio.ts](useTurnoCambio.ts)                               | Envía un comando del turno y consulta el resultado persistido solo después del éxito.                   |
| [useTurnoFiltrosEstado.ts](useTurnoFiltrosEstado.ts)                 | Filtros locales; no sustituyen las restricciones de propiedad aplicadas por la API.                     |
| [useTurnoIndicadores.ts](useTurnoIndicadores.ts)                     | Separa la selección de responsable y los diálogos del estado remoto del turno.                          |
| [useTurnos.ts](useTurnos.ts)                                         | Coordina filtros, página y opciones; el servidor aplica propiedad y asignaciones.                       |
| [useUsuarios.ts](useUsuarios.ts)                                     | Gestión de usuarios; delega selección, persistencia y definición de formularios.                        |
| [useVehiculoTipos.ts](useVehiculoTipos.ts)                           | Categorías con edición común y baja lógica que conserva referencias históricas.                         |
| [useVehiculoTurno.ts](useVehiculoTurno.ts)                           | Carga los vehículos del titular y confirma el vínculo sin volver a reservar el horario.                 |
| [useVehiculos.ts](useVehiculos.ts)                                   | ABML de vehículos con definición de formulario separada de las consultas y acciones.                    |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
