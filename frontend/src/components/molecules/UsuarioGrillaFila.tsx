import { View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import type { User } from '../../types/entidades';
import { agendaStyles as s, gridRowColors } from '../../theme/agenda.estilos';
import { userColumns } from '../../theme/usuarios.estilos';
import { Badge } from '../atoms/Etiqueta';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
const labels = { admin: 'Administrador', employee: 'Empleado', client: 'Cliente' };

/** Fila compacta: las acciones conservan etiquetas únicas y no alteran el rol.
 * @param props Cuenta autorizada, alternancia y acciones protegidas por los diálogos existentes.
 * @returns Datos alineados y dos botones táctiles de 44 puntos.
 */
export function UserGridRow({
  user,
  alternate,
  onEdit,
  onDelete,
}: {
  user: User;
  alternate: boolean;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const { colors } = useTheme();
  const name = `${user.firstName} ${user.lastName}`.trim();
  return (
    <View style={[s.row, gridRowColors(colors, alternate, false)]}>
      <UserIdentity user={user} />
      <View style={{ width: userColumns[3]!.width, padding: 12, justifyContent: 'center' }}>
        <Badge
          label={user.isActive ? 'Activo' : 'Inactivo'}
          tone={user.isActive ? 'success' : 'danger'}
        />
      </View>
      <UserActions name={name} onEdit={onEdit} onDelete={onDelete} />
    </View>
  );
}

/** Los datos usan exactamente los anchos del encabezado compartido. */
function UserIdentity({ user }: { user: User }) {
  return (
    <>
      <Text style={[s.cell, { width: userColumns[0]!.width }]}>
        {user.firstName} {user.lastName}
      </Text>
      <Text style={[s.cell, { width: userColumns[1]!.width }]}>{user.email}</Text>
      <Text style={[s.cell, { width: userColumns[2]!.width }]}>{labels[user.role]}</Text>
    </>
  );
}

/** Nombres accesibles únicos permiten identificar la cuenta antes de abrir el diálogo. */
function UserActions({
  name,
  onEdit,
  onDelete,
}: {
  name: string;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View
      style={{
        width: userColumns[4]!.width,
        padding: 10,
        flexDirection: 'row',
        gap: 6,
        alignItems: 'center',
      }}
    >
      <Button
        size="compact"
        label="Editar"
        accessibilityLabel={`Editar a ${name}`}
        variant="secondary"
        onPress={onEdit}
      />
      <Button
        size="compact"
        label="Eliminar"
        accessibilityLabel={`Eliminar a ${name}`}
        variant="quiet"
        onPress={onDelete}
      />
    </View>
  );
}
