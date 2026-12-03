import type { Actor } from '../../types/dominio.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import { isoTime } from './horarios.js';
import { listCancellationEvents } from './cancelacionHistorial.repositorio.js';
import type { CancellationEvent } from './cancelacionHistorial.repositorio.js';

/** Presenta la auditoría con tiempos UTC y segundos numéricos.
 * @param event Evento persistido sin inferir su motivo real.
 * @returns Fechas públicas e intervalo guardado.
 */
export function presentCancellationEvent(event: CancellationEvent) {
  return {
    ...event,
    bookedAt: isoTime(event.bookedAt),
    cancelledAt: isoTime(event.cancelledAt),
    startsAt: isoTime(event.startsAt),
    elapsedSeconds: Number(event.elapsedSeconds),
  };
}

/** Mantiene la autorización aun si se invoca fuera de la ruta.
 * @param actor Cuenta autenticada con rol vigente.
 * @param page Página validada.
 * @param limit Tamaño validado.
 * @returns Historial permanente paginado, reservado a administración.
 */
export async function cancellationHistory(actor: Actor, page: number, limit: number) {
  if (actor.role !== 'admin') throw new ForbiddenError();
  const result = await listCancellationEvents(page, limit);
  return { ...result, items: result.items.map(presentCancellationEvent) };
}
