import { paymentFields } from '../../constants/camposCobro';
import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { Notice } from '../molecules/Aviso';
import { EntityForm } from './EntidadFormulario';
import { ModalPanel } from './ModalPanel';
/** Recoge importe, medio y referencia para registrar un cobro idempotente.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentPaymentDialog con el contrato de propiedades declarado.
 */
export function AppointmentPaymentDialog({
  m,
}: {
  m: ReturnType<typeof useAppointmentDetail>;
}) {
  const a = m.detail.data;
  return (
    <ModalPanel
      visible={m.paymentOpen}
      title="Registrar cobro"
      onClose={() => m.setPaymentOpen(false)}
    >
      <Notice error={m.action.error} />
      <EntityForm
        key={a?.paidCents ?? 'payment'}
        fields={paymentFields}
        initialValues={{
          amount:
            a?.totalCents !== undefined
              ? String((a.totalCents - (a.paidCents ?? 0)) / 100)
              : '',
          method: 'cash',
        }}
        onSubmit={m.pay}
        busy={m.action.busy}
        submitLabel="Guardar cobro"
      />
    </ModalPanel>
  );
}
