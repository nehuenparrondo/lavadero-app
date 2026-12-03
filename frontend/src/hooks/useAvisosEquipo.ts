import { writeResource } from '../api/services/recursoServicio';
import type { TeamInbox } from '../types/avisosEquipo';
import { useAction } from './useAccion';
import { useRemoteData } from './useDatosRemotos';

/** Mantiene los avisos del equipo y confirma lectura solamente después del éxito del servidor.
 * @param enabled Habilita consultas solo para administración y empleados.
 * @returns Bandeja, contador y acción idempotente con errores visibles.
 */
export function useTeamNotices(enabled: boolean) {
  const list = useRemoteData<TeamInbox>('/appointments/team-notices', {}, enabled);
  const action = useAction();
  const acknowledge = async (id: string) => {
    const saved = await action.run(
      () => writeResource('post', `/appointments/team-notices/${id}/read`),
      '',
    );
    if (saved) await list.refresh();
  };
  return { ...list, action, acknowledge };
}
