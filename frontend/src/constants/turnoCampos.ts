import type { FormFieldDefinition } from '../types/formulario';

/** Motivo obligatorio visible al cliente y conservado con la cancelación. */
export const cancellationFields: FormFieldDefinition[] = [
  {
    name: 'reason',
    label: 'Motivo de cancelación',
    kind: 'textarea',
    required: true,
    minLength: 1,
    maxLength: 500,
    placeholder: 'Explicá por qué se cancela el turno.',
  },
];

/** Observación del equipo, atribuida en el servidor a quien la escribe. */
export const appointmentNoteFields: FormFieldDefinition[] = [
  {
    name: 'body',
    label: 'Mensaje para el cliente o el equipo',
    kind: 'textarea',
    maxLength: 2000,
    placeholder: 'Escribí tu consulta, indicación o respuesta sobre este turno.',
  },
];
