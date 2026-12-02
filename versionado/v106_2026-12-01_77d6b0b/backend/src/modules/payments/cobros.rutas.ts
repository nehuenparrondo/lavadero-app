import { Router } from 'express';
import { authenticate } from '../../middlewares/autenticar.js';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { endpoint } from '../../utils/http.js';
import * as c from './cobros.controlador.js';
import { paymentSchema } from './cobros.esquema.js';
/** Rutas anidadas que conservan appointment id por mergeParams.
 * @returns `import("express-serve-static-core").Router`.
 */
export function createPaymentsRoutes() {
  const r = Router({ mergeParams: true });
  r.use(authenticate);
  r.get('/', requireRole('client', 'admin'), endpoint(c.list));
  r.post(
    '/',
    requireRole('employee', 'admin'),
    validate(paymentSchema),
    endpoint(c.create, 201),
  );
  return r;
}
