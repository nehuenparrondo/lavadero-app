import { writeResource } from '../api/services/recursoServicio';
import { serviceFields } from '../constants/camposServicio';
import type { Service } from '../types/entidades';
import { serviceInitialValues, servicePayload } from '../utils/servicioFormulario';
import { useResourceEditor } from './useRecursoEditor';
/** Separa la edición de la definición del servicio de sus tarifas por categoría.
 * @param refresh Recarga del catálogo después de guardar o eliminar un servicio.
 * @returns Editor común con campos y valores iniciales propios del servicio.
 */
export function useServiceEditor(refresh: () => Promise<void>) {
  const editor = useResourceEditor<Service>(
    '/services',
    (v) => v,
    refresh,
    (current, body) =>
      writeResource(
        current ? 'patch' : 'post',
        current ? `/services/${current.id}` : '/services',
        servicePayload(body as Record<string, string>, current),
      ),
  );
  return {
    ...editor,
    fields: serviceFields,
    initialValues: serviceInitialValues(editor.editing),
  };
}
