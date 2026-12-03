import type { Availability } from '../../types/entidades';
import { money } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { Card } from './Tarjeta';
/** Total y duración estimados exactamente como los devuelve la cotización del servidor.
 * @param props - Propiedades tipadas: quote.
 * @returns Vista de QuotedTotal con el contrato de propiedades declarado.
 */
export function QuotedTotal({ quote }: { quote: Availability }) {
  return (
    <Card>
      <Text style={{ fontSize: 24, fontWeight: '800' }}>{money(quote.totalCents)}</Text>
      <Text>{quote.durationMinutes} minutos estimados · ARS</Text>
    </Card>
  );
}
