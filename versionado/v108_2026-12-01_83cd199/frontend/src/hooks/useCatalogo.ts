import { useState } from 'react';
import type { Service, VehicleType } from '../types/entidades';
import { refreshResources, revalidateResources } from '../utils/actualizacionRecursos';
import { useRemoteData } from './useDatosRemotos';
import { useResourceEditor } from './useRecursoEditor';
import { useServicePrice } from './useServicioPrecio';
import { useServiceEditor } from './useServicioEditor';
import { catalogTypeSelection } from '../utils/seleccionCatalogo';
/** Compone consulta, edición de servicio y edición de tarifa como responsabilidades separadas.
 * @returns Catálogo, edición/baja de servicios y diálogo de tarifa por categoría, con errores de lectura y escritura separados.
 */
export function useCatalog() {
  const list = useRemoteData<Service[]>('/services');
  const types = useRemoteData<VehicleType[]>('/vehicle-types');
  const [typeId, setTypeId] = useState('');
  const selection = catalogTypeSelection(types.data ?? [], typeId);
  const refresh = () => refreshResources(list, types);
  const typeDeletion = useResourceEditor<VehicleType>('/vehicle-types', (v) => v, refresh);
  const editor = useServiceEditor(list.refresh);
  const prices = useServicePrice(list.refresh);
  return {
    ...editor,
    ...prices,
    refresh,
    revalidate: () => revalidateResources(list, types),
    list,
    types,
    ...selection,
    typeDeletion,
    setTypeId,
    action: prices.pricing ? prices.priceAction : editor.action,
  };
}
