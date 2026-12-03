import { Router } from 'express';
import { recoveryLimiter } from './recuperacion.limitador.js';
import { recoveryConfigured } from '../../config/recuperacion.js';
import { validate } from '../../middlewares/validar.js';
import { endpoint } from '../../utils/http.js';
import { forgotPasswordSchema, resetPasswordSchema } from './recuperacion.esquema.js';
import { requestRecovery, resetPassword } from './recuperacion.servicio.js';
/** Recuperación pública con límites por IP y correo y respuestas no almacenables.
 * @returns Router sin credenciales ni datos de la cola expuestos.
 */
export function createRecoveryRoutes() {
  const router = Router();
  router.use((_request, response, next) => {
    response.set('Cache-Control', 'no-store');
    next();
  });
  router.get(
    '/password-recovery',
    endpoint(async () => ({ enabled: recoveryConfigured(), delivery: 'sandbox' })),
  );
  router.post(
    '/forgot-password',
    recoveryLimiter,
    validate(forgotPasswordSchema),
    endpoint((request) => requestRecovery(request.body.email), 202),
  );
  router.post(
    '/reset-password',
    recoveryLimiter,
    validate(resetPasswordSchema),
    endpoint((request) => resetPassword(request.body)),
  );
  return router;
}
