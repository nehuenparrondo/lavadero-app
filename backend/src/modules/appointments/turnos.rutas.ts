import { Router } from 'express';
import type { RequestHandler } from 'express';
import { authenticate } from '../../middlewares/autenticar.js';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { endpoint } from '../../utils/http.js';
import * as c from './turnos.controlador.js';
import * as s from './turnos.esquema.js';
import { mountTeamNoticeRoutes } from './avisosEquipo.rutas.js';
import { mountWorkRoutes } from './trabajo.rutas.js';
import { mountCancellationRoutes } from './cancelacion.rutas.js';
import { mountWalkInRoutes } from './ingresoSinTurno.rutas.js';
import { mountClientEmployeeRoutes } from './clienteEmpleado.rutas.js';
import { mountRescheduleRoutes } from './reprogramacion.rutas.js';
/** La agenda autenticada siempre se consulta al servidor; ninguna respuesta se guarda en caché. */
const noAppointmentCache: RequestHandler = (_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
};
/** Turnos con controles adicionales de propiedad/asignación dentro de cada servicio.
 * @returns `import("express-serve-static-core").Router`.
 */
export function createAppointmentsRoutes() {
  const r = Router();
  r.use(authenticate, noAppointmentCache);
  r.get('/', endpoint(c.list));
  mountCancellationRoutes(r);
  mountTeamNoticeRoutes(r);
  mountWalkInRoutes(r);
  mountClientEmployeeRoutes(r);
  mountRescheduleRoutes(r);
  r.get('/:id', endpoint(c.get));
  mountAppointmentChanges(r);
  mountWorkRoutes(r);
  r.patch(
    '/:id/assignment',
    requireRole('admin'),
    validate(s.assignmentSchema),
    endpoint(c.assign),
  );
  r.post(
    '/:id/notes',
    requireRole('client', 'employee', 'admin'),
    validate(s.noteSchema),
    endpoint(c.note, 201),
  );
  r.get('/:id/receipt', requireRole('client', 'admin'), endpoint(c.receipt));
  return r;
}
/** Disponibilidad usa el mismo cálculo que la creación transaccional.
 * @returns `import("express-serve-static-core").Router`.
 */
export function createAvailabilityRoutes() {
  const r = Router();
  r.use(authenticate, requireRole('client', 'admin'));
  r.get(
    '/',
    (_request, response, next) => {
      response.set('Cache-Control', 'no-store');
      next();
    },
    endpoint(c.slots),
  );
  return r;
}

/** Monta las tres mutaciones principales sin mezclar reglas de negocio con rutas. */
function mountAppointmentChanges(r: ReturnType<typeof Router>) {
  r.post(
    '/',
    requireRole('client', 'admin'),
    validate(s.appointmentSchema),
    endpoint(c.create, 201),
  );
  r.patch(
    '/:id/status',
    requireRole('employee', 'admin'),
    validate(s.statusSchema),
    endpoint(c.status),
  );
  r.post(
    '/:id/cancel',
    requireRole('client', 'admin'),
    validate(s.cancelSchema),
    endpoint(c.cancel),
  );
}
