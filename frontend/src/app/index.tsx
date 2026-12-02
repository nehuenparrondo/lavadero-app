import { Redirect } from 'expo-router';
import { useAuth } from '../hooks/useAutenticacion';
import { homeDestination } from '../utils/inicioDestino';
/** Entrada dirige al árbol del rol autorizado.
 * @returns Vista de Index con el contrato de propiedades declarado.
 */
export default function Index() {
  const { user } = useAuth();
  return <Redirect href={homeDestination(user?.role)} />;
}
