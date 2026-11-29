import { Card } from '../../components/molecules/Tarjeta';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { EntityForm } from '../../components/organisms/EntidadFormulario';
import { Screen } from '../../components/organisms/Pantalla';
import { registerFields } from '../../constants/camposAutenticacion';
import { useSignIn } from '../../hooks/useIngreso';
/** Registro de clientes con validación por campo.
 * @returns Vista de SignUpScreen con el contrato de propiedades declarado.
 */
export function SignUpScreen() {
  const register = useSignIn(true);
  return (
    <Screen>
      <SectionHeader title="Empecemos" subtitle="Creá tu cuenta y reservá el primer lavado." />
      <Card>
        <Notice error={register.error} />
        <EntityForm
          fields={registerFields}
          onSubmit={register.submit}
          busy={register.busy}
          submitLabel="Crear mi cuenta"
        />
      </Card>
    </Screen>
  );
}
