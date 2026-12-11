// Pruebas de la homepage (Etapa C). Se corren con `npm test` después de `npm run build`.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const html = readFileSync(join(raiz, 'dist', 'index.html'), 'utf8');

test('las secciones siguen el orden aprobado y su alternancia (D-11)', () => {
  const orden = ['class="hero"', 'id="quienes-somos"', 'class="bloque oscuro" id="empresas"', 'class="bloque innovacion"', 'class="bloque contacto"', 'class="pie"'];
  let pos = -1;
  for (const marca of orden) {
    const i = html.indexOf(marca);
    assert.ok(i > pos, `la sección ${marca} no está en su lugar`);
    pos = i;
  }
});

test('el ecosistema tiene las cuatro empresas en el orden aprobado', () => {
  const nombres = [...html.matchAll(/<h3 class="solo-lectores">([^<]+)<\/h3>/g)].map((m) => m[1]);
  assert.deepEqual(nombres, ['Medical Shields', 'Cuidamos tu Herida', 'Cumbre CHP', 'Ethical Shields AI']);
});

test('las URL de las empresas están confirmadas (P-04, 11 dic) e Innovación muestra «Próximamente»', () => {
  assert.equal((html.match(/data-url-confirmada="false"/g) || []).length, 0, 'no debe quedar ningún enlace sin confirmar');
  assert.doesNotMatch(html, /peptidos\.medical-shields\.com/, 'el enlace antiguo de péptidos (404) no debe estar');
  assert.match(html, /<span class="cinta-proximamente">Próximamente<\/span>/);
  assert.match(html, /class="boton boton-marino boton-inactivo" aria-disabled="true"/);
  assert.ok((html.match(/data-url-confirmada="true"/g) || []).length >= 8, 'faltan las marcas de URL confirmadas');
});

test('el pie usa el nombre comercial mientras falte la razón social (P-06, 11 dic)', () => {
  assert.match(html, /© \d{4} Ethical Shields Group\. Todos los derechos reservados\./);
  assert.doesNotMatch(html, /\[Razón social\]/);
  assert.match(html, /data-pendiente="P-06"/, 'la razón social sigue marcada como pendiente en el código');
});

test('el formulario es real (D-05), con campo trampa y Turnstile, y WhatsApp sigue activo', () => {
  assert.doesNotMatch(html, /data-modo="simulado"/, 'ya no hay modo simulado');
  assert.doesNotMatch(html, /Demostración\. Los datos se quedan en este navegador/, 'la nota de la maqueta no va en el sitio real');
  for (const n of ['nombre', 'correo', 'empresa', 'motivo', 'mensaje', 'privacidad', 'sitio_web']) {
    assert.match(html, new RegExp(`name="${n}"`), `falta el campo ${n}`);
  }
  assert.match(html, /class="campo-trampa" aria-hidden="true"/);
  const turnstile = html.match(/<form id="form-contacto"[^>]*data-turnstile="(activo|pendiente)"/);
  assert.ok(turnstile, 'el formulario debe indicar el estado de Turnstile');
  if (turnstile[1] === 'activo') {
    assert.match(html, /class="cf-turnstile turnstile" data-sitekey="[^"]+" data-action="contacto"/);
    assert.match(html, /src="https:\/\/challenges\.cloudflare\.com\/turnstile\/v0\/api\.js"/);
  }
  for (const m of ['Información general', 'Alianzas estratégicas', 'Prensa y medios', 'Proveedores', 'Otro']) {
    assert.ok(html.includes(`<option>${m}</option>`), `falta el motivo ${m}`);
  }
  assert.match(html, /href="https:\/\/wa\.me\/584122853958\?text=/);
});

test('el hero tiene sus datos, su botón de pausa y sus imágenes', () => {
  assert.match(html, /id="mundo" data-empresas="\[/);
  assert.match(html, /id="pausa"/);
  for (const f of ['imagenes/hero/fondo-persona.webp', 'imagenes/hero/persona-recorte.webp', 'imagenes/escenas/medical-fondo.webp', 'imagenes/mercado/m72.svg']) {
    assert.ok(existsSync(join(raiz, 'dist', f)), `falta ${f}`);
  }
});

test('los textos aprobados están en la página', () => {
  for (const t of ['Conectamos capacidades.', 'Multiplicamos soluciones.', 'Más que empresas.', 'Conoce nuestro ecosistema',
    'Más años de vida.', 'Una mirada hacia la longevidad', 'Conectemos nuevas oportunidades.', 'Solicitar información']) {
    assert.ok(html.includes(t), `falta el texto: ${t}`);
  }
});

test('la política de privacidad es el texto aprobado por el abogado (Cumbre y charlas), con el nombre del grupo', () => {
  const ruta = join(raiz, 'dist', 'privacidad', 'index.html');
  assert.ok(existsSync(ruta), 'falta dist/privacidad/index.html');
  const p = readFileSync(ruta, 'utf8');
  assert.match(p, /<meta name="robots" content="noindex, nofollow"/);
  assert.equal((p.match(/<h1[\s>]/g) || []).length, 1);
  for (const t of ['Nuestra política', 'Información que es recogida', 'Uso de la información recogida', 'Cookies', 'Enlaces a terceros', 'Control de su información personal']) {
    assert.ok(p.includes(`<h2>${t}</h2>`), `falta el apartado ${t}`);
  }
  assert.ok(p.includes('Ethical Shields Group no venderá, cederá ni distribuirá la información personal'));
  assert.ok(p.includes('Este sitio web no utiliza cookies para análisis estadístico, publicidad ni seguimiento de sus visitas.'), 'cookies: el sitio no las usa (11 dic)');
  assert.doesNotMatch(p, /emplea las cookies/, 'no debe afirmar que usa cookies de estadística');
  assert.doesNotMatch(p, /II Cumbre Internacional/, 'no debe quedar el nombre de la Cumbre');
  assert.ok((html.match(/href="\/privacidad\/"/g) || []).length >= 2, 'el formulario y el pie deben enlazar la política');
});

test('etiquetas para redes y datos estructurados (P-10, 11 dic)', () => {
  assert.match(html, /<meta property="og:image" content="https:\/\/ethicalshieldsgroup\.com\/imagenes\/compartir\.jpg"/);
  assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
  assert.ok(existsSync(join(raiz, 'dist', 'imagenes', 'compartir.jpg')), 'falta la imagen para redes');
  assert.ok(existsSync(join(raiz, 'dist', 'imagenes', 'logo', 'simbolo-512.png')), 'falta el logo cuadrado para los datos estructurados');
  const bloque = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
  assert.ok(bloque, 'faltan los datos estructurados');
  const datos = JSON.parse(bloque[1]);
  const org = datos['@graph'].find((n) => n['@type'] === 'Organization');
  assert.equal(org.name, 'Ethical Shields Group');
  assert.equal(org.email, 'info@ethicalshieldsgroup.com');
  assert.equal(org.legalName, undefined, 'sin razón social hasta que exista (P-06)');
  assert.deepEqual(org.subOrganization.map((s) => s.name), ['Medical Shields', 'Cuidamos tu Herida', 'Cumbre CHP', 'Ethical Shields AI']);
});
