import { Button } from '../../components/atoms/Boton';
import { ChoiceGroup } from '../../components/molecules/OpcionGrupo';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { Screen } from '../../components/organisms/Pantalla';
import { ServiceCollection } from '../../components/organisms/ServicioColeccion';
import { ServiceEditors } from '../../components/organisms/ServicioEditores';
import { useCatalog } from '../../hooks/useCatalogo';
/** Catálogo del cliente y ABML administrativo reutilizando componentes.
 * @param props - Propiedades tipadas: admin.
 * @returns Vista de ServicesScreen con el contrato de propiedades declarado.
 */
export function ServicesScreen({ admin = false }: { admin?: boolean }) {
  const c = useCatalog();
  const typeId = c.typeId || c.types.data?.[0]?.id || '';
  return (
    <Screen refreshing={c.list.loading} onRefresh={c.refresh} onRevalidate={c.revalidate}>
      <SectionHeader
        title={admin ? 'Servicios y precios' : 'Elegí cómo cuidarlo'}
        subtitle="Precios en pesos argentinos, según tu vehículo."
      />
      {admin && <Button label="+ Crear servicio" onPress={c.create} />}
      {admin && (
        <Notice message="Editá el nombre, la descripción o la duración desde cada servicio. Los precios se ajustan por categoría; al eliminar, los turnos anteriores conservan sus datos." />
      )}
      <ChoiceGroup
        value={typeId}
        onChange={c.setTypeId}
        options={(c.types.data ?? []).map((t) => ({ value: t.id, label: t.name }))}
      />
      <Notice error={c.types.error} message={c.action.message} />
      <ServiceCollection c={c} admin={admin} typeId={typeId} />
      {admin && <ServiceEditors catalog={c} />}
    </Screen>
  );
}
