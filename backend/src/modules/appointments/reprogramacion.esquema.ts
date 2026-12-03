import { z } from 'zod';
/** Fechas y versión son los únicos datos editables; no acepta un ID nuevo ni autor. */
export const rescheduleSchema = z
  .object({
    startsAt: z.string().datetime({ offset: true }),
    version: z.number().int().nonnegative(),
  })
  .strict();
/** Día local válido; businessWindow también comprueba fechas inexistentes. */
export const rescheduleDateSchema = z
  .object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/u) })
  .strict();
