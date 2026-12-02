import { View } from 'react-native';
import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { Button } from '../atoms/Boton';
import { AppointmentAssignment } from './AsignacionResponsable';
import { AppointmentPaymentAction } from './TurnoCobroAccion';
import { AppointmentStatusEditor } from './TurnoEstadoEditor';
import { EmployeeWorkAction } from './EmpleadoTrabajoAccion';
/** Acciones del rol visible; el servidor vuelve a validarlas con propiedad/asignación.
 * @param props - Propiedades tipadas: manager.
 * @returns Vista de AppointmentActions con el contrato de propiedades declarado.
 */
export function AppointmentActions({
  manager: m,
}: {
  manager: ReturnType<typeof useAppointmentDetail>;
}) {
  const appointment = m.detail.data;
  if (!appointment) return null;
  return (
    <View style={{ gap: 16 }}>
      {m.user?.role === 'admin' && appointment.canReassign && <AppointmentAssignment m={m} />}
      {m.user?.role === 'admin' && appointment.status === 'pending' && (
        <AppointmentStatusEditor m={m} />
      )}
      {m.user?.role === 'employee' &&
        appointment.canWork &&
        ['pending', 'confirmed'].includes(appointment.status) && <EmployeeWorkAction m={m} />}
      {m.canCancel && (
        <Button
          label="Cancelar turno"
          variant="danger"
          onPress={() => m.setCancelOpen(true)}
        />
      )}
      {m.canPay &&
        ['in_progress', 'awaiting_review', 'completed'].includes(appointment.status) && (
          <AppointmentPaymentAction m={m} />
        )}
      {m.user?.role !== 'employee' && appointment.status === 'completed' && (
        <Button label="Ver comprobante" onPress={() => m.setReceiptOpen(true)} />
      )}
    </View>
  );
}
