import type { Settings } from '../types/entidades';
/** Presenta configuración remota como campos de texto sin alterar zona ni moneda.
 * @param data - Datos del recurso que se adaptan al contrato de salida.
 * @returns `{ days: string; opensAt: string; closesAt: string; capacity: string; cancellation: string; step: string; } | { days?: never; opensAt?: never; closesAt?: never; capacity?: never; cancellation?: never; step?: never; }`.
 */
export function settingsInitialValues(data: Settings | null) {
  return data
    ? {
        days: data.hours.map((h) => h.weekday).join(','),
        opensAt: data.hours[0]?.opensAt.slice(0, 5) ?? '09:30',
        closesAt: data.hours[0]?.closesAt.slice(0, 5) ?? '21:30',
        capacity: String(data.simultaneousCapacity),
        cancellation: String(data.cancellationNoticeMinutes),
        step: String(data.slotStepMinutes),
      }
    : {};
}
