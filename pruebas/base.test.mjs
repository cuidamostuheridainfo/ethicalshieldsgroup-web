// Pruebas base de la Etapa B. Se corren con `npm test` después de `npm run build`.
// Usan solo Node (node:test), sin dependencias extra.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url)); // funciona también en Windows y con espacios en la ruta
const dist = join(raiz, 'dist');
const leer = (r) => readFileSync(join(raiz, r), 'utf8');

function archivos(dir, fuera = new Set(['node_modules', 'dist', '.git', '.astro', '_borrar'])) {
  const lista = [];
  for (const nombre of readdirSync(dir)) {
    if (fuera.has(nombre)) continue;
    const ruta = join(dir, nombre);
    if (statSync(ruta).isDirectory()) lista.push(...archivos(ruta, fuera));
    else lista.push(ruta);
  }
  return lista;
}

test('la compilación generó la homepage y la página 404', () => {
  assert.ok(existsSync(join(dist, 'index.html')), 'falta dist/index.html: corre npm run build');
  assert.ok(existsSync(join(dist, '404.html')), 'falta dist/404.html');
});

test('la homepage tiene idioma español, un solo h1 y noindex', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  assert.match(html, /<html lang="es"/);
  assert.equal((html.match(/<h1[\s>]/g) || []).length, 1);
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
});

// 11 dic (Etapa D): Turnstile es el único tercero permitido, solo su script oficial.
const TERCEROS_PERMITIDOS = ['https://challenges.cloudflare.com/turnstile/v0/api.js'];
test('el HTML no carga recursos de terceros, salvo el script de Turnstile', () => {
  for (const f of archivos(dist).filter((f) => extname(f) === '.html')) {
    const html = readFileSync(f, 'utf8');
    assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic/, `${f} usa Google Fonts`);
    const externos = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="(https?:\/\/[^"]+)"/g)]
      .map((m) => m[1]).filter((u) => !u.startsWith('https://ethicalshieldsgroup.com') && !TERCEROS_PERMITIDOS.includes(u));
    assert.deepEqual(externos, [], `${f} carga recursos externos`);
  }
});

test('no hay estilos ni scripts en línea que obliguen a relajar la CSP', () => {
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /<style[\s>]/, 'hay <style> en línea');
  assert.doesNotMatch(html, /\sstyle="/, 'hay atributos style en línea');
  // Los datos estructurados (application/ld+json) no son código: la CSP no los ejecuta ni los bloquea.
  assert.doesNotMatch(html, /<script(?![^>]*\bsrc=)(?![^>]*type="application\/ld\+json")[^>]*>[^<]+<\/script>/, 'hay <script> en línea');
});

test('las hojas de estilo no incrustan fuentes ni imágenes como data: URL', () => {
  for (const f of archivos(join(dist, '_astro')).filter((f) => extname(f) === '.css')) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /url\(\s*["']?data:/, `${f} incrusta un recurso como data:`);
  }
});

test('_headers y robots.txt mantienen el sitio fuera de los buscadores', () => {
  const cab = readFileSync(join(dist, '_headers'), 'utf8');
  assert.match(cab, /X-Robots-Tag: noindex, nofollow/);
  assert.match(cab, /^\s*Content-Security-Policy: default-src 'self'/m, 'la CSP debe estar activa, no en Report-Only (11 dic)');
  assert.doesNotMatch(cab, /Content-Security-Policy-Report-Only/);
  assert.match(cab, /script-src 'self' https:\/\/challenges\.cloudflare\.com;/, 'la CSP debe permitir solo el script de Turnstile');
  assert.match(cab, /frame-src https:\/\/challenges\.cloudflare\.com;/, 'la CSP debe permitir el marco de Turnstile');
  for (const c of ['X-Content-Type-Options: nosniff', 'X-Frame-Options: DENY', 'Referrer-Policy:', 'Permissions-Policy:', 'Content-Security-Policy']) {
    assert.ok(cab.includes(c), `falta ${c}`);
  }
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Disallow: \//);
});

test('no hay secretos en los archivos del proyecto', () => {
  const patrones = [
    /-----BEGIN [A-Z ]*PRIVATE KEY-----/, /\bsk_live_[0-9a-zA-Z]{10,}/, /\bAKIA[0-9A-Z]{16}\b/,
    /\bghp_[A-Za-z0-9]{30,}/, /\bgithub_pat_[A-Za-z0-9_]{30,}/, /\bxox[bp]-[A-Za-z0-9-]{10,}/,
    /\bAIza[0-9A-Za-z_-]{35}\b/, /\bxkeysib-[a-f0-9]{30,}/, /\bre_[A-Za-z0-9]{20,}\b/,
  ];
  const texto = new Set(['.ts', '.js', '.mjs', '.astro', '.json', '.md', '.css', '.html', '.txt', '.toml', '.yml', '.yaml', '']);
  for (const f of archivos(raiz)) {
    if (!texto.has(extname(f)) || f.endsWith('package-lock.json')) continue;
    const contenido = readFileSync(f, 'utf8');
    for (const p of patrones) assert.doesNotMatch(contenido, p, `posible secreto en ${f}`);
  }
  for (const f of archivos(raiz)) {
    const n = f.split(/[\\/]/).pop();
    assert.ok(!/^\.env(\..+)?$/.test(n) || n === '.env.example', `archivo de variables en el repositorio: ${f}`);
    assert.ok(n !== '.dev.vars', `archivo de variables en el repositorio: ${f}`);
  }
});

test('la maqueta aprobada sigue en su lugar como referencia', () => {
  for (const r of ['diseno/maqueta/index.html', 'diseno/maqueta/hero-ecosistema.js', 'diseno/maqueta/hero-ecosistema.css']) {
    assert.ok(existsSync(join(raiz, r)), `falta ${r}`);
  }
});
