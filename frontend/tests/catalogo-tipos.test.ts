import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Service, VehicleType } from '../src/types/entidades';
import { catalogTypeSelection } from '../src/utils/seleccionCatalogo';
import { priceFields } from '../src/utils/catalogoCampos';
import { servicePriceInitial, servicePriceUpdate } from '../src/utils/tarifaServicio';

const car: VehicleType = { id: '1', code: 'car', name: 'Auto', isActive: true };
const pickup: VehicleType = { id: '2', code: 'pickup', name: 'Camioneta', isActive: true };
const exterior: Service = {
  id: '3',
  code: 'exterior',
  name: 'Exterior',
  description: '',
  durationMinutes: 35,
  isActive: true,
  prices: [
    { vehicleTypeId: car.id, priceCents: 1500000 },
    { vehicleTypeId: pickup.id, priceCents: 2000000 },
  ],
};

test('editar tarifa precarga la categoría elegida y no permite redirigir el cambio desde el formulario', () => {
  const selection = { service: exterior, type: pickup };
  assert.deepEqual(servicePriceInitial(selection), { price: '20000' });
  assert.deepEqual(
    servicePriceUpdate(selection, { price: '21500,50', vehicleTypeId: car.id }),
    {
      path: '/services/3/prices/2',
      body: { priceCents: 2150050 },
    },
  );
  assert.deepEqual(
    priceFields().map((f) => f.name),
    ['price'],
  );
  assert.equal(exterior.prices[0]!.priceCents, 1500000);
});

test('una categoría sin precio no hereda el importe de otra y un editor cerrado no conserva valores', () => {
  assert.deepEqual(servicePriceInitial({ service: exterior, type: { ...pickup, id: '4' } }), {
    price: '',
  });
  assert.deepEqual(servicePriceInitial(null), { price: '' });
});

test('eliminar la categoría seleccionada la oculta y selecciona otra activa; sin tipos no deja una referencia vieja', () => {
  const before = catalogTypeSelection([car, pickup], pickup.id);
  assert.equal(before.typeId, pickup.id);
  const after = catalogTypeSelection([car, { ...pickup, isActive: false }], pickup.id);
  assert.deepEqual(
    after.availableTypes.map((t) => t.id),
    [car.id],
  );
  assert.equal(after.typeId, car.id);
  const empty = catalogTypeSelection([{ ...car, isActive: false }], car.id);
  assert.equal(empty.typeId, '');
  assert.equal(empty.selectedType, undefined);
});
