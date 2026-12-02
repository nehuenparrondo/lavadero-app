import { ScrollSurface } from '../components/organisms/DesplazamientoSuperficie';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WelcomePanel } from '../components/organisms/BienvenidaPanel';
import { useApiHealth } from '../hooks/useEstadoApi';
import { useTheme } from '../hooks/useTema';
import { bootstrapStyles as styles } from './arranque.estilos';

/** Pantalla de arranque: compone el estado de conectividad mientras se prepara la navegación.
 * @returns Vista de BootstrapScreen con el contrato de propiedades declarado.
 */
export function BootstrapScreen() {
  const { colors } = useTheme();
  const { state, retry } = useApiHealth();
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.background }]}>
      <ScrollSurface contentContainerStyle={styles.content}>
        <WelcomePanel state={state} onRetry={retry} />
      </ScrollSurface>
    </SafeAreaView>
  );
}
