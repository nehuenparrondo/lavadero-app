import { Router } from 'express';
import {
  createAppointmentsRoutes,
  createAvailabilityRoutes,
} from './modules/appointments/turnos.rutas.js';
import { createAuthRoutes } from './modules/auth/autenticacion.rutas.js';
import { createAttendanceRoutes } from './modules/attendance/asistencia.rutas.js';
import { createMessageRoutes } from './modules/customerMessages/mensajes.rutas.js';
import { createOAuthRoutes } from './modules/auth/oauth.rutas.js';
import { createPaymentsRoutes } from './modules/payments/cobros.rutas.js';
import { createReportsRoutes } from './modules/reports/informes.rutas.js';
import { createServicesRoutes } from './modules/services/servicios.rutas.js';
import {
  createBusinessRoutes,
  createSettingsRoutes,
} from './modules/settings/configuracion.rutas.js';
import { createUsersRoutes } from './modules/users/usuarios.rutas.js';
import { createVehiclesRoutes } from './modules/vehicles/vehiculos.rutas.js';
import { createVehicleTypesRoutes } from './modules/vehicleTypes/vehiculoTipos.rutas.js';

/** Compone módulos autónomos bajo /api/v1 sin lógica de negocio.
 * @returns `import("express-serve-static-core").Router`.
 */
export function createApiRoutes() {
  const r = Router();
  r.use('/auth', createOAuthRoutes());
  r.use('/auth', createAuthRoutes());
  r.use('/users', createUsersRoutes());
  r.use('/vehicles', createVehiclesRoutes());
  r.use('/vehicle-types', createVehicleTypesRoutes());
  r.use('/services', createServicesRoutes());
  r.use('/settings', createSettingsRoutes());
  r.use('/business', createBusinessRoutes());
  r.use('/availability', createAvailabilityRoutes());
  r.use('/appointments/:id/payments', createPaymentsRoutes());
  r.use('/appointments', createAppointmentsRoutes());
  r.use('/reports', createReportsRoutes());
  r.use('/attendance', createAttendanceRoutes());
  r.use('/customer-messages', createMessageRoutes());
  return r;
}
