import type { Role } from '../types/entidades';
/** Unifica el destino del logo y la entrada de la aplicación.
 * @param role Rol de la sesión verificada; ausente cuando no hay sesión.
 * @returns Pantalla principal correspondiente a los permisos actuales.
 */
export function homeDestination(role?: Role) {
  if (!role) return '/sign-in' as const;
  return {
    admin: '/(admin)/dashboard',
    employee: '/(employee)/agenda',
    client: '/(client)/home',
  }[role] as '/(admin)/dashboard' | '/(employee)/agenda' | '/(client)/home';
}
