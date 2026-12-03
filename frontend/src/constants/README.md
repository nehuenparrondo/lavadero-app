# src/constants

<!-- Generado por npm run docs. -->

Catálogos de solo lectura y definiciones declarativas. No contienen secretos ni estado mutable de sesión.

## Archivos y responsabilidades

| Archivo                                          | Responsabilidad                                                                                |
| ------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| [camposAutenticacion.ts](camposAutenticacion.ts) | Campos de acceso sin selector de rol.                                                          |
| [camposCobro.ts](camposCobro.ts)                 | Un cobro se registra en centavos en la API; el formulario recibe pesos argentinos.             |
| [camposConfiguracion.ts](camposConfiguracion.ts) | Configuración inicial de horarios y capacidad.                                                 |
| [camposServicio.ts](camposServicio.ts)           | Campos reutilizados por alta y edición de servicios.                                           |
| [camposUsuario.ts](camposUsuario.ts)             | Roles y etiquetas compartidos por los filtros y el editor administrativo.                      |
| [coloresVehiculo.ts](coloresVehiculo.ts)         | Muestras decorativas derivadas del catálogo único que también valida la API.                   |
| [iconoRutas.ts](iconoRutas.ts)                   | Trazos originales sobre una grilla de 24 unidades, compartidos por web y nativo.               |
| [negocio.ts](negocio.ts)                         | Roles que puede emitir y validar el contrato del sistema.                                      |
| [perfilCampos.ts](perfilCampos.ts)               | Campos editables del perfil; el rol y el correo no se incluyen.                                |
| [raizRutas.ts](raizRutas.ts)                     | Acceso necesario para cada pantalla; el backend valida además cada recurso.                    |
| [recuperacionCampos.ts](recuperacionCampos.ts)   | Solicitud sin campos de rol, retorno ni información privada adicional.                         |
| [rolNavegacion.ts](rolNavegacion.ts)             | Un único catálogo alimenta el menú móvil y la barra lateral.                                   |
| [socialProveedores.ts](socialProveedores.ts)     | Proveedores admitidos; su disponibilidad real depende de credenciales privadas del backend.    |
| [tiempoRueda.ts](tiempoRueda.ts)                 | Alto fijo para alinear la selección central y el ajuste de cada plataforma.                    |
| [turnoCampos.ts](turnoCampos.ts)                 | Motivo obligatorio visible al cliente y conservado con la cancelación.                         |
| [vehiculoColores.ts](vehiculoColores.ts)         | Catálogo de carrocería; el servidor valida las mismas etiquetas, sin cambiar datos históricos. |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
