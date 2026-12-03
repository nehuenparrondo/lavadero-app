import { Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../hooks/useAutenticacion';
import { homeDestination } from '../../utils/inicioDestino';
import { BrandLockup } from '../molecules/MarcaLogotipo';
/** Hace que la marca permita regresar al menú tanto en celular como en escritorio.
 * @param props Variante de contraste usada por la barra lateral.
 * @returns Acceso accesible a la pantalla principal del rol autenticado.
 */
export function HomeBrand({ inverse = false }: { inverse?: boolean }) {
  const { user } = useAuth();
  const router = useRouter();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ir al menú principal"
      onPress={() => router.navigate(homeDestination(user?.role))}
    >
      <BrandLockup inverse={inverse} />
    </Pressable>
  );
}
