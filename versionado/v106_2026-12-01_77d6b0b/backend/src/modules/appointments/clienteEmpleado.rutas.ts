import type { Router } from 'express';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { actor, endpoint, paramId } from '../../utils/http.js';
import { clearClientHome } from './inicioLimpiar.servicio.js';
import { finishPaidWash } from './finalizacionPagada.servicio.js';
import { washSchema } from './trabajo.esquema.js';

/** Monta limpieza visual privada y cierre cobrado con permisos distintos.
 * @param router Router de turnos con autenticación instalada.
 * @returns void.
 */
export function mountClientEmployeeRoutes(router: Router) {
  router.post(
    '/home-clear',
    requireRole('client'),
    endpoint((r) => clearClientHome(actor(r))),
  );
  router.post(
    '/:id/finish',
    requireRole('employee'),
    validate(washSchema),
    endpoint((r) =>
      finishPaidWash(actor(r), paramId(r), washSchema.parse(r.body).description),
    ),
  );
}
