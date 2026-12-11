# Pendientes

Última actualización: 9 de diciembre de 2026.

## Siguiente paso, en este orden

**Dónde estamos (9 dic, mediodía):** la Etapa B está terminada. El sitio está en Cloudflare Workers, en https://ethicalshieldsgroup-web.ethicalshields.workers.dev, protegido con Access (solo entra Jenny, con su cuenta de Cloudflare) y probado en PC y en iPhone. Cada push a `main` lo vuelve a publicar. No se tocó GoDaddy, el DNS, el dominio ni el correo, y el repositorio sigue público.

1. **Etapa D (autorizada el 9 dic).** Proveedor del formulario: Cloudflare Email Service (D-05). Bloques, en este orden:
   1. ~~Inventario del DNS actual y procedimiento escrito.~~ **Hecho el 9 dic:** `docs/DNS-CLOUDFLARE.md` y respaldo en `docs/dns/`. Bloques 1 y 2 terminados el 9 dic: el DNS está en Cloudflare y el correo de `info@` funciona en los dos sentidos (SPF, DKIM y DMARC en PASS). Detalle en ese documento.
   2. ~~Cambio de servidores de nombres a Cloudflare.~~ **Hecho el 9 dic** (autorizado por Jenny).
   3. **Prueba de Email Service:** ~~registrar `info@` como destinatario verificado~~ (hecho, «Verified») y ~~alta para envío~~ (hecho en el subdominio `formulario`, 9 dic). Envío de prueba hecho el 9 dic: llegó a la bandeja de entrada de `info@`. **Bloque 3 terminado.** La ruta temporal `/api/prueba-correo` se quita en el bloque 4, al crear la del formulario.
   4. **Formulario real.** Código listo el 11 dic: `/api/contacto` en `worker/index.js`, formulario con campo trampa y Turnstile, 29 de 29 pruebas. Falta, en orden:
      - ~~widget de Turnstile~~: creado el 11 dic por Claude (a pedido de Jenny), «Formulario web Ethical Shields Group», modo Managed, sin pre-clearance, con los hostnames del entorno de prueba, el dominio y `www`. Clave pública en `src/datos/sitio.ts`;
      - ~~secreto `TURNSTILE_SECRET`~~: guardado por Jenny en el Worker el 11 dic;
      - ~~commit, compilación y prueba~~: **hecho el 11 dic.** Versión `14cf48bb`; el límite de frecuencia sí está disponible en el plan gratuito. Probado por Jenny en PC y en iPhone. **Bloque 4 terminado.**
   5. **Datos y textos** (en paralelo, no bloquean los pasos anteriores): ver el punto 4 y los textos del punto 3.
   6. **Política de privacidad:** borrador escrito el 11 dic en `/privacidad/` (`src/pages/privacidad.astro`), enlazado desde el formulario y el pie. Plazo de conservación aprobado (12 meses, 11 dic). Faltan la razón social (P-06), la fecha de aprobación y una revisión legal antes de publicar.
   7. **SEO y seguridad.** Hecho el 11 dic: CSP activa, imagen para redes (P-10), Open Graph, JSON-LD, medidas de los logos, axe y Lighthouse (ver ESTADO). Contraste corregido con `#0A76A8`, aprobado por Jenny. CSP activa revisada en el entorno publicado con Turnstile real, y prueba con teclado hecha. **Bloque 7 terminado.**
2. **Repositorio privado.** Jenny decide cuándo cambiarlo, en GitHub: Settings → General → Danger Zone → Change visibility. Workers Builds funciona con repositorios privados y el entorno de Cloudflare ya reemplaza al enlace de GitHub Pages. En el plan gratuito, GitHub Pages se apaga y el enlace de la maqueta deja de funcionar. Opcional: en GitHub Desktop, usar el correo privado de GitHub para los próximos commits.
3. ~~Textos por confirmar~~ **Resuelto el 11 dic (Jenny):** WhatsApp con punto final; título y descripción para Google aprobados; año de inicio 2019 confirmado; URL de las empresas: las actuales (P-04).
4. **Datos legales (11 dic):** la empresa matriz todavía no está constituida, así que no hay razón social, RIF ni domicilio (P-06). El responsable de los datos del formulario y el plazo de conservación no están definidos; por ahora Jenny recibe los correos (P-09). **Pendiente de la gerencia:** a dónde lleva el botón de Innovación. Mientras tanto, cinta «Próximamente» (ver ESTADO, 11 dic).
5. **Etapa D:** ver el punto 1.
6. **Etapa E (necesita autorización aparte):** aprobación final, conexión del dominio al Worker (el DNS ya está en Cloudflare desde el 9 dic), apagar en la zona las funciones de Cloudflare que insertan código (Email Address Obfuscation, Rocket Loader y otras similares, por la CSP), quitar `noindex`, `sitemap.xml` y `robots.txt` de producción, y pruebas sobre el dominio real (Lighthouse incluido).

**Opcionales y recursos:**
- **Access para todos los Workers de la cuenta, solo en vistas previas:** protegería también las pruebas de la Cumbre. Necesita una autorización aparte.
- **Nombre del equipo de Zero Trust:** hoy es `throbbing-shape-a766`, generado por Cloudflare. Cambiarlo a uno del grupo afecta también la entrada de la Cumbre: se decide aparte.
- **Más personas en el entorno de prueba:** si hace falta, se agrega en Zero Trust una política por correo exacto con código (nunca «Email domain»).
- **Imagen nueva de Medical Shields:** el recorte actual (406×254) puede verse menos nítido en pantallas de alta densidad.
- **Versión plana del logo de Ethical Shields AI,** para fondos oscuros.
- **Dirección final de la web de péptidos:** subdominio o ruta del sitio. Mientras tanto, el enlace sigue en peptidos.medical-shields.com.

**Otros asuntos abiertos (fuera de este repositorio):**
- **Correo del grupo:** `info@ethicalshieldsgroup.com` funciona, con SPF, DKIM y DMARC; falta que gane reputación. Desde el 9 dic su DNS está en Cloudflare (registros copiados y comprobados).
- **Tarjeta de pago de GoDaddy:** el acceso de delegada no permite cambiarla; lo hace Daniel. La próxima renovación es la de `cumbrechp.org`, el 6 feb 2027.

**Historial de esta lista:** ya están hechos la prueba de la maqueta en el iPhone (4 dic), el aviso del correo (4 dic), las decisiones D-02, D-05, D-09, D-10 y D-11 (4 y 7 dic) y las Etapas B y C (7 dic). La maqueta sigue en `diseno/maqueta/` como referencia.

## Limpieza (cuando Jenny lo decida)

- `_borrar/`: fotos descartadas, excluidas en `.gitignore`. Jenny la borra a mano.
- Carpetas que la maqueta ya no usa y se conservan como respaldo: `diseno/hero/pantallas/` (ilustraciones del 18 nov) y `diseno/maqueta/escenas/` (escenas vectoriales anteriores).
- La copia de la maqueta publicada en Claude (https://claude.ai/artifact/TP96jmDBpF1rEEZ25jmxq6) ya no se usa: la reemplaza GitHub Pages.

## Decisiones de Jenny

Cada decisión trae la recomendación de Claude. El detalle de cada una está en `ESTRUCTURA.md`.

| # | Decisión | Opciones | Recomendación |
| --- | --- | --- | --- |
| ~~D-01~~ | ~~Nombre visible del grupo.~~ **Decidido el 18 nov: Ethical Shields Group.** | | |
| ~~D-02~~ | **Decidido el 4 dic: Astro estático + CSS propio** (Jenny). La seguridad de la versión exacta de Astro se revisa al instalarla en la Etapa B. | | |
| ~~D-03~~ | **Decidido en la maqueta (18 nov):** animación propia en JS y CSS, sin librerías ni video. | | |
| ~~D-04~~ | **Decidido el 18 nov:** foto realista generada en Canva (opción 3, sin pantallas), con el recorte de la persona. | | |
| D-05 | **Proveedor decidido el 9 dic: Cloudflare Email Service**, con el DNS en Cloudflare (ver DECISIONES-VIGENTES). **Mecanismo aprobado el 4 dic:** función de Cloudflare + Turnstile, sin guardar datos, destino `info@ethicalshieldsgroup.com`, modo simulado durante la construcción y WhatsApp como canal activo. Textos de los estados: los de la maqueta del 3 dic (7 dic). **Pendiente para la Etapa D:** proveedor de envío y remitente; sus registros en GoDaddy necesitan autorización específica. | Se comparan proveedores en la Etapa D | Decidir en la Etapa D, con la política de privacidad lista (P-06, P-09). |
| ~~D-06~~ | **Decidido el 18 nov y ajustado después:** GesPro e IRIS no aparecen en la sección Innovación (van en ethicalshields.ai); en el hero actual tampoco aparece: solo están las cuatro empresas (19 nov). Antes: **Innovación aplicada: qué se muestra y con qué estado.** IRIS todavía no está lista para comercializar; GesPro va primero; el Vademécum es investigación. | Mostrar IRIS como "en desarrollo" · omitir IRIS hasta que esté lista | GesPro y el Vademécum con enlace; IRIS solo si Jenny confirma cómo describir su estado. |
| ~~D-07~~ | **Decidido el 18 nov:** el botón lleva al Vademécum de Péptidos, que es la única iniciativa de la sección. Antes: **Destino del botón "Descubre nuestra innovación".** El brief no lo define. | Web de Ethical Shields AI · quitar el botón y dejar enlaces por iniciativa | Quitarlo y dejar un enlace en cada iniciativa: es un paso menos y no favorece a una sola empresa. |
| ~~D-08~~ | ~~Cuenta de GitHub.~~ **Decidido el 18 nov:** cuidamostuheridainfo; repositorio **público** con GitHub Pages desde el 18 nov, noche (antes privado). | | |
| ~~D-09~~ | **Decidido el 7 dic: Cloudflare Access.** Antes de configurarlo se verifican las condiciones vigentes del plan y los requisitos de la cuenta. **Pendiente:** cuenta de Cloudflare del grupo y correos autorizados. | | |
| ~~D-10~~ | **Decidido el 7 dic: sin analítica al lanzar.** Se decide más adelante (opción prevista: Cloudflare Web Analytics, sin cookies). | | |
| ~~D-11~~ | **Decidido el 7 dic:** hero oscuro → Quiénes somos claro → Ecosistema oscuro → Innovación claro (gris) → Contacto oscuro → pie claro. Es la secuencia que ya aplica la maqueta. | | |

## Recursos y datos

| # | Qué falta | Quién lo tiene | Bloquea |
| --- | --- | --- | --- |
| P-01 | **Hecho el 18 nov: Jenny aprobó la propuesta B.** Versiones horizontal, vertical, monocromáticas, símbolo y favicon en `diseno/logo/`. Solo queda una mejora opcional: si aparece el archivo original del símbolo con sus colores, se ajustan en el generador. Antes: **Logo nuevo: ETHICAL SHIELDS GROUP / Salud · Tecnología · Innovación**, con el símbolo "Evolución de origen" sin cambios. Hace falta el símbolo en vector (SVG, AI o PDF): hoy solo existe en imágenes rasterizadas generadas con IA, con el texto anterior "Grupo Medical Shields". Con el vector, Claude prepara la composición nueva (versiones horizontal, vertical, clara, oscura e ícono) para aprobación. | Jenny o diseño (vector); Claude (composición) | Etapa C (logo definitivo) |
| P-02 | Colores de la marca. Hay valores provisionales tomados de la imagen original (`diseno/logo/LEEME.md`), que sirven para empezar. Se cambian solo si aparece el archivo original. | Jenny, si existe | No bloquea |
| P-03 | **Hecho el 23 nov:** logos de las cuatro empresas en `diseno/maqueta/logos-empresas/` (ver ESTADO). Falta la versión plana de Ethical Shields AI (paso 5). | Jenny | No bloquea |
| P-04 | URL definitivas: Medical Shields (`medicalshields.com` o `medical-shields.com`), CTH, Ethical Shields AI (el sitio actual está en Netlify y se reemplazará), Cumbre (en migración), Vademécum de Péptidos, GesPro e IRIS. | Jenny | Etapa D (enlaces) |
| P-05 | **Hecho el 23 nov:** texto de trayectoria de Jenny en Quiénes somos. Solo falta confirmar la fecha de inicio (paso 4). | Jenny | No bloquea |
| P-06 | Razón social, RIF y domicilio de la matriz, si difieren del nombre comercial. | Jenny o administración | Política de privacidad y pie legal |
| ~~P-07~~ | **Aprobado el 11 dic (Jenny):** Información general · Alianzas estratégicas · Prensa y medios · Proveedores · Otro. | | |
| ~~P-08~~ | **Hecho el 4 dic:** `info@ethicalshieldsgroup.com` (Microsoft 365 de GoDaddy, con SPF, DKIM y DMARC). Ver ESTADO. | | |
| P-09 | **Plazo aprobado el 11 dic:** hasta 12 meses después de atender la solicitud. Responsable del tratamiento: sin definir; por ahora Jenny recibe los correos. | Jenny | No bloquea el borrador |
| ~~P-10~~ | **Hecho el 11 dic:** `public/imagenes/compartir.jpg` (1200×630). | | |
| P-11 | **Ya no aplica (23 nov):** la sección Innovación no describe el Vademécum de Péptidos. | | |

## Verificaciones que no pude hacer en esta sesión

- **No pude abrir** la plantilla de referencia (scrolltide.co) ni las webs de las empresas: no están en la lista de acceso de este entorno. Se verifican en la Etapa D, o puedes enviarme capturas de lo que te interese de la referencia.
- **Medical Shields:** en la cuenta de GoDaddy de Daniel aparece `medicalshields.com`, mientras que el correo y el Vademécum usan `medical-shields.com`. Hay que confirmar cuál es la web pública.
