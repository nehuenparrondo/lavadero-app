import { test } from 'node:test';
import assert from 'node:assert/strict';
import { buildFormSchema } from '../src/utils/construirFormularioEsquema';
import { vehicleColorField } from '../src/constants/vehiculoColores';
import { bookingOptions } from '../src/utils/reservaSeleccion';
import { bookingDraft, initialBooking } from '../src/utils/reservaBorrador';
import { restoreDestination } from '../src/utils/restaurarDestino';
import type { Service, VehicleType } from '../src/types/entidades';

test('selector de color rechaza entradas ajenas y permite omitirlo solo en ingresos opcionales', () => {
  const required = buildFormSchema([vehicleColorField]);
  for (const color of ['Gris', 'Bordó', 'Multicolor'])
    assert.ok(required.safeParse({ color }).success);
  for (const color of ['', '123', 'Invisible'])
    assert.equal(required.safeParse({ color }).success, false);
  assert.ok(
    buildFormSchema([{ ...vehicleColorField, required: false }]).safeParse({ color: '' })
      .success,
  );
});

test('moto deriva un único lavado tarifado y su selección invalida la hora anterior', () => {
  const types = [
    { id: '4', code: 'motorcycle', name: 'Moto', isActive: true },
  ] as VehicleType[];
  const services = [
    {
      id: '8',
      code: 'motorcycle',
      isActive: true,
      prices: [{ vehicleTypeId: '4', priceCents: 100 }],
    },
    {
      id: '9',
      code: 'complete',
      isActive: true,
      prices: [{ vehicleTypeId: '1', priceCents: 200 }],
    },
    {
      id: '10',
      code: 'motorcycle-old',
      isActive: false,
      prices: [{ vehicleTypeId: '4', priceCents: 50 }],
    },
  ] as Service[];
  const state = {
    ...initialBooking('1'),
    vehicleTypeId: '4',
    date: '2026-12-04',
    slot: 'old',
  };
  const options = bookingOptions({ ...state, serviceIds: '' }, types, services);
  assert.deepEqual(
    options.washes.map((s) => s.id),
    ['8'],
  );
  const chosen = bookingDraft(state, {
    type: 'choose',
    field: 'baseId',
    value: options.washes[0]!.id,
  });
  assert.equal(chosen.slot, '');
  assert.ok(bookingOptions({ ...chosen, serviceIds: chosen.baseId }, types, services).ready);
});

test('cancelar turnos se restaura solo dentro del espacio del cliente', () => {
  assert.equal(restoreDestination('/cancellations', 'client'), '/(client)/cancellations');
  assert.equal(restoreDestination('/cancellations', 'employee'), '/');
});
