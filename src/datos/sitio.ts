// Datos generales del sitio. Solo valores aprobados (docs/DECISIONES-VIGENTES.md y docs/CONTENIDOS.md).
// Lo que falta va como `null` con su código de pendiente; no se inventan datos.
export const sitio = {
  nombre: 'Ethical Shields Group',
  descriptor: 'Salud · Tecnología · Innovación',
  url: 'https://ethicalshieldsgroup.com',
  idioma: 'es',
  whatsapp: {
    numero: '+58 412-2853958', // Medical Shields
    enlace: 'https://wa.me/584122853958',
    // Con punto final, como en CONTENIDOS (11 dic: Jenny lo dejó a criterio; se unifica con CONTENIDOS).
    mensaje: 'Hola, estoy visitando la página de Ethical Shields Group y quisiera recibir más información.',
  },
  correoFormulario: 'info@ethicalshieldsgroup.com', // destino del formulario (D-05): lo envía el Worker (worker/index.js)
  // Clave pública del widget de Turnstile «Formulario web Ethical Shields Group» (11 dic; no es secreta).
  // Hostnames del widget: ethicalshieldsgroup-web.ethicalshields.workers.dev, ethicalshieldsgroup.com y www.ethicalshieldsgroup.com.
  turnstileSitekey: '0x4AAAAAAGrIaCuxTcSUruLd' as string | null,
  razonSocial: null as string | null, // P-06
  rif: null as string | null, // P-06
  politicaPrivacidad: '/privacidad/' as string | null, // BORRADOR (11 dic): src/pages/privacidad.astro; faltan P-06, P-09 y la revisión legal
} as const;
