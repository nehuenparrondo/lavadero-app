import { DateTime } from 'luxon';
import { AppError } from '../../errors/AplicacionError.js';

/** Convierte un rango inclusivo de días argentinos en límites UTC indexables.
 * @param input Fecha exacta antigua o extremos independientes desde/hasta.
 * @param timeZone Zona IANA del negocio, no la del dispositivo ni del servidor.
 * @returns Predicados cerrados y parámetros para starts_at; nunca SQL del usuario.
 */
export function agendaDateRange(
  input: { date?: string | undefined; from?: string | undefined; to?: string | undefined },
  timeZone: string,
) {
  const from = input.from ?? input.date;
  const to = input.to ?? input.date;
  if (from && to && from > to)
    throw new AppError(400, 'INVALID_DATE_RANGE', 'Desde debe ser anterior o igual a Hasta.');
  const conditions: string[] = [];
  const values: string[] = [];
  if (from) {
    conditions.push('a.starts_at>=?');
    values.push(bound(from, timeZone, false));
  }
  if (to) {
    conditions.push('a.starts_at<?');
    values.push(bound(to, timeZone, true));
  }
  return { conditions, values };
}

/** El límite final incluye todo el día Hasta y admite el cambio de mes o año. */
function bound(value: string, timeZone: string, next: boolean) {
  const day = DateTime.fromISO(value, { zone: timeZone });
  if (!day.isValid) throw new AppError(400, 'INVALID_DATE', 'Fecha inválida.');
  return (next ? day.plus({ days: 1 }) : day).toUTC().toSQL({ includeOffset: false })!;
}
