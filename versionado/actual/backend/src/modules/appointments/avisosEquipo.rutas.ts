import type { Router } from 'express';
import { requireRole } from '../../middlewares/exigirRol.js';
import { actor, endpoint, paramId } from '../../utils/http.js';
import { acknowledgeTeamNotice, teamNotices } from './avisosEquipo.servicio.js';

/** Monta los avisos antes de /:id para evitar interpretar el nombre como un turno.
 * @param router Router de turnos que ya exige autenticación.
 * @returns No retorna datos; registra listado y confirmación propios del equipo.
 */
export function mountTeamNoticeRoutes(router: Router) {
  router.get(
    '/team-notices',
    requireRole('employee', 'admin'),
    (_r, response, next) => {
      response.set('Cache-Control', 'no-store');
      next();
    },
    endpoint((r) => teamNotices(actor(r))),
  );
  router.post(
    '/team-notices/:id/read',
    requireRole('employee', 'admin'),
    endpoint((r) => acknowledgeTeamNotice(actor(r), paramId(r))),
  );
}
