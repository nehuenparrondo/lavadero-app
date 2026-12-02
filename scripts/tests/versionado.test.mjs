import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { sourceAreas } from '../versionado/git.mjs';
import { containedPath } from '../versionado/archivos.mjs';

test('versionado reconoce ambas historias y no inventa fuentes en commits de documentación', () => {
  assert.deepEqual(sourceAreas(['src'], 'lavadero-api'), [
    { path: 'src', prefix: 'backend/' },
  ]);
  assert.deepEqual(sourceAreas(['src'], 'lavadero-app'), [
    { path: 'src', prefix: 'frontend/' },
  ]);
  assert.deepEqual(sourceAreas(['backend', 'frontend']), [
    { path: 'backend/src', prefix: '' },
    { path: 'frontend/src', prefix: '' },
  ]);
  assert.deepEqual(sourceAreas(['docs']), []);
  assert.throws(() => sourceAreas(['src'], 'desconocido'));
});

test('versionado impide destinos fuera de su carpeta antes de escribir', () => {
  const base = resolve('versionado');
  assert.equal(
    containedPath(base, 'actual/backend/src/servidor.ts'),
    resolve(base, 'actual/backend/src/servidor.ts'),
  );
  for (const path of ['..', '../ajeno', resolve('fuera'), 'a/../../ajeno', 'a\\..\\ajeno'])
    assert.throws(() => containedPath(base, path));
});
