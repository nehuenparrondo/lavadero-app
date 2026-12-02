import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import type { FormFieldDefinition } from '../../types/formulario';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { EntityForm } from './EntidadFormulario';

const fields: FormFieldDefinition[] = [
  { name: 'note', label: 'Motivo si falta corregir algo', kind: 'textarea', maxLength: 1000 },
];

/** La decisión siempre identifica el parte revisado para evitar aprobar un envío posterior.
 * @param props - Gestor del turno e identificador del parte inspeccionado.
 * @returns Controles para aprobar o devolver el lavado.
 */
export function AppointmentWashReview({
  m,
  submissionId,
}: {
  m: ReturnType<typeof useAppointmentDetail>;
  submissionId: string;
}) {
  return (
    <>
      <Text>Comprobá el vehículo y compará lo realizado con los servicios del turno.</Text>
      <Button
        label="Confirmar lavado realizado"
        loading={m.action.busy}
        onPress={() => {
          void m.mutate('patch', '/wash-review', { submissionId, decision: 'approved' });
        }}
      />
      <EntityForm
        fields={fields}
        busy={m.action.busy}
        submitLabel="Devolver al empleado"
        onSubmit={async ({ note }) => {
          await m.mutate('patch', '/wash-review', {
            submissionId,
            decision: 'returned',
            note,
          });
        }}
      />
    </>
  );
}
