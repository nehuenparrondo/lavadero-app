import { View } from 'react-native';
import type { useAppointments } from '../../hooks/useTurnos';
import { DateInput } from '../molecules/FechaEntrada';
import { SearchBar } from '../molecules/BuscarBarra';
import { Notice } from '../molecules/Aviso';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { FilterGrid } from '../molecules/FiltroGrilla';
import type { PropsWithChildren } from 'react';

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
    <View style={{ gap: 8 }}>
      <FilterGrid>
        <FilterCaption label="Patente">
          <SearchBar
            compact
            label="Buscar por patente"
            value={m.plate}
            onChange={m.setPlate}
          />
        </FilterCaption>
        <FilterCaption label="Desde">
          <DateInput compact label="Desde" value={m.from} onChange={m.setFrom} />
        </FilterCaption>
        <FilterCaption label="Hasta">
          <DateInput compact label="Hasta" value={m.to} onChange={m.setTo} />
        </FilterCaption>
      </FilterGrid>
      <Notice
        error={
          m.from && m.to && m.from > m.to ? 'Desde debe ser anterior o igual a Hasta.' : ''
        }
      />
      <ClearRange m={m} />
    </View>
  );
}
/** Etiquetas visibles evitan confundir ambos extremos al abreviar el botón de fecha. */
function FilterCaption({ label, children }: PropsWithChildren<{ label: string }>) {
  return (
    <View style={{ gap: 4 }}>
      <Text style={{ fontSize: 12, fontWeight: '600' }}>{label}</Text>
      {children}
    </View>
  );
}
/** La limpieza sigue afectando al rango y a la patente como una sola operación de interfaz. */
function ClearRange({
  m,
}: {
  m: Pick<ReturnType<typeof useAppointments>, 'setFrom' | 'setTo' | 'setPlate'>;
}) {
  return (
    <View style={{ alignSelf: 'flex-start' }}>
      <Button
        label="Limpiar fechas y búsqueda"
        size="compact"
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
