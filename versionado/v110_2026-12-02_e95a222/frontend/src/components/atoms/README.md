# src/components/atoms

<!-- Generado por npm run docs. -->

Primitivas visuales con tema y accesibilidad. No hacen consultas ni conocen las reglas del lavadero.

## Archivos y responsabilidades

| Archivo                                          | Responsabilidad                                                                         |
| ------------------------------------------------ | --------------------------------------------------------------------------------------- |
| [AplicacionIcono.tsx](AplicacionIcono.tsx)       | Ícono vectorial decorativo; la acción contenedora debe aportar su nombre accesible.     |
| [Avatar.tsx](Avatar.tsx)                         | Identidad con iniciales; no carga fotos ni recursos de terceros.                        |
| [Boton.tsx](Boton.tsx)                           | Contrato de una acción. El callback no se ejecuta mientras carga o está deshabilitada.  |
| [BotonContenido.tsx](BotonContenido.tsx)         | Contenido visual del botón, independiente de Pressable y de su política de interacción. |
| [CompactoIconoBoton.tsx](CompactoIconoBoton.tsx) | Acción visual pequeña con objetivo táctil amplio y etiqueta para lectores de pantalla.  |
| [Entrada.tsx](Entrada.tsx)                       | Entrada controlada accesible, con tema y altura táctil suficiente.                      |
| [Etiqueta.tsx](Etiqueta.tsx)                     | Etiqueta compacta con tono semántico.                                                   |
| [FlotantesAccion.tsx](FlotantesAccion.tsx)       | Acción circular con nombre accesible y contraste adaptado al tema.                      |
| [Icono.tsx](Icono.tsx)                           | Símbolo decorativo; el control que lo contiene aporta la etiqueta accesible.            |
| [IndicadorCarga.tsx](IndicadorCarga.tsx)         | Indicador de espera con color semántico y descripción accesible.                        |
| [Texto.tsx](Texto.tsx)                           | Texto con color semántico y tamaño consistente.                                         |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
