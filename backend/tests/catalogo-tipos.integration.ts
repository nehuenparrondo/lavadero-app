import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { rows } from '../src/utils/baseDeDatos.js';
import { admin, api, client, employee, future, testPlate } from './support/contexto.js';

async function fixture(offset: number) {
  const manager = await admin(),
    customer = await client(),
    staff = await employee(manager.accessToken);
  const service = (
    await api('get', '/services', manager.accessToken).expect(200)
  ).body.data.find((s: { code: string }) => s.code === 'exterior');
  const input = {
    code: 'qa_' + randomUUID().slice(0, 8),
    name: 'Categoría QA catálogo',
    isActive: true,
    prices: [{ serviceId: service.id, priceCents: 1800000 }],
  };
  const type = (await api('post', '/vehicle-types', manager.accessToken, input).expect(201))
    .body.data;
  const car = (
    await api('post', '/vehicles', customer.accessToken, {
      plate: testPlate(),
      brand: 'Toyota',
      model: 'QA',
      color: 'Gris',
      vehicleTypeId: type.id,
    }).expect(201)
  ).body.data;
  const date = future(offset);
  const available = (
    await api('get', '/availability', customer.accessToken)
      .query({ date, vehicleId: car.id, serviceIds: service.id })
      .expect(200)
  ).body.data;
  assert.ok(available.slots.length);
  const appointment = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [service.id],
      startsAt: available.slots[0],
    }).expect(201)
  ).body.data;
  return { manager, customer, staff, service, input, type, car, date, appointment };
}

test('cambiar el precio de una categoría guarda solo esa pareja y conserva el contrato reservado', async () => {
  const f = await fixture(620);
  const other = (
    await api('post', '/vehicle-types', f.manager.accessToken, {
      ...f.input,
      code: 'qa_' + randomUUID().slice(0, 8),
      name: 'Otra categoría QA',
      prices: [{ serviceId: f.service.id, priceCents: 2300000 }],
    }).expect(201)
  ).body.data;
  const path = `/services/${f.service.id}/prices/${f.type.id}`;
  await api('put', path, f.customer.accessToken, { priceCents: 1925050 }).expect(403);
  await api('put', path, f.staff.accessToken, { priceCents: 1925050 }).expect(403);
  await api('put', path, f.manager.accessToken, { priceCents: 1925050 }).expect(200);
  const prices = await rows(
    'SELECT CAST(vehicle_type_id AS CHAR) typeId,price_cents cents FROM tarifas_servicio WHERE service_id=? AND vehicle_type_id IN (?,?)',
    [f.service.id, f.type.id, other.id],
  );
  assert.equal(Number(prices.find((p) => p.typeId === f.type.id)!.cents), 1925050);
  assert.equal(Number(prices.find((p) => p.typeId === other.id)!.cents), 2300000);
  const detail = (
    await api('get', '/appointments/' + f.appointment.id, f.customer.accessToken).expect(200)
  ).body.data;
  assert.equal(detail.totalCents, 1800000);
  const available = (
    await api('get', '/availability', f.customer.accessToken)
      .query({ date: future(621), vehicleId: f.car.id, serviceIds: f.service.id })
      .expect(200)
  ).body.data;
  assert.equal(available.totalCents, 1925050);
});

test('eliminar un tipo con tarifas, vehículo y turno lo retira de reservas, preserva relaciones y permite restaurarlo', async () => {
  const f = await fixture(625);
  const path = '/vehicle-types/' + f.type.id;
  await api('delete', path, f.customer.accessToken).expect(403);
  await api('delete', path, f.staff.accessToken).expect(403);
  await api('delete', path, f.manager.accessToken).expect(200);
  const active = (await api('get', '/vehicle-types', f.customer.accessToken).expect(200)).body
    .data;
  assert.ok(!active.some((t: { id: string }) => t.id === f.type.id));
  const administrative = (
    await api('get', '/vehicle-types', f.manager.accessToken).expect(200)
  ).body.data.find((t: { id: string }) => t.id === f.type.id);
  assert.equal(administrative.isActive, false);
  const car = (await api('get', '/vehicles/' + f.car.id, f.customer.accessToken).expect(200))
    .body.data;
  assert.equal(car.vehicleTypeId, f.type.id);
  const detail = (
    await api('get', '/appointments/' + f.appointment.id, f.customer.accessToken).expect(200)
  ).body.data;
  assert.equal(detail.vehicleTypeId, f.type.id);
  assert.equal(detail.totalCents, 1800000);
  const unavailable = await api('get', '/availability', f.customer.accessToken)
    .query({ date: f.date, vehicleId: f.car.id, serviceIds: f.service.id })
    .expect(400);
  assert.equal(unavailable.body.error.code, 'INVALID_VEHICLE_TYPE');
  await api('put', path, f.manager.accessToken, f.input).expect(200);
  const restored = (await api('get', '/vehicle-types', f.customer.accessToken).expect(200))
    .body.data;
  assert.ok(restored.some((t: { id: string }) => t.id === f.type.id));
});
