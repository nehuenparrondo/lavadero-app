import { View } from 'react-native';
import type { useAppointments } from '../../hooks/useTurnos';
import { DateInput } from '../molecules/FechaEntrada';
import { SearchBar } from '../molecules/BuscarBarra';
import { Notice } from '../molecules/Aviso';
import { Button } from '../atoms/Boton';

/** Combina patente y extremos independientes del calendario, sin ignorar uno al escribir otro.
 * @param props Modelo paginado de la agenda autorizada.
 * @returns Desde y Hasta inclusivos, aviso de rango invertido y limpieza explícita.
 */
export function AgendaRangeFilters({
  m,
}: {
  m: Pick<
    ReturnType<typeof useAppointments>,
    'from' | 'to' | 'setFrom' | 'setTo' | 'plate' | 'setPlate'
  >;
}) {
  return (
    <View style={{ gap: 12 }}>
      <SearchBar label="Buscar por patente" value={m.plate} onChange={m.setPlate} />
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        <View style={{ flexGrow: 1 }}>
          <DateInput label="Desde" value={m.from} onChange={m.setFrom} />
        </View>
        <View style={{ flexGrow: 1 }}>
          <DateInput label="Hasta" value={m.to} onChange={m.setTo} />
        </View>
      </View>
      <Notice
        error={
          m.from && m.to && m.from > m.to ? 'Desde debe ser anterior o igual a Hasta.' : ''
        }
      />
      <Button
        label="Limpiar fechas y búsqueda"
        variant="quiet"
        onPress={() => {
          m.setFrom('');
          m.setTo('');
          m.setPlate('');
        }}
      />
    </View>
  );
}
