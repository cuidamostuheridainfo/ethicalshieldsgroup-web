# Ethical Shields Group · Página web corporativa

Repositorio público `cuidamostuheridainfo/ethicalshieldsgroup-web` (con GitHub Pages para la maqueta; sin claves ni datos sensibles) de la página corporativa de la matriz del grupo, que se publicará en `https://ethicalshieldsgroup.com`. Es la puerta de entrada al ecosistema y no funciona como catálogo: presenta al grupo y lleva a los visitantes a las webs independientes de sus cuatro empresas (Medical Shields, Cuidamos tu Herida, Ethical Shields AI y Cumbre CHP).

Es un proyecto **independiente**. Por eso no se reutilizan ni se modifican repositorios, configuraciones, bases de datos, dominios ni archivos de la Cumbre, CTH, Medical Shields, Ethical Shields AI, GesPro ni IRIS.

## Ritual de inicio (obligatorio en cada sesión nueva)

Antes de proponer o tocar algo, leer en este orden:

1. `CLAUDE.md` (este archivo): qué es el proyecto y cómo se trabaja.
2. `docs/ESTADO.md`: en qué etapa estamos, qué existe y dónde está.
3. `docs/PENDIENTES.md`: qué falta, quién lo tiene y qué está bloqueado.
4. `docs/DECISIONES-VIGENTES.md`: lo que ya se decidió y no se vuelve a discutir sin motivo.
5. `docs/CONTENIDOS.md`: solo si la sesión toca textos. Los mensajes aprobados no se cambian sin autorización.
6. `docs/ESTRUCTURA.md`: solo si la sesión toca arquitectura, componentes, hero, formulario, SEO o publicación.
7. `docs/PRUEBAS.md`: solo si la sesión prueba, publica o corrige una falla.
8. `docs/BRIEF.md`: el brief original. Se consulta ante cualquier duda de alcance.

Después de leer, decir en dos o tres líneas en qué punto estamos y cuál es el siguiente paso, y esperar confirmación antes de cambiar archivos.

## Cómo se trabaja

- **Etapas autorizadas:** A (análisis y arquitectura), B (preparación), C (implementación visual), D (funcionalidad y pruebas) y E (publicación). No se empieza una etapa sin la autorización expresa de Jenny.
- **Idioma:** español neutro, entendible en Venezuela. Tuteo siempre, nunca voseo.
- **Entorno de prueba (9 dic):** https://ethicalshieldsgroup-web.ethicalshields.workers.dev, en Cloudflare Workers, protegido con Access (solo Jenny). Cada push a `main` lo vuelve a publicar.
- **Publicación de la maqueta:** cada push a `main` actualiza GitHub Pages en uno o dos minutos. Antes de proponer un commit, probar en Chrome a tamaño de PC y de teléfono.
- **Commits:** los hace Jenny con GitHub Desktop. Claude prepara los archivos y propone el mensaje de commit, pero no hace push.
- **Ejecución en vivo:** un paso a la vez. Claude lleva la lista de pendientes y no la repite completa en cada mensaje.
- **Incertidumbre:** se dice explícitamente, sin rellenar con suposiciones.
- **Datos:** no se inventan cifras, nombres, fechas ni logros. Lo que falta va entre corchetes, por ejemplo [RAZÓN SOCIAL].
- **Afirmaciones sensibles:** no se presentan compuestos de investigación como tratamientos aprobados. No se atribuyen al grupo fabricación ni resultados científicos sin documentar. Tampoco se publica el estado comercial de GesPro o IRIS sin verificarlo.
- **Sin alcance nuevo:** no se agregan CMS, backend, bases de datos, Supabase ni servicios externos sin una justificación concreta y la aprobación de Jenny.
- **Al cerrar una sesión con cambios:** se actualizan `docs/ESTADO.md` y `docs/PENDIENTES.md`. Si hubo decisiones, también `docs/DECISIONES-VIGENTES.md`, y si hubo pruebas, `docs/PRUEBAS.md`.

## Límites que no se cruzan sin autorización expresa

- DNS de GoDaddy y conexión del dominio `ethicalshieldsgroup.com`.
- Crear cuentas, servicios externos, claves o bases de datos.
- Publicar en producción o quitar la protección del entorno de prueba.
- Tocar cualquier otro repositorio o sitio del grupo, aunque sea solo para copiar archivos.

## Mapa del repositorio

| Ruta | Qué es |
| --- | --- |
| `CLAUDE.md` | Este archivo. |
| `README.md` | Presentación breve del repositorio. |
| `index.html`, `.nojekyll` | Raíz de GitHub Pages: llevan a `diseno/maqueta/` para el comité. |
| `docs/BRIEF.md` | Brief original (18 nov 2026). No se edita. |
| `docs/ESTADO.md` | Etapa actual y registro fechado de lo hecho. |
| `docs/PENDIENTES.md` | Decisiones y recursos pendientes, y el siguiente paso. |
| `docs/DECISIONES-VIGENTES.md` | Decisiones tomadas, propuestas en espera de aprobación y decisiones reemplazadas. |
| `docs/CONTENIDOS.md` | Textos aprobados y textos por confirmar, sección por sección. |
| `docs/ESTRUCTURA.md` | Análisis de la Etapa A: arquitectura, componentes, hero, formulario, SEO, seguridad, riesgos y plan. |
| `docs/DNS-CLOUDFLARE.md`, `docs/dns/` | Procedimiento del cambio del DNS a Cloudflare (Etapa D) y respaldo de la zona de GoDaddy. |
| `docs/PRUEBAS.md` | Plan de pruebas por etapa, resultados, incidencias y licencias de los recursos. |
| `diseno/maqueta/index.html` | Maqueta de diseño de la homepage. Se abre en el navegador directo desde la carpeta. No es el sitio final. |
| `diseno/maqueta/hero-ecosistema.css` y `.js` | Hero vigente, el "mar de soluciones": la cúpula y las cuatro empresas. Los textos de las tarjetas están en `EMPRESAS`, al inicio del JS. |
| `diseno/maqueta/mercado/` | 72 pantallas genéricas de la cúpula, todas distintas. Se generan con `herramientas/generar_mercado.py`. |
| `diseno/maqueta/escenas-ecosistema/` | Imágenes de las cuatro empresas: WebP para la web y JPG maestros, con `PROMPTS.json`. Son ilustraciones con IA. Medical Shields usa `medical-fondo.webp`, un recorte de `medical.jpg` sin la pareja del primer plano. |
| `diseno/maqueta/logos-empresas/` | Logos oficiales de las cuatro empresas para las tarjetas del ecosistema. Origen de cada uno en `docs/PRUEBAS.md`. |
| `diseno/hero/pantallas/`, `diseno/maqueta/escenas/` | Versiones anteriores, sin uso; se conservan como respaldo. |
| `_borrar/` | Archivos descartados, fuera de Git; Jenny los borra a mano. |
| `diseno/hero/` | Foto de fondo del hero y recorte de la persona. |
| `diseno/logo/` | Logo del grupo: propuestas, versiones aprobadas y `LEEME.md`. |
| `herramientas/generar_logo.py` | Genera los SVG del logo. Los ajustes se hacen aquí, no editando los SVG a mano. |
| `herramientas/generar_mercado.py`, `herramientas/generar_pantallas.py` | Generan las pantallas de la cúpula y las ilustraciones anteriores. |

**Sitio en Astro (Etapa B, 7 dic 2026).** Astro 7.4.14 estático con CSS propio; Node.js 22.23.4 o superior (`.nvmrc`). Estructura según `docs/ESTRUCTURA.md`, sección 9:

| Ruta | Qué es |
| --- | --- |
| `wrangler.jsonc` | Configuración de Cloudflare Workers (9 dic): publica `dist/`; el script solo atiende `/api/*`; envío de correo limitado a `info@`. Sin claves ni ID de la cuenta. |
| `worker/index.js` | Script del Worker (Etapa D): `/api/contacto`, el formulario real (validación, Turnstile, límite de frecuencia y envío a `info@`). |
| `package.json`, `package-lock.json`, `astro.config.mjs`, `tsconfig.json`, `.nvmrc` | Proyecto Astro. Versiones fijas. Sin incrustar recursos como data: ni estilos en línea, para una CSP estricta. |
| `src/pages/` | `index.astro` (homepage, Etapa C), `404.astro` y `privacidad.astro` (política de privacidad, BORRADOR del 11 dic). |
| `src/layouts/Base.astro` | `<head>` común. `noindex` mientras el sitio no esté aprobado. |
| `src/estilos/` | `tokens.css` (colores, tipografía y espacios de la maqueta) y `global.css`. |
| `src/datos/` | `sitio.ts` (WhatsApp, destino del formulario, datos legales pendientes) y `empresas.ts` (textos, logos, datos del hero; URL POR CONFIRMAR, P-04). |
| `src/contenido/es.ts` | Textos aprobados de la maqueta y de `docs/CONTENIDOS.md`. |
| `src/components/` | Una sección por componente (ver su `LEEME.md`). |
| `src/scripts/` | Scripts de la maqueta trasladados tal cual (ver su `LEEME.md`). |
| `src/estilos/` | `tokens.css`, `global.css`, `hero.css` (solo reglas vigentes del hero) y `secciones.css`. |
| `public/imagenes/` | Imágenes aprobadas: hero (WebP), escenas, pantallas de la cúpula, logos del grupo y de las empresas. Los originales siguen en `diseno/`. |
| `public/` | `_headers` (noindex y cabeceras de seguridad, CSP en Report-Only), `robots.txt` de prueba y favicons. |
| `functions/api/` | Función del formulario, en la Etapa D. Con Workers puede trasladarse (ver su `LEEME.md`). |
| `pruebas/` | `base.test.mjs` (Etapa B), `sitio.test.mjs` (Etapa C) y `cloudflare.test.mjs` (9 dic): `npm run verificar`. |

`node_modules/`, `dist/` y `.astro/` no se suben (`.gitignore`).
