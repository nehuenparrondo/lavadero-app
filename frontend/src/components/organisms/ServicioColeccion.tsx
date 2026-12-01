import { useCatalog } from '../../hooks/useCatalogo';
import { ServiceCard } from '../molecules/ServicioTarjeta';
import { CollectionState } from './ColeccionEstado';
import { ResponsiveGrid } from '../molecules/AdaptableGrilla';
import { supportsVehicleType } from '../../utils/vehiculoTipoTarifas';
import type { Service } from '../../types/entidades';
/** Cuadrícula de catálogo con acciones administrativas cuando están habilitadas.
 * @param props - Propiedades tipadas: c, admin, typeId.
 * @returns Vista de ServiceCollection con el contrato de propiedades declarado.
 */
export function ServiceCollection({
  c,
  admin,
  typeId,
}: {
  c: ReturnType<typeof useCatalog>;
  admin: boolean;
  typeId: string;
}) {
  const typeCode = c.types.data?.find((t) => t.id === typeId)?.code;
  const items = c.list.data?.filter(
    (s) =>
      supportsVehicleType(typeCode, s) &&
      (admin || s.prices.some((p) => p.vehicleTypeId === typeId)),
  );
  return (
    <CollectionState
      loading={c.list.loading}
      error={c.list.error}
      empty={!items?.length}
      emptyTitle="Todavía no hay servicios disponibles"
      onRetry={c.list.refresh}
    >
      <ResponsiveGrid>
        {items?.map((s) => (
          <ServiceCard
            key={s.id}
            service={s}
            typeId={typeId}
            {...(admin && serviceActions(c, s))}
          />
        ))}
      </ResponsiveGrid>
    </CollectionState>
  );
}

/** Conecta la edición y los precios al catálogo seleccionado. */
function serviceActions(c: ReturnType<typeof useCatalog>, service: Service) {
  return {
    onEdit: () => c.edit(service),
    onPrice: () => {
      if (c.selectedType) c.editPrice(service, c.selectedType);
    },
    onDelete: () => c.setDeleting(service),
  };
}
