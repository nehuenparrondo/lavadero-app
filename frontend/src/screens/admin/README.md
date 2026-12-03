# src/screens/admin

<!-- Generado por npm run docs. -->

Tablero, usuarios, reportes y configuración. Solo se montan dentro del grupo administrativo protegido.

## Archivos y responsabilidades

| Archivo                                                                  | Responsabilidad                                                                       |
| ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| [PantallaAsistencia.tsx](PantallaAsistencia.tsx)                         | Ficha la llegada observada hoy y consulta el registro de días anteriores.             |
| [PantallaCancelacionesHistorial.tsx](PantallaCancelacionesHistorial.tsx) | Registro administrativo permanente con paginación; reprogramar no retira sus eventos. |
| [PantallaConfiguracion.tsx](PantallaConfiguracion.tsx)                   | Horarios, capacidad y categorías del negocio.                                         |
| [PantallaInformes.tsx](PantallaInformes.tsx)                             | Reportes administrativos por día, semana o mes.                                       |
| [PantallaIngresoSinTurno.tsx](PantallaIngresoSinTurno.tsx)               | Registro rápido para autos presentes, sin alta previa en cuentas ni garaje.           |
| [PantallaResumen.tsx](PantallaResumen.tsx)                               | Compone métricas y bandejas; consultas y cálculos contables permanecen fuera del JSX. |
| [PantallaUsuarios.tsx](PantallaUsuarios.tsx)                             | ABML de clientes y empleados; los roles se eligen únicamente al crear.                |

## Mantenimiento

Las precondiciones, parámetros y resultados se documentan junto a cada función. Desde `main`, ejecutar `npm run docs` después de cambiar contratos y `npm run check` antes de publicar. No editar este índice a mano.
