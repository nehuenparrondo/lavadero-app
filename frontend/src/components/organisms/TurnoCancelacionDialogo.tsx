import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { Text } from '../atoms/Texto';
import { Notice } from '../molecules/Aviso';
import { EntityForm } from './EntidadFormulario';
import { ModalPanel } from './ModalPanel';
import { cancellationFields } from '../../constants/turnoCampos';
/** Solicita motivo y confirma la cancelación mediante el comando del turno.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentCancellationDialog con el contrato de propiedades declarado.
 */
export function AppointmentCancellationDialog({
  m,
}: {
  m: ReturnType<typeof useAppointmentDetail>;
}) {
  return (
    <ModalPanel
      visible={m.cancelOpen}
      title="Cancelar turno"
      onClose={() => m.setCancelOpen(false)}
    >
      <Text>
        Este horario quedará libre. El motivo se guardará en el turno. Si cancelás como
        cliente, el equipo recibirá un aviso en su agenda.
      </Text>
      <Notice error={m.action.error} />
      <EntityForm
        fields={cancellationFields}
        onSubmit={m.cancel}
        busy={m.action.busy}
        submitLabel="Confirmar cancelación"
      />
    </ModalPanel>
  );
}
