import type { RowDataPacket } from 'mysql2/promise';
import type { Executor } from '../../utils/baseDeDatos.js';
import { execute, rows } from '../../utils/baseDeDatos.js';
import type { Role } from '../../types/dominio.js';

/** Evento inmutable, independiente del estado actual del turno. */
export interface CancellationEvent extends RowDataPacket {
  id: string;
  appointmentId: string;
  clientName: string;
  actorName: string;
  actorRole: Role;
  reason: string | null;
  bookedAt: string;
  cancelledAt: string;
  startsAt: string;
  elapsedSeconds: number;
  classification: string;
}
const select = `SELECT CAST(x.id AS CHAR) id,CAST(x.appointment_id AS CHAR) appointmentId,
 CONCAT(c.first_name,' ',c.last_name) clientName,CONCAT(u.first_name,' ',u.last_name) actorName,
 x.actor_role actorRole,x.reason,x.booked_at bookedAt,x.cancelled_at cancelledAt,
 x.starts_at startsAt,x.elapsed_seconds elapsedSeconds,x.classification
 FROM cancelaciones_turno x JOIN turnos a ON a.id=x.appointment_id
 LEFT JOIN usuarios c ON c.id=a.client_id JOIN usuarios u ON u.id=x.cancelled_by_id`;

/** Guarda tiempos y motivo dentro de la misma transacción de cancelación.
 * @param event Datos calculados por el servidor, sin fechas ni rol elegidos por el cliente.
 * @param executor Transacción que bloquea el turno y su agenda.
 * @returns Resultado de insertar el evento histórico.
 */
export function insertCancellationEvent(
  event: {
    appointmentId: string;
    actorId: string;
    actorRole: Role;
    reason: string;
    bookedAt: string;
    cancelledAt: string;
    startsAt: string;
    elapsedSeconds: number;
    classification: string;
  },
  executor: Executor,
) {
  return execute(
    `INSERT INTO cancelaciones_turno
    (appointment_id,cancelled_by_id,actor_role,reason,booked_at,cancelled_at,starts_at,elapsed_seconds,classification)
    VALUES(?,?,?,?,?,?,?,?,?)`,
    [
      event.appointmentId,
      event.actorId,
      event.actorRole,
      event.reason,
      event.bookedAt,
      event.cancelledAt,
      event.startsAt,
      event.elapsedSeconds,
      event.classification,
    ],
    executor,
  );
}

/** Lista permanente de cancelaciones propias del cliente, solo para administración.
 * @param page Página solicitada desde uno.
 * @param limit Límite validado por el esquema de paginación.
 * @returns Eventos más recientes y total, incluso si sus turnos ya se reprogramaron.
 */
export async function listCancellationEvents(page: number, limit: number) {
  const items = await rows<CancellationEvent>(
    select +
      " WHERE x.actor_role='client' ORDER BY x.cancelled_at DESC,x.id DESC LIMIT ? OFFSET ?",
    [limit, (page - 1) * limit],
  );
  const [count] = await rows<RowDataPacket>(
    "SELECT COUNT(*) total FROM cancelaciones_turno WHERE actor_role='client'",
  );
  return { items, total: Number(count?.total ?? 0), page, limit };
}

/** Consulta eventos de un turno ya autorizado por el servicio.
 * @param id Turno consultado por administración.
 * @returns Todas sus cancelaciones sin depender del estado actual.
 */
export function appointmentCancellationEvents(id: string) {
  return rows<CancellationEvent>(select + ' WHERE x.appointment_id=? ORDER BY x.id DESC', [
    id,
  ]);
}
