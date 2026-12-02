import type { Availability, Service, VehicleType } from '../types/entidades';
import { bookingOptions } from '../utils/reservaSeleccion';
import { today } from '../utils/formato';
import { refreshResources, revalidateResources } from '../utils/actualizacionRecursos';
import { useRemoteData } from './useDatosRemotos';
import type { useWalkInSelection } from './useIngresoSinTurnoSeleccion';

/** Actualiza catálogo y disponibilidad sin descartar el texto que se está escribiendo.
 * @param selection Categoría y servicios elegidos en el registro rápido.
 * @returns Recursos cotizados y recarga coordinada.
 */
export function useWalkInResources(selection: ReturnType<typeof useWalkInSelection>) {
  const types = useRemoteData<VehicleType[]>('/vehicle-types');
  const services = useRemoteData<Service[]>('/services');
  const options = bookingOptions(
    { ...selection, clientId: 'walk-in', date: today() },
    types.data ?? [],
    services.data ?? [],
  );
  const query = {
    date: today(),
    vehicleTypeId: selection.vehicleTypeId,
    serviceIds: selection.serviceIds,
  };
  const availability = useRemoteData<Availability>('/availability', query, options.ready);
  const resources = { types, services, availability };
  return {
    ...options,
    ...resources,
    error: types.error || services.error || availability.error,
    refresh: () => refreshResources(types, services, availability),
    revalidate: () => revalidateResources(types, services, availability),
  };
}
