import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { useRescheduleAppointment } from '../../hooks/useReprogramarTurno';
import { appointmentDate } from '../../utils/formato';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { DateInput } from '../molecules/FechaEntrada';
import { AvailableSlots } from '../molecules/DisponibleHorarios';
import { Notice } from '../molecules/Aviso';
import { ModalPanel } from './ModalPanel';

/** Monta el formulario solo al abrirlo para descartar elecciones de operaciones previas.
 * @param props Detalle y bandera local de apertura.
 * @returns Modal de reprogramación para equipo y turnos cancelados.
 */
export function AppointmentRescheduleDialog({
  m,
}: {
  m: ReturnType<typeof useAppointmentDetail>;
}) {
  if (!m.rescheduleOpen || !m.detail.data?.canReschedule) return null;
  return (
    <ModalPanel
      visible
      title="Cambiar turno cancelado"
      onClose={() => m.setRescheduleOpen(false)}
    >
      <RescheduleForm m={m} />
    </ModalPanel>
  );
}

/** Presenta la agenda validada y una confirmación explícita sobre el mismo ID. */
function RescheduleForm({ m }: { m: ReturnType<typeof useAppointmentDetail> }) {
  const f = useRescheduleAppointment(m);
  const quote = f.availability.data;
  return (
    <>
      <Text>
        Turno #{m.detail.data!.id}. Se conservan cliente, vehículo, servicios y precio.
      </Text>
      <DateInput label="Nueva fecha" value={f.date} onChange={f.changeDate} />
      <Notice
        error={m.action.error || f.availability.error}
        onRetry={f.availability.refresh}
      />
      {f.availability.loading && <Text>Buscando horarios disponibles…</Text>}
      {quote && <AvailableSlots quote={quote} value={f.slot} onChange={f.setSlot} />}
      {f.slot && <Text>Nueva visita: {appointmentDate(f.slot)}</Text>}
      <Button
        label="Cambiar y volver a confirmar"
        loading={m.action.busy}
        disabled={!f.slot || !quote?.slots.includes(f.slot) || f.availability.loading}
        onPress={() => {
          void f.confirm();
        }}
      />
    </>
  );
}
