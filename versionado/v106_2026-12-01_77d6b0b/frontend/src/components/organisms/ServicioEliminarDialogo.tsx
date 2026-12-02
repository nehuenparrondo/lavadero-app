import type { useCatalog } from '../../hooks/useCatalogo';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Notice } from '../molecules/Aviso';
import { ModalPanel } from './ModalPanel';
/** Confirma la baja lógica del servicio preservando contratos anteriores.
 * @param props - Propiedades tipadas: c.
 * @returns Vista de ServiceDeleteDialog con el contrato de propiedades declarado.
 */
export function ServiceDeleteDialog({ c }: { c: ReturnType<typeof useCatalog> }) {
  return (
    <ModalPanel
      visible={Boolean(c.deleting)}
      title="Eliminar servicio"
      onClose={() => c.setDeleting(null)}
    >
      <Text>
        ¿Querés eliminar {c.deleting?.name}? Los turnos anteriores conservarán sus precios y
        descripción.
      </Text>
      <Notice error={c.action.error} />
      <Button
        label="Eliminar servicio"
        variant="danger"
        loading={c.action.busy}
        onPress={() => {
          void c.remove();
        }}
      />
    </ModalPanel>
  );
}
