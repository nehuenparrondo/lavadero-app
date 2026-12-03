# Manual de uso de Lavadero

Guía vigente al **3 de diciembre de 2026**, centrada en Administración y Empleado. Los nombres en **negrita** son controles de la aplicación.

[Abrir Lavadero](https://lavadero-app-2558.onrender.com) · [Administrador](#administrador) · [Empleado](#empleado) · [Cliente](#cliente) · [Ayuda](#ayuda)

## Antes de empezar

1. Abrí la aplicación e ingresá con tu correo y contraseña o con Google, Discord o GitHub.
2. La cuenta determina qué pantallas aparecen. Un registro público nuevo crea un Cliente; Administración crea las cuentas de empleados.
3. En computadora usá el menú lateral. En teléfono, Administración abre el menú de la cabecera; Empleado y Cliente tienen navegación inferior.

La sesión se conserva al cerrar y volver a abrir. Las pestañas del mismo navegador y sitio comparten la cuenta: para probar roles distintos a la vez, usá perfiles de navegador distintos. En una computadora compartida, terminá con **Mi perfil → botón rojo de salir → confirmar**.

El nombre o la inicial del usuario abre **Mi perfil**. El botón flotante inferior derecho cambia el modo claro/oscuro. **Volver arriba** aparece cuando hace falta por el desplazamiento. Las listas se actualizan automáticamente mientras están visibles y al regresar; no hace falta recargar la página. La agenda del empleado consulta cambios cada 3 segundos mientras está activa, conserva los filtros y los turnos visibles durante la consulta. Para probar cliente y empleado a la vez, utilizá dos navegadores o perfiles distintos, porque las pestañas del mismo perfil comparten la sesión.

La atención configurada es de **lunes a sábado, de 09:30 a 21:30, hora de Argentina**. El lavado completo, incluidos extras, debe entrar en la jornada. Por ejemplo, uno de 40 minutos puede comenzar como máximo a las 20:50. Si Administración modifica horarios o días, la disponibilidad sigue esa configuración.

## Administrador

### 1. Organizar el día desde Resumen

Al entrar verás **Resumen**. Revisá:

| Apartado                | Para qué sirve                                                                                                                         |
| ----------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| Lavados pendientes      | Solicitudes sin iniciar de **hoy y próximos días**; aparecen primero las creadas más recientemente. El contador usa el mismo criterio. |
| Lavados finalizados     | Trabajos cerrados de la jornada.                                                                                                       |
| Ingresos registrados    | Cobros registrados hoy. Reservar un turno todavía no cuenta como ingreso.                                                              |
| Ingresos por semana     | Compara los cobros por semanas del mes.                                                                                                |
| Servicios más pedidos   | Muestra las cantidades de servicios contratados en el período.                                                                         |
| Reclamos y valoraciones | Permite abrir los mensajes pendientes de respuesta.                                                                                    |

Tocá una fila de la grilla para ver cliente, fecha, vehículo, servicios, responsable, observaciones y saldo. Los turnos anteriores no se borran: se consultan desde **Turnos**, fuera de **Nuevas solicitudes**.

### 2. Registrar un auto que llegó sin turno

1. Abrí **Auto sin turno**.
2. Escribí la **Patente** y elegí el **Tipo de vehículo**. No hace falta que tenga cuenta ni que el auto esté en el garaje.
3. Podés elegir **Color** desde la paleta. Elegí el lavado y los extras. **Agregar contacto u observaciones (opcional)** permite anotar nombre, teléfono, marca, modelo o indicaciones.
4. Revisá el importe, la duración y el primer lugar disponible de hoy.
5. Tocá **Registrar auto sin turno**. Esperá **Ingreso confirmado**; desde allí podés **Ver turno** o **Registrar otro auto**.

**Ejemplo:** llega un Auto para exterior. Cargás su patente, elegís Auto y Exterior, revisás $15.000 y confirmás. El sistema busca lugar sin desplazar reservas existentes. Fuera de la jornada o sin lugar suficiente no permite registrar la llegada.

### 3. Consultar turnos y guardar al responsable

1. Abrí **Turnos** y elegí **Hoy**, **Todas las fechas** o **Nuevas solicitudes**.
2. Consultá la grilla de fecha, cliente, vehículo y servicio. Combiná la patente con **Desde** y **Hasta** (incluyen ambos días); podés dejar un extremo vacío. En móvil deslizá la grilla a los lados. **Más filtros** permite acotar por cliente, empleado o estado.
3. Abrí el turno. Si admite reasignación, en **Empleado responsable** elegí un empleado activo y tocá **Guardar responsable**.
4. Esperá **Responsable guardado** y comprobá **Responsable actual**. También podés guardar al empleado que ya figuraba asignado, incluido Empleado 1.

La asignación inicial es automática cuando hay un empleado libre. Todo el equipo ve la agenda compartida; trabajar sobre el auto requiere ser su responsable. Si el empleado elegido está ocupado, la aplicación avisa y conserva la asignación anterior.

Las reservas nuevas se confirman automáticamente. **Confirmar turno** aparece para pendientes anteriores. Si dice que faltan datos del vehículo, **el cliente titular debe completarlos desde su cuenta**; Administración no tiene que volver a elegir su categoría ni cargar ese formulario.

### 4. Cancelar o dejar observaciones

Para cancelar, abrí el turno, tocá **Cancelar turno**, escribí un motivo concreto y confirmá. **El motivo es obligatorio**: por ejemplo, «Corte de agua en el local». El cliente recibe el aviso y el motivo en su Inicio. La cancelación y su autor quedan guardados.

Para una indicación o respuesta, abrí **Mensajes y observaciones del turno**, escribí el mensaje y tocá **Enviar mensaje**. Comprobá que aparezca en la lista. Las observaciones conservan texto, autor y fecha; no reemplazan el motivo de una cancelación.

### 5. Administrar clientes y empleados

El listado usa una planilla como la de Turnos: nombre, correo, perfil, estado y acciones. Buscá por nombre o correo, elegí **Perfil** y usá **Limpiar filtros** para volver al listado completo. En el celular, deslizá la tabla hacia los lados para llegar a **Editar** y **Eliminar**; el resto de la pantalla conserva su ancho.

1. Abrí **Usuarios → Agregar usuario**.
2. Completá identidad, correo, contraseña inicial y rol **Cliente** o **Empleado**. El formulario no crea administradores.
3. Para corregir una cuenta, buscala y tocá **Editar**. Su rol se conserva.
4. Para habilitar cobros a un empleado, editá su cuenta y poné **Permitir registro de cobros (empleado)** en **Sí**. Esto habilita su circuito de cobro y cierre directo.

También podés desactivar una cuenta o confirmar su eliminación desde el panel. Estas acciones conservan el historial del negocio. No se puede eliminar o desactivar la propia cuenta administrativa desde ese editor.

### 6. Registrar asistencia

Cuando veas llegar al empleado, abrí **Asistencia**, verificá que estés en **hoy** y pulsá **Fichar llegada** junto a su nombre. Solo se registra durante un día y horario laboral, para un empleado activo. La hora la decide el servidor; no se permiten fichajes retroactivos ni futuros. Repetir la acción no cambia la primera llegada.

Podés elegir otra fecha para consultar asistencias anteriores, sin modificarlas.

### 7. Mantener vehículos, servicios y precios

**Vehículos** permite buscar autos, registrar uno para un cliente y gestionar categorías con sus tarifas. Esto es independiente del ingreso rápido de un auto sin turno.

En **Servicios y precios** podés crear, editar o dar de baja servicios y ajustar su precio por categoría. Revisá el mensaje de guardado. Los próximos turnos usan el catálogo actualizado; los ya reservados conservan lo contratado, salvo el recálculo explícito al cambiar la categoría del vehículo antes de iniciar el trabajo.

**Cambiar un precio:** elegí Auto, Camioneta u otra categoría en Servicios y precios y tocá **Editar precios** en el servicio. El diálogo muestra ese tipo como dato fijo y trae su precio actual. Cambiá solo el importe y guardá: las otras categorías conservan sus tarifas.

**Eliminar una categoría:** en Servicios y precios, elegí el tipo y tocá **Eliminar tipo [nombre]**. También podés usar **Eliminar tipo** en la lista de Vehículos o Configuración, junto a sus acciones de edición. Revisá el nombre y confirmá con **Sí, eliminar tipo**; **Cancelar** conserva todo. La categoría desaparece de las nuevas reservas y del selector activo, pero sus vehículos y turnos anteriores mantienen el historial. Si necesitás recuperarla, abrí **Ver tipos retirados**, tocá Editar y cambiá Disponibilidad a Activo.

Tarifas de referencia de la última actualización, en pesos argentinos:

| Categoría  | Interior | Exterior |
| ---------- | -------: | -------: |
| Auto       |  $15.000 |  $15.000 |
| Camioneta  |  $20.000 |  $20.000 |
| Utilitario |  $17.000 |  $17.000 |

Se elige **un solo lavado base**: interior, exterior o completo. El encerado agrega $15.000 a exterior o completo; tapizados agrega $20.000. La moto ofrece únicamente **Lavado**, por $15.000. El formulario presenta las combinaciones permitidas y el total vigente.

En **Configuración** se administran días, horarios y capacidad. Un cambio se aplica a las validaciones del servidor; no altera por sí solo las fechas o importes de reservas anteriores.

### 8. Cobros, revisión y reclamos

En el detalle de un turno en proceso o finalizado, **Registrar cobro** permite ingresar importe en pesos, medio **Efectivo** o **Transferencia** y una referencia opcional. No registres un monto mayor al saldo. Este registro deja constancia del dinero recibido; no realiza una transferencia bancaria.

El responsable habilitado puede finalizar directamente después de cobrar el total: no necesita aprobación administrativa. Si un empleado sin permiso de cobros envía un parte a verificación, abrilo desde **Verificar lavados**, compará el trabajo y elegí **Confirmar lavado realizado** o **Devolver al empleado**, indicando qué debe corregir. La aprobación respeta el horario laboral.

En **Reclamos y valoraciones**, abrí el mensaje pendiente, leé el texto y escribí la respuesta. El cliente puede consultarla desde su cuenta. Una valoración del lavado muestra sus estrellas, el responsable y la descripción de lo realizado; un reclamo general puede no estar ligado a un turno.

En **Reportes**, elegí el período. Los cobros se agrupan por la fecha en que fueron registrados; los trabajos finalizados usan la fecha de fin agendada. Por eso ambos totales pueden corresponder a visitas diferentes.

## Empleado

### 1. Encontrar el auto

Abrí **Mi agenda**: muestra la grilla de lavados pendientes desde hoy, incluidos los que están en proceso. Combiná **Desde**, **Hasta** y patente para consultar el rango que necesites. Tocá una fila para ver horario, patente, marca/modelo, color, servicios e indicaciones. Una reserva puede aparecer como vehículo pendiente hasta que el cliente complete sus datos.

Para consultar también trabajos finalizados o cancelados, entrá a **Historial**, con el mismo rango de fechas y búsqueda por patente. Ver un turno de otro integrante no te convierte en su responsable.

### 2. Comenzar y describir el trabajo

1. Abrí el turno que te corresponde y revisá los servicios contratados y las observaciones.
2. Tocá **Comenzar lavado**. Si faltan los datos del vehículo o está asignado a otro empleado, pedí que se resuelva antes de continuar.
3. En **Mensajes y observaciones del turno** podés leer al cliente y responder con **Enviar mensaje**. Cada texto conserva autor y fecha. **Mensajes pendientes**, en Mi agenda y en Turnos del administrador, abre una bandeja compacta. Tocá una vista previa para leer el texto completo. **Ver turno** abre la conversación; **Marcar como leído** confirma la lectura únicamente para tu cuenta. La lectura de otro integrante no cambia tu bandeja.

### 3. Registrar el cobro y finalizar

Si Administración habilitó tu cuenta para cobrar:

1. Con el lavado en proceso, tocá **Registrar cobro**.
2. Ingresá el dinero recibido **en pesos**, elegí Efectivo o Transferencia, agregá referencia si corresponde y guardá.
3. Revisá **Abonado** y **Saldo**. Un pago parcial se guarda, pero todavía no habilita el cierre.
4. Cuando el saldo esté cubierto, completá **Trabajo realizado** y tocá **Finalizar lavado**.
5. Verificá **Finalizado**. Sale de los pendientes de hoy y conserva tu nombre, descripción y cobros. No necesita otra aprobación del administrador.

**Ejemplo:** el exterior de un Auto cuesta $15.000. Registrás $15.000, el saldo queda en cero, describís «Lavado exterior y secado» y finalizás durante la jornada.

Si tu cuenta no tiene permiso para cobrar, el detalle ofrece **Enviar a verificación**: describí lo realizado y envialo. Administración revisa ese parte. Pedí al administrador la habilitación si necesitás usar el circuito de cobro y cierre directo.

No se permite finalizar fuera del horario laboral, en un día cerrado, sin cobro completo en el circuito directo o si no sos el responsable. Cambiar el reloj del teléfono no modifica esas condiciones.

## Cliente

Este recorrido ayuda al equipo a orientar a quien pide un turno:

1. En **Reservar mi lavado**, elegí categoría, lavado, extras y una fecha. La fecha no viene seleccionada.
2. Elegí una hora libre con la rueda y tocá **Guardar**. Se agrega a **Tu reserva**: arriba a la derecha en escritorio o debajo del formulario en teléfono.
3. Revisá el resumen y tocá **Confirmar reserva**. **Guardar no ocupa el horario**; la confirmación del servidor sí. Si otro cliente lo ocupó antes, elegí otro.
4. Con el turno confirmado, elegí **Mis vehículos** para vincular uno guardado de la misma categoría, o **Registrar nuevo** para completar patente, marca, modelo y color. El formulario conserva el tipo elegido al reservar y no ofrece vehículos de otras categorías. No hace falta cargar el garaje antes de reservar.
5. Consultá **Mis turnos → Próximos** para hoy y días futuros. **Pasados** conserva fechas anteriores y trabajos cerrados/cancelados. El tacho de **Tus turnos activos**, con confirmación, limpia tarjetas elegibles del Inicio; no cancela reservas ni borra cobros o historial.
6. Los reclamos se envían desde **Reclamos** y llegan a Administración. Desde un lavado finalizado podés ver el comprobante y elegir de **1 a 5 estrellas** sobre el trabajo con **Enviar valoración**. Se guarda una única valoración por lavado; las devoluciones anteriores conservan su texto.

**Editar el vehículo:** en Vehículos, abrí Editar. Si cambiás la categoría, un aviso explica que los turnos sin iniciar actualizarán las tarifas de los servicios elegidos. Por ejemplo, exterior más cera de Auto a Camioneta pasa de $30.000 a $35.000. El cambio queda guardado junto al vehículo, el turno y su observación. Los lavados finalizados conservan el precio histórico. Si hay un lavado en proceso o cobros en un turno abierto, la categoría no se puede cambiar hasta resolverlo.

**Datos válidos:** el teléfono admite solo números, hasta 17. La patente admite formatos antiguos y actuales: de 5 a 9 caracteres, con 1 a 5 letras y 2 a 7 números (por ejemplo B123456, ABC123 o AB123CD); se aceptan espacios/guiones y se guarda sin separadores. El color se elige de la lista de colores de carrocería; los ingresos presenciales permiten dejarlo vacío.

Si Administración cancela, el motivo aparece en Inicio. **Entendido** guarda su lectura. Para cancelar como cliente abrí **Cancelar turno**, elegí una reserva, escribí el motivo obligatorio y confirmá. El equipo recibe el motivo en sus avisos de Mi agenda. También podés escribir desde los mensajes del turno. La cancelación propia está disponible mientras el turno esté pendiente o confirmado, hasta que el empleado inicie el lavado. No se exigen dos horas de anticipación.

## Ayuda

| Situación                                        | Qué revisar                                                                                                                                                                              |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No aparecen horarios                             | Elegí fecha, categoría y servicios; puede ser un día cerrado, estar completo o no quedar tiempo para toda la duración.                                                                   |
| El turno no aparece en Mi agenda                 | Revisá Desde/Hasta y la patente. Para estados cerrados, usá Historial.                                                                                                                   |
| Un turno antiguo no figura en Lavados pendientes | Elegí Desde/Hasta para el período anterior o consultá el historial completo.                                                                                                             |
| No permite guardar un responsable                | Debe ser un empleado activo y libre; el turno debe admitir reasignaciones. El responsable actual sí puede guardarse otra vez.                                                            |
| No aparece Registrar cobro                       | Administración debe habilitar el permiso y el turno debe estar en un estado que admita pagos.                                                                                            |
| No permite finalizar                             | Revisá responsable, cobro total, descripción y horario laboral. Leé el mensaje concreto de la pantalla.                                                                                  |
| El servidor tarda en responder                   | El plan gratuito puede tardar en iniciar. Esperá y usá Reintentar si aparece; comprobá el resultado antes de repetir una operación.                                                      |
| Olvidé la contraseña                             | Usá el enlace de recuperación del acceso. En esta demostración el mensaje llega a **Mailtrap Sandbox**, no a una casilla real; el responsable de la demostración debe abrir esa bandeja. |
| No veo los datos en el gestor                    | La web publicada usa producción y el desarrollo escolar usa otra base. Consultá la [guía del gestor](tools/database-admin/USO.md).                                                       |

Este manual describe la aplicación web actual. Un APK anterior puede conservar una interfaz anterior: debe reconstruirse desde esta fuente para incluir cambios de pantallas. Para instalar o ejecutar el proyecto, ver [README](README.md); para entender el código, ver [la guía técnica](docs/README.md).

El logo del lavadero, arriba a la izquierda, vuelve al menú principal de tu rol: panel del administrador, agenda del empleado o inicio del cliente.

El selector de color es pequeño y compartido entre el garaje, las reservas y Auto sin turno: tocá el campo para abrir la paleta y elegir un color disponible. Los filtros de turnos y usuarios usan controles compactos en grilla. El detalle del cliente conserva Observaciones del trabajo y elimina el formulario duplicado de descripción.

## Cambiar un turno cancelado y consultar cancelaciones

El empleado puede abrir un turno cancelado desde su historial y el administrador desde Turnos o Cancelaciones. En el detalle, **Cambiar turno cancelado** permite elegir fecha y horario libre y pulsar **Cambiar y volver a confirmar**. Se actualiza el mismo número de turno: conserva cliente, vehículo, servicios, precio, observaciones y cobros. La aplicación vuelve a comprobar disponibilidad al guardar. El cliente verá **Turno cambiado** junto con la nueva fecha y el estado confirmado, también después de cerrar y volver a ingresar.

En **Administración → Cancelaciones** se conservan las cancelaciones realizadas por los clientes, aunque después se reprograme el lavado. Cada registro muestra cuándo se creó la reserva, cuándo se canceló, cuánto tiempo transcurrió, qué fecha tenía el turno y el motivo escrito. Hasta 10 minutos desde el alta se indica **Posible error al reservar**; más de 10 minutos y menos de 48 horas, **Cancelación posterior**; desde 48 horas, **Posible imprevisto**. Estas etiquetas orientan la revisión y no reemplazan el motivo declarado. El detalle administrativo también conserva el historial de cada turno.

Las nuevas reservas confirmadas quedan asignadas al equipo activo y aparecen en todas sus agendas sin duplicar el turno. Antes de iniciar se muestra **Equipo activo**. El primer empleado que inicia el lavado queda como responsable y el servidor impide que otro lo inicie simultáneamente. Administración conserva la opción de asignar un responsable concreto.
