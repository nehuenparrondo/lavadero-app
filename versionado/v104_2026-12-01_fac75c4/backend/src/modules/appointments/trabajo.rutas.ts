import type { Router } from 'express';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { actor, endpoint, paramId } from '../../utils/http.js';
import { saveVehicleDetail } from './vehiculoDetalle.servicio.js';
import { attachVehicle } from './vincularVehiculo.servicio.js';
import { reviewWash, sendWashForReview } from './lavado.servicio.js';
import {
  attachVehicleSchema,
  reviewSchema,
  vehicleDetailSchema,
  washSchema,
} from './trabajo.esquema.js';

/** Cambios del auto, envío del responsable y decisión exclusiva de Administración.
 * @param router - Router de turnos, con autenticación ya instalada.
 * @returns Registra rutas en el router recibido.
 */
export function mountWorkRoutes(router: Router) {
  router.put(
    '/:id/vehicle',
    requireRole('client'),
    validate(attachVehicleSchema),
    endpoint((r) => attachVehicle(actor(r), paramId(r), r.body)),
  );
  router.patch(
    '/:id/vehicle-detail',
    requireRole('client'),
    validate(vehicleDetailSchema),
    endpoint((r) => saveVehicleDetail(actor(r), paramId(r), r.body.description)),
  );
  router.post(
    '/:id/wash-submission',
    requireRole('employee'),
    validate(washSchema),
    endpoint((r) => sendWashForReview(actor(r), paramId(r), r.body.description), 201),
  );
  router.patch(
    '/:id/wash-review',
    requireRole('admin'),
    validate(reviewSchema),
    endpoint((r) => reviewWash(actor(r), paramId(r), r.body)),
  );
}
