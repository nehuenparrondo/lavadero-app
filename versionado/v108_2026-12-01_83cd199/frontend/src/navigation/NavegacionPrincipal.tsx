import { Stack } from 'expo-router';
import { ConnectionNotice } from '../components/molecules/ConexionAviso';
import { StatusBar } from 'expo-status-bar';
import { rootRoutes } from '../constants/raizRutas';
import { useAuth } from '../hooks/useAutenticacion';
import { useRestoreDestination } from '../hooks/useRestaurarDestino';
import { useTheme } from '../hooks/useTema';
import { stackOptions } from '../utils/navegacionOpciones';
import { hasRouteAccess } from '../utils/rutaAcceso';
/** Mantiene el stack montado mientras restaura sesión y aplica guardas por ruta.
 * @returns Vista de RootNavigation con el contrato de propiedades declarado.
 */
export function RootNavigation() {
  const { user, restoring } = useAuth();
  const { dark, colors } = useTheme();
  const loading = useRestoreDestination(restoring);
  const redirect = restoring ? loading : user ? '/' : '/sign-in';
  return (
    <>
      <StatusBar style={dark ? 'light' : 'dark'} />
      <Stack screenOptions={stackOptions(colors)}>
        {rootRoutes.map((route) => (
          <Stack.Protected
            key={route.name}
            guard={hasRouteAccess(route.access, user, restoring)}
            redirectTo={redirect}
          >
            <Stack.Screen name={route.name} options={route.options} />
          </Stack.Protected>
        ))}
      </Stack>
      <ConnectionNotice />
    </>
  );
}
