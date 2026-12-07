// Las cuatro empresas del grupo, en el orden aprobado (23 nov): Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI.
// Los textos de cada tarjeta están en docs/CONTENIDOS.md y se pasan aquí en la Etapa C.
// Las URL son las que usa la maqueta. Todas quedan POR CONFIRMAR (P-04): no se publican sin confirmación.
export interface Empresa {
  id: 'medical' | 'cth' | 'cumbre' | 'ai';
  nombre: string;
  url: string;
  urlConfirmada: boolean;
}

export const empresas: Empresa[] = [
  { id: 'medical', nombre: 'Medical Shields', url: 'https://medicalshields.com/', urlConfirmada: false }, // ¿medicalshields.com o medical-shields.com?
  { id: 'cth', nombre: 'Cuidamos tu Herida', url: 'https://cuidamostuherida.com/', urlConfirmada: false },
  { id: 'cumbre', nombre: 'Cumbre CHP', url: 'https://cumbrechp.org/', urlConfirmada: false },
  { id: 'ai', nombre: 'Ethical Shields AI', url: 'https://ethicalshields.ai/', urlConfirmada: false },
];

// Botón de Innovación: web de péptidos (Jenny, 23 nov). Dirección provisional hasta definir la nueva (paso 6 de PENDIENTES).
export const enlaceInnovacion = { url: 'https://peptidos.medical-shields.com/', urlConfirmada: false };
