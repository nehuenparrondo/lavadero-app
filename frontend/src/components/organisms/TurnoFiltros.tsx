import { AgendaRangeFilters } from './AgendaRangoFiltros';
import { View } from 'react-native';
import type { useAppointments } from '../../hooks/useTurnos';
import { Button } from '../atoms/Boton';
import { DateInput } from '../molecules/FechaEntrada';
import { ChoiceGroup } from '../molecules/OpcionGrupo';
import { SearchBar } from '../molecules/BuscarBarra';
import { Card } from '../molecules/Tarjeta';
import { AppointmentAdvancedFilters } from './TurnoAvanzadosFiltros';
import { AppointmentAgendaPresets } from './TurnoAgendaPredefinidos';
/** Filtros por experiencia; cliente no puede seleccionar titulares ajenos.
 * @param props - Propiedades tipadas: manager.
 * @returns Vista de AppointmentFilters con el contrato de propiedades declarado.
 */
export function AppointmentFilters({
  manager: m,
}: {
  manager: ReturnType<typeof useAppointments>;
}) {
  return (
    <Card>
      {m.mode === 'client' && (
        <ChoiceGroup
          value={String(m.history)}
          onChange={(v) => m.setHistory(v === 'true')}
          options={[
            { value: 'false', label: 'Próximos' },
            { value: 'true', label: 'Pasados' },
          ]}
        />
      )}
      {m.mode !== 'client' && <AppointmentAgendaPresets m={m} />}
      {m.mode === 'client' ? <AgendaSearch m={m} /> : <AgendaRangeFilters m={m} />}
      {m.mode === 'admin' && <AppointmentAdvancedFilters m={m} />}
    </Card>
  );
}

/** Al buscar una patente la agenda ignora la fecha seleccionada. */
function AgendaSearch({ m }: { m: ReturnType<typeof useAppointments> }) {
  return (
    <View style={{ gap: 12 }}>
      {m.mode !== 'client' && (
        <SearchBar label="Buscar por patente" value={m.plate} onChange={m.setPlate} />
      )}
      {!m.plate && <DateInput label="Elegir día" value={m.date} onChange={m.setDate} />}
      {m.mode === 'client' && Boolean(m.date) && (
        <Button label="Todas las fechas" variant="quiet" onPress={() => m.setDate('')} />
      )}
      {Boolean(m.plate) && (
        <Button label="Limpiar búsqueda" variant="quiet" onPress={() => m.setPlate('')} />
      )}
    </View>
  );
}
