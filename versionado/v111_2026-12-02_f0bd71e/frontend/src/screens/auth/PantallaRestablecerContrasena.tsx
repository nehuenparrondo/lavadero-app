import { RecoveryRequestLink } from '../../components/molecules/RecuperacionSolicitudEnlace';
import { Card } from '../../components/molecules/Tarjeta';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { AuthReturnLink } from '../../components/molecules/AutenticacionRegresoEnlace';
import { PasswordResetForm } from '../../components/organisms/ContrasenaRestablecerFormulario';
import { RecoveryScreen } from '../../components/organisms/PantallaRecuperacion';
import { usePasswordReset } from '../../hooks/useRecuperarContrasena';
import { useResetToken } from '../../hooks/useRestablecerToken';
/** El token se consume solo al confirmar la nueva contraseña; abrir el correo no lo consume.
 * @returns Formulario de restablecimiento o instrucción de solicitar un enlace válido.
 */
export function ResetPasswordScreen() {
  const token = useResetToken();
  const p = usePasswordReset(token);
  const error =
    p.error ||
    (!token ? 'Abrí el enlace completo de Mailtrap. Si recargaste, volvé al correo.' : '');
  return (
    <RecoveryScreen>
      <Card>
        <SectionHeader
          title="Elegí tu nueva contraseña"
          subtitle="Usá al menos 12 caracteres."
        />
        <Notice error={error} message={p.message} />
        {token && !p.done && <PasswordResetForm submit={p.submit} busy={p.busy} />}
        <RecoveryRequestLink />
        <AuthReturnLink />
      </Card>
    </RecoveryScreen>
  );
}
