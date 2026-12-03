import type { Router } from 'express';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { actor, endpoint, paramId } from '../../utils/http.js';
import { paginationSchema } from '../../utils/paginacion.js';
import { cancellationHistory } from './cancelacionHistorial.servicio.js';
import { rescheduleDateSchema, rescheduleSchema } from './reprogramacion.esquema.js';
import { rescheduleAppointment, rescheduleSlots } from './reprogramacion.servicio.js';

/** Monta auditoría y reprogramación antes del detalle genérico /:id.
 * @param router Router que ya exige autenticación.
 * @returns Registra rutas con permisos específicos y validación de entradas.
 */
export function mountRescheduleRoutes(router: Router) {
  router.get(
    '/cancellation-history',
    requireRole('admin'),
    endpoint((r) => {
      const { page, limit } = paginationSchema.parse(r.query);
      return cancellationHistory(actor(r), page, limit);
    }),
  );
  router.get(
    '/:id/reschedule-slots',
    requireRole('employee', 'admin'),
    endpoint((r) =>
      rescheduleSlots(actor(r), paramId(r), rescheduleDateSchema.parse(r.query).date),
    ),
  );
  router.patch(
    '/:id/reschedule',
    requireRole('employee', 'admin'),
    validate(rescheduleSchema),
    endpoint((r) =>
      rescheduleAppointment(actor(r), paramId(r), rescheduleSchema.parse(r.body)),
    ),
  );
}
