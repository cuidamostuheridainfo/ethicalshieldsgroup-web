// Ethical Shields Group · configuración de Astro (Etapa B, 7 dic 2026).
// Sitio estático: no hay servidor ni adaptador. Cloudflare Workers publica la carpeta dist/ (wrangler.jsonc; decisión del 9 dic).
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ethicalshieldsgroup.com',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
    // Hojas de estilo siempre como archivos: así la CSP no necesita permitir estilos en línea.
    inlineStylesheets: 'never',
  },
  vite: {
    // Ningún recurso (por ejemplo, fuentes) se incrusta como data: URL; así la CSP solo necesita 'self'.
    build: { assetsInlineLimit: 0 },
  },
  // Sin telemetría de terceros en el HTML; las fuentes se alojan en el propio sitio.
});
