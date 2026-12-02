import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomInt } from 'node:crypto';
import { rows } from '../src/utils/baseDeDatos.js';
import { api, client } from './support/contexto.js';

test('patente provincial puede crearse y editarse, persiste normalizada y mantiene validación', async () => {
  const customer = await client();
  const token = customer.accessToken;
  const types = (await api('get', '/vehicle-types', token).expect(200)).body.data;
  const plate = `B${randomInt(1000000, 9999999)}`;
  const details = {
    brand: 'Ford',
    model: 'Falcon',
    color: 'Azul',
    vehicleTypeId: types[0].id,
  };
  const created = (
    await api('post', '/vehicles', token, { ...details, plate: plate.toLowerCase() }).expect(
      201,
    )
  ).body.data;
  try {
    assert.equal(created.plate, plate);
    const changed = `X${plate.slice(1)}`;
    await api('patch', `/vehicles/${created.id}`, token, {
      plate: `x ${plate.slice(1)}`,
    }).expect(200);
    const stored = await rows('SELECT plate FROM vehiculos WHERE id = ?', [created.id]);
    assert.equal(stored[0]!.plate, changed);
    await api('post', '/vehicles', token, { ...details, plate: '<script>' }).expect(400);
    await api('patch', `/vehicles/${created.id}`, token, { plate: '123456' }).expect(400);
    assert.equal(
      (await api('get', `/vehicles/${created.id}`, token).expect(200)).body.data.plate,
      changed,
    );
  } finally {
    await api('delete', `/vehicles/${created.id}`, token).expect(200);
  }
});

test('sesión SQL de la API conserva UTC y presenta correctamente el instante argentino', async () => {
  const result = await rows(`SELECT @@session.time_zone AS session_zone,
    TIMESTAMPDIFF(SECOND, UTC_TIMESTAMP(), NOW()) AS utc_difference,
    CAST(CONVERT_TZ('2026-12-02 00:17:41', '+00:00', '-03:00') AS CHAR) AS argentina`);
  assert.equal(result[0]!.session_zone, '+00:00');
  assert.equal(Number(result[0]!.utc_difference), 0);
  assert.equal(result[0]!.argentina, '2026-12-01 21:17:41');
});
