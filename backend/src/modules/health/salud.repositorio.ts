import type { RowDataPacket } from 'mysql2/promise';
import { database } from '../../config/baseDeDatos.js';

/** Comprueba disponibilidad y esquema requerido sin escribir ni consultar datos personales.
 * @returns Promesa resuelta solo si los esquemas de mensajes y reprogramación están disponibles.
 * @throws Error Si falta configuración, conectividad o alguna migración requerida.
 */
export async function checkDatabase(): Promise<void> {
  if (!database) throw new Error('Base de datos sin configurar.');
  const [migrations] = await database.query<RowDataPacket[]>(
    'SELECT name FROM migraciones_esquema WHERE name IN (?,?)',
    ['021_ratings_and_team_notices.sql', '022_rescheduling_and_cancellation_history.sql'],
  );
  if (migrations.length !== 2)
    throw new Error('Falta aplicar el esquema de mensajes o reprogramación.');
  await database.query('SELECT rating FROM mensajes_cliente LIMIT 0');
  await database.query(`SELECT n.id,r.notice_id FROM avisos_equipo n
    LEFT JOIN lecturas_avisos_equipo r ON r.notice_id=n.id LIMIT 0`);
  await database.query(
    'SELECT elapsed_seconds,classification FROM cancelaciones_turno LIMIT 0',
  );
  await database.query('SELECT starts_at,changed_at FROM reprogramaciones_turno LIMIT 0');
}
