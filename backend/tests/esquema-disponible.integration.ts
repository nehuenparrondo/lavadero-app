import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import request from 'supertest';
import type { RowDataPacket } from 'mysql2/promise';
import { createApp } from '../src/aplicacion.js';
import { database } from '../src/config/baseDeDatos.js';
import { checkDatabase } from '../src/modules/health/salud.repositorio.js';

if (process.env.NODE_ENV !== 'test') throw new Error('Esta prueba requiere NODE_ENV=test.');
const url = new URL(process.env.DATABASE_URL ?? 'mysql://127.0.0.1/none');
const localQa = url.hostname === '127.0.0.1' && url.pathname.endsWith('_qa_dev');
after(async () => {
  await database?.end();
});

for (const name of [
  '021_ratings_and_team_notices.sql',
  '022_rescheduling_and_cancellation_history.sql',
])
  test(
    `readiness exige ${name} y conserva liveness cuando falta el esquema`,
    { skip: !localQa },
    async () => {
      const app = createApp({ origins: [], checkDatabase });
      const [records] = await database!.query<RowDataPacket[]>(
        'SELECT checksum,applied_at appliedAt FROM migraciones_esquema WHERE name=?',
        [name],
      );
      assert.equal(records.length, 1);
      await request(app).get('/ready').expect(200);
      // Solo QA local: se retira temporalmente el marcador y se restaura con su fecha original.
      await database!.query('DELETE FROM migraciones_esquema WHERE name=?', [name]);
      try {
        const down = await request(app).get('/ready').expect(503);
        assert.deepEqual(down.body, { status: 'not_ready', database: 'down' });
        await request(app).get('/health').expect(200);
      } finally {
        await database!.query(
          'INSERT INTO migraciones_esquema(name,checksum,applied_at) VALUES(?,?,?)',
          [name, records[0]!.checksum, records[0]!.appliedAt],
        );
      }
      await request(app).get('/ready').expect(200);
    },
  );
