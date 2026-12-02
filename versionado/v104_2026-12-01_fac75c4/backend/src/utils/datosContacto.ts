import { z } from 'zod';
/** Teléfono opcional: solo dígitos ASCII, hasta 17; el vacío permite omitirlo. */
export const phoneSchema = z
  .string()
  .max(17, 'Usá hasta 17 números.')
  .regex(/^\d*$/u, 'El teléfono solo admite números.');
/** Patentes argentinas ordinarias: auto y moto, anteriores y Mercosur; se normaliza presentación. */
export const plateSchema = z
  .string()
  .trim()
  .max(16)
  .transform((v) => v.replace(/[ -]/gu, '').toUpperCase())
  .pipe(
    z
      .string()
      .regex(
        /^(?:[A-Z]{3}\d{3}|[A-Z]{2}\d{3}[A-Z]{2}|\d{3}[A-Z]{3}|[A-Z]\d{3}[A-Z]{3})$/u,
        'Usá una patente argentina válida: ABC123, AB123CD, 123ABC o A123BCD.',
      ),
  );
