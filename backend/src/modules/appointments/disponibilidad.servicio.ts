import { DateTime } from 'luxon';
import type { z } from 'zod';
import { AppError } from '../../errors/AplicacionError.js';
import type { Actor } from '../../types/dominio.js';
import { readHours, readSettings } from '../settings/configuracion.repositorio.js';
import { overlapping } from './turnos.repositorio.js';
import type { availabilitySchema } from './turnos.esquema.js';
import { unavailableReason } from './disponibilidad.motivo.js';
import { quote } from './cotizacionReserva.servicio.js';
import { canBookSlot } from './horarioReserva.servicio.js';
import { bookingIntervals } from './intervalos.js';
import { businessWindow, sqlTime } from './horarios.js';

/** Genera opciones de inicio respetando duración completa, capacidad y vehículo.
 * @param current - Identidad o entidad actual usada para conservar sus invariantes.
 * @param input - Entrada validada por el esquema del caso de uso.
 * @returns `Promise<{ items: import("./turnos.tipos.js").QuoteItem[]; totalCents: number; durationMinutes: number; slots: string[]; currencyCode: string; }>`.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function availability(current: Actor, input: z.infer<typeof availabilitySchema>) {
  const settings = await readSettings();
  if (!settings)
    throw new AppError(503, 'SETTINGS_MISSING', 'El negocio requiere configuración.');
  const quoted = await quote(current, input);
  const hours = await readHours();
  const window = businessWindow(input.date, settings, hours);
  const booked = window
    ? await overlapping(sqlTime(window.open), sqlTime(window.close), undefined)
    : [];
  const intervals = bookingIntervals(booked);
  const slots = availableStarts(
    window,
    quoted.durationMinutes,
    settings,
    intervals,
    quoted.vehicle?.id ?? null,
  );
  return {
    items: quoted.items,
    totalCents: quoted.totalCents,
    durationMinutes: quoted.durationMinutes,
    slots,
    unavailableReason: unavailableReason(window, quoted.durationMinutes, slots),
    currencyCode: settings.currencyCode,
  };
}

/** Recorre la grilla sin confundir el paso de inicios con la duración del lavado.
 * @param window Apertura y cierre UTC del día, o null si está cerrado.
 * @param durationMinutes Duración histórica o cotizada del lavado.
 * @param settings Capacidad y paso de agenda vigentes.
 * @param intervals Turnos que ocupan capacidad.
 * @param vehicleId Vehículo que no puede reservarse simultáneamente.
 * @returns Inicios ISO disponibles, sin reservarlos todavía.
 */
export function availableStarts(
  window: ReturnType<typeof businessWindow>,
  durationMinutes: number,
  settings: NonNullable<Awaited<ReturnType<typeof readSettings>>>,
  intervals: ReturnType<typeof bookingIntervals>,
  vehicleId: string | null,
) {
  if (!window) return [];
  const slots: string[] = [];
  const duration = durationMinutes * 60000;
  for (
    let start = window.open;
    start + duration <= window.close;
    start += settings.slotStepMinutes * 60000
  ) {
    if (
      start > Date.now() &&
      canBookSlot(start, start + duration, settings.simultaneousCapacity, intervals, vehicleId)
    )
      slots.push(DateTime.fromMillis(start, { zone: 'utc' }).toISO()!);
  }
  return slots;
}
