import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { AppointmentCancellationDialog } from './TurnoCancelacionDialogo';
import { AppointmentPaymentDialog } from './TurnoCobroDialogo';
import { AppointmentReceiptDialog } from './TurnoComprobanteDialogo';
import { AppointmentRescheduleDialog } from './TurnoReprogramacionDialogo';
/** Confirmaciones, cobro y comprobante histórico sin exponer datos de otros turnos.
 * @param props - Propiedades tipadas: manager.
 * @returns Vista de AppointmentDialogs con el contrato de propiedades declarado.
 */
export function AppointmentDialogs({
  manager: m,
}: {
  manager: ReturnType<typeof useAppointmentDetail>;
}) {
  return (
    <>
      <AppointmentRescheduleDialog m={m} />
      <AppointmentCancellationDialog m={m} />
      <AppointmentPaymentDialog m={m} />
      <AppointmentReceiptDialog m={m} />
    </>
  );
}
