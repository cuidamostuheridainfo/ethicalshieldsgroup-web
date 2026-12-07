// Las cuatro empresas del grupo, en el orden aprobado (23 nov 2026): Medical Shields, Cuidamos tu Herida,
// Cumbre CHP y Ethical Shields AI. Textos: docs/CONTENIDOS.md (APROBADOS el 23 nov).
// Las URL son las de la maqueta y quedan POR CONFIRMAR (P-04): `urlConfirmada: false`.
export type IdEmpresa = 'medical' | 'cth' | 'cumbre' | 'ai';

export interface Empresa {
  id: IdEmpresa;
  nombre: string;
  url: string;
  urlConfirmada: boolean;
  /** Sección «Conoce nuestro ecosistema» */
  texto: string;
  boton: string;
  logo: string;
  logoEmblema?: boolean; // logo cuadrado: se muestra más alto (Ethical Shields AI)
  /** Tarjeta del hero: línea para PC y línea corta para tableta y teléfono */
  heroLinea: string;
  heroCorta: string;
  heroImagen: string;
  heroLado: -1 | 1; // -1 izquierda, 1 derecha
  heroFila: 0 | 1; // 0 arriba, 1 abajo
}

export const empresas: Empresa[] = [
  {
    id: 'medical', nombre: 'Medical Shields',
    url: 'https://medicalshields.com/', urlConfirmada: false, // ¿medicalshields.com o medical-shields.com? (P-04)
    texto: 'Acercamos a Venezuela soluciones internacionales para el cuidado de la piel y la innovación farmacéutica, como representantes exclusivos de laboratorios especializados.',
    boton: 'Conoce nuestras soluciones',
    logo: '/imagenes/empresas/medical-shields.svg',
    heroLinea: 'Representación exclusiva de laboratorios internacionales y marcas en Venezuela',
    heroCorta: 'Representación exclusiva de Lab. internacionales y marcas en Vzla.',
    heroImagen: '/imagenes/escenas/medical-fondo.webp', heroLado: -1, heroFila: 0,
  },
  {
    id: 'cth', nombre: 'Cuidamos tu Herida',
    url: 'https://cuidamostuherida.com/', urlConfirmada: false,
    texto: 'Cuidado médico avanzado de la piel y las heridas, con enfoque en prevención y longevidad. Atención para pacientes y soluciones para empresas, organizaciones y seguros.',
    boton: 'Explora nuestros servicios',
    logo: '/imagenes/empresas/cuidamos-tu-herida.png',
    heroLinea: 'Atención médica especializada en heridas y piel',
    heroCorta: 'Atención médica especializada',
    heroImagen: '/imagenes/escenas/cth.webp', heroLado: 1, heroFila: 0,
  },
  {
    id: 'cumbre', nombre: 'Cumbre CHP',
    url: 'https://cumbrechp.org/', urlConfirmada: false,
    texto: 'Conectamos profesionales de distintas disciplinas para compartir avances y explorar el futuro de la medicina. Próximo encuentro: medicina en desastres y tecnología para la longevidad.',
    boton: 'Descubre la próxima Cumbre',
    logo: '/imagenes/empresas/cumbre-chp.png',
    heroLinea: 'Encuentro interdisciplinario médico',
    heroCorta: 'Encuentro interdisciplinario médico',
    heroImagen: '/imagenes/escenas/cumbre.webp', heroLado: -1, heroFila: 1,
  },
  {
    id: 'ai', nombre: 'Ethical Shields AI',
    url: 'https://ethicalshields.ai/', urlConfirmada: false,
    texto: 'Transformamos procesos dispersos en una gestión conectada. Desarrollamos aplicaciones con IA para automatizar operaciones, desde la captación de clientes hasta la cobranza, los pagos y los bancos.',
    boton: 'Explora lo que desarrollamos',
    logo: '/imagenes/empresas/ethical-shields-ai.png', logoEmblema: true,
    heroLinea: 'IA aplicada a empresas',
    heroCorta: 'IA aplicada a empresas',
    heroImagen: '/imagenes/escenas/ai.webp', heroLado: 1, heroFila: 1,
  },
];

// Botón de Innovación: web de péptidos (Jenny, 23 nov). Dirección provisional hasta definir la nueva (PENDIENTES, paso 6).
export const enlaceInnovacion = { url: 'https://peptidos.medical-shields.com/', urlConfirmada: false };
