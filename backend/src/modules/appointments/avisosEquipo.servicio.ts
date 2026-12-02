import type { Actor } from '../../types/dominio.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import { listTeamNotices, markTeamNoticeRead } from './avisosEquipo.repositorio.js';
import { isoTime } from './horarios.js';

/** Lista avisos de la agenda compartida exclusivamente para el equipo.
 * @param actor Identidad autenticada de empleado o administración.
 * @returns Eventos pendientes con fechas ISO y total propio de lectura.
 */
export async function teamNotices(actor: Actor) {
  assertTeam(actor);
  const result = await listTeamNotices(actor.id);
  return {
    ...result,
    items: result.items.map((item) => ({
      ...item,
      createdAt: isoTime(item.createdAt),
      startsAt: isoTime(item.startsAt),
    })),
  };
}

/** Confirma lectura propia sin borrar el aviso del resto del equipo.
 * @param actor Identidad de quien leyó el aviso.
 * @param id Identificador validado del aviso, nunca de una cuenta elegida por el cliente.
 * @returns Confirmación idempotente.
 */
export async function acknowledgeTeamNotice(actor: Actor, id: string) {
  assertTeam(actor);
  await markTeamNoticeRead(id, actor.id);
  return { read: true };
}

/** Mantiene el permiso incluso cuando el servicio se invoca fuera de las rutas HTTP. */
function assertTeam(actor: Actor) {
  if (actor.role !== 'admin' && actor.role !== 'employee') throw new ForbiddenError();
}
