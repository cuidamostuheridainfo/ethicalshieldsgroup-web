// Ethical Shields Group · script del Worker (Etapa D, 9 y 11 dic 2026).
// Solo atiende /api/*; todo lo demás lo sirven los archivos estáticos de dist/ (assets.run_worker_first en wrangler.jsonc).
// Formulario de contacto (D-05): valida, comprueba Turnstile, limita la frecuencia y envía a info@ con Cloudflare Email Service.
// No guarda nada: los datos solo pasan de camino al correo, y los registros no incluyen nombre, correo ni mensaje.

export const REMITENTE = { email: 'formulario@formulario.ethicalshieldsgroup.com', name: 'Formulario web · Ethical Shields Group' };
export const DESTINO = 'info@ethicalshieldsgroup.com';
// Motivos aprobados por Jenny el 11 dic (P-07). Deben coincidir con src/contenido/es.ts.
export const MOTIVOS = ['Información general', 'Alianzas estratégicas', 'Prensa y medios', 'Proveedores', 'Otro'];
export const LIMITES = { nombre: [2, 100], correo: [6, 254], empresa: [0, 150], mensaje: [10, 4000] };
const MAX_CUERPO = 16000; // caracteres del JSON recibido
const ACCION_TURNSTILE = 'contacto';
const CORREO_VALIDO = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\.]{2,}$/;

const json = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
  });

/** Una línea: sin saltos ni tabulaciones (evita inyectar cabeceras en el asunto o el nombre). */
const unaLinea = (s) => s.replace(/[\r\n\t\u2028\u2029]+/g, ' ').replace(/\s{2,}/g, ' ').trim();

/** Valida y limpia los datos del formulario. Devuelve { ok, datos } o { ok: false, campo }. */
export function validar(d) {
  if (!d || typeof d !== 'object') return { ok: false, campo: 'cuerpo' };
  const texto = (v) => (typeof v === 'string' ? v : '');
  const datos = {
    nombre: unaLinea(texto(d.nombre)),
    correo: unaLinea(texto(d.correo)).toLowerCase(),
    empresa: unaLinea(texto(d.empresa)),
    motivo: unaLinea(texto(d.motivo)),
    mensaje: texto(d.mensaje).replace(/\r\n?/g, '\n').trim(),
  };
  for (const [campo, [min, max]] of Object.entries(LIMITES)) {
    if (datos[campo].length < min || datos[campo].length > max) return { ok: false, campo };
  }
  if (!CORREO_VALIDO.test(datos.correo)) return { ok: false, campo: 'correo' };
  if (!MOTIVOS.includes(datos.motivo)) return { ok: false, campo: 'motivo' };
  if (d.privacidad !== true) return { ok: false, campo: 'privacidad' };
  return { ok: true, datos };
}

/** Comprueba el token de Turnstile en el servidor (siteverify). */
export async function verificarTurnstile(token, { secreto, ip, host, fetchImpl = fetch }) {
  if (typeof token !== 'string' || token.length === 0 || token.length > 2048) return false;
  try {
    const r = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ secret: secreto, response: token, remoteip: ip || undefined }),
      signal: AbortSignal.timeout(8000),
    });
    const v = await r.json();
    return v.success === true && v.hostname === host && v.action === ACCION_TURNSTILE;
  } catch {
    return false;
  }
}

export function armarCorreo(datos, fecha = new Date()) {
  const asunto = unaLinea(`Formulario web · ${datos.motivo} · ${datos.nombre}`).slice(0, 150);
  const texto = [
    'Nueva solicitud desde el formulario de contacto de Ethical Shields Group.',
    '',
    `Nombre y apellido: ${datos.nombre}`,
    `Correo electrónico: ${datos.correo}`,
    `Empresa u organización: ${datos.empresa || '—'}`,
    `Motivo de contacto: ${datos.motivo}`,
    '',
    'Mensaje:',
    datos.mensaje,
    '',
    '—',
    'Aceptó la política de privacidad: sí',
    `Enviado: ${fecha.toISOString()}`,
    'Para responder, usa «Responder»: la respuesta va al correo de la persona.',
  ].join('\n');
  return {
    from: REMITENTE,
    to: DESTINO,
    replyTo: { email: datos.correo, name: datos.nombre },
    subject: asunto,
    text: texto,
  };
}

async function contacto(request, env, fetchImpl) {
  if (request.method !== 'POST') return json({ ok: false, error: 'metodo' }, 405);
  const url = new URL(request.url);
  if (request.headers.get('origin') !== url.origin) return json({ ok: false, error: 'origen' }, 403);
  if (!(request.headers.get('content-type') || '').toLowerCase().startsWith('application/json')) {
    return json({ ok: false, error: 'formato' }, 415);
  }
  const cuerpo = await request.text();
  if (cuerpo.length > MAX_CUERPO) return json({ ok: false, error: 'tamano' }, 413);
  let d;
  try { d = JSON.parse(cuerpo); } catch { return json({ ok: false, error: 'formato' }, 400); }

  // Campo trampa: las personas no lo ven; si viene lleno, es un robot. Se responde como si todo saliera bien.
  if (typeof d?.sitio_web === 'string' && d.sitio_web.trim() !== '') return json({ ok: true });

  const v = validar(d);
  if (!v.ok) return json({ ok: false, error: 'datos', campo: v.campo }, 400);

  const ip = request.headers.get('cf-connecting-ip') || '';
  if (env.LIMITE_CONTACTO) {
    const { success } = await env.LIMITE_CONTACTO.limit({ key: ip || 'sin-ip' });
    if (!success) return json({ ok: false, error: 'limite' }, 429);
  }

  if (!env.TURNSTILE_SECRET) {
    console.error('contacto: falta el secreto TURNSTILE_SECRET');
    return json({ ok: false, error: 'configuracion' }, 500);
  }
  const humano = await verificarTurnstile(d.turnstile, { secreto: env.TURNSTILE_SECRET, ip, host: url.hostname, fetchImpl });
  if (!humano) return json({ ok: false, error: 'verificacion' }, 403);

  try {
    await env.CORREO.send(armarCorreo(v.datos));
  } catch (error) {
    // Solo el código del error, nunca los datos de la persona.
    console.error('contacto: el envío falló', error?.code ?? 'sin-codigo');
    return json({ ok: false, error: 'envio' }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env, ctx, fetchImpl = fetch) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/contacto') return contacto(request, env, fetchImpl);
    if (pathname.startsWith('/api/')) return json({ ok: false, error: 'no-encontrado' }, 404);
    return env.ASSETS.fetch(request);
  },
};
