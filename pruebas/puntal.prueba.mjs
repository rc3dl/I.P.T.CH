// Regresión: el factor de Puntal representa velocidad, no duración del intervalo.
import test from 'node:test';
import assert from 'node:assert/strict';
import { build } from 'esbuild';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(path.join(tmpdir(), 'snake-puntal-'));
const entrada = path.join(tmp, 'entrada.js');
writeFileSync(entrada, `
  export { interval } from '${raiz}/src/game/hazard.js';
  export { CONFIG } from '${raiz}/src/game/config.js';
`);
await build({
  entryPoints: [entrada],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: path.join(tmp, 'hazard.mjs'),
  logLevel: 'error',
});
const { interval, CONFIG } = await import(pathToFileURL(path.join(tmp, 'hazard.mjs')));

test('Puntal ralentiza el derrumbe cuando el factor de velocidad es menor que 1', () => {
  const nivel = { n: 1, zone: 'meadow' };
  const normal = interval(nivel, {}, 1, 0);
  const conPuntal = interval(nivel, {}, 0.85, 0);

  assert.ok(conPuntal > normal, 'el frente debe tardar más entre avances');
  assert.equal(
    conPuntal,
    Math.max(CONFIG.hazard.intervalMin, Math.round(normal / 0.85)),
    'el intervalo debe ser inversamente proporcional al factor de velocidad',
  );
});
