import type { TextInputProps } from 'react-native';
import type { FormFieldDefinition } from '../types/formulario';
/** Propiedades nativas del campo según su semántica, sin estado ni acceso a red.
 * @param field Definición del formulario.
 * @returns Teclado, privacidad y límites adecuados para la entrada.
 */
export function fieldInputProps(field: FormFieldDefinition): TextInputProps {
  return {
    placeholder: field.placeholder ?? '',
    multiline: field.kind === 'textarea',
    maxLength: field.kind === 'phone' ? 17 : field.maxLength,
    style:
      field.kind === 'textarea' ? { minHeight: 105, textAlignVertical: 'top' } : undefined,
    secureTextEntry: field.kind === 'password',
    autoCapitalize: field.kind === 'email' || field.kind === 'password' ? 'none' : 'sentences',
    autoCorrect: !['email', 'password', 'plate', 'phone'].includes(field.kind ?? ''),
    keyboardType:
      field.kind === 'email'
        ? 'email-address'
        : field.kind === 'phone'
          ? 'number-pad'
          : field.kind === 'number' || field.kind === 'money'
            ? 'decimal-pad'
            : 'default',
  };
}
