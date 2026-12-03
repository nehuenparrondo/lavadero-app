import { writeResource } from '../api/services/recursoServicio';
import type { Appointment, Vehicle } from '../types/entidades';
import { useAction } from './useAccion';
import { useOptions } from './useOpciones';
import {
  compatibleReservationVehicles,
  assertReservationVehicle,
} from '../utils/vehiculoReserva';
import { useRefreshOnReturn } from './useActualizarAlRegresar';

/** Carga los vehículos del titular y confirma el vínculo sin volver a reservar el horario.
 * @param appointment Turno confirmado cuyo tipo quedó registrado al reservar.
 * @param refresh Actualiza el detalle con la patente asignada.
 * @returns Vehículos propios compatibles y comandos del cliente para vincular o registrar.
 */
export function useAppointmentVehicle(appointment: Appointment, refresh: () => Promise<void>) {
  const options = useOptions<Vehicle>('/vehicles', {}, Boolean(appointment.vehicleTypeId));
  useRefreshOnReturn(options.refresh, options.loading, 15_000, options.revalidate);
  const action = useAction();
  const attach = async (body: { vehicleId: string } | { vehicle: Record<string, string> }) => {
    const result = await action.run(() => {
      assertReservationVehicle(options.items, appointment.vehicleTypeId, body);
      return writeResource('put', `/appointments/${appointment.id}/vehicle`, body);
    }, 'Vehículo vinculado.');
    if (result) await refresh();
    else await options.refresh();
  };
  return {
    action,
    options,
    compatible: compatibleReservationVehicles(options.items, appointment.vehicleTypeId),
    attach,
  };
}
