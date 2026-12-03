import { Router } from 'express';
import { authenticate } from '../../middlewares/autenticar.js';
import { requireOwnership } from '../../middlewares/exigirTitularidad.js';
import { requireRole } from '../../middlewares/exigirRol.js';
import { validate } from '../../middlewares/validar.js';
import { endpoint, paramId } from '../../utils/http.js';
import * as c from './vehiculos.controlador.js';
import { findVehicle } from './vehiculos.repositorio.js';
import { vehiclePatchSchema, vehicleSchema } from './vehiculos.esquema.js';
/** Vehículos: clientes propietarios y administración; empleados excluidos.
 * @returns `import("express-serve-static-core").Router`.
 */
export function createVehiclesRoutes() {
  const r = Router();
  r.use(authenticate, requireRole('client', 'admin'));
  r.get('/', endpoint(c.list));
  r.post('/', validate(vehicleSchema), endpoint(c.create, 201));
  r.use(
    '/:id',
    requireOwnership(async (req) => (await findVehicle(paramId(req)))?.ownerId),
  );
  r.get('/:id', endpoint(c.get));
  r.patch('/:id', validate(vehiclePatchSchema), endpoint(c.edit));
  r.delete('/:id', endpoint(c.remove));
  return r;
}
