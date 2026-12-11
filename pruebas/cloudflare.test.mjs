// Pruebas de la configuración de Cloudflare Workers (Etapa B, 9 dic 2026; script en la Etapa D).
// Comprueban la configuración y el comportamiento del script con un entorno simulado, sin conectarse a Cloudflare.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import worker, { REMITENTE, DESTINO, MOTIVOS, validar, armarCorreo } from '../worker/index.js';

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

test('el envío de correo solo puede ir a info@ y hay límite de frecuencia (D-05)', () => {
  assert.deepEqual(config.send_email, [{ name: 'CORREO', destination_address: 'info@ethicalshieldsgroup.com' }]);
  assert.deepEqual(config.ratelimits, [{ name: 'LIMITE_CONTACTO', namespace_id: '4201', simple: { limit: 5, period: 60 } }]);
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

// ---------- Formulario de contacto (/api/contacto) con un entorno simulado ----------
const URL_SITIO = 'https://ejemplo.test';
const VALIDOS = { nombre: 'Ana Pérez', correo: 'ana@ejemplo.com', empresa: 'Clínica Uno', motivo: 'Alianzas estratégicas', mensaje: 'Quisiera conocer más sobre sus empresas.', privacidad: true, sitio_web: '', turnstile: 'token-bueno' };

function entorno({ falla, limite = true, secreto = 'secreto' } = {}) {
  const enviados = [];
  const env = {
    enviados,
    ASSETS: { fetch: async () => new Response('estatico') },
    CORREO: { send: async (m) => { if (falla) { const e = new Error('simulado'); e.code = falla; throw e; } enviados.push(m); return { messageId: 'm-1' }; } },
    LIMITE_CONTACTO: { limit: async () => ({ success: limite }) },
  };
  if (secreto) env.TURNSTILE_SECRET = secreto;
  return env;
}
// Simula siteverify: acepta solo 'token-bueno' servido en ejemplo.test con la acción 'contacto'.
const siteverify = async (_url, opciones) => {
  const { response } = JSON.parse(opciones.body);
  const ok = response === 'token-bueno';
  return new Response(JSON.stringify({ success: ok, hostname: 'ejemplo.test', action: 'contacto' }));
};
const enviar = (datos, { origen = URL_SITIO, metodo = 'POST', tipo = 'application/json', cuerpo } = {}) =>
  new Request(`${URL_SITIO}/api/contacto`, {
    method: metodo,
    headers: { origin: origen, 'content-type': tipo, 'cf-connecting-ip': '203.0.113.5' },
    body: metodo === 'GET' ? undefined : cuerpo ?? JSON.stringify(datos),
  });
const llamar = (req, env) => worker.fetch(req, env, {}, siteverify);

test('los motivos del Worker coinciden con los aprobados (P-07)', () => {
  assert.deepEqual(MOTIVOS, ['Información general', 'Alianzas estratégicas', 'Prensa y medios', 'Proveedores', 'Otro']);
});

test('el formulario válido envía un solo correo a info@, con respuesta al correo de la persona', async () => {
  const env = entorno();
  const r = await llamar(enviar(VALIDOS), env);
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { ok: true });
  assert.equal(env.enviados.length, 1);
  const m = env.enviados[0];
  assert.equal(m.to, 'info@ethicalshieldsgroup.com');
  assert.deepEqual(m.from, REMITENTE);
  assert.deepEqual(m.replyTo, { email: 'ana@ejemplo.com', name: 'Ana Pérez' });
  assert.equal(m.subject, 'Formulario web · Alianzas estratégicas · Ana Pérez');
  assert.match(m.text, /Empresa u organización: Clínica Uno/);
  assert.match(m.text, /Quisiera conocer más sobre sus empresas\./);
});

test('rechaza otro método, otro origen u otro formato sin enviar nada', async () => {
  const env = entorno();
  assert.equal((await llamar(enviar(VALIDOS, { metodo: 'GET' }), env)).status, 405);
  assert.equal((await llamar(enviar(VALIDOS, { origen: 'https://otro.test' }), env)).status, 403);
  assert.equal((await llamar(enviar(VALIDOS, { tipo: 'text/plain' }), env)).status, 415);
  assert.equal((await llamar(enviar(null, { cuerpo: '{no es json' }), env)).status, 400);
  assert.equal((await llamar(enviar(null, { cuerpo: JSON.stringify({ ...VALIDOS, mensaje: 'x'.repeat(20000) }) }), env)).status, 413);
  assert.equal(env.enviados.length, 0);
});

test('rechaza datos inválidos e indica el campo', async () => {
  const casos = [
    [{ nombre: 'A' }, 'nombre'],
    [{ correo: 'ana@ejemplo' }, 'correo'],
    [{ correo: 'ana@@ejemplo.com' }, 'correo'],
    [{ motivo: 'Ventas' }, 'motivo'],
    [{ mensaje: 'Hola' }, 'mensaje'],
    [{ privacidad: false }, 'privacidad'],
    [{ empresa: 'x'.repeat(151) }, 'empresa'],
  ];
  for (const [cambio, campo] of casos) {
    const env = entorno();
    const r = await llamar(enviar({ ...VALIDOS, ...cambio }), env);
    assert.equal(r.status, 400, `caso ${campo}`);
    assert.equal((await r.json()).campo, campo);
    assert.equal(env.enviados.length, 0);
  }
});

test('el campo trampa lleno responde ok sin enviar nada', async () => {
  const env = entorno();
  const r = await llamar(enviar({ ...VALIDOS, sitio_web: 'http://spam.test' }), env);
  assert.equal(r.status, 200);
  assert.equal(env.enviados.length, 0);
});

test('sin Turnstile válido no se envía', async () => {
  const env = entorno();
  for (const turnstile of ['token-malo', '', 'x'.repeat(3000)]) {
    assert.equal((await llamar(enviar({ ...VALIDOS, turnstile }), env)).status, 403);
  }
  assert.equal(env.enviados.length, 0);
});

test('respeta el límite de frecuencia y la falta del secreto', async () => {
  const sinCupo = entorno({ limite: false });
  assert.equal((await llamar(enviar(VALIDOS), sinCupo)).status, 429);
  const sinSecreto = entorno({ secreto: null });
  assert.equal((await llamar(enviar(VALIDOS), sinSecreto)).status, 500);
  assert.equal(sinCupo.enviados.length + sinSecreto.enviados.length, 0);
});

test('si Email Service falla, responde error sin exponer datos', async () => {
  const env = entorno({ falla: 'E_DELIVERY_FAILED' });
  const r = await llamar(enviar(VALIDOS), env);
  assert.equal(r.status, 502);
  assert.deepEqual(await r.json(), { ok: false, error: 'envio' });
});

test('el asunto y el nombre no admiten saltos de línea', () => {
  const v = validar({ ...VALIDOS, nombre: 'Ana\r\nBcc: x@y.com' });
  assert.equal(v.ok, true);
  const m = armarCorreo(v.datos);
  assert.doesNotMatch(m.subject, /[\r\n]/);
  assert.doesNotMatch(m.replyTo.name, /[\r\n]/);
});

test('las páginas que no son /api/* van a los archivos estáticos y /api/ desconocida da 404', async () => {
  const env = entorno();
  assert.equal(await (await llamar(new Request(`${URL_SITIO}/`), env)).text(), 'estatico');
  assert.equal((await llamar(new Request(`${URL_SITIO}/api/prueba-correo?confirmar=si`), env)).status, 404, 'la ruta temporal ya no existe');
});
