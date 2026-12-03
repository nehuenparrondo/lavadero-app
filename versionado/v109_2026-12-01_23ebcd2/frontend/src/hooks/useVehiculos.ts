import { useState } from 'react';
import type { User, Vehicle, VehicleType } from '../types/entidades';
import {
  vehicleFields,
  vehicleInitialValues,
  vehiclePayload,
} from '../utils/formularioVehiculo';
import { useAuth } from './useAutenticacion';
import { useDebouncedValue } from './useDiferidoValor';
import { useEntityManager } from './useEntidadGestor';
import { useOptions } from './useOpciones';
import { useRemoteData } from './useDatosRemotos';
/** ABML de vehículos con definición de formulario separada de las consultas y acciones.
 * @returns Garaje/listado administrativo, campos y comandos de alta/edición/baja con categorías y titulares autorizados.
 */
export function useVehicles() {
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const query = useDebouncedValue(search);
  const manager = useEntityManager<Vehicle>('/vehicles', vehiclePayload, { search: query });
  const types = useRemoteData<VehicleType[]>('/vehicle-types');
  const clients = useOptions<User>('/users', { role: 'client' }, user?.role === 'admin');
  return {
    ...manager,
    fields: vehicleFields(types.data ?? [], clients.items, user?.role === 'admin'),
    initialValues: vehicleInitialValues(manager.editing),
    search,
    setSearch,
    admin: user?.role === 'admin',
    refresh: async () => {
      await Promise.all([manager.refresh(), types.refresh(), clients.refresh()]);
    },
    revalidate: async () => {
      await Promise.all([manager.revalidate(), types.revalidate(), clients.revalidate()]);
    },
    optionsError: types.error || clients.error,
  };
}
