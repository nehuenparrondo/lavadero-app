import type { RowDataPacket } from 'mysql2/promise';
import { database } from '../../config/baseDeDatos.js';

/** Comprueba disponibilidad y esquema requerido sin escribir ni consultar datos personales.
 * @returns Promesa resuelta solo si la migración 021 y sus columnas están disponibles.
 * @throws Error Si falta configuración, conectividad o el esquema requerido por los mensajes y estrellas.
 */
export async function checkDatabase(): Promise<void> {
  if (!database) throw new Error('Base de datos sin configurar.');
  const [migrations] = await database.query<RowDataPacket[]>(
    'SELECT name FROM migraciones_esquema WHERE name=?',
    ['021_ratings_and_team_notices.sql'],
  );
  if (!migrations.length)
    throw new Error('Falta aplicar el esquema de valoraciones y avisos.');
  await database.query('SELECT rating FROM mensajes_cliente LIMIT 0');
  await database.query(`SELECT n.id,r.notice_id FROM avisos_equipo n
    LEFT JOIN lecturas_avisos_equipo r ON r.notice_id=n.id LIMIT 0`);
}
