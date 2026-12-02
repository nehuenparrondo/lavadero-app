import type { RowDataPacket } from 'mysql2/promise';
import type { Executor } from '../../utils/baseDeDatos.js';
import { rows, execute } from '../../utils/baseDeDatos.js';
/** Turno abierto bloqueado para impedir que un pago compita con el recálculo. */
export interface OpenVehicleAppointment extends RowDataPacket {
  id: string;
  status: string;
  paidCents: number;
  totalCents: number;
}
/** Bloquea los turnos abiertos; los cerrados conservan sus importes históricos.
 * @param vehicleId Vehículo previamente autorizado.
 * @param executor Conexión con el bloqueo de configuración adquirido.
 * @returns Turnos abiertos y sus importes en centavos.
 */
export function openVehicleAppointments(vehicleId: string, executor: Executor) {
  return rows<OpenVehicleAppointment>(
    `SELECT CAST(a.id AS CHAR) id,s.code status,
 (SELECT COALESCE(SUM(amount_cents),0) FROM pagos WHERE appointment_id=a.id) paidCents,
 (SELECT COALESCE(SUM(applied_price_cents),0) FROM servicios_turno WHERE appointment_id=a.id) totalCents
 FROM turnos a JOIN estados_turno s ON s.id=a.status_id WHERE a.vehicle_id=?
 AND s.code IN ('pending','confirmed','in_progress','awaiting_review') ORDER BY a.id FOR UPDATE`,
    [vehicleId],
    executor,
  );
}
/** Lee los servicios del contrato dentro de su transacción.
 * @param id Turno bloqueado.
 * @param executor Conexión del recálculo.
 * @returns IDs contratados; no modifica nombre ni duración históricos.
 */
export function contractedServices(id: string, executor: Executor) {
  return rows<RowDataPacket & { serviceId: string }>(
    'SELECT CAST(service_id AS CHAR) serviceId FROM servicios_turno WHERE appointment_id=?',
    [id],
    executor,
  );
}
/** Actualiza tarifas, categoría y nota de auditoría de forma atómica.
 * @param id Turno sin iniciar y sin pagos.
 * @param typeId Nueva categoría autorizada.
 * @param prices Tarifas vigentes para cada servicio contratado.
 * @param actorId Autor autenticado de la edición.
 * @param oldTotal Total anterior, para conservar evidencia del cambio.
 * @param executor Conexión del recálculo.
 * @returns Promesa sin valor después de guardar todas las filas.
 */
export async function saveRepricing(
  id: string,
  typeId: string,
  prices: { serviceId: string; priceCents: number }[],
  actorId: string,
  oldTotal: number,
  executor: Executor,
) {
  for (const price of prices)
    await execute(
      'UPDATE servicios_turno SET applied_price_cents=? WHERE appointment_id=? AND service_id=?',
      [price.priceCents, id, price.serviceId],
      executor,
    );
  await execute(
    'UPDATE turnos SET reserved_vehicle_type_id=?,version=version+1 WHERE id=?',
    [typeId, id],
    executor,
  );
  const total = prices.reduce((sum, p) => sum + Number(p.priceCents), 0);
  await execute(
    'INSERT INTO notas_turno(appointment_id,author_id,body) VALUES(?,?,?)',
    [
      id,
      actorId,
      `Cambio de categoría del vehículo a tipo ${typeId}. Tarifa anterior: $${Number(oldTotal) / 100} ARS. Nueva tarifa: $${total / 100} ARS. Servicios contratados conservados.`,
    ],
    executor,
  );
}
