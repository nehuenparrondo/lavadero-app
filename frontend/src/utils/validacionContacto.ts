/** Patentes argentinas ordinarias de auto/moto, con y sin Mercosur.
 * @param value Texto escrito; admite espacios y guiones de presentación.
 * @returns true si la patente normalizada tiene un formato ordinario válido.
 */
export function validPlate(value: string) {
  return /^(?:[A-Z]{3}\d{3}|[A-Z]{2}\d{3}[A-Z]{2}|\d{3}[A-Z]{3}|[A-Z]\d{3}[A-Z]{3})$/u.test(
    value.replace(/[ -]/gu, '').toUpperCase(),
  );
}
/** Limpia lo pegado/escrito en un teléfono sin aceptar signos ni letras.
 * @param value Entrada del formulario.
 * @returns Hasta 17 dígitos ASCII.
 */
export function phoneDigits(value: string) {
  return value.replace(/[^0-9]/gu, '').slice(0, 17);
}
