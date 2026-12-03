import { useTheme } from '../../hooks/useTema';
import { AppIcon } from '../atoms/AplicacionIcono';
import { Text } from '../atoms/Texto';
import { Card } from './Tarjeta';
/** Ayuda operacional; las acciones reales siguen en el detalle del turno.
 * @returns Recordatorio del flujo sin prometer asignaciones ni habilitar cobros.
 */
export function WorkdayGuide() {
  const { colors } = useTheme();
  return (
    <Card style={{ backgroundColor: colors.soft }}>
      <AppIcon name="sparkles" color={colors.primary} size={26} />
      <Text style={{ fontSize: 19, fontWeight: '700' }}>
        Una buena jornada empieza por los detalles.
      </Text>
      <Text style={{ fontSize: 14, color: colors.muted, lineHeight: 23 }}>
        Revisá el vehículo y los servicios. Abrí cada turno para iniciar el lavado, sumar notas
        y enviar a Administración una descripción del trabajo para que lo verifique.
      </Text>
      <Text style={{ fontSize: 12, color: colors.muted, lineHeight: 19 }}>
        La agenda es compartida por todo el equipo. Elegí la fecha de la reserva para verla.
        Los cambios se actualizan automáticamente mientras usás esta pantalla.
      </Text>
    </Card>
  );
}
