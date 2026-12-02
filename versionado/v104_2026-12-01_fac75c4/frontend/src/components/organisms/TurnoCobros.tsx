import { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { money } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
/** Muestra cobros registrados y saldo de la proyección autorizada.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentPayments con el contrato de propiedades declarado.
 */
export function AppointmentPayments({ m }: { m: ReturnType<typeof useAppointmentDetail> }) {
  return (
    <Card>
      <Text style={{ fontWeight: '700' }}>Pagos registrados</Text>
      {m.payments.data?.map((p) => (
        <Text key={p.id}>
          {money(p.amountCents)} · {p.method === 'cash' ? 'Efectivo' : 'Transferencia'}
        </Text>
      ))}
    </Card>
  );
}
