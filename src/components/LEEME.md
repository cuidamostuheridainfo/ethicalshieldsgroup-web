Componentes de la homepage (Etapa C, 7 dic 2026), en el orden de la página (D-11):

| Componente | Sección |
| --- | --- |
| `Encabezado.astro` | Logo, menú de PC y menú del teléfono |
| `Hero.astro` | Hero «mar de soluciones» (la cúpula y las tarjetas las crea `src/scripts/hero.ts`) |
| `QuienesSomos.astro` | Quiénes somos |
| `Ecosistema.astro` + `TarjetaEmpresa.astro` | Conoce nuestro ecosistema |
| `Innovacion.astro` | Innovación aplicada |
| `Contacto.astro` + `FormularioContacto.astro` | Contacto, con el formulario en modo simulado (D-05) |
| `Pie.astro` | Pie |
| `BotonWhatsApp.astro` | Botón flotante de WhatsApp |

Los textos están en `src/contenido/es.ts` y los datos de las empresas en `src/datos/empresas.ts`. Pendiente para la Etapa D: `DatosEstructurados.astro` (JSON-LD).
