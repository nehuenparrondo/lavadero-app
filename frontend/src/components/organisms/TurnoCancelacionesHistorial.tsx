import type { Appointment } from '../../types/entidades';
import { CancellationRecord } from '../molecules/CancelacionRegistro';
import { SectionHeader } from '../molecules/SeccionCabecera';

/** El servidor incluye este historial solamente al administrador.
 * @param props Turno cuyo historial no se borra al cambiar de fecha.
 * @returns Eventos completos en el detalle administrativo, o nada cuando no existen.
 */
export function AppointmentCancellationHistory({
  appointment: a,
}: {
  appointment: Appointment;
}) {
  if (!a.cancellationHistory?.length) return null;
  return (
    <>
      <SectionHeader title="Historial de cancelaciones" />
      {a.cancellationHistory.map((event) => (
        <CancellationRecord key={event.id} event={event} />
      ))}
    </>
  );
}
