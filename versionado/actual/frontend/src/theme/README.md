# src/theme

<!-- Generado por npm run docs. -->

Tokens, paletas semánticas y estilos compartidos. Mantener contraste en ambos temas; no copiar colores de marca en cada pantalla.

## Archivos y responsabilidades

| Archivo                                                    | Responsabilidad                                                                        |
| ---------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| [agenda.estilos.ts](agenda.estilos.ts)                     | Columnas estables: el desplazamiento horizontal no afecta al resto de la pantalla.     |
| [espacioTrabajo.estilos.ts](espacioTrabajo.estilos.ts)     | Distribución de la aplicación: navegación persistente y una sola región desplazable.   |
| [ingreso.estilos.ts](ingreso.estilos.ts)                   | Composición de la presentación de acceso; su contraste se resuelve con la paleta.      |
| [paginaEncabezado.estilos.ts](paginaEncabezado.estilos.ts) | Jerarquía tipográfica del encabezado principal, sin acoplarlo a colores o rutas.       |
| [paletas.ts](paletas.ts)                                   | Colores semánticos: ninguna pantalla necesita conocer los valores de marca.            |
| [panorama.estilos.ts](panorama.estilos.ts)                 | Geometría de portadas, métricas y accesos; los colores se resuelven en el tema.        |
| [tiempoRueda.estilos.ts](tiempoRueda.estilos.ts)           | El navegador usa snap CSS; iOS/Android usan snapToInterval en el mismo control.        |
| [tokens.ts](tokens.ts)                                     | Escala visual compartida. El contenido se adapta al viewport y a la escala de texto.   |
| [usuarios.estilos.ts](usuarios.estilos.ts)                 | Las columnas suman 910 puntos, igual que Turnos; filas y encabezado usan estos anchos. |
| [valoracion.estilos.ts](valoracion.estilos.ts)             | Objetivos táctiles de al menos 48 puntos para seleccionar estrellas.                   |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
