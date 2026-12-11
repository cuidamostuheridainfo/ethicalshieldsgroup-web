// Las cuatro empresas del grupo, en el orden aprobado (23 nov 2026): Medical Shields, Cuidamos tu Herida,
// Cumbre CHP y Ethical Shields AI. Textos: docs/CONTENIDOS.md (APROBADOS el 23 nov).
// URL de las empresas: las actuales, confirmadas por Jenny el 11 dic (P-04); se cambian cuando cada web se actualice.
// medical-shields.com redirige a medicalshields.com (comprobado el 11 dic). El enlace de Innovación sigue sin confirmar.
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
  /** Medidas naturales del logo (11 dic): solo para que el navegador reserve la proporción; el tamaño visible lo fija el CSS. */
  logoMedidas: [number, number];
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
    url: 'https://medicalshields.com/', urlConfirmada: true,
    texto: 'Acercamos a Venezuela soluciones internacionales para el cuidado de la piel y la innovación farmacéutica, como representantes exclusivos de laboratorios especializados.',
    boton: 'Conoce nuestras soluciones',
    logo: '/imagenes/empresas/medical-shields.svg', logoMedidas: [530, 142],
    heroLinea: 'Representación exclusiva de laboratorios internacionales y marcas en Venezuela',
    heroCorta: 'Representación exclusiva de Lab. internacionales y marcas en Vzla.',
    heroImagen: '/imagenes/escenas/medical-fondo.webp', heroLado: -1, heroFila: 0,
  },
  {
    id: 'cth', nombre: 'Cuidamos tu Herida',
    url: 'https://cuidamostuherida.com/', urlConfirmada: true,
    texto: 'Cuidado médico avanzado de la piel y las heridas, con enfoque en prevención y longevidad. Atención para pacientes y soluciones para empresas, organizaciones y seguros.',
    boton: 'Explora nuestros servicios',
    logo: '/imagenes/empresas/cuidamos-tu-herida.png', logoMedidas: [1000, 388],
    heroLinea: 'Atención médica especializada en heridas y piel',
    heroCorta: 'Atención médica especializada',
    heroImagen: '/imagenes/escenas/cth.webp', heroLado: 1, heroFila: 0,
  },
  {
    id: 'cumbre', nombre: 'Cumbre CHP',
    url: 'https://cumbrechp.org/', urlConfirmada: true,
    texto: 'Conectamos profesionales de distintas disciplinas para compartir avances y explorar el futuro de la medicina. Próximo encuentro: medicina en desastres y tecnología para la longevidad.',
    boton: 'Descubre la próxima Cumbre',
    logo: '/imagenes/empresas/cumbre-chp.png', logoMedidas: [1000, 244],
    heroLinea: 'Encuentro interdisciplinario médico',
    heroCorta: 'Encuentro interdisciplinario médico',
    heroImagen: '/imagenes/escenas/cumbre.webp', heroLado: -1, heroFila: 1,
  },
  {
    id: 'ai', nombre: 'Ethical Shields AI',
    url: 'https://ethicalshields.ai/', urlConfirmada: true,
    texto: 'Transformamos procesos dispersos en una gestión conectada. Desarrollamos aplicaciones con IA para automatizar operaciones, desde la captación de clientes hasta la cobranza, los pagos y los bancos.',
    boton: 'Explora lo que desarrollamos',
    logo: '/imagenes/empresas/ethical-shields-ai.png', logoMedidas: [1000, 533], logoEmblema: true,
    heroLinea: 'IA aplicada a empresas',
    heroCorta: 'IA aplicada a empresas',
    heroImagen: '/imagenes/escenas/ai.webp', heroLado: 1, heroFila: 1,
  },
];

// Botón de Innovación (11 dic, Jenny): «Próximamente» mientras la gerencia decide a dónde lleva.
// Antes llevaba a peptidos.medical-shields.com (hoy 404; el sitio pasa a peptidos.longevityshields.com como empresa independiente).
// Para reactivarlo basta con poner la dirección en `url`: el botón vuelve a ser un enlace y la cinta desaparece.
export const enlaceInnovacion = { url: null as string | null, urlConfirmada: false };
