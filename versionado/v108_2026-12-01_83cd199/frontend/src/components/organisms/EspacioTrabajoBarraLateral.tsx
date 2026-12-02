import { View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import { workspaceStyles as s } from '../../theme/espacioTrabajo.estilos';
import { Text } from '../atoms/Texto';
import { BrandLockup } from '../molecules/MarcaLogotipo';
import { WorkspaceUser } from '../molecules/EspacioTrabajoUsuario';
import { SidebarNavigation } from './BarraLateralNavegacion';
/** Estructura lateral independiente del catálogo de destinos y de su selección.
 * @returns Marca, navegación y sesión sobre una superficie de alto contraste.
 */
export function WorkspaceSidebar() {
  const { colors } = useTheme();
  return (
    <View style={[s.sidebar, { backgroundColor: colors.navy }]}>
      <BrandLockup inverse />
      <SidebarNavigation />
      <View style={[s.footer, { borderColor: '#FFFFFF20' }]}>
        <Text style={{ color: colors.navMuted, fontSize: 12, lineHeight: 19 }}>
          Cada detalle cuenta. También tu tiempo.
        </Text>
        <WorkspaceUser inverse />
      </View>
    </View>
  );
}
