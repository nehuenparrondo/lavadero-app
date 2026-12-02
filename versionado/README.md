# Versiones del código fuente

Se recuperan **108 commits** alcanzables desde Git, incluidas las historias originales de backend y frontend. Hay **106 versiones con src**. El orden sigue el grafo histórico; las revisiones iniciales sin código figuran al final.

Cada versión contiene únicamente `backend/src` y/o `frontend/src` tal como estaban en ese commit, sin dependencias, configuración privada ni datos. No se agregan versiones que no existan en Git. Los nombres antiguos se conservan para que el historial sea fiel.

[actual](actual/) conserva los src de esta entrega. Las copias sirven para consultar y comparar: para ejecutar usá las carpetas activas `main/backend` y `main/frontend` y el README principal. Un src aislado no tiene las dependencias ni migraciones de su revisión.

Para regenerar desde la raíz: `npm run versionado` (Node y Git, clon completo sin --depth). El script solo lee Git y copia fuentes; no ejecuta código histórico ni toca la base. Las verificaciones y Render usan únicamente las carpetas activas. Cada nuevo commit aparecerá en el índice la próxima vez que se ejecute; el commit que incorpora este archivo todavía no existe al generarlo.

| Versión / commit                                    | Archivos src | Cambio registrado                                                                          |
| --------------------------------------------------- | -----------: | ------------------------------------------------------------------------------------------ |
| [v002_2026-10-29_c82cc34](v002_2026-10-29_c82cc34/) |           34 | feat: create independently runnable stage one foundation                                   |
| [v003_2026-10-29_b54eae0](v003_2026-10-29_b54eae0/) |           34 | feat: integrate verified stage one foundation                                              |
| [v004_2026-10-29_1e6f9b0](v004_2026-10-29_1e6f9b0/) |          139 | feat: complete role based Expo application                                                 |
| [v005_2026-10-29_f3cc90f](v005_2026-10-29_f3cc90f/) |          139 | feat: release car wash mobile app                                                          |
| [v006_2026-10-29_30797e0](v006_2026-10-29_30797e0/) |          139 | fix: show operational details and accurate day labels                                      |
| [v007_2026-10-29_2e65756](v007_2026-10-29_2e65756/) |          139 | fix: integrate reviewed app and release guides                                             |
| [v008_2026-10-29_030d53f](v008_2026-10-29_030d53f/) |          143 | fix: validate OAuth state and support web redirect login                                   |
| [v009_2026-10-29_e7de4db](v009_2026-10-29_e7de4db/) |          143 | fix: complete secure OAuth return flow                                                     |
| [v010_2026-11-01_733997e](v010_2026-11-01_733997e/) |          143 | docs: complete production delivery and user manual                                         |
| [v011_2026-11-01_87351f6](v011_2026-11-01_87351f6/) |          143 | merge: final production delivery                                                           |
| [v012_2026-11-01_759cfec](v012_2026-11-01_759cfec/) |          236 | refactor: enforce atomic modules and complete requirement documentation                    |
| [v013_2026-11-01_c4f3bb9](v013_2026-11-01_c4f3bb9/) |          236 | merge: complete requirement review and atomic architecture                                 |
| [v014_2026-11-01_83f22d2](v014_2026-11-01_83f22d2/) |          236 | docs: record verified APK and complete component usage catalog                             |
| [v015_2026-11-01_3cdb794](v015_2026-11-01_3cdb794/) |          236 | merge: verified requirement evidence and release metadata                                  |
| [v016_2026-11-01_cc74162](v016_2026-11-01_cc74162/) |          236 | chore: keep text formatting consistent across operating systems                            |
| [v017_2026-11-01_6ba9b31](v017_2026-11-01_6ba9b31/) |          236 | merge: portable repository text formatting                                                 |
| [v018_2026-11-01_c81d11b](v018_2026-11-01_c81d11b/) |          282 | feat: professional role experiences and documented modules                                 |
| [v019_2026-11-01_cf6acb5](v019_2026-11-01_cf6acb5/) |          282 | fix: align Expo patches and record redesign verification                                   |
| [v020_2026-11-01_781ddb9](v020_2026-11-01_781ddb9/) |          282 | docs: finalize professional release with signed APK evidence                               |
| [v021_2026-11-02_f1e461e](v021_2026-11-02_f1e461e/) |          305 | fix: reliable sign-in and current booking availability with guided vehicle registration    |
| [v022_2026-11-02_9f4f965](v022_2026-11-02_9f4f965/) |          307 | fix: preserve authorized deep links while restoring a session                              |
| [v023_2026-11-02_2d32113](v023_2026-11-02_2d32113/) |          307 | fix: refresh related role selectors and document verified release                          |
| [v024_2026-11-02_2c7af52](v024_2026-11-02_2c7af52/) |          307 | fix: hide payment entry when the appointment has no outstanding balance                    |
| [v025_2026-11-02_3080160](v025_2026-11-02_3080160/) |          307 | docs: finalize verified 1.1.1 release and signed Android artifact                          |
| [v026_2026-11-02_5965184](v026_2026-11-02_5965184/) |          323 | fix: add universal floating controls, profile links and shared agenda refresh              |
| [v027_2026-11-02_bae3a87](v027_2026-11-02_bae3a87/) |          323 | fix: preserve floating controls while details load and fit mobile profile names            |
| [v028_2026-11-02_abf679f](v028_2026-11-02_abf679f/) |          323 | fix: restore the correct role profile after a browser reload                               |
| [v029_2026-11-02_12a95a9](v029_2026-11-02_12a95a9/) |          323 | docs: finalize verified 1.2.0 delivery and shared-team workflow                            |
| [v030_2026-11-03_2a15b1f](v030_2026-11-03_2a15b1f/) |          323 | Explain switching Discord accounts during sign-in                                          |
| [v031_2026-11-03_38a9b6c](v031_2026-11-03_38a9b6c/) |          323 | Document current rates and wash completion hours                                           |
| [v032_2026-11-06_9b09532](v032_2026-11-06_9b09532/) |          338 | Add booking details, wash review and staff attendance screens                              |
| [v033_2026-11-09_3e5f914](v033_2026-11-09_3e5f914/) |          338 | Refresh booking availability while the form is open                                        |
| [v034_2026-11-09_64aebaf](v034_2026-11-09_64aebaf/) |          340 | Collect vehicle details after booking and edit type prices                                 |
| [v035_2026-11-10_5927883](v035_2026-11-10_5927883/) |          357 | Simplify role workspaces and keep appointments current automatically                       |
| [v036_2026-11-12_b722eb8](v036_2026-11-12_b722eb8/) |          357 | docs: publish current booking and administration manual                                    |
| [v037_2026-11-12_fedaef5](v037_2026-11-12_fedaef5/) |          357 | docs: identify primary web address for the current delivery                                |
| [v038_2026-11-12_eb175b4](v038_2026-11-12_eb175b4/) |          367 | Polish shared controls and show cancellation notices on client home                        |
| [v039_2026-11-15_6bf6be4](v039_2026-11-15_6bf6be4/) |          375 | Refine admin intake, account management and weekly charts                                  |
| [v040_2026-11-15_ff89245](v040_2026-11-15_ff89245/) |          375 | Update operating guides for the revised admin panel                                        |
| [v041_2026-11-15_1ae4e57](v041_2026-11-15_1ae4e57/) |          379 | Improve client booking calendar and employee daily workflow                                |
| [v042_2026-11-15_a940d6a](v042_2026-11-15_a940d6a/) |          393 | Refine dark theme and profiles with secure Mailtrap recovery screens                       |
| [v043_2026-11-20_cfc26a2](v043_2026-11-20_cfc26a2/) |          572 | Unify frontend and backend under main with shared development commands                     |
| [v045_2026-10-29_71245f8](v045_2026-10-29_71245f8/) |           31 | feat: create independently runnable stage one foundation                                   |
| [v046_2026-10-29_a53224d](v046_2026-10-29_a53224d/) |           31 | feat: integrate verified stage one foundation                                              |
| [v047_2026-10-29_0b827e5](v047_2026-10-29_0b827e5/) |          111 | feat: implement secure car wash management API                                             |
| [v048_2026-10-29_31f15de](v048_2026-10-29_31f15de/) |          111 | feat: release complete car wash API                                                        |
| [v049_2026-10-29_bae370e](v049_2026-10-29_bae370e/) |          112 | fix: expose service details in agenda and finalize API guides                              |
| [v050_2026-10-29_247220e](v050_2026-10-29_247220e/) |          112 | fix: integrate reviewed API and documentation                                              |
| [v051_2026-10-29_d6ea675](v051_2026-10-29_d6ea675/) |          113 | fix: publish privacy notice for production OAuth                                           |
| [v052_2026-10-29_b41a4f2](v052_2026-10-29_b41a4f2/) |          113 | fix: complete public identity information                                                  |
| [v053_2026-11-01_a27fb67](v053_2026-11-01_a27fb67/) |          113 | fix: protect local accounts and finish production delivery                                 |
| [v054_2026-11-01_5711779](v054_2026-11-01_5711779/) |          113 | merge: final production delivery                                                           |
| [v055_2026-11-01_c8a2bb2](v055_2026-11-01_c8a2bb2/) |          128 | feat: complete requirements audit and secure social account linking                        |
| [v056_2026-11-01_e4ad28b](v056_2026-11-01_e4ad28b/) |          128 | merge: reviewed requirements and protected social linking                                  |
| [v057_2026-11-01_a659a60](v057_2026-11-01_a659a60/) |          128 | fix: preserve migration integrity across Windows and Linux                                 |
| [v058_2026-11-01_10ce2c1](v058_2026-11-01_10ce2c1/) |          128 | merge: verified requirement evidence and release metadata                                  |
| [v059_2026-11-01_1a241e5](v059_2026-11-01_1a241e5/) |          128 | chore: keep text formatting consistent across operating systems                            |
| [v060_2026-11-01_22405dd](v060_2026-11-01_22405dd/) |          128 | merge: portable repository text formatting                                                 |
| [v061_2026-11-01_83abb5a](v061_2026-11-01_83abb5a/) |          129 | docs: explain code contracts and maintenance invariants                                    |
| [v062_2026-11-01_b6b57ba](v062_2026-11-01_b6b57ba/) |          129 | docs: record redesign scope and precise report dates                                       |
| [v063_2026-11-01_9d88326](v063_2026-11-01_9d88326/) |          129 | docs: reference updated professional app delivery                                          |
| [v064_2026-11-02_e7e07fe](v064_2026-11-02_e7e07fe/) |          131 | fix: prepare social login without cold-start redirects and clarify availability            |
| [v065_2026-11-02_7cbf60e](v065_2026-11-02_7cbf60e/) |          131 | docs: record functional fixes and renewed acceptance evidence                              |
| [v066_2026-11-02_a59b818](v066_2026-11-02_a59b818/) |          131 | docs: explain readiness and record real idle-start sign-in                                 |
| [v067_2026-11-02_9a2c938](v067_2026-11-02_9a2c938/) |          131 | docs: finalize verified 1.1.1 release and signed Android artifact                          |
| [v068_2026-11-02_a215ff1](v068_2026-11-02_a215ff1/) |          132 | fix: share bookings with the whole team and confirm automatically                          |
| [v069_2026-11-02_6b5ad79](v069_2026-11-02_6b5ad79/) |          132 | test: cover management, settings, reports and partial payments                             |
| [v070_2026-11-02_7c8f326](v070_2026-11-02_7c8f326/) |          132 | docs: align API contracts, guides and verified 1.2.0 delivery                              |
| [v071_2026-11-03_57e02b7](v071_2026-11-03_57e02b7/) |          132 | Update wash prices, enforce completion hours, and prompt for social accounts               |
| [v072_2026-11-03_b342136](v072_2026-11-03_b342136/) |          132 | Document completion hours in API contracts                                                 |
| [v073_2026-11-06_a1c44fc](v073_2026-11-06_a1c44fc/) |          147 | Add wash verification, customer messages and attendance                                    |
| [v074_2026-11-09_aafd02c](v074_2026-11-09_aafd02c/) |          147 | Enforce a unique booking start and fresh availability                                      |
| [v075_2026-11-09_e6406ea](v075_2026-11-09_e6406ea/) |          150 | Confirm appointments before vehicle registration                                           |
| [v076_2026-11-10_fbd8e8b](v076_2026-11-10_fbd8e8b/) |          151 | Use Spanish database tables and surface new wash requests                                  |
| [v077_2026-11-11_767c55d](v077_2026-11-11_767c55d/) |          151 | Document MariaDB cutover and retire temporary table aliases                                |
| [v078_2026-11-12_e8149dc](v078_2026-11-12_e8149dc/) |          151 | docs: align deployment and school guides with live MariaDB                                 |
| [v079_2026-11-12_28546e1](v079_2026-11-12_28546e1/) |          151 | docs: record secondary host connectivity limitation                                        |
| [v080_2026-11-12_a997a73](v080_2026-11-12_a997a73/) |          154 | Persist cancellation notices and expose appointment reasons to clients                     |
| [v081_2026-11-15_4bd101f](v081_2026-11-15_4bd101f/) |          161 | Add walk-in arrivals and enforce admin business rules                                      |
| [v082_2026-11-15_4b989e5](v082_2026-11-15_4b989e5/) |          161 | Update operating guides for the revised admin panel                                        |
| [v083_2026-11-15_d15fdfb](v083_2026-11-15_d15fdfb/) |          161 | Format the updated operating guides                                                        |
| [v084_2026-11-15_9b14f52](v084_2026-11-15_9b14f52/) |          165 | Support daily agendas, client home cleanup and paid wash completion                        |
| [v085_2026-11-15_c6b09c8](v085_2026-11-15_c6b09c8/) |          178 | Secure password recovery with Mailtrap Sandbox and retire legacy social access             |
| [v086_2026-11-20_c99a2f1](v086_2026-11-20_c99a2f1/) |          572 | Preserve backend history in unified Lavadero repository                                    |
| [v087_2026-11-20_43ff1a6](v087_2026-11-20_43ff1a6/) |          572 | Use local development server for interactive preview and keep production origin restricted |
| [v088_2026-11-20_ab92f96](v088_2026-11-20_ab92f96/) |          572 | Align installation and hosting guides with the unified project                             |
| [v089_2026-11-20_c0fa0e4](v089_2026-11-20_c0fa0e4/) |          573 | Document application contracts and enforce shared architecture and documentation checks    |
| [v090_2026-11-20_c0f8565](v090_2026-11-20_c0f8565/) |          573 | Keep generated documentation identical on Windows and Linux                                |
| [v091_2026-11-25_ab66365](v091_2026-11-25_ab66365/) |          585 | Restore Discord and GitHub sign-in with persistent sessions                                |
| [v092_2026-11-25_2ac4027](v092_2026-11-25_2ac4027/) |          587 | Simplify profiles and confirm sign-out from the header                                     |
| [v093_2026-11-25_366ab7c](v093_2026-11-25_366ab7c/) |          587 | Highlight profile sign-out with the danger button style                                    |
| [v094_2026-11-25_f2b0ad8](v094_2026-11-25_f2b0ad8/) |          587 | Document and configure the secure school database web manager                              |
| [v095_2026-11-26_bc759bc](v095_2026-11-26_bc759bc/) |          587 | Separate production and school database manager profiles                                   |
| [v096_2026-11-26_a5bf0a9](v096_2026-11-26_a5bf0a9/) |          593 | Save the chosen booking time before confirming the reservation                             |
| [v097_2026-11-26_349559c](v097_2026-11-26_349559c/) |          593 | Keep empty error text out of native notice containers                                      |
| [v098_2026-11-27_bce5f24](v098_2026-11-27_bce5f24/) |          593 | Let clients complete their reserved vehicles without admin entry                           |
| [v099_2026-11-27_bf8a4a9](v099_2026-11-27_bf8a4a9/) |          593 | Extend business hours to 21:30 with booking and work boundary coverage                     |
| [v100_2026-11-27_0be8f67](v100_2026-11-27_0be8f67/) |          593 | fix: sincronizar tarifas, guardar responsables y filtrar pendientes desde hoy              |
| [v101_2026-11-27_684c9af](v101_2026-11-27_684c9af/) |          593 | fix: normalizar documentación entre Windows y Linux y limpiar filtros                      |
| [v102_2026-11-27_1f35f52](v102_2026-11-27_1f35f52/) |          593 | docs: unificar manual vigente y precisar contratos de backend y frontend                   |
| [v103_2026-11-29_5ac9236](v103_2026-11-29_5ac9236/) |          593 | refactor: traducir archivos propios al español y agregar guía para el profesor             |
| [v104_2026-12-01_fac75c4](v104_2026-12-01_fac75c4/) |          602 | Corrige acceso móvil, contacto y tarifas al editar vehículos                               |
| [v105_2026-12-01_b6ecbbf](v105_2026-12-01_b6ecbbf/) |          606 | Mantiene visible el campo enfocado con el teclado de iPhone                                |
| [v106_2026-12-01_77d6b0b](v106_2026-12-01_77d6b0b/) |          607 | Evita cerrar el teclado al desplazar el acceso web                                         |
| [v107_2026-12-01_f198ba2](v107_2026-12-01_f198ba2/) |          612 | Agrega eliminación de categorías y edición de precios en contexto                          |
| [v108_2026-12-01_83cd199](v108_2026-12-01_83cd199/) |          612 | Actualiza el índice de pruebas del catálogo                                                |

## Revisiones iniciales sin src

- `9a44c62` · 2026-10-29 · docs: define stage one architecture and delivery plan
- `57c0717` · 2026-10-29 · docs: define stage one architecture and delivery plan
