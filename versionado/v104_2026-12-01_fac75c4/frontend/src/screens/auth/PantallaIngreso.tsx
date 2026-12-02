import type { PropsWithChildren } from 'react';
import { View } from 'react-native';
import { BrandLockup } from '../../components/molecules/MarcaLogotipo';
import { AuthFrame } from '../../components/organisms/MarcoAutenticacion';
import { SignInForm } from '../../components/organisms/FormularioIngreso';
import { SignInPresentation } from '../../components/organisms/PresentacionIngreso';
import { SocialLogins } from '../../components/organisms/SocialIngresos';
import { useSignIn } from '../../hooks/useIngreso';
import { useAuthViewport } from '../../hooks/useAlturaAcceso';
/** Acceso adaptable al espacio visible, sin centrar contenido más alto que el teclado.
 * @returns Presentación y formulario legibles en celular y escritorio.
 */
export function SignInScreen() {
  const login = useSignIn();
  const { width, height } = useAuthViewport();
  const columns = width >= 720 && height >= 600;
  return (
    <AuthFrame>
      <LoginLayout columns={columns}>
        <SignInForm login={login} />
        <SocialLogins />
      </LoginLayout>
    </AuthFrame>
  );
}
/** Presentación amplia solo cuando también hay suficiente altura disponible. */
function LoginLayout({ columns, children }: PropsWithChildren<{ columns: boolean }>) {
  return (
    <View
      style={{
        flexGrow: 1,
        justifyContent: columns ? 'center' : 'flex-start',
        gap: 24,
        flexDirection: columns ? 'row' : 'column',
        paddingVertical: columns ? 36 : 8,
      }}
    >
      {columns ? <SignInPresentation /> : <BrandLockup />}
      <View
        style={{
          flexGrow: 1,
          flexShrink: 0,
          minWidth: 0,
          maxWidth: columns ? 420 : undefined,
          gap: 22,
          justifyContent: columns ? 'center' : 'flex-start',
        }}
      >
        {children}
      </View>
    </View>
  );
}
