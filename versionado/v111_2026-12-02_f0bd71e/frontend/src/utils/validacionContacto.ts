/** Admite patentes antiguas y actuales con margen, sin consultar un registro oficial.
 * @param value Texto escrito; admite espacios y guiones de presentación.
 * @returns true para 5–9 caracteres, 1–5 letras y 2–7 números.
 */
export function validPlate(value: string) {
  const plate = value.trim().replace(/[ -]/gu, '').toUpperCase();
  const letters = plate.match(/[A-Z]/gu)?.length ?? 0;
  const digits = plate.match(/\d/gu)?.length ?? 0;
  return (
    value.trim().length <= 20 &&
    /^[A-Z0-9]{5,9}$/u.test(plate) &&
    letters >= 1 &&
    letters <= 5 &&
    digits >= 2 &&
    digits <= 7
  );
}
/** Limpia lo pegado/escrito en un teléfono sin aceptar signos ni letras.
 * @param value Entrada del formulario.
 * @returns Hasta 17 dígitos ASCII.
 */
export function phoneDigits(value: string) {
  return value.replace(/[^0-9]/gu, '').slice(0, 17);
}
