import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Vehicle } from '../src/types/entidades';
import {
  compatibleReservationVehicles,
  assertReservationVehicle,
} from '../src/utils/vehiculoReserva';
import { vehicleIdentityFields } from '../src/utils/formularioVehiculo';
import { buildFormSchema } from '../src/utils/construirFormularioEsquema';
import { vehicleColorSwatch } from '../src/utils/colorVehiculo';

const vehicles = [
  { id: '1', vehicleTypeId: 'car', plate: 'ABC123' },
  { id: '2', vehicleTypeId: 'pickup', plate: 'AB123CD' },
  { id: '3', vehicleTypeId: 'car', plate: 'BCD234' },
] as Vehicle[];

test('la reserva solo ofrece los vehículos de su categoría, nunca todos si falta el tipo', () => {
  assert.deepEqual(
    compatibleReservationVehicles(vehicles, 'car').map((v) => v.id),
    ['1', '3'],
  );
  assert.deepEqual(
    compatibleReservationVehicles(vehicles, 'pickup').map((v) => v.id),
    ['2'],
  );
  assert.deepEqual(compatibleReservationVehicles(vehicles, 'motorcycle'), []);
  assert.deepEqual(compatibleReservationVehicles(vehicles), []);
});

test('revalida la categoría al enviar y rechaza una selección que dejó de ser compatible', () => {
  assert.doesNotThrow(() => assertReservationVehicle(vehicles, 'car', { vehicleId: '1' }));
  assert.throws(() => assertReservationVehicle(vehicles, 'car', { vehicleId: '2' }));
  assert.throws(() => assertReservationVehicle(vehicles, 'car', { vehicleId: 'inexistente' }));
  assert.throws(() =>
    assertReservationVehicle([], undefined, { vehicle: { plate: 'ABC123' } }),
  );
  const changed = vehicles.map((v) => (v.id === '1' ? { ...v, vehicleTypeId: 'pickup' } : v));
  assert.throws(() => assertReservationVehicle(changed, 'car', { vehicleId: '1' }));
});

test('el alta vinculada conserva el tipo reservado y admite colores del catálogo', () => {
  assert.ok(!vehicleIdentityFields.some((f) => f.name === 'vehicleTypeId'));
  const schema = buildFormSchema(vehicleIdentityFields);
  const car = { plate: 'B123456', brand: 'Ford', model: 'Falcon', color: 'Azul' };
  assert.ok(schema.safeParse(car).success);
  assert.equal(schema.safeParse({ ...car, color: 'Azul metalizado' }).success, false);
  assert.doesNotThrow(() => assertReservationVehicle(vehicles, 'car', { vehicle: car }));
  assert.throws(() =>
    assertReservationVehicle(vehicles, 'car', {
      vehicle: { ...car, vehicleTypeId: 'pickup' },
    }),
  );
  assert.equal(schema.safeParse({ ...car, color: '' }).success, false);
  assert.equal(schema.safeParse({ ...car, color: 'a'.repeat(51) }).success, false);
});

test('la muestra reconoce nombres anteriores sin alterar colores personalizados', () => {
  assert.equal(vehicleColorSwatch('Roja'), vehicleColorSwatch('Rojo'));
  assert.equal(vehicleColorSwatch('marron'), vehicleColorSwatch('Marrón'));
  assert.equal(vehicleColorSwatch('  blanca '), vehicleColorSwatch('Blanco'));
  assert.equal(vehicleColorSwatch('Azul metalizado'), undefined);
});
