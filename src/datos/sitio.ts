// Datos generales del sitio. Solo valores aprobados (ver docs/DECISIONES-VIGENTES.md y docs/CONTENIDOS.md).
// Lo que falta va como `null` con su código de pendiente; no se inventan datos.
export const sitio = {
  nombre: 'Ethical Shields Group',
  descriptor: 'Salud · Tecnología · Innovación',
  url: 'https://ethicalshieldsgroup.com',
  idioma: 'es',
  whatsapp: {
    numero: '+58 412-2853958', // Medical Shields
    enlace: 'https://wa.me/584122853958',
    mensaje: 'Hola, estoy visitando la página de Ethical Shields Group y quisiera recibir más información.',
  },
  correoFormulario: 'info@ethicalshieldsgroup.com', // destino del formulario (D-05); el envío real se activa en la Etapa D
  razonSocial: null as string | null, // P-06
  rif: null as string | null, // P-06
} as const;
