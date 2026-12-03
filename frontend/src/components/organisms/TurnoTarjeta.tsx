import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import type { Appointment } from '../../types/entidades';
import { appointmentDate } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { AppointmentCardFooter } from '../molecules/TurnoTarjetaPie';
import { AppointmentVehicle } from '../molecules/TurnoVehiculo';
import { Card } from '../molecules/Tarjeta';
import { StatusBadge } from '../molecules/EstadoEtiqueta';
import { AppointmentChangeNotice } from '../molecules/TurnoCambioAviso';
/** Resumen compartido por los tres roles; no amplía los datos recibidos de la API.
 * @param props Turno autorizado y callback que abre su detalle.
 * @returns Un objetivo táctil con fecha, estado, vehículo y total condicionado a permisos.
 */
export function AppointmentCard({
  appointment: a,
  onPress,
}: {
  appointment: Appointment;
  onPress: () => void;
}) {
  const name = a.plate ?? a.vehicleType ?? 'vehículo pendiente';
  const date = appointmentDate(a.startsAt);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Ver turno de ${name}, ${date}`}
      onPress={onPress}
      style={({ pressed }) => ({ opacity: pressed ? 0.75 : 1 })}
    >
      <Card>
        <AppointmentCardHeading appointment={a} date={date} />
        <AppointmentVehicle appointment={a} />
        <AppointmentChangeNotice appointment={a} />
        <AppointmentCardFooter appointment={a} />
      </Card>
    </Pressable>
  );
}

/** Fecha y estado agrupados con espacio para etiquetas en pantallas chicas. */
function AppointmentCardHeading({
  appointment: a,
  date,
}: {
  appointment: Appointment;
  date: string;
}) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        flexWrap: 'wrap',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 12, color: colors.muted, fontWeight: '600' }}>{date}</Text>
      <StatusBadge status={a.status} />
    </View>
  );
}
