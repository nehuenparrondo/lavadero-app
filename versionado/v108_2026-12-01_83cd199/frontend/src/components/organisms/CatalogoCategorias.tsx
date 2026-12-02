import type { useCatalog } from '../../hooks/useCatalogo';
import { Button } from '../atoms/Boton';
import { ChoiceGroup } from '../molecules/OpcionGrupo';
import { Notice } from '../molecules/Aviso';
/** Selección del catálogo activo y eliminación administrativa de la categoría actual.
 * @param props Catálogo y permiso de presentación; la API verifica el rol nuevamente.
 * @returns Selector sin categorías retiradas y acción con confirmación independiente de los servicios.
 */
export function CatalogCategories({
  c,
  admin,
}: {
  c: ReturnType<typeof useCatalog>;
  admin: boolean;
}) {
  return (
    <>
      <ChoiceGroup
        value={c.typeId}
        onChange={c.setTypeId}
        options={c.availableTypes.map((t) => ({ value: t.id, label: t.name }))}
      />
      {admin && c.selectedType && (
        <Button
          label={`Eliminar tipo ${c.selectedType.name}`}
          icon="trash"
          variant="danger"
          onPress={() => c.typeDeletion.requestDelete(c.selectedType!)}
        />
      )}
      {!c.types.loading && !c.types.error && !c.availableTypes.length && (
        <Notice message="No hay tipos de vehículo disponibles. Administración puede agregarlos desde Vehículos." />
      )}
      <Notice error={c.typeDeletion.action.error} message={c.typeDeletion.action.message} />
    </>
  );
}
