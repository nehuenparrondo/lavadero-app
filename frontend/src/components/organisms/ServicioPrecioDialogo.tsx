import type { useCatalog } from '../../hooks/useCatalogo';
import { priceFields } from '../../utils/catalogoCampos';
import { servicePriceInitial } from '../../utils/tarifaServicio';
import { Text } from '../atoms/Texto';
import { Notice } from '../molecules/Aviso';
import { EntityForm } from './EntidadFormulario';
import { ModalPanel } from './ModalPanel';
/** Edita una tarifa para la pareja servicio/tipo de vehículo.
 * @param props - Propiedades tipadas: c.
 * @returns Vista de ServicePriceDialog con el contrato de propiedades declarado.
 */
export function ServicePriceDialog({ c }: { c: ReturnType<typeof useCatalog> }) {
  return (
    <ModalPanel
      visible={Boolean(c.pricing)}
      title={`Editar precio · ${c.pricing?.service.name ?? ''}`}
      onClose={c.closePrice}
    >
      <Notice error={c.action.error} />
      <Text>Tipo de vehículo: {c.pricing?.type.name}</Text>
      <EntityForm
        key={c.pricing ? `${c.pricing.service.id}-${c.pricing.type.id}` : 'price'}
        fields={priceFields()}
        initialValues={servicePriceInitial(c.pricing)}
        onSubmit={c.savePrice}
        busy={c.action.busy}
      />
    </ModalPanel>
  );
}
