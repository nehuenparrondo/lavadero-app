import { useState } from 'react';
import { saveUser } from '../api/services/usuarioServicio';
import type { User } from '../types/entidades';
import { userFields, userInitialValues } from '../utils/formularioUsuario';
import { useDebouncedValue } from './useDiferidoValor';
import { useEntityManager } from './useEntidadGestor';
/** Gestión de usuarios; delega selección, persistencia y definición de formularios.
 * @returns Listado y editor de clientes/empleados; el formulario de edición conserva el rol existente.
 */
export function useUsers() {
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const query = useDebouncedValue(search);
  const manager = useEntityManager<User>(
    '/users',
    (v) => v,
    { search: query, role: role || undefined },
    (current, body) => saveUser(current, body as Record<string, string>),
  );
  return {
    ...manager,
    search,
    setSearch,
    role,
    setRole,
    fields: userFields(manager.editing),
    initialValues: userInitialValues(manager.editing),
  };
}
