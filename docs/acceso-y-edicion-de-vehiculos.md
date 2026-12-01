# Acceso móvil, contacto y edición de vehículos

## Acceso con teclado

Ingreso y registro comparten `frontend/src/components/organisms/MarcoAutenticacion.tsx`: un solo contenedor desplazable, área segura y campos con tamaño legible. Descuenta la altura real de la cabecera de navegación y evita duplicar el margen superior; esa misma altura corrige la posición del teclado nativo. `useAlturaAcceso.web.ts` sigue la altura de `visualViewport`, que se reduce cuando aparece el teclado del navegador. En iOS/Android, `KeyboardAvoidingView` adapta el espacio. La presentación en dos columnas exige ancho y altura suficientes; en celular o con poca altura el contenido comienza arriba y se puede desplazar sin comprimir el formulario.

En el navegador del iPhone, reducir la altura no basta: WebKit puede desplazar también la ventana visual y ocultar un campo que ya estaba enfocado. `useAlturaAcceso.web.ts` escucha tanto `resize` como `scroll` y conserva `pageTop`; el marco llega al borde inferior visible con `height + pageTop - headerHeight`, evitando dejar el formulario terminado por encima de ese borde.

`useFocoAcceso.web.ts` conecta el ScrollView con `utils/focoAcceso.web.ts`. Después de un foco, un cambio de la ventana visual o un cambio de tamaño del contenedor, un frame vuelve a medir el campo y desplaza solo el formulario lo mínimo necesario. Reserva espacio para el flotante. No usa `scrollIntoView`, que también desplazaría la página, ni lee el contenido escrito. Los eventos, el observador de tamaño y los frames pendientes se limpian al desmontar. La implementación nativa mantiene el manejo propio de React Native.

La política de `utils/politicaTecladoAcceso.ts` usa `keyboardDismissMode: none` en web. Es necesaria para conservar el foco: en React Native Web 0.21.4, `on-drag` llama a `dismissKeyboard` en su manejador de scroll incluso cuando el desplazamiento es automático. Combinarlo con el ajuste de foco cerraba el teclado inmediatamente. En las plataformas nativas se conserva `on-drag` para el arrastre manual. `keyboardShouldPersistTaps` se mantiene en `handled`.

`tests/teclado-foco-web.test.ts` ejecuta el manejador del ScrollView y el TextInputState **reales de la dependencia instalada**. El DOM mínimo registra si se llamó a blur. La prueba falla con la política anterior, pasa con la nueva tras cinco scrolls y contiene un caso de control que demuestra que `on-drag` sí quita el foco. Complementa la prueba del algoritmo de visibilidad, que por sí sola no detectaba este conflicto.

`tests/teclado-acceso.test.ts` reproduce específicamente un teclado que cambia solo `visualViewport` mientras `innerHeight` y el foco permanecen iguales, el paneo posterior, el regreso al campo anterior y la limpieza de eventos. La prueba de navegador también verifica foco antes de reducir altura: no equivale a probar un teclado físico en un iPhone o Android.

## Teléfono y patente

- Teléfono opcional: solo dígitos ASCII, máximo 17. Los formularios limpian letras/signos al escribir o pegar y muestran teclado numérico. La API rechaza datos inválidos aunque se omita el formulario; no confía en la interfaz. Registro, perfil, gestión de usuarios e ingreso sin turno usan la misma regla.
- Patentes argentinas ordinarias: `ABC123` / `AB123CD` para autos, `123ABC` / `A123BCD` para motos. Se admiten minúsculas, espacios y guiones de presentación; se guarda el valor en mayúsculas sin separadores. No se verifica titularidad ni existencia en un registro oficial. Patentes especiales o extranjeras quedan fuera de estos formatos.
- Reglas del servidor: `backend/src/utils/datosContacto.ts`. Reglas del formulario: `frontend/src/utils/validacionContacto.ts` y `construirFormularioEsquema.ts`. Se aplican también al vincular un vehículo después de reservar y en los ingresos presenciales.

## Cambio de categoría con reservas existentes

`PATCH /api/v1/vehicles/:id` conserva los permisos de propiedad: cliente titular o administrador. Si cambia `vehicleTypeId`, `recalculoTurnos.servicio.ts` recalcula todos los turnos pendientes/confirmados del vehículo que no tengan cobros, usando las tarifas vigentes y los mismos servicios contratados.

Ejemplo: un exterior más encerado pasa de Auto ($15.000 + $15.000) a Camioneta ($20.000 + $15.000). El vehículo y su reserva quedan en Camioneta y el total pasa de $30.000 a $35.000 ARS. Cada extra se recalcula desde el catálogo, sin sumar otro lavado base.

Se adquiere el bloqueo compartido de agenda y se bloquean los turnos en orden de ID. Dentro de una única transacción se actualizan:

| Tabla             | Cambio                                                |
| ----------------- | ----------------------------------------------------- |
| `vehiculos`       | Nueva categoría y datos editados.                     |
| `turnos`          | Categoría reservada y versión de cada turno elegible. |
| `servicios_turno` | Precio aplicado de cada servicio, en centavos ARS.    |
| `notas_turno`     | Autor, categoría nueva, total anterior y nuevo.       |

Los nombres y las duraciones contratadas se conservan: no se mueve el horario reservado. Los turnos cancelados/finalizados mantienen sus importes y categoría históricos. La actualización del catálogo por sí sola sigue sin reescribir reservas existentes.

Un trabajo abierto en proceso/revisión o con cobros impide cambiar la categoría (`409 VEHICLE_WORK_STARTED`). Una categoría sin tarifas compatibles con los servicios elegidos devuelve `400 INVALID_SERVICES`. Cualquier rechazo revierte todos los cambios, incluso si ya se había procesado otro turno del mismo vehículo. Cambiar de auto a moto con un exterior contratado requiere resolver primero esa reserva; no se convierte el servicio silenciosamente.

No se necesita migración: se usan las tablas actuales y se conservan los datos anteriores. El aviso del formulario de edición explica el cambio de tarifas antes de guardar.

## Identificación para el empleado

La API ya proyecta `plate`, `brand`, `model` y `color` para el equipo autorizado. `TurnoVehiculo.tsx` presenta patente, **Vehículo: marca modelo** y **Color: ...**; se reutiliza en las tarjetas y en `TurnoInformacion.tsx` al abrir el turno. Si falta un dato antiguo, se indica “Sin informar”.

## Verificación reproducible

Desde `main`, `npm run check` revisa tipos, errores de código, pruebas unitarias, documentación y modularidad. En una base de pruebas aislada configurada en el backend, `npm run test:vehicle-edit` comprueba recálculo real en MariaDB, propiedad, datos operativos, rechazo incompatible, reversión entre varios turnos y conservación del contrato/pago finalizado. `npm run test:acceptance` incluye estos escenarios en la batería completa. Nunca ejecutar pruebas de aceptación sobre producción.
