import { repriceVehicleAppointments } from './recalculoTurnos.servicio.js';
import type { z } from 'zod';
import { AppError } from '../../errors/AplicacionError.js';
import { ConflictError } from '../../errors/ConflictoError.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import { NotFoundError } from '../../errors/NoEncontradoError.js';
import type { Actor } from '../../types/dominio.js';
import type { Executor } from '../../utils/baseDeDatos.js';
import { transaction } from '../../utils/transaccion.js';
import { readSettings } from '../settings/configuracion.repositorio.js';
import { getProfile } from '../users/usuarios.servicio.js';
import * as repository from './vehiculos.repositorio.js';
import type { vehiclePatchSchema, vehicleQuerySchema } from './vehiculos.esquema.js';
import { vehicleSchema } from './vehiculos.esquema.js';

/** Delimita el listado por identidad antes de consultar SQL.
 * @param current Cuenta autenticada; solo Administración puede filtrar otro titular.
 * @param query Búsqueda, paginación y titular opcional ya validados por Zod.
 * @returns Página de vehículos visibles; ownerId nunca amplía el alcance de un cliente.
 */
export function listVehicles(current: Actor, query: z.infer<typeof vehicleQuerySchema>) {
  const ownerId = current.role === 'admin' ? query.ownerId : current.id;
  return repository.listVehicles(ownerId, query.page, query.limit, query.search);
}

/** Accede solo a un vehículo propio o administrado; oculta recursos ajenos.
 * @param current - Identidad o entidad actual usada para conservar sus invariantes.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param executor - Ejecutor SQL; permite participar en la transacción del llamador.
 * @returns `Promise<repository.Vehicle>`.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function getVehicle(current: Actor, id: string, executor?: Executor) {
  const v = await repository.findVehicle(id, executor);
  if (!v || v.deletedAt || (current.role !== 'admin' && v.ownerId !== current.id))
    throw new NotFoundError();
  return v;
}
/** Verifica propietario y tipo activo antes de guardar. */
async function validateOwner(current: Actor, ownerId: string, typeId: string) {
  if (current.role !== 'admin' && ownerId !== current.id) throw new ForbiddenError();
  const owner = await getProfile(ownerId);
  if (owner.role !== 'client' || !owner.isActive)
    throw new AppError(400, 'INVALID_OWNER', 'El titular debe ser un cliente activo.');
  if (!(await repository.isVehicleTypeActive(typeId)))
    throw new AppError(400, 'INVALID_VEHICLE_TYPE', 'Seleccioná un tipo de vehículo activo.');
}
/** Crea vehículo y asigna al cliente autenticado, salvo gestión administrativa.
 * @param current - Identidad o entidad actual usada para conservar sus invariantes.
 * @param input - Entrada validada por el esquema del caso de uso.
 * @returns `Promise<repository.Vehicle>`.
 */
export async function createVehicle(current: Actor, input: z.infer<typeof vehicleSchema>) {
  const ownerId = input.ownerId ?? current.id;
  await validateOwner(current, ownerId, input.vehicleTypeId);
  const id = await repository.insertVehicle({ ...input, ownerId });
  return getVehicle(current, id);
}
/** Edita los campos permitidos y valida el resultado completo.
 * @param current - Identidad o entidad actual usada para conservar sus invariantes.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param input - Entrada validada por el esquema del caso de uso.
 * @returns `Promise<repository.Vehicle>`.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function editVehicle(
  current: Actor,
  id: string,
  input: z.infer<typeof vehiclePatchSchema>,
) {
  return transaction(async (connection) => {
    await readSettings(connection, true);
    const existing = await getVehicle(current, id, connection);
    const result = vehicleSchema.omit({ color: true }).parse({
      plate: existing.plate,
      brand: existing.brand,
      model: existing.model,
      vehicleTypeId: existing.vehicleTypeId,
      ownerId: existing.ownerId,
      ...Object.fromEntries(Object.entries(input).filter(([key]) => key !== 'color')),
    });
    const ownerId = result.ownerId ?? existing.ownerId;
    if (ownerId !== existing.ownerId) {
      throw new ConflictError(
        'El titular de un vehículo no se transfiere. Creá otro registro para el nuevo titular.',
      );
    }
    await validateOwner(current, ownerId, result.vehicleTypeId);
    if (result.vehicleTypeId !== existing.vehicleTypeId)
      await repriceVehicleAppointments(current, id, result.vehicleTypeId, connection);
    await repository.updateVehicle(
      id,
      { ...existing, ...result, color: input.color ?? existing.color, ownerId },
      connection,
    );
    return getVehicle(current, id, connection);
  });
}
/** Rechaza baja de vehículos con trabajos aún pendientes.
 * @param current - Identidad o entidad actual usada para conservar sus invariantes.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @returns `Promise<{ deleted: boolean; }>`.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function deleteVehicle(current: Actor, id: string) {
  return transaction(async (connection) => {
    await readSettings(connection, true);
    await getVehicle(current, id, connection);
    if (!(await repository.removeVehicle(id, connection)))
      throw new ConflictError(
        'Cancelá o finalizá los turnos del vehículo antes de eliminarlo.',
      );
    return { deleted: true };
  });
}
