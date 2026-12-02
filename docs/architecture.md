# Arquitectura y recorridos del código

## Separación de responsabilidades

```mermaid
flowchart LR
  R[Ruta Expo] --> S[Pantalla]
  S --> H[Hook del caso de uso]
  S --> C[Componentes visuales]
  H --> A[api/services]
  A -->|HTTPS y sesión| M[Middleware Express]
  M --> CTR[Controller]
  CTR --> SV[Service]
  SV --> REPO[Repository]
  REPO -->|SQL parametrizado y TLS| DB[(MariaDB)]
```

| Capa                 | Qué contiene                                                                | Dónde buscar                                                    |
| -------------------- | --------------------------------------------------------------------------- | --------------------------------------------------------------- |
| Rutas y guardas      | Montaje de pantallas y acceso según sesión/rol.                             | `frontend/src/app`, `navigation`, `constants/rolNavegacion.ts`  |
| Pantallas            | Composición del recorrido y conexión con su hook.                           | `frontend/src/screens/{client,employee,admin,auth}`             |
| Componentes          | Botones/campos, tarjetas y bloques de una tarea; datos y callbacks tipados. | `frontend/src/components/{atoms,molecules,organisms}`           |
| Hooks                | Selección, filtros, consultas, comandos y mensajes de error.                | `frontend/src/hooks`                                            |
| Transporte           | DTOs, solicitudes HTTP, sesión y renovación.                                | `frontend/src/api` y `api/services`                             |
| Frontera HTTP        | Rutas, autenticación, roles, validación Zod y contrato de errores.          | `backend/src/rutas.ts`, `middlewares`, `errors`                 |
| Dominio              | Reglas, propiedad de recursos, transacciones y proyección por rol.          | `backend/src/modules/*/*.service.ts`, archivos access/presenter |
| Persistencia         | Consultas parametrizadas, mapeo de filas y escrituras.                      | `backend/src/modules/*/*.repository.ts`, `utils/baseDeDatos.ts` |
| Esquema              | Migraciones, checksums, semillas y adaptación MariaDB.                      | `backend/database`                                              |
| Herramientas comunes | Arranque conjunto, auditoría y documentación.                               | `scripts` en la raíz                                            |

Un controller convierte una solicitud validada en una llamada al servicio; no importa repositorios. El servicio define el alcance del actor antes de consultar. El repositorio no recibe un ID como prueba de autorización. La UI usa hooks y servicios de red; no hace `fetch` ni Axios directamente en pantallas/componentes. Los tipos del frontend se mantienen independientes del backend para no empaquetar código privado en la app.

## Arranque

`backend/src/aplicacion.ts` compone Express sin abrir un puerto, lo que permite probar la app con Supertest. `servidor.ts` escucha el puerto, instala el cierre y el trabajador de correo; `rutas.ts` monta la API versionada. `/health` comprueba proceso y `/ready` consulta la base.

`frontend/src/app/_layout.tsx` compone proveedores y navegación. AuthContext restaura la sesión sin desmontar repetidamente las rutas; ThemeContext conserva la preferencia visual. `scripts/dev.mjs` inicia ambos procesos con puertos comprobados y URL local explícita. `development-env.mjs` exige una base terminada en `_dev` y deshabilita los tres proveedores sociales locales para no mezclar retornos de producción.

## Acceso y sesión

El registro público asigna Cliente. El login busca una cuenta activa y compara bcrypt; no guarda contraseñas legibles. El servidor emite access JWT corto y refresh opaco. Solo el hash del refresh se persiste. La rotación bloquea la fila y conserva la revocación de la familia ante reutilización. Los rechazos que deben confirmar una revocación se emiten después del commit.

El frontend guarda el access/perfil en memoria y el refresh en el almacenamiento de la plataforma; en web persiste en localStorage y en nativo usa SecureStore; al reabrir se valida con el backend. El interceptor comparte una renovación en curso y reintenta una sola vez. Un fallo de red no equivale a una sesión rechazada. La API vuelve a comprobar identidad vigente y permisos en cada solicitud.

Google, Discord y GitHub se habilitan únicamente si tienen sus credenciales privadas configuradas. El navegador comparte código/state y el backend usa su secreto para canjearlo. La app consume un grant efímero con PKCE. Si coincide el correo de una cuenta local, exige comprobar su contraseña antes de vincular. Los tres tramos con el proveedor usan PKCE S256; el estado transitorio web permanece en sessionStorage de la pestaña. La recuperación con Mailtrap Sandbox usa tokens de un uso con expiración y una cola persistente; los mensajes se capturan en la bandeja de pruebas.

## Reserva y disponibilidad

1. `useBookingSelection` conserva categoría, servicio base, extras, fecha y horario. La fecha comienza sin seleccionar. `bookingDraft` distingue la hora de la rueda de la guardada en el resumen: Guardar prepara la confirmación, no ocupa el horario. Cambiar una selección relevante invalida el horario anterior.
2. `useBookingResources` consulta catálogo y disponibilidad. El backend cotiza en centavos y minutos; la interfaz no envía un precio como autoridad.
3. `horarios.ts` interpreta el calendario del negocio y convierte a UTC. `intervalos.ts` y `equipoCapacidad.ts` y los servicios de agenda comprueban intervalos `[inicio, fin)`, capacidad y ocupación.
4. Al confirmar, `reserva.servicio.ts` toma el bloqueo de `configuracion_negocio`, recotiza y comprueba otra vez el horario. Dos solicitudes no pueden confirmar el mismo inicio. Una consulta previa no reserva lugar.
5. Se guardan turno confirmado, servicios históricos, importes/duraciones y estado en una transacción. La asignación automática intenta elegir un empleado activo libre; el equipo ve la agenda compartida y los permisos de trabajo controlan quién puede operarlo.
6. El cliente agrega patente/vehículo después de confirmar. `vincularVehiculo.servicio.ts` valida titularidad, categoría y compatibilidad con el contrato existente. Un ingreso presencial se guarda en `ingresos_sin_turno` sin exigir garaje.

El catálogo admite un único lavado base. Cera/tapizados son extras; Moto ofrece su lavado específico. Las restricciones las valida la API aunque la UI haya ocultado una opción. Los cambios posteriores de tarifa no reescriben el contrato de visitas anteriores.

`tarifas_servicio` es común a los tres roles; la migración 020 actualiza únicamente las seis tarifas interior/exterior de Auto, Camioneta y Utilitario. El código estable `suv` corresponde al nombre actual Utilitario. La jornada vigente de `horarios_atencion` es 09:30–21:30; se valida la duración completa, incluidos extras. Ver [tarifas y agenda](../backend/docs/catalog-assignment-queue.md) y [límites horarios](../backend/docs/business-hours.md).

Para el panel administrativo, `alcanceAgenda.repositorio.ts` limita `queue=requested` desde la medianoche local convertida a UTC. Lista y contador comparten predicado; el historial general conserva fechas anteriores. `assignEmployee` acepta guardar al responsable activo vigente sin incrementar versión y conserva validaciones de ocupación cuando cambia la asignación.

## Actualización automática y errores

```mermaid
sequenceDiagram
  participant U as Usuario
  participant H as Hook
  participant API as Backend
  participant UI as Pantalla
  U->>H: Guarda o cambia un turno
  H->>API: Comando autenticado
  API-->>H: Resultado confirmado
  H->>API: Consulta datos vigentes
  API-->>H: Estado actual
  H->>UI: Publica estado React
  Note over H,UI: Cambios ajenos: sondeo visible cada 10–15 s y al regresar
```

`useQuery` identifica cada recurso por filtros y generación. `consultaSolicitud.ts` descarta respuestas tardías y `consultaCicloDeVida.ts` conserva datos del mismo filtro durante una consulta silenciosa. Al cambiar filtros no muestra datos de otra selección. `useRefreshOnReturn` y `refreshGate` evitan solicitudes superpuestas, pausan el sondeo con la pantalla oculta y consultan al volver. No requieren F5 ni botones de actualización.

`useAction` separa errores de escritura de la colección leída. Devuelve `undefined` si la operación falla; solo después de un resultado confirmado se cierra un diálogo, navega o cambia una clave de idempotencia. El servidor es la fuente de verdad y también resuelve carreras ocurridas entre una consulta y el envío.

## Trabajo, cobro y cierre

La agenda del empleado muestra una grilla de pendientes con rango Desde/Hasta (inicialmente desde hoy); Historial conserva la consulta general de estados y fechas. La responsabilidad se toma/valida en los servicios del turno, bajo bloqueo. `cobros.servicio.ts` comprueba habilitación, estado y saldo. El UUID identifica una intención de cobro: repetirla no duplica dinero y reutilizarlo para otro importe falla.

El cierre actual usa `finalizacionPagada.servicio.ts`: exige responsable autorizado, cobro completo y horario/día laboral. Guarda parte, autor y estado finalizado sin revisión obligatoria del administrador. El flujo `lavado.servicio.ts` conserva revisión/devolución para compatibilidad con partes anteriores y sus rutas. Los lavados finalizados pueden recibir una valoración de 1 a 5 estrellas ligada al parte y su responsable; las devoluciones anteriores conservan su texto.

La cancelación exige motivo persistente, autor e historial. Los avisos de `cancellation-notices` llegan al Inicio del cliente y se confirman leídos en la base. Si cancela el cliente, el equipo recibe un aviso persistente con el motivo en Mi agenda; cada integrante confirma su lectura de forma independiente. Los mensajes del titular también generan avisos y el equipo responde en notas_turno. Limpiar tarjetas del Inicio oculta su presentación para ese cliente; no borra turnos, pagos ni auditoría.

## Otros dominios

| Dominio                 | Responsabilidad e invariante principal                                                                                 |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Usuarios                | Alta administrativa de clientes/empleados; edición sin cambiar rol; bajas lógicas y revocación de sesiones.            |
| Vehículos               | Patente normalizada, titular autorizado y baja sin borrar historial; no transferir un vehículo histórico a otro dueño. |
| Tipos/servicios/tarifas | Catálogos activos, precios por categoría y conservación del contrato reservado.                                        |
| Mensajes                | Reclamos persistentes, devoluciones únicas por parte y respuesta administrativa visible al titular.                    |
| Asistencia              | Administrador registra llegada observada solo hoy y en horario/día laboral; prevalece el primer fichaje.               |
| Reportes                | Cobros por su fecha real, finalizados por fin agendado y servicios por inicio del turno; calendario local.             |
| Configuración           | Zona, moneda, capacidad, días, horario, paso de agenda y anticipación; cambios serializados con reservas.              |

## Reglas que conviene conservar al modificar

- Fechas persistidas en UTC; calendario y horarios en la zona IANA del negocio.
- IDs SQL grandes como strings en JSON; dinero como centavos enteros ARS.
- SQL con parámetros, identificadores dinámicos restringidos y errores públicos sin consultas ni secretos.
- Bloqueos en el mismo orden y una conexión/executor para todas las escrituras de una transacción.
- Motivos, observaciones, pagos y partes persistidos con trazabilidad; una baja visual no sustituye el historial.
- Verificación de rol/propiedad en servidor, aunque la pantalla ya limite los controles.

Los índices [backend](../backend/docs/source-map.md) y [frontend](../frontend/docs/source-map.md) enlazan cada función pública y sus parámetros con su archivo real.
