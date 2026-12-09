// Pruebas de la configuración de Cloudflare Workers (Etapa B, 9 dic 2026; script en la Etapa D).
// Comprueban la configuración y el comportamiento del script con un entorno simulado, sin conectarse a Cloudflare.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import worker, { REMITENTE, DESTINO } from '../worker/index.js';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const texto = readFileSync(join(raiz, 'wrangler.jsonc'), 'utf8');
// El archivo solo usa comentarios de línea completa, así que basta con quitarlos para leerlo como JSON.
const config = JSON.parse(texto.split('\n').filter((l) => !l.trim().startsWith('//')).join('\n'));

test('wrangler.jsonc publica dist/ y el script solo atiende /api/*', () => {
  assert.equal(config.name, 'ethicalshieldsgroup-web');
  assert.equal(config.main, 'worker/index.js');
  assert.equal(config.assets?.directory, './dist');
  assert.equal(config.assets?.binding, 'ASSETS');
  assert.deepEqual(config.assets?.run_worker_first, ['/api/*']);
  assert.equal(config.assets?.not_found_handling, '404-page');
  assert.match(config.compatibility_date, /^\d{4}-\d{2}-\d{2}$/);
});

test('el envío de correo solo puede ir a info@ (D-05)', () => {
  assert.deepEqual(config.send_email, [{ name: 'CORREO', destination_address: 'info@ethicalshieldsgroup.com' }]);
  assert.equal(DESTINO, 'info@ethicalshieldsgroup.com');
  assert.match(REMITENTE.email, /@formulario\.ethicalshieldsgroup\.com$/, 'el remitente va en el subdominio dado de alta');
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

// Entorno simulado: registra lo que el script intenta enviar o servir.
function entorno({ falla } = {}) {
  const enviados = [];
  return {
    enviados,
    ASSETS: { fetch: async () => new Response('estatico') },
    CORREO: {
      send: async (m) => {
        if (falla) { const e = new Error('simulado'); e.code = falla; throw e; }
        enviados.push(m);
        return { messageId: 'm-1' };
      },
    },
  };
}
const pedir = (ruta, metodo = 'GET') => new Request(`https://ejemplo.test${ruta}`, { method: metodo });

test('las páginas que no son /api/* van a los archivos estáticos', async () => {
  const env = entorno();
  const r = await worker.fetch(pedir('/'), env);
  assert.equal(await r.text(), 'estatico');
});

test('una ruta /api/ desconocida responde 404 sin enviar nada', async () => {
  const env = entorno();
  const r = await worker.fetch(pedir('/api/otra'), env);
  assert.equal(r.status, 404);
  assert.equal(env.enviados.length, 0);
});

test('la prueba de correo no envía sin ?confirmar=si ni con otro método', async () => {
  const env = entorno();
  assert.equal((await worker.fetch(pedir('/api/prueba-correo'), env)).status, 400);
  assert.equal((await worker.fetch(pedir('/api/prueba-correo?confirmar=si', 'POST'), env)).status, 405);
  assert.equal(env.enviados.length, 0);
});

test('la prueba de correo envía un solo mensaje a info@ con el remitente del subdominio', async () => {
  const env = entorno();
  const r = await worker.fetch(pedir('/api/prueba-correo?confirmar=si'), env);
  assert.equal(r.status, 200);
  assert.equal(env.enviados.length, 1);
  assert.equal(env.enviados[0].to, 'info@ethicalshieldsgroup.com');
  assert.deepEqual(env.enviados[0].from, REMITENTE);
  assert.equal(r.headers.get('cache-control'), 'no-store');
});

test('si Email Service falla, se informa el código del error', async () => {
  const env = entorno({ falla: 'E_SENDER_NOT_VERIFIED' });
  const r = await worker.fetch(pedir('/api/prueba-correo?confirmar=si'), env);
  assert.equal(r.status, 502);
  assert.equal((await r.json()).code, 'E_SENDER_NOT_VERIFIED');
});
