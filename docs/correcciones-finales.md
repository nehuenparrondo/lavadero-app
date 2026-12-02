# Correcciones finales · 1 de diciembre de 2026

- **Versiones:** `main/versionado` recupera los 108 commits alcanzables: 106 contienen fuentes y dos son etapas iniciales sin `src`. Cada carpeta conserva únicamente las fuentes de backend y/o frontend de esa revisión; `actual` contiene las fuentes de esta entrega. El índice explica cómo regenerarlas y por qué un `src` aislado no se ejecuta por sí solo.
- **Logo:** la marca de cabecera y barra lateral vuelve al menú autorizado del rol: panel del administrador, agenda del empleado e inicio del cliente. Sin sesión, la entrada lleva al acceso.
- **Patentes:** se normalizan espacios, guiones y minúsculas. La validación admite de 5 a 9 caracteres con 1–5 letras y 2–7 números, sin un orden fijo. Incluye provinciales antiguas como `B123456`. Backend y frontend aplican el mismo margen; no se verifica existencia ni titularidad ante un registro oficial.
- **Fechas:** el gestor deja de heredar el reloj europeo. Al consultar y editar muestra Argentina; guarda en UTC, como la API. Conserva la precisión y no desplaza reservas existentes. Los comandos SQL y filtros operan en UTC. Ver [fechas de la base](horarios-base-de-datos.md).
- **Instalación:** el README incluye descarga, dependencias, configuración de ambas aplicaciones, MariaDB y permisos, migraciones, administrador inicial, arranque conjunto/separado, Expo Go, integraciones y solución de problemas.

## Verificación local

- 30 pruebas unitarias de backend, 55 de frontend y 12 de herramientas: **97 aprobadas**.
- Dos escenarios nuevos contra MariaDB QA: alta/edición de patente antigua con persistencia real y sesión SQL UTC con conversión argentina.
- 15 comprobaciones del conversor PHP: cambio de día, ida/vuelta, fracciones, invierno/verano, campos no temporales y valores inválidos. Sintaxis PHP verificada.
- Tipos, lint, modularidad y formato aprobados. Documentación y catálogo de componentes regenerados y comprobados. API compilada y web exportada.
- Logo comprobado en navegador desde el perfil al panel, tanto con cabecera compacta como con barra lateral. Los tres destinos de rol están cubiertos por la prueba de navegación.
- Ambos gestores responden por HTTPS. Se verificó ingreso escolar, tabla de turnos y fecha local en su formulario sin enviar cambios ni modificar reservas.

Las pruebas de base utilizan QA. No se ejecutaron escrituras de prueba sobre producción. La publicación se realiza desde la rama `main` del [repositorio activo](https://github.com/nehuenparrondo/lavadero-app); las comprobaciones remotas pueden consultarse en [GitHub Actions](https://github.com/nehuenparrondo/lavadero-app/actions).
