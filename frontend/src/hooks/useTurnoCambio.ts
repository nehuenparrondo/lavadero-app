import { writeResource } from '../api/services/recursoServicio';
import { useAction } from './useAccion';
/** Envía un comando del turno y consulta el resultado persistido solo después del éxito.
 * @param id Turno de la ruta actual; el backend vuelve a comprobar acceso y reglas del recurso.
 * @param refresh Consulta los recursos afectados para que precio, responsable, saldo y estado coincidan con SQL.
 * @returns action y mutate(method, path, body, success?): un fallo devuelve undefined y conserva el detalle.
 */
export function useAppointmentMutation(id: string, refresh: () => Promise<void>) {
  const action = useAction();
  const mutate = async (
    method: 'post' | 'patch',
    path: string,
    body: unknown,
    success?: string,
  ) => {
    const result = await action.run(async () => {
      const saved = await writeResource(method, `/appointments/${id}${path}`, body);
      await refresh();
      return saved;
    }, success);
    return result;
  };
  return { action, mutate };
}
