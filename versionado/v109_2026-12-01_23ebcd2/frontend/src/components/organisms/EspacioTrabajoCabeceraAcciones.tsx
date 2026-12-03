import { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useAuth } from '../../hooks/useAutenticacion';
import { AppIcon } from '../atoms/AplicacionIcono';
import { WorkspaceUser } from '../molecules/EspacioTrabajoUsuario';
import { AdminMenu } from './AdministracionMenu';
/** Área de interacción de cabecera, separada del posicionamiento visual.
 * @param props Indica si el escritorio ya dispone de una barra lateral.
 * @returns Identidad en escritorio o acceso al menú administrativo en móvil.
 */
export function WorkspaceHeaderActions({ wide }: { wide: boolean }) {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  if (wide)
    return (
      <View style={{ width: 230 }}>
        <WorkspaceUser />
      </View>
    );
  if (user?.role !== 'admin') return <WorkspaceUser compact />;
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      <WorkspaceUser compact />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Abrir menú de administración"
        onPress={() => setOpen(true)}
        style={{ padding: 12 }}
      >
        <AppIcon name="menu" />
      </Pressable>
      <AdminMenu open={open} onClose={() => setOpen(false)} />
    </View>
  );
}
