import { writeResource } from '../api/services/recursoServicio';
import type { CancellationNotice } from '../types/cancelacion';
import { useAction } from './useAccion';
import { useRemoteData } from './useDatosRemotos';

/** Consulta avisos propios y confirma su lectura en el servidor.
 * @returns Lista persistente, estado de la acción y confirmación sin ocultar errores de red.
 */
export function useCancellationNotices() {
  const list = useRemoteData<CancellationNotice[]>('/appointments/cancellation-notices');
  const action = useAction();
  /** Confirma la lectura en el servidor y vuelve a consultar los avisos persistentes. */
  async function acknowledge(id: string) {
    await action.run(async () => {
      await writeResource('post', `/appointments/${id}/cancellation-read`);
      await list.refresh();
      return true;
    }, '');
  }
  return { list, action, acknowledge };
}
