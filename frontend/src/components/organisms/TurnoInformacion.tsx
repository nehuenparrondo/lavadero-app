import { AppointmentVehicle } from '../molecules/TurnoVehiculo';
import { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { appointmentEmployeeLabel } from '../../utils/responsableTurno';
import { money } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
import { ContractServiceLines } from '../molecules/ContratoServicioLineas';
import { StatusBadge } from '../molecules/EstadoEtiqueta';
import { AppointmentChangeNotice } from '../molecules/TurnoCambioAviso';
/** Presenta el contrato del lavado sin modificar la reserva.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentInformation con el contrato de propiedades declarado.
 */
export function AppointmentInformation({ m }: { m: ReturnType<typeof useAppointmentDetail> }) {
  const a = m.detail.data;
  if (!a) return null;
  return (
    <Card>
      <StatusBadge status={a.status} />
      <AppointmentChangeNotice appointment={a} />
      <AppointmentVehicle appointment={a} />
      <Text>{[a.vehicleType, a.color, a.clientName].filter(Boolean).join(' · ')}</Text>
      {a.clientPhone && <Text>Contacto: {a.clientPhone}</Text>}
      <Text>Equipo o responsable: {appointmentEmployeeLabel(a)}</Text>
      <ContractServiceLines items={a.services ?? []} showDuration />
      {a.totalCents !== undefined && (
        <>
          <Text style={{ fontWeight: '800', fontSize: 22 }}>Total: {money(a.totalCents)}</Text>
          <Text>
            Abonado: {money(a.paidCents)} · Saldo: {money(a.totalCents - (a.paidCents ?? 0))}
          </Text>
        </>
      )}
    </Card>
  );
}
