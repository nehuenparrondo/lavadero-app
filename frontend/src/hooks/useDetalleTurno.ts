import { useState } from 'react';
import { canCancelAppointment } from '../utils/cancelacionPermitida';
import { appointmentCommands } from './turnoComandos';
import { useAppointmentFlags } from './useTurnoIndicadores';
import { useAppointmentMutation } from './useTurnoCambio';
import { useAppointmentPayment } from './useCobroTurno';
import { useAppointmentResources } from './useRecursosTurno';
import { useAuth } from './useAutenticacion';
/** Compone datos, selección y acciones del detalle de turno con ownership en la API.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @returns Detalle, permisos de controles, diálogos y comandos de estado/cobro; los errores de escritura no borran el turno.
 */
export function useAppointmentDetail(id: string) {
  const { user } = useAuth();
  const [receiptOpen, setReceiptOpen] = useState(false);
  const resources = useAppointmentResources(id, user, receiptOpen);
  const flags = useAppointmentFlags(resources.detail.data);
  const { action, mutate } = useAppointmentMutation(id, resources.refreshTurn);
  const pay = useAppointmentPayment(mutate, () => flags.setPaymentOpen(false));
  return {
    ...resources,
    ...flags,
    ...appointmentCommands(flags, mutate),
    action,
    user,
    pay,
    receiptOpen,
    setReceiptOpen,
    canCancel: canCancelAppointment(resources.detail.data, user?.role),
    mutate,
    canPay: user?.role === 'admin' || Boolean(user?.canRecordPayments),
  };
}
