import type { useBooking } from '../../hooks/useReserva';
import { bookingDateMessage } from '../../utils/reservaDisponibilidad';
import { Text } from '../atoms/Texto';
import { BookingSection } from '../molecules/ReservaSeccion';
import { FormField } from '../molecules/FormularioCampo';
import { ScheduleSelector } from './HorariosSelector';
import { BookingScheduleSave } from './ReservaHorariosGuardar';

/** Ofrece calendario y rueda sobre una sola cotización vigente.
 * @param props Estado coordinado de la reserva.
 * @returns Segundo paso con horarios libres y explicación de atención.
 */
export function BookingSchedule({
  b,
  onSave,
}: {
  b: ReturnType<typeof useBooking>;
  onSave: () => void;
}) {
  return (
    <BookingSection number="2" title="Elegí cuándo venir">
      <FormField
        field={{ name: 'date', label: 'Fecha', kind: 'date' }}
        value={b.date}
        onChange={b.setDate}
      />
      <Text>{bookingDateMessage(b.date, b.settings)}</Text>
      {!b.serviceIds && <Text>Elegí los servicios para ver los horarios disponibles.</Text>}
      <ScheduleSelector booking={b} />
      <BookingScheduleSave b={b} onSave={onSave} />
    </BookingSection>
  );
}
