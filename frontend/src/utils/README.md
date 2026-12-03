# src/utils

<!-- Generado por npm run docs. -->

Transformaciones puras o infraestructura puntual. Mantener unidades explícitas: centavos, minutos y UTC.

## Archivos y responsabilidades

| Archivo                                                        | Responsabilidad                                                                                      |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| [actualizacionControl.ts](actualizacionControl.ts)             | Diferencia el regreso a la vista del sondeo durante su uso.                                          |
| [actualizacionRecursos.ts](actualizacionRecursos.ts)           | Recarga consultas relacionadas después de una acción o regreso a la pantalla.                        |
| [agendaGrilla.ts](agendaGrilla.ts)                             | Prepara las celdas sin perder las reservas que todavía no tienen patente.                            |
| [agendaPredefinidos.ts](agendaPredefinidos.ts)                 | Genera filtros consistentes al abrir una agenda.                                                     |
| [alternarOpcion.ts](alternarOpcion.ts)                         | Agrega/quita una selección; la representación CSV coincide con filtros del contrato REST.            |
| [analizarUrlApi.ts](analizarUrlApi.ts)                         | Valida HTTPS; admite loopback HTTP únicamente cuando el modo de desarrollo lo pide.                  |
| [botonColores.ts](botonColores.ts)                             | Resuelve contraste y superficie de variantes sin repetir colores en los botones.                     |
| [calendario.ts](calendario.ts)                                 | Valida fecha real de calendario sin normalizar 31 de febrero a otro mes.                             |
| [cancelacionPermitida.ts](cancelacionPermitida.ts)             | Muestra la cancelación por estado, sin depender del reloj ni de una consulta de ajustes.             |
| [cancelacionTiempo.ts](cancelacionTiempo.ts)                   | Etiquetas descriptivas; nunca sustituyen el motivo escrito por el cliente.                           |
| [catalogoCampos.ts](catalogoCampos.ts)                         | Importe editable; la categoría ya está fijada por el contexto del catálogo.                          |
| [colorVehiculo.ts](colorVehiculo.ts)                           | Reconoce nombres habituales y variantes anteriores, sin reemplazar el texto guardado.                |
| [configuracionFormulario.ts](configuracionFormulario.ts)       | Presenta configuración remota como campos de texto sin alterar zona ni moneda.                       |
| [construirFormularioEsquema.ts](construirFormularioEsquema.ts) | Genera validación por campo sobre valores de texto del formulario móvil.                             |
| [consultaCicloDeVida.ts](consultaCicloDeVida.ts)               | Una consulta silenciosa no desmonta listas ni editores del mismo filtro.                             |
| [consultaEstado.ts](consultaEstado.ts)                         | Una respuesta siempre conserva la identidad de los filtros que la produjeron.                        |
| [consultaSolicitud.ts](consultaSolicitud.ts)                   | Construye una consulta con generaciones; solo conserva datos del mismo filtro en recarga silenciosa. |
| [crearCatalogoCodigo.ts](crearCatalogoCodigo.ts)               | Código técnico estable para el catálogo; solo se genera durante el alta.                             |
| [credencialCodificador.ts](credencialCodificador.ts)           | Treinta días, igual que expires_at de sesiones_renovacion; el servidor puede revocar antes.          |
| [decorativoSvgPropiedades.ts](decorativoSvgPropiedades.ts)     | Oculta los íconos decorativos sin enviar atributos nativos booleanos al DOM web.                     |
| [desplazamientoVisibilidad.ts](desplazamientoVisibilidad.ts)   | Medidas de la región desplazable; los valores se mantienen fuera del estado visual.                  |
| [editorComandos.ts](editorComandos.ts)                         | Construye el guardado; solo cierra el formulario cuando el servidor lo confirma.                     |
| [errorMensaje.ts](errorMensaje.ts)                             | Traduce fallas de red y errores REST a mensajes presentables.                                        |
| [focoAcceso.web.ts](focoAcceso.web.ts)                         | Observa foco, animación del teclado y cambios de layout; no lee ni guarda valores de campos.         |
| [focoVisible.ts](focoVisible.ts)                               | Calcula el movimiento mínimo para mantener un campo encima del teclado y del flotante.               |
| [formato.ts](formato.ts)                                       | Presenta centavos como pesos argentinos sin alterar el valor persistido.                             |
| [formularioUsuario.ts](formularioUsuario.ts)                   | Ofrece roles solo al crear; ninguna edición permite cambiar el rol.                                  |
| [formularioVehiculo.ts](formularioVehiculo.ts)                 | Datos propios del vehículo, reutilizados al vincular un turno confirmado.                            |
| [identificacionVehiculo.ts](identificacionVehiculo.ts)         | Identifica el auto de trabajo sin obligar a reconocerlo solo por patente.                            |
| [iniciarOAuthWeb.ts](iniciarOAuthWeb.ts)                       | Prepara PKCE y navega en la misma pestaña, sin secretos de proveedor ni popups.                      |
| [inicioDestino.ts](inicioDestino.ts)                           | Unifica el destino del logo y la entrada de la aplicación.                                           |
| [navegacionOpciones.ts](navegacionOpciones.ts)                 | Apariencia común del stack; las pantallas no redefinen colores de navegación.                        |
| [pendientesOauth.ts](pendientesOauth.ts)                       | Solo almacena PKCE temporal de la pestaña; nunca secretos de proveedores.                            |
| [perfilDestino.ts](perfilDestino.ts)                           | Selecciona la ruta protegida del perfil de la sesión actual.                                         |
| [pesosACentavos.ts](pesosACentavos.ts)                         | Convierte un importe validado en pesos a centavos, sin multiplicación decimal inexacta.              |
| [politicaTecladoAcceso.ts](politicaTecladoAcceso.ts)           | Política de foco del acceso, compartida con la prueba del ScrollView web real.                       |
| [primerPlano.ts](primerPlano.ts)                               | Indica si se puede actualizar sin actividad en segundo plano.                                        |
| [primerPlano.web.ts](primerPlano.web.ts)                       | Respeta pestañas ocultas; no mantiene despierto el servidor en segundo plano.                        |
| [propiedadesCampo.ts](propiedadesCampo.ts)                     | Propiedades nativas del campo según su semántica, sin estado ni acceso a red.                        |
| [reservaBorrador.ts](reservaBorrador.ts)                       | Selección local: mover la rueda no confirma ni crea una reserva.                                     |
| [reservaDisponibilidad.ts](reservaDisponibilidad.ts)           | Explica por qué una fecha no puede ofrecer turnos antes de consultar un horario.                     |
| [reservaSeleccion.ts](reservaSeleccion.ts)                     | Separa los adicionales del único lavado base elegible.                                               |
| [responsableTurno.ts](responsableTurno.ts)                     | Distingue la asignación colectiva del responsable que ya tomó el lavado.                             |
| [restablecerEnlace.ts](restablecerEnlace.ts)                   | Lee un token exclusivamente del fragmento; nunca de la consulta enviada a servidores.                |
| [restaurarDestino.ts](restaurarDestino.ts)                     | Limita el retorno de arranque a pantallas internas permitidas para el rol actual.                    |
| [rutaAcceso.ts](rutaAcceso.ts)                                 | Resuelve guardas con el rol verificado; durante restauración solo deja rutas públicas.               |
| [secuencialCola.ts](secuencialCola.ts)                         | Serializa acciones sin dejar bloqueada la cola cuando falla una operación.                           |
| [seleccionCatalogo.ts](seleccionCatalogo.ts)                   | Mantiene una selección vigente cuando se retira una categoría durante la consulta.                   |
| [servicioFormulario.ts](servicioFormulario.ts)                 | Serializa campos de servicio; el código permanece estable durante una edición.                       |
| [sesionFallo.ts](sesionFallo.ts)                               | Solo un rechazo definitivo de credenciales invalida la sesión local.                                 |
| [sesionRenovacion.ts](sesionRenovacion.ts)                     | Dependencias inyectables: permite probar carreras, desconexión y rotación sin ejecutar React.        |
| [tarifaServicio.ts](tarifaServicio.ts)                         | Contexto capturado al abrir el precio; el formulario no puede cambiar la categoría.                  |
| [turnoListaTitulo.ts](turnoListaTitulo.ts)                     | Título de la colección según rol e historial, sin reglas de acceso dentro del JSX.                   |
| [validacionContacto.ts](validacionContacto.ts)                 | Admite patentes antiguas y actuales con margen, sin consultar un registro oficial.                   |
| [vehiculoReserva.ts](vehiculoReserva.ts)                       | Obtiene únicamente vehículos del tipo contratado; una categoría ausente nunca habilita todos.        |
| [vehiculoTipoTarifas.ts](vehiculoTipoTarifas.ts)               | Filtra la oferta exclusiva de moto frente a las demás categorías.                                    |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
