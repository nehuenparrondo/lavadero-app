import { createSessionRenewal } from '../../utils/sesionRenovacion';
import { isSessionRejected } from '../../utils/sesionFallo';
import { readStoredCredential, storeRefresh, deleteRefresh } from '../almacenamientoSesion';
import { runSessionExclusive } from '../sesionBloqueo';
import { refreshSession } from './autenticacionServicio';
const renew = createSessionRenewal({
  read: readStoredCredential,
  save: (next) => storeRefresh(next.refreshToken, next.user.id),
  remove: deleteRefresh,
  exchange: refreshSession,
  exclusive: runSessionExclusive,
  rejected: isSessionRejected,
});
/** Única vía de rotación usada por restauración e interceptor; evita reuso accidental del refresh.
 * @returns Sesión validada en servidor o null si el usuario cerró sesión; puede rechazar por red o revocación.
 */
export function renewStoredSession() {
  return renew();
}
