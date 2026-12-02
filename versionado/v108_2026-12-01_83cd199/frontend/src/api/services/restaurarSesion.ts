import { isSessionRejected } from '../../utils/sesionFallo';
import { setSession } from '../almacenSesion';
import { sessionRevision } from '../sesionRevision';
import { renewStoredSession } from './sesionRenovacionServicio';
/** Restaura la sesión segura sin publicar resultados de un proveedor desmontado.
 * @param isActive - Permite descartar el resultado si el consumidor se desmontó.
 * @returns `Promise<void>`.
 */
export async function restoreSession(isActive: () => boolean) {
  const revision = sessionRevision();
  try {
    const next = await renewStoredSession();
    if (isActive() && sessionRevision() === revision) setSession(next);
  } catch (error) {
    if (!isSessionRejected(error)) throw error;
    if (isActive() && sessionRevision() === revision) setSession(null);
  }
}
