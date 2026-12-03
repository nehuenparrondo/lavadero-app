import type { RowDataPacket } from 'mysql2/promise';
import { execute, rows, type Executor } from '../../utils/baseDeDatos.js';

/** Evento persistente compartido por el equipo; cada cuenta confirma su propia lectura. */
export interface TeamNotice extends RowDataPacket {
  id: string;
  appointmentId: string;
  kind: 'cancellation' | 'note';
  body: string;
  createdAt: string;
  startsAt: string;
  clientName: string;
  plate: string | null;
}

/** Guarda un aviso junto con la nota o la cancelación que lo origina.
 * @param id Turno autorizado y bloqueado por el servicio.
 * @param authorId Cliente autenticado que originó el evento.
 * @param kind Cancelación o mensaje del cliente.
 * @param body Motivo o texto, validado antes de entrar al repositorio.
 * @param executor Conexión de la misma transacción del evento.
 * @returns Resultado SQL; el aviso no existe si la operación se revierte.
 */
export function insertTeamNotice(
  id: string,
  authorId: string,
  kind: TeamNotice['kind'],
  body: string,
  executor: Executor,
) {
  return execute(
    'INSERT INTO avisos_equipo(appointment_id,author_id,kind,body) VALUES(?,?,?,?)',
    [id, authorId, kind, body],
    executor,
  );
}

/** Consulta avisos no leídos sin usar una marca global que los oculte a otros empleados.
 * @param userId Cuenta del equipo autenticada; no se toma de la consulta pública.
 * @returns Cincuenta eventos y total pendiente para mostrar un contador exacto.
 */
export async function listTeamNotices(userId: string) {
  const unread = ` FROM avisos_equipo n LEFT JOIN lecturas_avisos_equipo r ON r.notice_id=n.id AND r.user_id=? WHERE r.notice_id IS NULL`;
  const items = await rows<TeamNotice>(
    `SELECT CAST(n.id AS CHAR) id,CAST(n.appointment_id AS CHAR) appointmentId,
    n.kind,n.body,n.created_at createdAt,a.starts_at startsAt,CONCAT(c.first_name,' ',c.last_name) clientName,v.plate
    FROM avisos_equipo n JOIN turnos a ON a.id=n.appointment_id JOIN usuarios c ON c.id=n.author_id
    LEFT JOIN vehiculos v ON v.id=a.vehicle_id LEFT JOIN lecturas_avisos_equipo r ON r.notice_id=n.id AND r.user_id=?
    WHERE r.notice_id IS NULL ORDER BY n.id DESC LIMIT 50`,
    [userId],
  );
  const [count] = await rows<RowDataPacket>('SELECT COUNT(*) total' + unread, [userId]);
  return { items, total: Number(count?.total ?? 0) };
}

/** Confirma solo la lectura de la cuenta actual y conserva la primera fecha.
 * @param id Identificador validado del aviso que debe existir.
 * @param userId Cuenta del equipo obtenida de la sesión.
 * @returns Resultado SQL; repetir la lectura es idempotente.
 */
export function markTeamNoticeRead(id: string, userId: string) {
  return execute(
    `INSERT INTO lecturas_avisos_equipo(notice_id,user_id)
    SELECT id,? FROM avisos_equipo WHERE id=? ON DUPLICATE KEY UPDATE read_at=read_at`,
    [userId, id],
  );
}
