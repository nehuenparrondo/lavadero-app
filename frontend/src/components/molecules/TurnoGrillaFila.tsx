import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../../hooks/useTema';
import type { Appointment } from '../../types/entidades';
import { appointmentGridCells } from '../../utils/agendaGrilla';
import { agendaColumns, agendaStyles as s, gridRowColors } from '../../theme/agenda.estilos';
import { Text } from '../atoms/Texto';
import { StatusBadge } from './EstadoEtiqueta';
import { AppointmentChangeNotice } from './TurnoCambioAviso';

/** La fila completa abre el detalle del turno, sin botones pequeños por celda.
 * @param props Turno autorizado y alternancia visual de la fila.
 * @returns Celdas alineadas con el encabezado y estado legible.
 */
export function AppointmentGridRow({
  appointment: a,
  alternate,
}: {
  appointment: Appointment;
  alternate: boolean;
}) {
  const { colors } = useTheme();
  const router = useRouter();
  const cells = appointmentGridCells(a);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Abrir turno: ${cells.join(', ')}`}
      onPress={() => router.push(`/appointment/${a.id}`)}
      style={({ pressed }) => [s.row, gridRowColors(colors, alternate, pressed)]}
    >
      {cells.map((value, index) => (
        <GridTextCell key={index} value={value} width={agendaColumns[index]!.width} />
      ))}
      <View style={s.status}>
        <StatusBadge status={a.status} />
        <AppointmentChangeNotice appointment={a} />
      </View>
    </Pressable>
  );
}

/** El texto puede ocupar varias líneas sin desalinear las otras columnas. */
function GridTextCell({ value, width }: { value: string; width: number }) {
  return <Text style={[s.cell, { width }]}>{value}</Text>;
}
