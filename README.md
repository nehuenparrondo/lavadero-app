# Lavadero

El proyecto completo está en esta carpeta `main`, con un repositorio de GitHub y dos aplicaciones independientes:

```text
main/
├── backend/       API Express, autenticación, reglas, MariaDB y migraciones
├── frontend/      Expo, interfaz web e iPhone/Android, vistas de los tres roles
├── versionado/    Historial de Git: únicamente src de cada versión
├── MANUAL-DE-USUARIO.md  Guía práctica de Administración y Empleado
├── docs/          Arquitectura, configuración y mantenimiento del conjunto
├── scripts/       Instalación, arranque conjunto y verificación
├── package.json   Comandos comunes
└── render.yaml    Publicación de ambos servicios desde este repositorio
```

Repositorio único: [nehuenparrondo/lavadero-app](https://github.com/nehuenparrondo/lavadero-app).
La carpeta local se llama `main`; la rama de Git también es `main`.
El antiguo repositorio `lavadero-api` conserva el historial anterior; el código activo del backend está en `backend/` del repositorio único.

## Abrir y ejecutar en esta computadora

Requiere Node 24.15 o superior. Abrí esta carpeta `main` en el editor.

```powershell
npm run install:all
npm run dev
```

Abrí **http://localhost:8081**. El comando inicia frontend y backend; Ctrl+C detiene ambos.
El backend local usa la base escolar configurada en `backend/.env`. El arranque rechaza una base que no termine en `_dev`, para evitar trabajar por accidente sobre producción.
Los puertos se comprueban antes de iniciar. Para cambiarlos, definí `LAVADERO_API_PORT` y `LAVADERO_WEB_PORT` en esa terminal antes de ejecutar el comando.

En esta computadora se conservaron las configuraciones privadas existentes. No hace falta volver a cargar las contraseñas.
Para una computadora nueva, seguí la guía de instalación siguiente. No copies las credenciales de producción al entorno escolar.

## Guía de instalación y configuración desde cero

### 1. Descargar e instalar las dependencias

Instalá **Git**, **Node.js 24.15 o superior con npm**, un editor y acceso a **MariaDB** (servidor local o base escolar en alwaysdata). No necesitás PHP para ejecutar la app; se utiliza únicamente en el gestor SQL opcional.

```powershell
git clone https://github.com/nehuenparrondo/lavadero-app.git main
cd main
npm run install:all
```

El comando instala las versiones de ambos `package-lock.json`, sin mezclar paquetes del frontend con los del backend. Los siguientes comandos se ejecutan desde `main`. Si el proyecto ya está descargado, abrí la carpeta de este README; no lo clones dentro de sí mismo.

### 2. Preparar MariaDB

Podés utilizar la base escolar existente con sus credenciales privadas. Para una instalación nueva local, iniciá el servicio MariaDB y ejecutá con una cuenta que pueda crear bases y usuarios, reemplazando la contraseña de ejemplo:

```sql
CREATE DATABASE lavadero_dev CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'lavadero_dev'@'localhost' IDENTIFIED BY 'TU_CLAVE_PRIVADA';
GRANT ALL PRIVILEGES ON lavadero_dev.* TO 'lavadero_dev'@'localhost';
```

Los permisos quedan limitados a esa base e incluyen crear las tablas mediante migraciones. En alwaysdata creá base y usuario desde su panel, vinculalos con permisos sobre esa base y exigí SSL. El nombre de desarrollo debe terminar en **`_dev`** para que el arranque conjunto lo acepte.

### 3. Crear los archivos de configuración

En PowerShell, copiá los modelos **solo si todavía no existen** los archivos privados:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

En macOS/Linux usá `cp` en lugar de `Copy-Item`. Si ya existen, editalos para conservar su configuración. Git ignora `.env`; nunca subas estos archivos ni sus contraseñas.

Completá `backend/.env`:

| Variable                                     | Valor o finalidad                                                                                                                                           |
| -------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NODE_ENV`                                   | `development`.                                                                                                                                              |
| `DATABASE_URL`                               | `mysql://USUARIO:CLAVE@SERVIDOR:3306/NOMBRE_dev`; MariaDB utiliza el protocolo MySQL. Codificá los caracteres especiales de la contraseña con URL encoding. |
| `DATABASE_TLS`                               | `true` para alwaysdata y conexiones remotas; `false` únicamente para una base local sin TLS.                                                                |
| `DATABASE_CA_BASE64`                         | Vacío para certificados públicos de alwaysdata; completar solo si tu servidor exige una CA privada.                                                         |
| `DATABASE_POOL_SIZE`                         | `3` para el alojamiento gratuito.                                                                                                                           |
| `JWT_ACCESS_SECRET`                          | Clave aleatoria privada de al menos 32 caracteres, diferente por entorno.                                                                                   |
| `SEED_ADMIN_EMAIL`                           | Correo del administrador inicial de esta instalación.                                                                                                       |
| `SEED_ADMIN_PASSWORD`                        | Contraseña privada inicial de 12 a 72 bytes UTF-8; no existe contraseña predeterminada.                                                                     |
| `BUSINESS_TIME_ZONE`                         | `America/Argentina/Buenos_Aires`.                                                                                                                           |
| `BUSINESS_OPEN_TIME` / `BUSINESS_CLOSE_TIME` | `09:30` / `21:30`.                                                                                                                                          |
| `BUSINESS_OPEN_DAYS`                         | `1,2,3,4,5,6`, lunes a sábado.                                                                                                                              |
| `BUSINESS_CURRENCY` / `BUSINESS_CAPACITY`    | `ARS` / `1`.                                                                                                                                                |

Generá la clave JWT en tu computadora y pegá el resultado únicamente en el backend:

```powershell
node -e "console.log(require('node:crypto').randomBytes(48).toString('hex'))"
```

`backend/.env.example` explica el resto de las opciones. No es necesario completar las claves sociales o Mailtrap para probar el ingreso con correo y las reservas.

En `frontend/.env`, `EXPO_PUBLIC_API_URL` contiene la dirección de la **API**, sin agregar `/api/v1`. Para web local: `http://127.0.0.1:3000`; para la API publicada: `https://lavadero-api-48m4.onrender.com`. El arranque conjunto utiliza automáticamente la URL local. `EXPO_PUBLIC_EAS_PROJECT_ID` vincula compilaciones a tu proyecto Expo; no hace falta para abrir la web local. Las variables `EXPO_PUBLIC_*` son públicas: nunca incluyas claves SQL, JWT, OAuth privadas ni Mailtrap.

### 4. Crear tablas y cargar los datos iniciales

Con MariaDB disponible y el backend configurado:

```powershell
npm run db:migrate
npm --prefix backend run db:seed
```

Las migraciones de `backend/database/migrations` se aplican en orden y se registran para no repetirlas. No importes una tabla suelta ni modifiques una migración ya aplicada. El seed crea catálogos, horarios y el administrador indicado en `SEED_ADMIN_*` sin reemplazar los registros existentes. Ejecutá estos comandos contra tu base de desarrollo; antes de cambiar un esquema con datos reales, conservá un respaldo privado.

Los precios se almacenan en centavos y se muestran como pesos argentinos. Los instantes se guardan en **UTC** y la app y las tablas del gestor los muestran en **Argentina (UTC−3)**. No restes horas manualmente a las reservas: ver [explicación del horario](docs/horarios-base-de-datos.md).

### 5. Ejecutar y entrar

```powershell
npm run dev
```

Abrí [http://localhost:8081](http://localhost:8081); la API queda en `http://127.0.0.1:3000`. Ctrl+C detiene ambas partes. Ingresá con el administrador que creaste mediante el seed; desde **Usuarios** podés agregar empleados y clientes. El cliente también puede registrarse desde la pantalla de acceso.

Para iniciar cada aplicación por separado, en dos terminales:

```powershell
# Terminal 1
npm --prefix backend run dev
# Terminal 2
npm --prefix frontend run web -- --localhost --port 8081
```

En ese caso configurá en el backend `PUBLIC_API_URL=http://127.0.0.1:3000` y `CORS_ORIGINS=http://localhost:8081,http://127.0.0.1:8081`, y en el frontend la URL de esa API. El arranque conjunto configura estos valores automáticamente y evita heredar las claves sociales de producción.

### 6. Teléfono, acceso social y recuperación

Para Expo Go en iPhone/Android, configurá el frontend con una **API HTTPS accesible desde el teléfono** y ejecutá `npm --prefix frontend start`. Escaneá el QR con Expo Go. `127.0.0.1` en el teléfono apunta al teléfono, no a tu PC. Si apuntás a la API publicada, tus operaciones se guardan en producción; para practicar usá una API de desarrollo con su base escolar. La web y un APK comparten datos cuando utilizan la misma API.

Google, Discord y GitHub requieren las aplicaciones configuradas en cada proveedor y sus pares `*_CLIENT_ID` / `*_CLIENT_SECRET` solo en el backend. Configurá `PUBLIC_API_URL`, los retornos exactos en `OAUTH_REDIRECT_URIS` y el callback de cada proveedor: `https://TU-API/api/v1/auth/oauth/PROVEEDOR/callback`. La versión publicada ya tiene sus proveedores; no copies sus claves a otra instalación.

La recuperación utiliza `MAILTRAP_API_TOKEN`, `MAILTRAP_INBOX_ID` y `PASSWORD_RESET_URL`, privados del backend. **Mailtrap Sandbox captura los mensajes en su bandeja de pruebas; no entrega correos a casillas reales.** Sin estas variables no podés comprobar el envío de recuperación. Ver [seguridad y recuperación](backend/docs/security-recovery.md).

### 7. Resolver problemas habituales

| Problema                            | Qué revisar                                                                                                              |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| No instala o no arranca             | `node --version`, dependencias instaladas y terminal dentro de `main`.                                                   |
| Puerto ocupado                      | Cerrá la ejecución anterior o elegí otros puertos con `LAVADERO_API_PORT` / `LAVADERO_WEB_PORT`.                         |
| Base inaccesible / acceso denegado  | Usuario, permisos, base, contraseña codificada en la URL y TLS; no desactives la verificación del certificado remoto.    |
| Faltan tablas                       | Ejecutá migraciones antes del seed y del arranque.                                                                       |
| No ingresa el administrador inicial | Revisá `SEED_ADMIN_*` y ejecutá el seed en esa base; no cambia la contraseña de un usuario ya existente.                 |
| La web no conecta                   | URL de la API, respuesta de `/ready` y origen exacto autorizado en CORS.                                                 |
| No aparecen datos en el gestor      | Producción y escuela son bases diferentes; verificá cuál utiliza la API.                                                 |
| Fechas adelantadas en SQL           | Los valores crudos son UTC. Consultá la visualización argentina o `CONVERT_TZ`, sin modificar el turno para compensarlo. |

## Verificar y compilar

```powershell
npm run check
npm run build
```

`check` ejecuta tipos, lint, pruebas y auditoría de modularidad de ambas aplicaciones. `build` compila la API y exporta la web con sus protecciones de navegador. Para probar localmente las funciones usá `npm run dev`; la exportación de producción se publica en Render, con su origen HTTPS autorizado.
La configuración pública de la exportación está en `frontend/.env`: copiá `frontend/.env.example` si falta. Nunca poner claves SQL, OAuth privadas o de Mailtrap en el frontend.

`npm run export:android` exporta el bundle móvil. No construye ni instala un APK.
Para Expo Go, ejecutá `npm start` dentro de `frontend/` con `EXPO_PUBLIC_API_URL` apuntando a la API HTTPS publicada. El backend HTTP local de `npm run dev` está limitado a esta computadora.

## Desarrollo y página publicada

| Entorno          | Frontend                               | API / base                                                     |
| ---------------- | -------------------------------------- | -------------------------------------------------------------- |
| Desarrollo local | http://localhost:8081                  | http://127.0.0.1:3000 / base escolar `_dev`                    |
| Web publicada    | https://lavadero-app-2558.onrender.com | https://lavadero-api-48m4.onrender.com / `nehuenlavadero_prod` |

El ingreso con correo funciona en desarrollo local. Google, Discord y GitHub necesitan sus retornos HTTPS autorizados y se comprueban en la versión publicada; el arranque local los deshabilita para evitar mezclar estados de autenticación con producción. Mailtrap requiere sus variables privadas en el backend del entorno correspondiente; el sitio publicado usa la bandeja Sandbox, sin entrega a casillas reales.

Cada aplicación conserva sus dependencias y su `package-lock.json`: no se mezclan paquetes móviles con los del servidor.
La API no importa código del frontend y la interfaz se comunica con la API mediante HTTP.

## Render

Los dos servicios toman la rama `main` del repositorio único. La raíz del servicio API es `backend`; la raíz del sitio estático es `frontend`. Los comandos se ejecutan dentro de su raíz, por lo que las rutas de compilación son relativas a cada carpeta.
`render.yaml` reúne esta configuración. Los secretos se completan en Render y se conservan en los servicios existentes, junto con las direcciones públicas y los datos publicados.

## APK Android actual

Lavadero **1.2.2**, código Android **10**, incluye todas las correcciones acumuladas de esta entrega. [Descargar desde Expo](https://expo.dev/accounts/elpepoestangod/projects/lavadero-app/builds/0bf0cc13-50e1-45dd-86ae-098a2a926e16) y [consultar instalación y verificaciones](frontend/docs/delivery.md). Para actualizar la instalación anterior, abrí el archivo en Android y elegí **Actualizar**; mantiene el paquete y certificado existentes. La web y el APK usan la misma API publicada.

## Versiones anteriores

[versionado/README.md](versionado/README.md) indexa los commits recuperados, incluidas las historias originales. Cada versión contiene únicamente `backend/src` y/o `frontend/src`; `actual` conserva las fuentes de esta entrega. Son copias para consulta: para ejecutar utilizá las carpetas activas o recuperá el commit completo con sus paquetes y migraciones.

Para regenerar las copias: `npm run versionado`, con un clon completo de Git, sin `--depth`. El script no ejecuta código histórico ni toca la base. Las revisiones antiguas no participan de la compilación ni de las verificaciones actuales. Las pruebas de integración requieren una base QA separada y nunca deben ejecutarse contra producción.

## Documentación

Para preparar la explicación del trabajo, abrir la [guía para el profesor](GUIA-PARA-EL-PROFESOR.md): ubica cada función en los archivos de backend y frontend con nombres en español.

Para usar la aplicación, abrir el [manual de usuario actualizado](MANUAL-DE-USUARIO.md): incluye los recorridos de Administración y Empleado, ejemplos, permisos, cobros y solución de dudas. No requiere conocer el código.

Empezar por la [guía común del código](docs/README.md), con [arquitectura](docs/architecture.md), [configuración](docs/configuration.md) y [mantenimiento/pruebas](docs/maintenance.md). Para regenerar mapas, índices y contratos de componentes: `npm run docs`. `npm run docs:check` detecta documentación generada desactualizada sin escribir archivos.

- [Backend y contrato](backend/README.md), [OpenAPI](backend/docs/openapi.json).
- [Frontend e interfaz](frontend/README.md).
- [Seguridad y recuperación](backend/docs/security-recovery.md).
- [Funcionamiento](backend/docs/functional-guide.md).
- [Gestores web de producción y escuela](tools/database-admin/USO.md) y [configuración de Adminer](tools/database-admin/README.md).

No subir `.env`, `node_modules`, bases exportadas ni archivos privados a GitHub. El ZIP público de esta estructura excluye esos archivos.
