import type { useUsers } from '../../hooks/useUsuarios';
import { SearchBar } from '../molecules/BuscarBarra';
import { Card } from '../molecules/Tarjeta';
import { UserRoleFilter } from './UsuarioRolFiltro';
import { FilterGrid } from '../molecules/FiltroGrilla';
import { Button } from '../atoms/Boton';
/** Reúne la búsqueda y los roles en un panel pequeño con la misma escala que los turnos.
 * @param props Gestor de usuarios; filtrar no modifica roles ni permisos.
 * @returns Búsqueda, perfil y limpieza con anchos iguales y altura de 44 puntos.
 */
export function UserFilters({ m }: { m: ReturnType<typeof useUsers> }) {
  return (
    <Card style={{ padding: 14, gap: 10 }}>
      <FilterGrid>
        <SearchBar
          compact
          label="Buscar por nombre o email"
          value={m.search}
          onChange={m.setSearch}
        />
        <UserRoleFilter m={m} />
        {Boolean(m.search || m.role) && (
          <Button
            size="compact"
            label="Limpiar filtros"
            variant="quiet"
            onPress={() => {
              m.setSearch('');
              m.setRole('');
            }}
          />
        )}
      </FilterGrid>
    </Card>
  );
}
