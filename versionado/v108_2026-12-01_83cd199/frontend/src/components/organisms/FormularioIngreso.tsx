import { Link } from 'expo-router';
import { loginFields } from '../../constants/camposAutenticacion';
import { useSignIn } from '../../hooks/useIngreso';
import { useTheme } from '../../hooks/useTema';
import { Card } from '../molecules/Tarjeta';
import { Notice } from '../molecules/Aviso';
import { SectionHeader } from '../molecules/SeccionCabecera';
import { EntityForm } from './EntidadFormulario';
/** Valida email y contraseña y delega el acceso en useSignIn.
 * @param props - Propiedades tipadas: login.
 * @returns Vista de SignInForm con el contrato de propiedades declarado.
 */
export function SignInForm({ login }: { login: ReturnType<typeof useSignIn> }) {
  const { colors } = useTheme();
  return (
    <Card>
      <SectionHeader title="Bienvenido" subtitle="Ingresá para continuar" />
      <Notice error={login.error} />
      <EntityForm
        fields={loginFields}
        onSubmit={login.submit}
        busy={login.busy}
        submitLabel="Ingresar"
      />
      <Link
        href="/sign-up"
        style={{ color: colors.primary, textAlign: 'center', padding: 12 }}
      >
        ¿Primera vez? Creá tu cuenta
      </Link>
      <Link
        href="/forgot-password"
        style={{ color: colors.primary, textAlign: 'center', padding: 12 }}
      >
        ¿Olvidaste tu contraseña?
      </Link>
    </Card>
  );
}
