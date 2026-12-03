import type { Availability } from '../../types/entidades';
import { emptyAvailability } from '../../utils/reservaDisponibilidad';
import { Text } from '../atoms/Texto';
import { TimeWheel } from './TiempoRueda';
/** Horarios ya validados por el servidor y estado vacío cuando la fecha está completa.
 * @param props - Propiedades tipadas: quote, value, onChange.
 * @returns Vista de AvailableSlots con el contrato de propiedades declarado.
 */
export function AvailableSlots({
  quote,
  value,
  onChange,
}: {
  quote: Pick<Availability, 'slots' | 'unavailableReason'>;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <>
      <Text style={{ fontWeight: '700' }}>Elegí un horario</Text>
      {quote.slots.length ? (
        <TimeWheel value={value} onChange={onChange} slots={quote.slots} />
      ) : (
        <Text>{emptyAvailability(quote.unavailableReason)}</Text>
      )}
    </>
  );
}
