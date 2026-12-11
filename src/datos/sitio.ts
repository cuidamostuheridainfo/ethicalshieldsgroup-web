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
    // Igual que en la maqueta. CONTENIDOS lo escribe con punto final; se unifica cuando Jenny lo confirme.
    mensaje: 'Hola, estoy visitando la página de Ethical Shields Group y quisiera recibir más información',
  },
  correoFormulario: 'info@ethicalshieldsgroup.com', // destino del formulario (D-05): lo envía el Worker (worker/index.js)
  // Clave pública del widget de Turnstile «Formulario web Ethical Shields Group» (11 dic; no es secreta).
  // Hostnames del widget: ethicalshieldsgroup-web.ethicalshields.workers.dev, ethicalshieldsgroup.com y www.ethicalshieldsgroup.com.
  turnstileSitekey: '0x4AAAAAAGrIaCuxTcSUruLd' as string | null,
  razonSocial: null as string | null, // P-06
  rif: null as string | null, // P-06
  politicaPrivacidad: null as string | null, // P-06 y P-09: la página se escribe en la Etapa D
} as const;
