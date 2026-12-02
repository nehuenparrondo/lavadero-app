import { ScrollView, View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import type { Appointment } from '../../types/entidades';
import { agendaColumns, agendaStyles as s } from '../../theme/agenda.estilos';
import { AppointmentGridRow } from '../molecules/TurnoGrillaFila';
import { Text } from '../atoms/Texto';

/** Tabla operativa contenida en el ancho disponible del teléfono o escritorio.
 * @param props Turnos de la página autorizada por la API.
 * @returns Grilla con encabezado, filas pulsables y desplazamiento horizontal local.
 */
export function AppointmentsGrid({ items }: { items: Appointment[] }) {
  const { colors } = useTheme();
  return (
    <View style={[s.container, { borderColor: colors.border }]}>
      <Text style={[s.hint, { color: colors.muted }]}>
        Tocá una fila para abrir el turno. En pantallas pequeñas, deslizá la grilla hacia los
        lados.
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={s.grow}>
        <View style={s.grow}>
          <AgendaGridHeader />
          {items.map((a, index) => (
            <AppointmentGridRow key={a.id} appointment={a} alternate={index % 2 === 1} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

/** Mantiene idénticos anchos y orden en encabezado y filas de datos. */
function AgendaGridHeader() {
  const { colors } = useTheme();
  return (
    <View style={[s.header, { backgroundColor: colors.soft }]}>
      {agendaColumns.map((c) => (
        <Text key={c.label} style={[s.headerCell, { width: c.width }]}>
          {c.label}
        </Text>
      ))}
    </View>
  );
}
