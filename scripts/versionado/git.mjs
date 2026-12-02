import { spawnSync } from 'node:child_process';

/** Ejecuta Git sin shell; no interpreta nombres del historial como comandos.
 * @param {string} root Repositorio que contiene las dos historias originales.
 * @param {string[]} args Argumentos separados.
 * @param {string} [input] Referencias de blobs para cat-file.
 * @returns {Buffer} Salida binaria, preservando exactamente cada fuente.
 */
export function git(root, args, input) {
  const result = spawnSync('git', args, { cwd: root, input, maxBuffer: 64 * 1024 * 1024 });
  if (result.error || result.status !== 0)
    throw new Error(
      `Git no pudo leer ${args[0]}: ${result.error?.message ?? result.stderr.toString().trim()}`,
    );
  return result.stdout;
}

/** Detecta el monorepositorio y los repositorios originales, sin depender de las fechas.
 * @param {string[]} directories Directorios de la raíz de una revisión.
 * @param {string} packageName Nombre del package.json original si hay src en la raíz.
 * @returns {{path:string, prefix:string}[]} Raíces a conservar, siempre bajo backend o frontend.
 */
export function sourceAreas(directories, packageName = '') {
  if (directories.includes('backend') || directories.includes('frontend'))
    return ['backend', 'frontend']
      .filter((name) => directories.includes(name))
      .map((name) => ({ path: `${name}/src`, prefix: '' }));
  if (!directories.includes('src')) return [];
  const area = { 'lavadero-api': 'backend', 'lavadero-app': 'frontend' }[packageName];
  if (!area) throw new Error(`No se reconoce la aplicación histórica: ${packageName}`);
  return [{ path: 'src', prefix: `${area}/` }];
}

/** Lee fuentes regulares; rechaza enlaces para no incluir archivos ajenos al proyecto.
 * @param {string} root Repositorio.
 * @param {string} revision Commit completo.
 * @param {{path:string, prefix:string}} area Raíz histórica.
 * @returns {{sha:string, path:string}[]} Archivos de esa área; una raíz inexistente devuelve vacío.
 */
export function sourceEntries(root, revision, area) {
  return git(root, ['ls-tree', '-r', '-z', revision, '--', area.path])
    .toString('utf8')
    .split('\0')
    .filter(Boolean)
    .map((entry) => {
      const [metadata, path] = entry.split('\t');
      const [mode, type, sha] = metadata.split(' ');
      if (!['100644', '100755'].includes(mode) || type !== 'blob')
        throw new Error(`Fuente no regular: ${path}`);
      return { sha, path: area.prefix + path };
    });
}
