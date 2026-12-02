import type { VehicleType } from '../../types/entidades';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Notice } from '../molecules/Aviso';
import { ModalPanel } from './ModalPanel';
type Manager = {
  deleting: VehicleType | null;
  cancelDelete: () => void;
  remove: () => Promise<void>;
  action: { busy: boolean; error: string };
};
/** Confirmación compartida por Servicios, Vehículos y Configuración.
 * @param props Estado y comando de baja lógica del tipo seleccionado.
 * @returns Diálogo que retira la categoría después de una confirmación explícita.
 */
export function VehicleTypeDeleteDialog({ manager: m }: { manager: Manager }) {
  return (
    <ModalPanel
      visible={Boolean(m.deleting)}
      title="Eliminar tipo de vehículo"
      onClose={() => {
        if (!m.action.busy) m.cancelDelete();
      }}
    >
      <Text>
        ¿Querés eliminar {m.deleting?.name}? Dejará de estar disponible para nuevas reservas.
        Los vehículos y turnos registrados conservarán su historial.
      </Text>
      <Notice error={m.action.error} />
      <DeleteActions manager={m} />
    </ModalPanel>
  );
}

/** Conserva confirmación, cancelación y estado ocupado en una sola pieza. */
function DeleteActions({ manager: m }: { manager: Manager }) {
  return (
    <>
      <Button
        label="Sí, eliminar tipo"
        icon="trash"
        variant="danger"
        loading={m.action.busy}
        onPress={() => {
          void m.remove();
        }}
      />
      <Button
        label="Cancelar"
        variant="secondary"
        disabled={m.action.busy}
        onPress={m.cancelDelete}
      />
    </>
  );
}
