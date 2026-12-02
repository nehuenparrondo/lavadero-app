import { Button } from '../../components/atoms/Boton';
import { Notice } from '../../components/molecules/Aviso';
import { Pagination } from '../../components/molecules/Paginacion';
import { SearchBar } from '../../components/molecules/BuscarBarra';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { Screen } from '../../components/organisms/Pantalla';
import { VehicleCollection } from '../../components/organisms/VehiculoColeccion';
import { VehicleEditor } from '../../components/organisms/VehiculoEditor';
import { VehicleTypeManager } from '../../components/organisms/VehiculoTipoGestor';
import { useVehicles } from '../../hooks/useVehiculos';
/** Vehículos propios o administración de titulares, con ABML y búsqueda.
 * @returns Vista de VehiclesScreen con el contrato de propiedades declarado.
 */
export function VehiclesScreen() {
  const m = useVehicles();
  return (
    <Screen refreshing={m.loading} onRefresh={m.refresh} onRevalidate={m.revalidate}>
      <SectionHeader
        title={m.admin ? 'Vehículos' : 'Mis vehículos'}
        subtitle="Todos los datos de tus vehículos, en un solo lugar."
      />
      <Button label="+ Agregar vehículo" onPress={m.create} />
      {m.admin && <VehicleTypeManager onChanged={m.refresh} />}
      <SearchBar label="Buscar patente o marca" value={m.search} onChange={m.setSearch} />
      <Notice message={m.message} error={!m.open && !m.deleting ? m.error : ''} />
      <VehicleCollection m={m} />
      {m.data && (
        <Pagination
          page={m.page}
          total={m.data.total}
          limit={m.data.limit}
          onChange={m.setPage}
        />
      )}
      <VehicleEditor manager={m} />
    </Screen>
  );
}
