import type { User } from '../../types/entidades';
import { userColumns } from '../../theme/usuarios.estilos';
import { DataGrid } from '../molecules/DatosGrilla';
import { UserGridRow } from '../molecules/UsuarioGrillaFila';
/** Usuarios en una planilla de la misma escala que Turnos, sin tarjetas por usuario.
 * @param props Página autorizada y acciones existentes de edición y baja confirmada.
 * @returns Columnas alineadas con desplazamiento interno, conservando todos los roles.
 */
export function UserTable({
  users,
  onEdit,
  onDelete,
}: {
  users: User[];
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}) {
  return (
    <DataGrid
      columns={userColumns}
      hint="Editá o eliminá desde Acciones. En pantallas pequeñas, deslizá la grilla hacia los lados."
    >
      {users.map((user, index) => (
        <UserGridRow
          key={user.id}
          user={user}
          alternate={index % 2 === 1}
          onEdit={() => onEdit(user)}
          onDelete={() => onDelete(user)}
        />
      ))}
    </DataGrid>
  );
}
