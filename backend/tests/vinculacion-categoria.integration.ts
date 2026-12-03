import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { api, client, admin, future, testPlate, atBusinessTime } from './support/contexto.js';
import { rows } from '../src/utils/baseDeDatos.js';

async function fixture() {
  const customer = await client(),
    token = customer.accessToken;
  const types = (await api('get', '/vehicle-types', token).expect(200)).body.data as {
    id: string;
    code: string;
  }[];
  const services = (await api('get', '/services', token).expect(200)).body.data as {
    id: string;
    code: string;
  }[];
  const car = types.find((t) => t.code === 'car')!.id,
    pickup = types.find((t) => t.code === 'pickup')!.id;
  const service = services.find((s) => s.code === 'exterior')!.id;
  const date = future(1260);
  const book = async () => {
    const available = (
      await api('get', '/availability', token)
        .query({ date, vehicleTypeId: car, serviceIds: service })
        .expect(200)
    ).body.data;
    return (
      await api('post', '/appointments', token, {
        vehicleTypeId: car,
        serviceIds: [service],
        startsAt: available.slots[0],
      }).expect(201)
    ).body.data;
  };
  const create = async (vehicleTypeId: string) =>
    (
      await api('post', '/vehicles', token, {
        vehicleTypeId,
        plate: testPlate(),
        brand: 'Ford',
        model: 'QA',
        color: 'Gris',
      }).expect(201)
    ).body.data;
  return { token, car, pickup, service, date, book, create };
}

test('categoría reservada rechaza vínculo incompatible y alta manipulada sin cambiar el contrato', async () => {
  const f = await fixture(),
    appointment = await f.book(),
    pickup = await f.create(f.pickup);
  const path = `/appointments/${appointment.id}/vehicle`;
  const mismatch = await api('put', path, f.token, { vehicleId: pickup.id }).expect(409);
  assert.equal(mismatch.body.error.code, 'VEHICLE_TYPE_MISMATCH');
  const vehicle = {
    plate: testPlate(),
    brand: 'Ford',
    model: 'Falcon',
    color: 'Azul metalizado',
  };
  await api('put', path, f.token, { vehicle: { ...vehicle, vehicleTypeId: f.pickup } }).expect(
    400,
  );
  const before = (await api('get', `/appointments/${appointment.id}`, f.token).expect(200))
    .body.data;
  assert.equal(before.vehiclePending, true);
  assert.equal(before.vehicleTypeId, f.car);
  assert.equal(before.totalCents, appointment.totalCents);
  await api('put', path, f.token, { vehicle }).expect(200);
  const after = (await api('get', `/appointments/${appointment.id}`, f.token).expect(200)).body
    .data;
  assert.equal(after.vehicleTypeId, f.car);
  assert.equal(after.color, vehicle.color);
  assert.equal(after.startsAt, appointment.startsAt);
  assert.equal(after.totalCents, appointment.totalCents);
  const stored = await rows(
    'SELECT CAST(vehicle_type_id AS CHAR) typeId, color FROM vehiculos WHERE id=?',
    [after.vehicleId],
  );
  assert.equal(stored[0]!.typeId, f.car);
  assert.equal(stored[0]!.color, vehicle.color);
});

test('vehículo guardado compatible y color del ingreso sin turno persisten para el equipo', async () => {
  const f = await fixture(),
    saved = await f.create(f.car),
    appointment = await f.book();
  await api('put', `/appointments/${appointment.id}/vehicle`, f.token, {
    vehicleId: saved.id,
  }).expect(200);
  const linked = (await api('get', `/appointments/${appointment.id}`, f.token).expect(200))
    .body.data;
  assert.equal(linked.vehicleId, saved.id);
  const owner = await admin();
  const result = await atBusinessTime(`${future(1290)}T15:00:00.000Z`, () =>
    api('post', '/appointments/walk-in', owner.accessToken, {
      requestId: randomUUID(),
      plate: testPlate(),
      vehicleTypeId: f.car,
      serviceIds: [f.service],
      brand: 'Renault',
      model: 'Clio',
      color: 'Rojo',
      notes: 'Color elegido desde el ingreso rápido.',
    }).expect(201),
  );
  const detail = (
    await api('get', `/appointments/${result.body.data.id}`, owner.accessToken).expect(200)
  ).body.data;
  assert.equal(detail.color, 'Rojo');
  assert.equal(detail.brand, 'Renault');
  const stored = await rows('SELECT color FROM ingresos_sin_turno WHERE appointment_id=?', [
    detail.id,
  ]);
  assert.equal(stored[0]!.color, 'Rojo');
});
