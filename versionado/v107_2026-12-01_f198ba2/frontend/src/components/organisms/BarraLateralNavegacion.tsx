import { usePathname } from 'expo-router';
import { View } from 'react-native';
import { roleNavigation } from '../../constants/rolNavegacion';
import { useAuth } from '../../hooks/useAutenticacion';
import { useTheme } from '../../hooks/useTema';
import { workspaceStyles as s } from '../../theme/espacioTrabajo.estilos';
import { Text } from '../atoms/Texto';
import { SidebarLink } from '../molecules/BarraLateralEnlace';
/** Selección de destinos basada en rol y ruta, sin estado de navegación duplicado.
 * @returns Destinos de la sesión actual o ningún contenido mientras no haya usuario.
 */
export function SidebarNavigation() {
  const { user } = useAuth();
  const { colors } = useTheme();
  const path = usePathname();
  if (!user) return null;
  return (
    <View style={{ gap: 14 }}>
      <Text style={[s.eyebrow, { color: colors.navMuted, paddingLeft: 13 }]}>TU ESPACIO</Text>
      <View style={s.nav}>
        {roleNavigation[user.role].map((item) => (
          <SidebarLink key={item.path} item={item} active={path === item.path} />
        ))}
      </View>
    </View>
  );
}
