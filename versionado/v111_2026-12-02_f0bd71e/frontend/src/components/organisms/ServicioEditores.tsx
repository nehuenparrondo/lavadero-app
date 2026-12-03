import type { useCatalog } from '../../hooks/useCatalogo';
import { ServiceDeleteDialog } from './ServicioEliminarDialogo';
import { ServiceEditDialog } from './ServicioEditarDialogo';
import { ServicePriceDialog } from './ServicioPrecioDialogo';
import { VehicleTypeDeleteDialog } from './VehiculoTipoEliminarDialogo';
/** Edición de servicio, tarifa por tipo y confirmación de baja lógica.
 * @param props - Propiedades tipadas: catalog.
 * @returns Vista de ServiceEditors con el contrato de propiedades declarado.
 */
export function ServiceEditors({ catalog: c }: { catalog: ReturnType<typeof useCatalog> }) {
  return (
    <>
      <ServiceEditDialog c={c} />
      <ServicePriceDialog c={c} />
      <ServiceDeleteDialog c={c} />
      <VehicleTypeDeleteDialog manager={c.typeDeletion} />
    </>
  );
}
