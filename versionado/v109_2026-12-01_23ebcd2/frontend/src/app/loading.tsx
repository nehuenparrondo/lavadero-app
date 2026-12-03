import { Redirect, useLocalSearchParams } from 'expo-router';
import { Screen } from '../components/organisms/Pantalla';
import { LoadingState } from '../components/molecules/CargaEstado';
import { Notice } from '../components/molecules/Aviso';
import { useAuth } from '../hooks/useAutenticacion';
import { restoreDestination } from '../utils/restaurarDestino';

/** Mantiene el navegador montado mientras se restaura y verifica la sesión.
 * @returns Vista de LoadingRoute con el contrato de propiedades declarado.
 */
export default function LoadingRoute() {
  const { restoring, user, restoreError, retryRestore } = useAuth();
  const { returnTo } = useLocalSearchParams<{ returnTo?: string }>();
  if (restoreError)
    return (
      <Screen>
        <Notice error={restoreError} onRetry={retryRestore} />
      </Screen>
    );
  return restoring ? (
    <Screen>
      <LoadingState label="Verificando tu sesión…" />
    </Screen>
  ) : (
    <Redirect href={user ? restoreDestination(returnTo, user.role) : '/sign-in'} />
  );
}
