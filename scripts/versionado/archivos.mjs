import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { git } from './git.mjs';

/** Resuelve destinos dentro de la carpeta elegida, rechazando escapes y enlaces.
 * @param {string} base Carpeta destino.
 * @param {string} name Ruta relativa obtenida del árbol de Git.
 * @returns {string} Ruta absoluta validada antes de escribir.
 */
export function containedPath(base, name) {
  if (isAbsolute(name) || name.includes('\\')) throw new Error('Ruta de fuente no permitida.');
  const target = resolve(base, name),
    delta = relative(base, target);
  if (!delta || delta === '..' || delta.startsWith(`..${sep}`) || isAbsolute(delta))
    throw new Error('La ruta sale de su versión.');
  let cursor = target;
  while (cursor !== resolve(base)) {
    if (existsSync(cursor) && lstatSync(cursor).isSymbolicLink())
      throw new Error('No se admiten enlaces en versionado.');
    cursor = dirname(cursor);
  }
  if (existsSync(base) && lstatSync(base).isSymbolicLink())
    throw new Error('La carpeta de versiones no puede ser un enlace.');
  return target;
}

/** Escribe blobs binarios sin convertir saltos de línea ni ejecutar código histórico.
 * @param {string} root Repositorio.
 * @param {string} directory Carpeta exclusiva de una versión.
 * @param {{sha:string,path:string}[]} entries Fuentes del árbol de Git.
 * @returns {number} Cantidad de fuentes copiadas.
 */
export function writeSnapshot(root, directory, entries) {
  const blobs = git(
    root,
    ['cat-file', '--batch'],
    entries.map((entry) => entry.sha).join('\n') + '\n',
  );
  let offset = 0;
  for (const entry of entries) {
    const end = blobs.indexOf(10, offset),
      [sha, type, length] = blobs.subarray(offset, end).toString().split(' ');
    if (sha !== entry.sha || type !== 'blob') throw new Error('Respuesta inesperada de Git.');
    const size = Number(length),
      destination = containedPath(directory, entry.path);
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, blobs.subarray(end + 1, end + 1 + size));
    offset = end + 2 + size;
  }
  return entries.length;
}

/** Renueva solo actual dentro de versionado, previa comprobación absoluta de destino.
 * @param {string} root Raíz real del repositorio.
 * @param {string} versions Carpeta versionado dentro de esa raíz.
 * @returns {void} Copia de los src activos; nunca incluye .env ni dependencias.
 */
export function writeCurrent(root, versions) {
  if (realpathSync(root) !== realpathSync(dirname(versions)))
    throw new Error('Raíz de versiones inesperada.');
  const directory = containedPath(versions, 'actual');
  if (directory !== resolve(root, 'versionado', 'actual'))
    throw new Error('Destino actual inesperado.');
  // Única eliminación recursiva: destino absoluto verificado, sin enlaces y dentro de versionado.
  if (existsSync(directory)) rmSync(directory, { recursive: true });
  const paths = git(root, [
    'ls-files',
    '-z',
    '--cached',
    '--others',
    '--exclude-standard',
    '--',
    'backend/src',
    'frontend/src',
  ])
    .toString('utf8')
    .split('\0')
    .filter(Boolean);
  for (const path of new Set(paths)) {
    const source = containedPath(root, path);
    if (!existsSync(source)) continue;
    const destination = containedPath(directory, path);
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, readFileSync(source));
  }
}
