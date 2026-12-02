import { test } from 'node:test';
import assert from 'node:assert/strict';
import { phoneSchema, plateSchema } from '../src/utils/datosContacto.js';
import { registerSchema } from '../src/modules/auth/autenticacion.esquema.js';
import { vehicleSchema } from '../src/modules/vehicles/vehiculos.esquema.js';

test('teléfono admite vacío o hasta 17 dígitos; rechaza letras, signos y exceso', () => {
  for (const value of ['', '11', '12345678901234567'])
    assert.equal(phoneSchema.parse(value), value);
  for (const value of ['123456789012345678', '+5411', '11 2222', '123a', '１２３'])
    assert.equal(phoneSchema.safeParse(value).success, false, value);
  const user = {
    email: 'qa@example.invalid',
    password: 'Academic-Local-Test!2026',
    firstName: 'QA',
    lastName: 'Prueba',
  };
  assert.equal(
    registerSchema.safeParse({ ...user, phone: '123456789012345678' }).success,
    false,
  );
});

test('patente argentina normaliza presentación y admite formatos antiguos y actuales con margen', () => {
  for (const [input, normalized] of [
    ['abc-123', 'ABC123'],
    [' ab 123 cd ', 'AB123CD'],
    ['123 abc', '123ABC'],
    ['a123bcd', 'A123BCD'],
    ['b123456', 'B123456'],
    ['X1234567', 'X1234567'],
    ['ABC12', 'ABC12'],
    ['ABC1234', 'ABC1234'],
    ['ABCDE12', 'ABCDE12'],
    ['ABC123456', 'ABC123456'],
  ])
    assert.equal(plateSchema.parse(input), normalized);
  for (const value of [
    '',
    'AB12',
    '123456',
    'ABCDEFGHI',
    'ABC1234567',
    'A12345678',
    'ABCDEF12',
    '<script>',
    'AB123CÑ',
  ])
    assert.equal(plateSchema.safeParse(value).success, false, value);
  const car = { brand: 'Toyota', model: 'Corolla', color: 'Azul', vehicleTypeId: '1' };
  assert.equal(vehicleSchema.safeParse({ ...car, plate: 'INVENTADA' }).success, false);
  assert.equal(vehicleSchema.parse({ ...car, plate: 'ab 123 cd' }).plate, 'AB123CD');
});
