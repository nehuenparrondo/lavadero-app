import { Link, Redirect } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import { Text } from '../components/atoms/Texto';
import { Screen } from '../components/organisms/Pantalla';
import { useAuth } from '../hooks/useAutenticacion';
WebBrowser.maybeCompleteAuthSession();
/** Destino nativo de AuthSession; el popup devuelve el código al hook iniciador.
 * @returns Vista de OAuthReturn con el contrato de propiedades declarado.
 */
export default function OAuthReturn() {
  const { user } = useAuth();
  return user ? (
    <Redirect href="/" />
  ) : (
    <Screen>
      <Text>Completando el acceso social…</Text>
      <Link href="/sign-in">Volver al inicio de sesión</Link>
    </Screen>
  );
}
