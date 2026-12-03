import { cancellationUnavailableMessage } from '../../utils/cancelacionPermitida';
import { useRequestedCancellation } from '../../hooks/useAbrirCancelacion';
import { useLocalSearchParams } from 'expo-router';
import { LoadingState } from '../../components/molecules/CargaEstado';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { AppointmentActions } from '../../components/organisms/TurnoAcciones';
import { AppointmentDialogs } from '../../components/organisms/TurnoDialogos';
import { AppointmentInformation } from '../../components/organisms/TurnoInformacion';
import { AppointmentNotes } from '../../components/organisms/TurnoObservaciones';
import { AppointmentPayments } from '../../components/organisms/TurnoCobros';
import { AppointmentVehicleDetail } from '../../components/organisms/TurnoVehiculoDetalle';
import { AppointmentVehicleAttachment } from '../../components/organisms/TurnoVehiculoVinculacion';
import { AppointmentWashReport } from '../../components/organisms/TurnoLavadoInforme';
import { Screen } from '../../components/organisms/Pantalla';
import { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { appointmentDate } from '../../utils/formato';
import { AppointmentCancellation } from '../../components/molecules/TurnoCancelacion';
import { AppointmentCancellationHistory } from '../../components/organisms/TurnoCancelacionesHistorial';
/** Detalle de reserva con controles del rol, notas y comprobante histórico.
 * @returns Vista de AppointmentDetailScreen con el contrato de propiedades declarado.
 */
export function AppointmentDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const m = useAppointmentDetail(typeof id === 'string' ? id : '');
  const a = m.detail.data;
  const requestedCancel = useRequestedCancellation(m);
  return (
    <Screen
      refreshing={m.detail.loading || m.action.busy}
      onRefresh={m.refresh}
      refreshInterval={m.cancelOpen || m.rescheduleOpen || m.paymentOpen ? 0 : 5000}
      onRevalidate={m.detail.revalidate}
    >
      {!a && m.detail.loading && <LoadingState />}
      <Notice
        error={m.detail.error || m.payments.error || m.optionsError || m.action.error}
        message={m.action.message}
        onRetry={m.refresh}
      />
      {a && requestedCancel && !m.canCancel && (
        <Notice message={cancellationUnavailableMessage(a.status)} />
      )}
      {a && <AppointmentContent m={m} />}
    </Screen>
  );
}

/** Agrupa el contrato, trabajo, cobros y acciones de un turno ya cargado. */
function AppointmentContent({ m }: { m: ReturnType<typeof useAppointmentDetail> }) {
  const a = m.detail.data;
  if (!a) return null;
  return (
    <>
      <SectionHeader title={appointmentTitle(a)} subtitle={appointmentDate(a.startsAt)} />
      <AppointmentInformation m={m} />
      <AppointmentCancellation appointment={a} />
      <AppointmentCancellationHistory appointment={a} />
      {a.vehiclePending && <PendingVehicle m={m} />}
      {!a.vehiclePending && m.user?.role !== 'client' && <AppointmentVehicleDetail m={m} />}
      <AppointmentWashReport m={m} />
      <AppointmentActions manager={m} />
      {m.user?.role !== 'employee' && Boolean(m.payments.data?.length) && (
        <AppointmentPayments m={m} />
      )}
      <AppointmentNotes m={m} />
      <AppointmentDialogs manager={m} />
    </>
  );
}

/** Los turnos sin patente usan su estado como encabezado. */
function appointmentTitle(
  a: NonNullable<ReturnType<typeof useAppointmentDetail>['detail']['data']>,
) {
  if (a.vehiclePending)
    if (a.rescheduledAt && a.status === 'confirmed') return 'Turno cambiado';
  if (a.vehiclePending)
    return a.status === 'confirmed' ? 'Turno confirmado' : 'Detalle del turno';
  return `${a.plate} · ${a.brand} ${a.model}`;
}

/** La agenda muestra el turno aunque todavía no tenga patente. */
function PendingVehicle({ m }: { m: ReturnType<typeof useAppointmentDetail> }) {
  const a = m.detail.data;
  if (!a || !['pending', 'confirmed'].includes(a.status)) return null;
  if (m.user?.role !== 'client')
    return (
      <Notice message="El cliente debe completar los datos de su vehículo desde su turno. Cuando los guarde, aparecerán acá automáticamente." />
    );
  if (a.status === 'pending')
    return (
      <Notice message="Cuando tu turno esté confirmado, completá los datos de tu vehículo desde esta pantalla." />
    );
  return <AppointmentVehicleAttachment appointment={a} refresh={m.refresh} />;
}
