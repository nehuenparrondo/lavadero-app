import { z } from 'zod';
/** Teléfono opcional: solo dígitos ASCII, hasta 17; el vacío permite omitirlo. */
export const phoneSchema = z
  .string()
  .max(17, 'Usá hasta 17 números.')
  .regex(/^\d*$/u, 'El teléfono solo admite números.');
/** Admite formatos antiguos y actuales sin confundir validación con un registro oficial.
 * @param value Patente normalizada, sin espacios ni guiones.
 * @returns Indica si conserva una combinación razonable de letras y números.
 */
function reasonablePlate(value: string) {
  const letters = value.match(/[A-Z]/gu)?.length ?? 0;
  const digits = value.match(/\d/gu)?.length ?? 0;
  return (
    /^[A-Z0-9]{5,9}$/u.test(value) &&
    letters >= 1 &&
    letters <= 5 &&
    digits >= 2 &&
    digits <= 7
  );
}
/** Normaliza la presentación; acepta patentes provinciales, anteriores y Mercosur. */
export const plateSchema = z
  .string()
  .trim()
  .max(20)
  .transform((v) => v.replace(/[ -]/gu, '').toUpperCase())
  .pipe(
    z
      .string()
      .refine(
        reasonablePlate,
        'Usá entre 5 y 9 caracteres: de 1 a 5 letras y de 2 a 7 números.',
      ),
  )
  .describe(
    'Patente de 5 a 9 caracteres, con 1–5 letras y 2–7 números; admite espacios y guiones.',
  );
