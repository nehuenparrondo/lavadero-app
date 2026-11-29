import { View } from 'react-native';
import { useSignOutConfirmation } from '../../hooks/useConfirmacionCerrarSesion';
import { CompactIconButton } from '../atoms/CompactoIconoBoton';
import { SectionHeader } from '../molecules/SeccionCabecera';
import { SignOutDialog } from './DialogoCerrarSesion';

/** Cabecera común de Cliente, Empleado y Administrador con salida en la esquina superior derecha.
 * @returns Título, botón accesible de puerta con flecha y diálogo de confirmación sin modificar formularios.
 */
export function ProfileHeader() {
  const exit = useSignOutConfirmation();
  return (
    <>
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
        }}
      >
        <View style={{ flex: 1, minWidth: 0 }}>
          <SectionHeader title="Mi perfil" />
        </View>
        <CompactIconButton
          icon="logout"
          label="Cerrar sesión"
          variant="danger"
          onPress={exit.show}
          disabled={exit.busy}
        />
      </View>
      <SignOutDialog exit={exit} />
    </>
  );
}
