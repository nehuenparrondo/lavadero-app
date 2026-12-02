import { View } from 'react-native';
import { roleLabels } from '../../constants/rolNavegacion';
import { useAuth } from '../../hooks/useAutenticacion';
import { useTheme } from '../../hooks/useTema';
import { workspaceStyles as s } from '../../theme/espacioTrabajo.estilos';
import { Text } from '../atoms/Texto';
import { BrandLockup } from '../molecules/MarcaLogotipo';
import { WorkspaceHeaderActions } from './EspacioTrabajoCabeceraAcciones';
/** Cabecera visual común; su área interactiva conserva su propio estado de menú.
 * @param props Indica si la navegación lateral ya está visible.
 * @returns Marca o contexto del rol, sin duplicar cabeceras del navegador.
 */
export function WorkspaceHeader({ wide }: { wide: boolean }) {
  const { user } = useAuth();
  const { colors } = useTheme();
  return (
    <View
      style={[
        s.header,
        !wide && s.mobileHeader,
        { backgroundColor: colors.surface, borderColor: colors.border },
      ]}
    >
      {wide ? (
        <Text style={{ fontSize: 13, color: colors.muted }}>
          {user ? roleLabels[user.role] : 'Bienvenido'}
        </Text>
      ) : (
        <BrandLockup />
      )}
      <WorkspaceHeaderActions wide={wide} />
    </View>
  );
}
