import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { git, sourceAreas, sourceEntries } from './versionado/git.mjs';
import { containedPath, writeSnapshot, writeCurrent } from './versionado/archivos.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const versions = resolve(root, 'versionado');
containedPath(root, 'versionado');
mkdirSync(versions, { recursive: true });
const rows = [],
  empty = [];
const commits = git(root, [
  'log',
  '--reverse',
  '--topo-order',
  '--format=%H%x09%cs%x09%s',
  'HEAD',
])
  .toString('utf8')
  .trim()
  .split('\n');
for (const [index, line] of commits.entries()) {
  const [revision, date, ...subject] = line.split('\t');
  const directories = git(root, ['ls-tree', '-d', '--name-only', revision])
    .toString('utf8')
    .trim()
    .split('\n');
  const name = directories.includes('src')
    ? JSON.parse(git(root, ['show', `${revision}:package.json`]).toString('utf8')).name
    : '';
  const entries = sourceAreas(directories, name).flatMap((area) =>
    sourceEntries(root, revision, area),
  );
  const description = subject.join(' ').replaceAll('|', '/');
  if (!entries.length) {
    empty.push(`- \`${revision.slice(0, 7)}\` · ${date} · ${description}`);
    continue;
  }
  const folder = `v${String(index + 1).padStart(3, '0')}_${date}_${revision.slice(0, 7)}`;
  writeSnapshot(root, containedPath(versions, folder), entries);
  rows.push(`| [${folder}](${folder}/) | ${entries.length} | ${description} |`);
}
writeCurrent(root, versions);
writeFileSync(
  resolve(versions, 'README.md'),
  `# Versiones del código fuente\n\nSe recuperan **${commits.length} commits** alcanzables desde Git, incluidas las historias originales de backend y frontend. Hay **${rows.length} versiones con src**. El orden sigue el grafo histórico; las revisiones iniciales sin código figuran al final.\n\nCada versión contiene únicamente \`backend/src\` y/o \`frontend/src\` tal como estaban en ese commit, sin dependencias, configuración privada ni datos. No se agregan versiones que no existan en Git. Los nombres antiguos se conservan para que el historial sea fiel.\n\n[actual](actual/) conserva los src de esta entrega. Las copias sirven para consultar y comparar: para ejecutar usá las carpetas activas \`main/backend\` y \`main/frontend\` y el README principal. Un src aislado no tiene las dependencias ni migraciones de su revisión.\n\nPara regenerar desde la raíz: \`npm run versionado\` (Node y Git, clon completo sin --depth). El script solo lee Git y copia fuentes; no ejecuta código histórico ni toca la base. Las verificaciones y Render usan únicamente las carpetas activas. Cada nuevo commit aparecerá en el índice la próxima vez que se ejecute; el commit que incorpora este archivo todavía no existe al generarlo.\n\n| Versión / commit | Archivos src | Cambio registrado |\n| --- | ---: | --- |\n${rows.join('\n')}\n\n## Revisiones iniciales sin src\n\n${empty.join('\n') || 'Todas las revisiones contienen fuentes.'}\n`,
  'utf8',
);
console.info(
  `Versionado: ${rows.length} snapshots históricos, ${empty.length} revisiones sin src y una copia actual.`,
);
