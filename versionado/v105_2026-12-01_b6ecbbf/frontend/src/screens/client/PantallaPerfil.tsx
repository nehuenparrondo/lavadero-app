import { Card } from '../../components/molecules/Tarjeta';
import { Notice } from '../../components/molecules/Aviso';
import { EntityForm } from '../../components/organisms/EntidadFormulario';
import { ProfileIdentity } from '../../components/organisms/PerfilIdentidad';
import { ProfileHeader } from '../../components/organisms/PerfilCabecera';
import { ProfilePasswordForm } from '../../components/organisms/PerfilContrasenaFormulario';
import { Screen } from '../../components/organisms/Pantalla';
import { useProfile } from '../../hooks/usePerfil';
/** Perfil compartido por los tres roles, contraseña local y salida confirmada desde la cabecera.
 * @returns Vista de ProfileScreen con el contrato de propiedades declarado.
 */
export function ProfileScreen() {
  const p = useProfile();
  return (
    <Screen>
      <ProfileHeader />
      <ProfileIdentity p={p} />
      <Notice error={p.error} message={p.message} />
      <Card>
        <EntityForm
          fields={p.fields}
          initialValues={p.initialValues}
          onSubmit={p.save}
          busy={p.busy}
          submitLabel="Guardar perfil"
        />
      </Card>
      {p.user?.hasPassword && <ProfilePasswordForm p={p} />}
    </Screen>
  );
}
