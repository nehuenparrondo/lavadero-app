import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phoneDigits, validPlate } from '../src/utils/validacionContacto';
import { buildFormSchema } from '../src/utils/construirFormularioEsquema';
import { vehicleDescription } from '../src/utils/identificacionVehiculo';
import type { Appointment } from '../src/types/entidades';

test('teléfono limpia escritura/pegado y formulario rechaza datos ajenos al límite', () => {
  assert.equal(phoneDigits('+54 (11) 2345-6789 abc'), '541123456789');
  assert.equal(phoneDigits('1234567890123456789'), '12345678901234567');
  const schema = buildFormSchema([
    { name: 'phone', label: 'Teléfono', kind: 'phone', required: false },
  ]);
  for (const phone of ['', '12345678901234567'])
    assert.ok(schema.safeParse({ phone }).success);
  for (const phone of ['123456789012345678', 'abc', '+5411'])
    assert.equal(schema.safeParse({ phone }).success, false);
});

test('formulario acepta patentes antiguas y actuales y permite guiones/espacios', () => {
  const schema = buildFormSchema([{ name: 'plate', label: 'Patente', kind: 'plate' }]);
  for (const plate of [
    'ABC123',
    'ab 123 cd',
    '123-ABC',
    'A123BCD',
    'B123456',
    'X1234567',
    'ABC12',
    'ABC1234',
    'ABCDE12',
    'ABC123456',
  ]) {
    assert.ok(validPlate(plate));
    assert.ok(schema.safeParse({ plate }).success);
  }
  for (const plate of [
    '',
    'AB12',
    '123456',
    'ABCDEFGHI',
    'ABC1234567',
    'A12345678',
    'ABCDEF12',
    'AB123CÑ',
    '<script>',
  ]) {
    assert.equal(validPlate(plate), false);
    assert.equal(schema.safeParse({ plate }).success, false);
  }
});

test('identificación del empleado conserva nombre y color o informa qué dato falta', () => {
  assert.equal(
    vehicleDescription({ brand: 'Toyota', model: 'Corolla', color: 'Gris' } as Appointment),
    'Vehículo: Toyota Corolla · Color: Gris',
  );
  assert.equal(
    vehicleDescription({ vehicleType: 'Auto' } as Appointment),
    'Vehículo: Auto · Color: Sin informar',
  );
});
