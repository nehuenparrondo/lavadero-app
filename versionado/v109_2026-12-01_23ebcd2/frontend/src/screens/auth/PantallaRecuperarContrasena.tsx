import { Card } from '../../components/molecules/Tarjeta';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { AuthReturnLink } from '../../components/molecules/AutenticacionRegresoEnlace';
import { Text } from '../../components/atoms/Texto';
import { EntityForm } from '../../components/organisms/EntidadFormulario';
import { RecoveryScreen } from '../../components/organisms/PantallaRecuperacion';
import { recoveryFields } from '../../constants/recuperacionCampos';
import { usePasswordRecovery } from '../../hooks/useRecuperarContrasena';
/** Recuperación guiada; informa explícitamente el destino Sandbox de esta demostración.
 * @returns Formulario público y confirmación genérica.
 */
export function ForgotPasswordScreen() {
  const p = usePasswordRecovery();
  return (
    <RecoveryScreen>
      <Card>
        <SectionHeader
          title="Recuperá tu acceso"
          subtitle="Te ayudamos a volver a tu cuenta."
        />
        <Text>
          Escribí el correo con el que te registraste. El enlace vence a los 15 minutos y sirve
          una sola vez.
        </Text>
        <Notice message="Modo demostración: los mensajes se capturan en Mailtrap Sandbox. No llegan a tu casilla de correo." />
        <Notice error={p.error} message={p.message} />
        {!p.sent && (
          <EntityForm
            fields={recoveryFields}
            onSubmit={p.submit}
            busy={p.busy}
            submitLabel="Solicitar enlace"
          />
        )}
        <AuthReturnLink />
      </Card>
    </RecoveryScreen>
  );
}
