// Ethical Shields Group · script del Worker (Etapa D, 9 dic 2026).
// Solo atiende /api/*; todo lo demás lo sirven los archivos estáticos de dist/ (assets.run_worker_first en wrangler.jsonc).
// El envío de correo usa Cloudflare Email Service (D-05). El binding CORREO solo puede enviar a info@ (destination_address).

/** Remitente en el subdominio dado de alta en Email Sending (9 dic). */
export const REMITENTE = { email: 'formulario@formulario.ethicalshieldsgroup.com', name: 'Formulario web · Ethical Shields Group' };
export const DESTINO = 'info@ethicalshieldsgroup.com';

const json = (datos, estado = 200) =>
  new Response(JSON.stringify(datos), {
    status: estado,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow' },
  });

/**
 * TEMPORAL (bloque 3 de la Etapa D): envío de prueba de Email Service.
 * Se quita en cuanto la prueba salga bien. Exige ?confirmar=si para que una vista previa del navegador no envíe correos.
 */
async function pruebaCorreo(request, env) {
  if (request.method !== 'GET') return json({ ok: false, error: 'Método no permitido' }, 405);
  if (new URL(request.url).searchParams.get('confirmar') !== 'si') {
    return json({ ok: false, error: 'Agrega ?confirmar=si a la dirección para enviar el correo de prueba.' }, 400);
  }
  try {
    const resultado = await env.CORREO.send({
      from: REMITENTE,
      to: DESTINO,
      subject: 'Prueba de envío del formulario (Etapa D)',
      text: 'Este es un correo de prueba enviado desde el Worker de ethicalshieldsgroup-web con Cloudflare Email Service. Si lo recibes en la bandeja de entrada, el envío funciona.',
    });
    return json({ ok: true, messageId: resultado?.messageId ?? null });
  } catch (error) {
    // Solo el código y el mensaje del error; no hay datos de personas en esta prueba.
    return json({ ok: false, code: error?.code ?? null, error: String(error?.message ?? error) }, 502);
  }
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/prueba-correo') return pruebaCorreo(request, env);
    if (pathname.startsWith('/api/')) return json({ ok: false, error: 'No encontrado' }, 404);
    return env.ASSETS.fetch(request);
  },
};
