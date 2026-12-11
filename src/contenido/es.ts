// Textos de la página en español, copiados de la maqueta aprobada (3 y 4 dic 2026) y de docs/CONTENIDOS.md.
// Regla: no se cambia un texto aprobado sin autorización de Jenny. Lo que falta va entre corchetes.
export const es = {
  // SEO: PROPUESTA de la Etapa A, pendiente de aprobación (CONTENIDOS, sección SEO). Se completa en la Etapa D.
  seo: {
    titulo: 'Ethical Shields Group · Salud, Tecnología e Innovación',
    descripcion: 'Grupo empresarial que integra salud, tecnología e innovación a través de cuatro empresas especializadas con una visión compartida.',
  },
  navegacion: {
    inicio: 'Ethical Shields Group, inicio',
    quienes: 'Quiénes somos',
    empresas: 'Nuestras empresas',
    innovacion: 'Innovación',
    contacto: 'Contacto',
    menu: 'Menú',
  },
  hero: {
    descriptor: 'Salud · Tecnología · Innovación',
    tituloLinea1: 'Conectamos capacidades.',
    tituloLinea2: 'Multiplicamos soluciones.',
    boton: 'Conoce nuestras empresas',
    pausa: 'Pausar animación',
    // Descripción para lectores de pantalla (no se ve).
    resumen: 'Nuestro ecosistema: Cuidamos tu Herida ofrece atención especializada y a domicilio, abre una unidad B2B para seguros, empresas y organizaciones, organiza la Cumbre y participa en adiestramientos para farmaceutas. Cumbre CHP es un encuentro multidisciplinario para profesionales de la medicina; el próximo encuentro se enfoca en medicina en desastres y avances tecnológicos en longevidad. Medical Shields crece con nuevas alianzas internacionales para el cuidado de la piel y la innovación farmacéutica. Ethical Shields AI desarrolla aplicaciones completas para gestionar empresas con IA, desde antes de captar clientes hasta cobranza, pagos y bancos, e IRIS para gestionar pacientes y consultorios con IA. Estas aplicaciones están en desarrollo.',
  },
  quienes: {
    etiqueta: 'Quiénes somos',
    tituloLinea1: 'Más que empresas.',
    tituloLinea2: 'Un ecosistema conectado.',
    texto: 'En Ethical Shields Group integramos salud, tecnología e innovación para ofrecer soluciones que conectan personas, profesionales y organizaciones.',
    cierre: 'Cuatro empresas especializadas. Una visión compartida. Más posibilidades.',
    // «Hace más de seis años» cuenta desde 2019, inicio de Medical Shields (confirmado por Jenny el 11 dic).
    trayectoria: 'Hace más de seis años comenzamos acercando soluciones médicas internacionales a Venezuela. Hoy impulsamos la atención especializada, el intercambio científico y la innovación tecnológica: desde soluciones orientadas a vivir más años con salud y autonomía hasta aplicaciones con IA que ayudan a las empresas a automatizar procesos y gestionar mejor sus operaciones.',
    enlace: 'Descubre cómo nuestras empresas pueden conectar contigo',
  },
  ecosistema: {
    etiqueta: 'Nuestras empresas',
    titulo: 'Conoce nuestro ecosistema',
    subtitulo: 'Cuatro empresas especializadas. Una visión compartida.',
  },
  innovacion: {
    etiqueta: 'Innovación aplicada',
    tituloLinea1: 'Más años de vida.',
    tituloLinea2: 'Más vida en esos años.',
    texto: 'Conectamos innovación tecnológica y avances científicos con una visión: impulsar la prevención y explorar nuevas posibilidades para vivir con salud, autonomía y bienestar.',
    recuadroEtiqueta: 'Ciencia, tecnología y futuro',
    recuadroTitulo: 'Una mirada hacia la longevidad',
    recuadroTexto: 'Exploramos cómo el conocimiento científico y las nuevas tecnologías pueden transformar la prevención, el cuidado y la calidad de vida.',
    boton: 'Conoce nuestra visión de innovación',
    proximamente: 'Próximamente', // cinta del recuadro mientras el botón no tenga destino (11 dic)
  },
  contacto: {
    etiqueta: 'Contacto',
    titulo: 'Conectemos nuevas oportunidades.',
    texto: '¿Buscas información, soluciones o una alianza estratégica? Hablemos.',
    campos: {
      nombre: 'Nombre y apellido',
      correo: 'Correo electrónico',
      empresa: 'Empresa u organización',
      opcional: '(opcional)',
      motivo: 'Motivo de contacto',
      motivoVacio: 'Selecciona una opción',
      mensaje: 'Mensaje',
      privacidadAntes: 'Acepto la ',
      privacidadEnlace: 'política de privacidad',
    },
    // Motivos: PROPUESTA pendiente de aprobación (P-07).
    motivos: ['Información general', 'Alianzas estratégicas', 'Prensa y medios', 'Proveedores', 'Otro'],
    boton: 'Solicitar información',
    // Solo en el modo simulado (D-05); no va en producción.
    // Estados aprobados el 3 dic y aviso del correo aprobado el 4 dic.
    enviando: 'Enviando…',
    avisoEnviando: 'Enviando tu solicitud…',
    exito: 'Recibimos tu solicitud. Gracias por contactarnos.',
    error: 'No pudimos enviar tu solicitud. Puedes intentarlo de nuevo.',
    sugerenciaAntes: '¿Quisiste decir ',
    sugerenciaDespues: '? Si tu correo está bien escrito, vuelve a pulsar «Solicitar información».',
    sugerenciaBoton: 'Sí, corregir',
  },
  pie: {
    logoAlt: 'Ethical Shields Group · Salud · Tecnología · Innovación',
    empresas: 'Nuestras empresas',
    institucional: 'Institucional',
    privacidad: 'Política de privacidad',
    contacto: 'Contacto',
    // 11 dic (Jenny): mientras la empresa no esté constituida, el pie usa el nombre comercial. Cuando exista la razón social (P-06), va en su lugar.
    derechos: (anio: number, razonSocial: string | null) => `© ${anio} ${razonSocial ?? 'Ethical Shields Group'}. Todos los derechos reservados.`,
  },
  whatsapp: { etiqueta: 'Escríbenos por WhatsApp' },
} as const;
