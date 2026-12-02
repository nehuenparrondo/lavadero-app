import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AuthProvider } from '../context/ContextoAutenticacion';
import { ThemeProvider } from '../context/ContextoTema';
import { RootNavigation } from '../navigation/NavegacionPrincipal';
/** Raíz Expo Router: proveedores separados de rutas y pantallas.
 * @returns Vista de RootLayout con el contrato de propiedades declarado.
 */
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <AuthProvider>
          <RootNavigation />
        </AuthProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
/** Export reservado para que Router gestione errores de navegación. */
export { ErrorBoundary } from 'expo-router';
