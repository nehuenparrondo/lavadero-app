# src/components/molecules

<!-- Generado por npm run docs. -->

Composiciones reutilizables: tarjetas, campos, indicadores y distribución adaptable. Reciben datos y callbacks.

## Archivos y responsabilidades

| Archivo                                                                | Responsabilidad                                                                                   |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| [AdaptableGrilla.tsx](AdaptableGrilla.tsx)                             | Cuadrícula de dos columnas que conserva las claves y el orden de los elementos.                   |
| [AperturaHorariosTarjeta.tsx](AperturaHorariosTarjeta.tsx)             | Muestra el horario confirmado y el estado real de conexión.                                       |
| [AutenticacionRegresoEnlace.tsx](AutenticacionRegresoEnlace.tsx)       | Regreso al ingreso desde registro o recuperación.                                                 |
| [Aviso.tsx](Aviso.tsx)                                                 | Mensaje de error/éxito anunciado a lectores de pantalla.                                          |
| [BarraLateralEnlace.tsx](BarraLateralEnlace.tsx)                       | Destino lateral con selección persistente y respuesta de hover/teclado del Pressable.             |
| [BuscarBarra.tsx](BuscarBarra.tsx)                                     | Búsqueda controlada, con etiqueta accesible y teclado de búsqueda.                                |
| [BuscarSeleccionar.tsx](BuscarSeleccionar.tsx)                         | Selecciona una opción en un diálogo buscable sin ocupar toda la agenda.                           |
| [BuscarSeleccionarResultados.tsx](BuscarSeleccionarResultados.tsx)     | Busca en todas las opciones, limitando las filas dibujadas para mantener fluidez.                 |
| [CalendarioDia.tsx](CalendarioDia.tsx)                                 | Celda táctil del calendario o espacio vacío de la semana.                                         |
| [CalendarioGrilla.tsx](CalendarioGrilla.tsx)                           | Seis semanas de calendario, compartidas por web y dispositivos nativos.                           |
| [CalendarioNavegacion.tsx](CalendarioNavegacion.tsx)                   | Cambia el mes visible sin modificar la fecha del formulario.                                      |
| [CampoEntrada.tsx](CampoEntrada.tsx)                                   | Ajusta teclado, límite y normalización según el campo.                                            |
| [CancelacionAvisoMensaje.tsx](CancelacionAvisoMensaje.tsx)             | Explica qué reserva cambió y conserva el motivo completo, sin abreviarlo.                         |
| [CancelacionRegistro.tsx](CancelacionRegistro.tsx)                     | Muestra hechos y clasificación por separado para evitar atribuir un motivo no declarado.          |
| [CancelarTurnoTarjeta.tsx](CancelarTurnoTarjeta.tsx)                   | Acceso al diálogo con motivo del turno propio; la API verifica plazo y estado.                    |
| [CargaEstado.tsx](CargaEstado.tsx)                                     | Estado visible mientras se verifica sesión o se carga una lista.                                  |
| [ColorEntrada.tsx](ColorEntrada.tsx)                                   | Campo compacto compartido por garaje, reserva confirmada e ingreso presencial.                    |
| [ColorMuestra.tsx](ColorMuestra.tsx)                                   | Muestra con borde visible también para blanco y negro; el nombre aporta la información accesible. |
| [ColorPaleta.tsx](ColorPaleta.tsx)                                     | Opciones con nombre y muestra; la elección es accesible sin depender de distinguir colores.       |
| [ConexionAviso.tsx](ConexionAviso.tsx)                                 | Aviso global durante el arranque, sin sacar al usuario de su pantalla.                            |
| [ConexionEstado.tsx](ConexionEstado.tsx)                               | Estado real de red.                                                                               |
| [ContratoServicioLineas.tsx](ContratoServicioLineas.tsx)               | Servicios históricos; solo muestra importes que el servidor incluyó en la proyección del rol.     |
| [ControladoCampo.tsx](ControladoCampo.tsx)                             | Adapta un campo RHF a la molécula de entrada, incluyendo errores y blur.                          |
| [ControladoDesplazamientoVista.tsx](ControladoDesplazamientoVista.tsx) | Asocia medidas y referencia con un controlador sin introducir otra región desplazable.            |
| [CotizadoTotal.tsx](CotizadoTotal.tsx)                                 | Total y duración estimados exactamente como los devuelve la cotización del servidor.              |
| [CuidadoGuia.tsx](CuidadoGuia.tsx)                                     | Ayuda basada en funciones existentes, sin prometer servicios ni tiempos fijos.                    |
| [DatosGrilla.tsx](DatosGrilla.tsx)                                     | Mantiene el mismo contenedor, encabezado y desplazamiento en las tablas de gestión.               |
| [DisponibleHorarios.tsx](DisponibleHorarios.tsx)                       | Horarios ya validados por el servidor y estado vacío cuando la fecha está completa.               |
| [EquipoMensajeFila.tsx](EquipoMensajeFila.tsx)                         | Vista previa compacta; el texto completo permanece disponible al abrir el aviso.                  |
| [EspacioTrabajoIdentidad.tsx](EspacioTrabajoIdentidad.tsx)             | Nombre y rol de la sesión propia sobre fondos claros u oscuros.                                   |
| [EspacioTrabajoUsuario.tsx](EspacioTrabajoUsuario.tsx)                 | Acceso al perfil desde toda la identidad, tanto en cabecera como en barra lateral.                |
| [EstadoEtiqueta.tsx](EstadoEtiqueta.tsx)                               | Traducciones estables del flujo de trabajo.                                                       |
| [FechaEntrada.tsx](FechaEntrada.tsx)                                   | Selección de fecha mediante calendario, con valor ISO separado de su presentación.                |
| [FiltroGrilla.tsx](FiltroGrilla.tsx)                                   | Distribuye controles con anchos iguales; en celular cada control mantiene su espacio legible.     |
| [FlotantesControles.tsx](FlotantesControles.tsx)                       | Controles persistentes abajo a la derecha; volver arriba aparece solo cuando es útil.             |
| [FormularioCampo.tsx](FormularioCampo.tsx)                             | Label, entrada y error, con selectors legibles para campos enumerados.                            |
| [FormularioCampoDevolucion.tsx](FormularioCampoDevolucion.tsx)         | Ayuda de escritura y validación sin anunciar cada carácter a lectores de pantalla.                |
| [IndicadorFicha.tsx](IndicadorFicha.tsx)                               | Indicador de solo lectura; recibe valores reales o un guion mientras no hay respuesta.            |
| [JornadaGuia.tsx](JornadaGuia.tsx)                                     | Ayuda operacional; las acciones reales siguen en el detalle del turno.                            |
| [LavadoIlustracion.tsx](LavadoIlustracion.tsx)                         | Ilustración vectorial decorativa del servicio; no representa un vehículo del cliente.             |
| [MarcaLogotipo.tsx](MarcaLogotipo.tsx)                                 | Firma de marca compacta para acceso, menú y cabecera.                                             |
| [OpcionBoton.tsx](OpcionBoton.tsx)                                     | Opción táctil con estado seleccionado accesible y contraste del tema.                             |
| [OpcionGrupo.tsx](OpcionGrupo.tsx)                                     | Selector simple o múltiple; delega apariencia y transformación en piezas independientes.          |
| [PaginaEncabezado.tsx](PaginaEncabezado.tsx)                           | Portada con contexto y una acción principal, adaptable al ancho y a la escala de texto.           |
| [Paginacion.tsx](Paginacion.tsx)                                       | Navegación de listas grandes sin perder búsqueda y filtros.                                       |
| [PanoramaColumnas.tsx](PanoramaColumnas.tsx)                           | Composición 2:1 apilada cuando no hay espacio suficiente para dos columnas.                       |
| [ProgresoBarra.tsx](ProgresoBarra.tsx)                                 | Barra accesible para comparar importes o cantidades reales de una serie.                          |
| [RapidoAccion.tsx](RapidoAccion.tsx)                                   | Acceso a un recorrido existente; toda la tarjeta mantiene un único objetivo táctil.               |
| [RecuperacionSolicitudEnlace.tsx](RecuperacionSolicitudEnlace.tsx)     | Alternativa explícita cuando el enlace de recuperación venció.                                    |
| [ReservaSeccion.tsx](ReservaSeccion.tsx)                               | Agrupa un paso de la reserva con una jerarquía visual consistente.                                |
| [RuedaFila.tsx](RuedaFila.tsx)                                         | Una fila mantiene el tamaño táctil aunque la letra periférica se atenúe.                          |
| [SeccionCabecera.tsx](SeccionCabecera.tsx)                             | Jerarquía de sección, separada de la portada principal de cada experiencia.                       |
| [ServicioTarjeta.tsx](ServicioTarjeta.tsx)                             | Servicio con descripción, duración y tarifa del tipo seleccionado.                                |
| [Tarjeta.tsx](Tarjeta.tsx)                                             | Superficie neutra para agrupar información; el estilo permite componer grids sin duplicarla.      |
| [TiempoRueda.tsx](TiempoRueda.tsx)                                     | Rueda de cinco filas con una hora central, operable por tacto, mouse y teclado.                   |
| [TiempoRuedaAcciones.tsx](TiempoRuedaAcciones.tsx)                     | Alternativa al gesto para lectores de pantalla y navegación con teclado.                          |
| [TurnoCambioAviso.tsx](TurnoCambioAviso.tsx)                           | Mantiene la señal de reprogramación visible al volver a iniciar sesión.                           |
| [TurnoCancelacion.tsx](TurnoCancelacion.tsx)                           | Conserva el motivo visible en el detalle, incluso después de leer el aviso de Inicio.             |
| [TurnoGrillaFila.tsx](TurnoGrillaFila.tsx)                             | La fila completa abre el detalle del turno, sin botones pequeños por celda.                       |
| [TurnoObservacion.tsx](TurnoObservacion.tsx)                           | Observación guardada con autor y fecha, diferenciada del campo para escribir otra.                |
| [TurnoTarjetaPie.tsx](TurnoTarjetaPie.tsx)                             | La ausencia de importe significa falta de permiso, nunca un total cero.                           |
| [TurnoVehiculo.tsx](TurnoVehiculo.tsx)                                 | Datos operativos presentes en la proyección de todos los roles.                                   |
| [UsuarioGrillaFila.tsx](UsuarioGrillaFila.tsx)                         | Fila compacta: las acciones conservan etiquetas únicas y no alteran el rol.                       |
| [VacioEstado.tsx](VacioEstado.tsx)                                     | Explica una colección vacía sin confundirla con carga o error de red.                             |
| [ValoracionEstrellas.tsx](ValoracionEstrellas.tsx)                     | Selector de cinco estrellas con etiquetas y selección accesibles.                                 |
| [VehiculoTipoElemento.tsx](VehiculoTipoElemento.tsx)                   | Categoría y acciones del catálogo; una baja lógica conserva el nombre visible en el historial.    |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
