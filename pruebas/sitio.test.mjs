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

test('los enlaces sin confirmar siguen marcados como pendientes (P-04)', () => {
  assert.ok((html.match(/data-url-confirmada="false"/g) || []).length >= 9, 'faltan marcas de URL sin confirmar');
});

test('los datos legales pendientes siguen identificados (P-06)', () => {
  assert.match(html, /\[Razón social\]/);
  assert.match(html, /data-pendiente="P-06"/);
});

test('el formulario está en modo simulado y WhatsApp es el canal activo', () => {
  assert.match(html, /<form id="form-contacto"[^>]*data-modo="simulado"/);
  assert.doesNotMatch(html, /<form[^>]*\saction=/, 'el formulario no debe enviar a ninguna dirección todavía');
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
