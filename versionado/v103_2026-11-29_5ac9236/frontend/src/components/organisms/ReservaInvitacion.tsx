import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import { useWorkspaceLayout } from '../../hooks/useEspacioTrabajoDistribucion';
import { overviewStyles as s } from '../../theme/panorama.estilos';
import { Button } from '../atoms/Boton';
import { WashIllustration } from '../molecules/LavadoIlustracion';
import { BookingInvitationCopy } from './ReservaInvitacionCopiar';
/** Composición de la acción principal del cliente, sin información comercial fija.
 * @returns Acceso al flujo real de reserva e ilustración cuando hay ancho suficiente.
 */
export function BookingInvitation() {
  const router = useRouter();
  const { colors } = useTheme();
  const { columns } = useWorkspaceLayout();
  return (
    <View style={[s.hero, { backgroundColor: colors.navy }]}>
      <View style={s.heroCopy}>
        <BookingInvitationCopy />
        <View style={{ alignSelf: 'flex-start' }}>
          <Button
            label="Reservar mi lavado"
            icon="arrow"
            onPress={() => router.push('/booking')}
          />
        </View>
      </View>
      {columns && <WashIllustration />}
    </View>
  );
}
