import type { useUsers } from '../../hooks/useUsuarios';
import { SearchBar } from '../molecules/BuscarBarra';
import { Card } from '../molecules/Tarjeta';
import { UserRoleFilter } from './UsuarioRolFiltro';
/** Reúne la búsqueda y los roles en un panel pequeño con la misma escala que los turnos.
 * @param props Gestor de usuarios; filtrar no modifica roles ni permisos.
 * @returns Búsqueda de 44 puntos y opciones en grilla adaptable de dos/cuatro columnas.
 */
export function UserFilters({ m }: { m: ReturnType<typeof useUsers> }) {
  return (
    <Card style={{ padding: 14, gap: 10 }}>
      <SearchBar
        compact
        label="Buscar por nombre o email"
        value={m.search}
        onChange={m.setSearch}
      />
      <UserRoleFilter m={m} />
    </Card>
  );
}
