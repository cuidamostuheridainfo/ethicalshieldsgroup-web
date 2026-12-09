// Pruebas de la configuración de Cloudflare Workers (Etapa B, 9 dic 2026).
// Comprueban que el Worker solo publique dist/, sin script ni datos de la cuenta.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const texto = readFileSync(join(raiz, 'wrangler.jsonc'), 'utf8');
// El archivo solo usa comentarios de línea completa, así que basta con quitarlos para leerlo como JSON.
const config = JSON.parse(texto.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));

test('wrangler.jsonc publica solo los archivos estáticos de dist/', () => {
  assert.equal(config.name, 'ethicalshieldsgroup-web');
  assert.equal(config.assets?.directory, './dist');
  assert.equal(config.assets?.not_found_handling, '404-page');
  assert.equal(config.main, undefined, 'el sitio es estático: no debe haber script del Worker');
  assert.equal(config.assets?.binding, undefined, 'binding solo vale con script');
  assert.match(config.compatibility_date, /^\d{4}-\d{2}-\d{2}$/);
});

test('wrangler.jsonc no guarda datos de la cuenta ni secretos', () => {
  for (const clave of ['account_id', 'vars', 'routes', 'route']) {
    assert.equal(config[clave], undefined, `${clave} no va en el repositorio`);
  }
  assert.doesNotMatch(texto, /[0-9a-f]{32}/i, 'parece haber un ID de cuenta o una clave');
});

test('la compilación deja _headers y 404.html donde Workers los busca', () => {
  assert.ok(existsSync(join(raiz, 'dist', '_headers')), 'falta dist/_headers: corre npm run build');
  assert.ok(existsSync(join(raiz, 'dist', '404.html')), 'falta dist/404.html');
});
