import { Notice } from '../../components/molecules/Aviso';
import { Button } from '../../components/atoms/Boton';
import { Pagination } from '../../components/molecules/Paginacion';
import { SearchBar } from '../../components/molecules/BuscarBarra';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { Screen } from '../../components/organisms/Pantalla';
import { UserCollection } from '../../components/organisms/UsuarioColeccion';
import { UserDeleteDialog } from '../../components/organisms/UsuarioEliminarDialogo';
import { UserEditDialog } from '../../components/organisms/UsuarioEditarDialogo';
import { UserRoleFilter } from '../../components/organisms/UsuarioRolFiltro';
import { useUsers } from '../../hooks/useUsuarios';
/** ABML de clientes y empleados; los roles se eligen únicamente al crear.
 * @returns Vista de UsersScreen con el contrato de propiedades declarado.
 */
export function UsersScreen() {
  const m = useUsers();
  return (
    <Screen refreshing={m.loading} onRefresh={m.refresh} onRevalidate={m.revalidate}>
      <SectionHeader
        title="Usuarios"
        subtitle="Creá y administrá las cuentas de clientes y empleados."
      />
      <Button label="Agregar usuario" icon="plus" onPress={m.create} />
      <Notice message="Elegí cliente o empleado al crear la cuenta. Al editar, su rol se conserva." />
      <SearchBar label="Buscar por nombre o email" value={m.search} onChange={m.setSearch} />
      <UserRoleFilter m={m} />
      <Notice message={m.message} error={!m.open ? m.error : ''} />
      <UserCollection m={m} />
      {m.data && (
        <Pagination
          page={m.page}
          total={m.data.total}
          limit={m.data.limit}
          onChange={m.setPage}
        />
      )}
      <UserEditDialog m={m} />
      <UserDeleteDialog m={m} />
    </Screen>
  );
}
