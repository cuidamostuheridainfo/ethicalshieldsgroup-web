# Pruebas

## 11 dic 2026: CSP activa en el entorno publicado y prueba con teclado

- **Entorno publicado** (commit `3e2f51c`): cabecera `Content-Security-Policy` activa; Turnstile verifica; 0 infracciones (`ReportingObserver`, acumulados) después de recorrer la página completa.
- **Teclado** (local, 1440 px): 31 paradas en orden lógico, todas con foco visible; el campo trampa y el botón desactivado de Innovación no reciben foco.

## 11 dic 2026: SEO y seguridad (Etapa D, bloque 7)

- **CSP en el entorno publicado (Report-Only), Chrome de Jenny con sesión de Access:** `ReportingObserver` con reportes acumulados después de recorrer toda la página con Turnstile cargado: 0 infracciones.
- **CSP activa en local** (servidor que aplica `_headers` tal cual, Chrome 158): `/`, `/privacidad/` y `/no-existe`, a 1440 y 390 px: 0 infracciones, sin errores de JavaScript (salvo Turnstile, que no reconoce `127.0.0.1`) y sin desborde horizontal.
- **axe-core 4.11 (WCAG 2.0/2.1 A y AA):** `/privacidad/` sin fallas. `/` y la 404 solo fallan por `color-contrast`: `#0E8FCB` da 3,61:1 sobre blanco y 3,34:1 sobre `#F4F6FA`, y el mínimo es 4,5:1.
- **Lighthouse 12 (local):** teléfono 93/96/96/69 y PC 100/96/96/69 (rendimiento, accesibilidad, buenas prácticas, SEO). En teléfono: LCP 3,1 s con la limitación simulada de Lighthouse, CLS 0, TBT 100 ms. El SEO baja solo por el `noindex`.
- **Logos de las empresas:** el tamaño visible es igual antes y después de declarar `width` y `height` (209×56, 144×56, 225×55 y 135×72 en PC).
- **Pruebas automáticas:** 31 de 31.
- **Después del cambio a `#0A76A8`:** axe sin fallas en `/`, `/privacidad/` y la 404 (PC y teléfono), CSP activa sin infracciones y Lighthouse 100 en accesibilidad.

## 11 dic 2026: formulario real (Etapa D, bloque 4)

- **Pruebas automáticas:** 29 de 29 en Linux y en Windows (PC de Jenny). Cubren la configuración, el envío válido (un solo correo a `info@`, remitente del subdominio y «Responder» a la persona), el rechazo de otro método, otro origen u otro formato, del cuerpo demasiado grande y de los datos inválidos campo por campo, el campo trampa, Turnstile inválido, el límite de frecuencia, la falta del secreto, el fallo de Email Service sin exponer datos y los saltos de línea en el asunto.
- **Wrangler en modo simulado:** reconoce `CORREO`, `LIMITE_CONTACTO` y `ASSETS`.
- **En Cloudflare (versión `14cf48bb`):** el Worker tiene `TURNSTILE_SECRET`, `CORREO` y `LIMITE_CONTACTO`.
- **Jenny, en PC (Chrome) y en iPhone (Safari), con sesión de Access:** Turnstile verifica solo, sale el mensaje de éxito aprobado, el correo llega a `info@` y «Responder» va al correo de la persona. En el teléfono, la casilla de Turnstile se ve bien.
- **Pendiente:** probar la CSP activa (hoy en Report-Only) con Turnstile, Lighthouse y axe (bloque 7).

## 9 dic 2026: envío de prueba con Cloudflare Email Service

- Pruebas automáticas: 24 de 24 en Linux y en Windows (PC de Jenny). Wrangler en modo simulado reconoce los bindings `CORREO` (solo `info@`) y `ASSETS`.
- En el entorno de prueba: respuesta `ok: true` y correo recibido en la bandeja de entrada de `info@`, con el remitente del subdominio `formulario`.

## 9 dic 2026: cambio del DNS a Cloudflare

- **Antes del cambio:** los 13 registros consultados con `dig` directo a `tess`/`west.ns.cloudflare.com` coinciden con `ns19.domaincontrol.com`; los CNAME sin proxy; los 4 registros descartados no existen en Cloudflare.
- **Después del cambio:** delegación en `.com` y resolvedores 8.8.8.8 y 1.1.1.1 ya con Cloudflare; MX, SPF, DMARC, DKIM (hasta la clave de Microsoft), verificación y autodiscover iguales que antes.
- **Correo real (Jenny):** entrada y salida de `info@` correctas; SPF, DKIM (`ethicalshieldsgroup.com`) y DMARC en PASS en Gmail.
- Detalle en `docs/DNS-CLOUDFLARE.md`.

## 9 dic 2026: entorno de prueba en Cloudflare Workers

- **Antes de Access** (comprobado por Claude con `curl`): la página principal responde 200 con todas las cabeceras de `_headers`, incluidas `x-robots-tag: noindex, nofollow` y la CSP en Report-Only; una dirección inexistente responde 404.
- **Con Access** (comprobado por Claude con `curl`, sin sesión): la página principal, una dirección inexistente, una imagen del hero y `/_headers` responden 302 hacia la pantalla de inicio de sesión de Cloudflare Access. Ningún contenido sale sin iniciar sesión.
- **Jenny, con sesión iniciada:** se ve bien en la PC (ventana de incógnito) y en el iPhone.
- **Pendiente:** Lighthouse sobre el entorno de prueba (Etapa D).

## 9 dic 2026: configuración de Cloudflare Workers (local)

Entorno de Claude (Linux, Node.js 22.23.5), con una copia del proyecto instalada con `npm ci`. En la carpeta de Jenny no se instaló nada.
- `npm run verificar`: **18 de 18**. Son las 15 anteriores más las 3 nuevas de `cloudflare.test.mjs`: publica solo `dist/` y no hay script; no hay datos de la cuenta ni secretos; `_headers` y `404.html` están en `dist/`.
- **Wrangler 4.172.1 en modo simulado** (`wrangler deploy --dry-run`, sin conectarse a la cuenta): lee la configuración sin errores y encuentra 109 archivos en `dist/`, sin conexiones a otros servicios.
- **Windows, PC de Jenny (9 dic):** `npm run verificar`, 18 de 18.

## 7 dic 2026: Etapa C, comparación con la maqueta

Entorno de Claude (Linux, Chrome 158, Node.js 22.23.5). Se compararon la maqueta servida tal cual y el sitio compilado, este con la CSP aplicada de verdad (no solo en Report-Only).
- **Diseño, con movimiento reducido para tener un estado fijo,** a 1440×900, 820×1180, 390×844 y 360×740:
  - las 15 cajas medidas (encabezado, h1, botones, secciones, tarjetas, formulario, pie y WhatsApp) tienen la misma posición y el mismo tamaño, sin un solo píxel de diferencia;
  - el alto de la página es igual;
  - la diferencia de color en la página completa no supera 27 en una escala de 0 a 255, y en promedio es menor que 0,1.
- **Animación del hero en PC y teléfono:**
  - la secuencia se ve igual a 1,5 s, 4,2 s y 6,5 s;
  - el estado final es igual píxel a píxel (diferencia máxima de 17);
  - el botón termina en «Repetir animación».
- **Comportamiento:** los mismos resultados que la maqueta en las pruebas del 3 y 4 dic:
  - **Hero:** la cúpula queda quieta al final; «Repetir animación» vuelve a empezar; las pantallas pasan delante solo a los lados (hasta 3 en PC y 1 en el teléfono).
  - **«Conoce nuestras empresas»:** el título queda a 36 px (PC) o 24 px (teléfono) del borde, cambia a `#empresas` y recibe el foco.
  - **Entrada al bajar:** 280 ms, una sola vez.
  - **Menú:** 200 ms al abrir, cierre con Escape, con «Menú» y al elegir una sección; sin animación con movimiento reducido.
  - **Formulario:** enviando, éxito, error con `?demostracion=error`, datos conservados y reintento; los 10 casos del aviso del correo dan el mismo resultado.
  - **Ecosistema:** la tarjeta se inclina igual (rotateX 3°, rotateY 3,6°) y la línea de luz del botón se enciende y se apaga igual.
  - **Teclado:** el mismo orden de tabulación.
  - **Desbordes y errores:** ningún desborde horizontal en 1440, 1024, 390 y 360 px; ningún error de consola ni violación de la CSP.
- **Peso en el teléfono (carga inicial):** 427 KB, frente a 2,4 MB de la maqueta. La imagen más pesada es de 51 KB. CLS 0.
- **Pruebas automáticas:** `npm run verificar` pasa **15 de 15**, también con una instalación limpia desde `package-lock.json` (`npm ci`). `npm audit`: 0 vulnerabilidades.
- **Archivos en la carpeta de Jenny:** el código es idéntico al probado (huellas SHA-256). Las dos imágenes WebP del hero recibieron al copiarse una credencial de contenido (C2PA); sus píxeles son idénticos.
- **No se pudo correr:** Lighthouse. El entorno no permitió ejecutarlo; se corre en la revisión de Jenny o en la Etapa D.
- **Windows, PC de Jenny (7 dic):**
  - Node.js 24.18.0;
  - `npm install`: 186 paquetes (en Linux son 193 porque algunos solo se instalan allí), 0 vulnerabilidades, sin cambios en `package-lock.json`;
  - `npm run verificar`: 15 de 15;
  - `npm run dev`: Jenny revisó el sitio en Chrome y se ve igual que la maqueta.
  - `node_modules/`, `dist/` y `.astro/` quedan fuera de Git.
- **iPhone de Jenny (7 dic), por la red local** (`npm run dev -- --host`): funciona.
- **Pendiente:** Lighthouse, y repetir las pruebas en el entorno de prueba de Cloudflare cuando exista.

## 7 dic 2026: Etapa B, parte local

Entorno de Claude (Linux, Node.js 22.23.5, npm 10.9.9), con una copia del proyecto. En la carpeta de Jenny no se instaló nada.
- `npm install`: 193 paquetes. `npm audit`: 0 vulnerabilidades.
- `npm run build`: compila sin errores (2 páginas: inicio y 404).
- `npm test`: **8 de 8 pruebas pasan.**
  - Existen la homepage y la 404.
  - La homepage tiene `lang="es"`, un solo h1 y `noindex`.
  - No se cargan recursos de terceros.
  - No hay estilos ni scripts en línea.
  - Las hojas de estilo no incrustan recursos como data:.
  - `_headers` y `robots.txt` tienen `noindex` y las cabeceras de seguridad.
  - No hay secretos ni archivos `.env`.
  - La maqueta sigue en su lugar.
- **Chrome con la CSP aplicada (no solo Report-Only)**, a 1440×900 y 390×844: sin violaciones de la CSP, la tipografía Plus Jakarta Sans carga desde el propio sitio y no hay desborde horizontal. Una primera versión incrustaba un tramo pequeño de la fuente como data: y la CSP lo bloqueaba; se corrigió en la configuración y se agregó una prueba para que no vuelva a pasar.
- **Página 404** (con `astro preview`): una dirección inexistente responde 404 con la página propia.
- **Pendiente:** correr `npm install` y `npm run verificar` en la PC de Jenny (Windows). Hace falta Node.js 22.23.4 o superior.

## 4 dic 2026: revisión de seguridad del repositorio público

Revisión solo de lectura de los archivos actuales y de los 19 commits del historial (`fadc3e3`), más las direcciones que publica GitHub Pages.
- **Secretos:** ninguno. No hay claves, tokens, contraseñas ni `.env` en ningún commit, y nunca se borró un archivo. El `.gitignore` ya excluye los secretos.
- **Imágenes:** sin ubicación GPS, nombres ni autor en los metadatos. Algunas llevan una credencial de contenido (C2PA) que indica que se entregaron a través de Claude, sin datos personales.
- **Maqueta:** `noindex` en `index.html` y `diseno/maqueta/index.html`. Los enlaces externos usan `rel="noopener"`. No se inserta texto del visitante en la página.
- **Datos personales:** solo el WhatsApp de Medical Shields, que es público a propósito, y el correo de la cuenta (cuidamostuheridainfo@gmail.com) como autor de los commits.
- **Hallazgo:** la documentación interna (`docs/`, `CLAUDE.md`) es pública en GitHub y GitHub Pages la sirve con dirección propia (por ejemplo, `/docs/PENDIENTES.md` responde 200), sin `noindex`. Contiene información interna, aunque no secretos: el estado de IRIS, el riesgo legal anotado sobre los péptidos, las decisiones pendientes, los datos legales que faltan y las cuentas donde están los dominios. Decisión de Jenny: ver DECISIONES-VIGENTES (4 dic).

## 4 dic 2026: prueba de Jenny en el iPhone y aviso de errores en el correo

- **iPhone (Jenny):** los seis cambios de animación se ven bien. El formulario aceptó un correo terminado en ".con". Para eso se agregó el aviso.
- **Aviso, Chrome local en 1440×900, 390×844 y 360×740:** sin errores ni desborde. Sugiere bien en ejemplo.con, gmial.com, hotmial.con, gmail.co, empresa.con.ve, outlok.ner y yahooo.com. No avisa en hotmail.es, empresa.co ni gmail.com. Con «Sí, corregir» el correo se corrige y el envío confirma. Si se insiste sin cambiarlo, se envía. Al editar el campo, el aviso se oculta. En el teléfono, el correo sugerido pasa entero a su propia línea.
- **iPhone (Jenny, 4 dic, sobre GitHub Pages):** el aviso aparece cuando el correo está mal escrito.

## 3 dic 2026: seis cambios de animación

Chrome local (Playwright) sobre `diseno/maqueta/index.html`, servido por HTTP, en 1440×900 (mouse) y 390×844 (táctil), con la animación completa y con movimiento reducido. Sin errores de consola y sin desborde horizontal en 1440, 1024, 390 y 360 px.
- **Hero:** las cuatro empresas llegan en el orden y las posiciones de siempre; el texto aparece al final del vuelo. Al terminar, la cúpula queda quieta (sin cambios de posición) y el botón dice «Repetir animación»; al pulsarlo, la secuencia vuelve a empezar. Pantallas del anillo inferior delante de la persona durante la secuencia: hasta 3 en PC y hasta 1 en el teléfono, a los lados, sin tapar el rostro.
- **«Conoce nuestras empresas»:** el título queda a 36 px del borde superior en PC y a 24 px en el teléfono; la dirección cambia a `#empresas` y el foco pasa al título. Con Enter funciona igual, y el siguiente Tab va al primer botón del ecosistema. Con movimiento reducido, el salto es inmediato.
- **Entrada al bajar:** la flecha pasa de 0,35 a 1 de opacidad y el recuadro de 0,82 a 1, ambos desde 10 px más abajo, en unos 280 ms y una sola vez. Con movimiento reducido no se aplica.
- **Menú del teléfono:** a los 60 ms va por 0,66 de opacidad y −2,8 px; abierto queda en 1. Se cierra con Escape (el foco vuelve a «Menú»), al tocar «Menú» otra vez y al elegir una sección (lleva a `#innovacion`). Cerrado, no recibe el foco. Con movimiento reducido abre sin animación.
- **Formulario:** «Enviando…» con el botón bloqueado (un segundo clic no repite el envío). Después, confirmación en verde y campos vacíos. Con `?demostracion=error`: mensaje de error en rojo y datos conservados; el reintento confirma.
- **Teclado:** el orden de tabulación sigue el de la página (menú, botón del hero, pausa, enlace de Quiénes somos y botones del ecosistema).
- **Pendiente:** prueba en el iPhone de Jenny (Safari).

## 23 nov 2026: efecto 3D del ecosistema

Chrome local a 1440×900 con mouse: la tarjeta se inclina al mover el puntero, sin reflejo ni borde turquesa, y vuelve a su lugar al salir; la línea de luz recorre el borde del botón al pasar el mouse y se apaga al salir, sin dejar marcas en reposo; sin errores. En el teléfono (táctil) no se activa la inclinación. Con movimiento reducido no hay inclinación. Falta que Jenny lo pruebe con su mouse.

## 23 nov 2026: sección Innovación

Chrome local a 1440×900, 1024×768, 820×1180, 390×844 y 360×740: sin errores ni desborde; el botón cabe en el recuadro en todos los anchos (52 px de alto; 58 px en el teléfono, en dos líneas centradas).

## 23 nov 2026: textos y botones del ecosistema

Chrome local a 1440×900, 1024×768, 820×1180, 390×844 y 360×740: sin errores ni desborde; los cuatro botones tienen el mismo alto en cada ancho (51 px en PC y 1024, 48 px en tableta vertical y teléfono); las tarjetas tienen el mismo alto donde van en fila.

## 23 nov 2026: formulario de contacto

Chrome local a 1440×900, 390×844 y 360×740: sin errores de consola ni desborde horizontal; los campos, la casilla y el botón se ven y funcionan; el botón usa Plus Jakarta Sans.

## 23 nov 2026: Conoce nuestro ecosistema

Chrome local a 1440×900, 1024×768, 820×1180, 390×844 y 360×740: sin errores de consola ni desborde horizontal; los cuatro logos cargan; las cuatro tarjetas tienen el mismo alto en cada ancho; un solo h1; las tarjetas y el pie siguen el orden Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI.

## 23 nov 2026: Quiénes somos

Chrome local a 1440×900, 390×844 y 360×740: sin errores de consola ni desborde horizontal; un solo h1; el enlace de cierre ocupa una línea en PC y dos en el teléfono, y lleva a #empresas.

## 23 nov 2026: tarjetas del hero rediseñadas

Chrome local (Playwright) sobre `diseno/maqueta/index.html`, con la animación completa y con movimiento reducido, en 1920×1080, 1440×900, 1366×657, 1280×720, 1024×768, 820×1180, 768×1024, 390×844, 375×667 y 360×740:
- sin errores de consola ni desborde horizontal;
- ninguna tarjeta se superpone con otra ni con el botón "Conoce nuestras empresas";
- los cuatro nombres caben en una línea y los textos caben en su tarjeta, sin tocar la imagen;
- Medical Shields y Cumbre CHP a la izquierda; las empresas bajan en el orden Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI;
- el botón de pausa detiene la animación;
- WhatsApp: visible en PC y tableta horizontal; en el teléfono y la tableta vertical, oculto en el hero.

Las cuatro tarjetas caben completas en la primera pantalla en todos los tamaños menos dos: en 360×740 faltan 10 px y en 375×667 (iPhone SE) faltan 99 px, así que hay que bajar un poco. Pendiente: iPhone de Jenny.


## 18 nov 2026: órbita única y ordenada

Validación de sintaxis y simulación lógica: 16 ventanas, 32 caras, separación angular uniforme durante un ciclo, ninguna pantalla fija y desplazamiento común sin cruces; dimensiones y posiciones finitas a 360, 390, 768, 820, 1024, 1440 y 1920 px; límites horizontales, pausa, pestaña oculta y movimiento reducido. No se modifican imágenes, persona ni h1. Revisión visual en navegador local pendiente.


## 18 nov 2026: todas las pantallas en órbita

Comprobados sintaxis JavaScript, 16 ventanas orbitales y 32 caras, nombres de empresa en ambas caras, movimiento de las 16 posiciones durante el recorrido, geometría finita y límites horizontales a 360, 390, 768, 820, 1024, 1440 y 1920 px; pausa, pestaña oculta y movimiento reducido. Se conservaron los recursos de imagen y el HTML del mensaje y persona. Prueba lógica con DOM mínimo; revisión visual en navegador y teléfono pendiente.


## 18 nov 2026: hero narrativo del ecosistema

- Recursos: 4 ilustraciones originales generadas con ImageGen integrado para este proyecto, optimizadas a JPEG (aprox. 1,2 MB total). No muestran eventos, pacientes, empleados, productos ni alianzas reales; son escenas conceptuales. Prompts y origen conservados en `diseno/maqueta/escenas-ecosistema/PROMPTS.json`.
- Alcance: 16 ventanas (4 protagonistas + 12 actividades), 32 caras con contenido; 13 conexiones SVG. El mensaje, la persona y las demás secciones se comparan con la versión previa para comprobar su conservación.
- Comprobaciones realizadas: sintaxis JavaScript; recursos locales; simulación de geometría en recorrido completo a 360, 390, 768, 820, 1024, 1440 y 1920 px; pausa global y reanudación sin duplicar bucles; pestaña oculta, fuera de pantalla y movimiento reducido; correspondencia de las actividades con el encargo de Jenny.
- Límite: simulación de lógica, no renderizado en navegador. El acceso del navegador al archivo local sigue bloqueado; no se elude. Pendientes revisión visual y fluidez en teléfono real.


## 18 nov 2026: hero de 16 pantallas, entorno local

- Comprobación de sintaxis JavaScript: correcta.
- Comparación del HTML: se conservan mensaje, persona y secciones fuera del hero; sin cambios en enlaces, formulario ni empresas.
- Simulación del código del hero con DOM mínimo: 16 paneles/32 caras; rutas de diez SVG existentes; geometría finita en muestras de todo el ciclo más largo a 360, 390, 768, 820, 1024, 1440 y 1920 px; paneles por delante y detrás de la persona.
- Simulación de pausa/reanudación, pestaña oculta, salida/entrada del hero y cambios de preferencia de movimiento reducido: correcta, sin bucles duplicados.
- Los diez SVG se analizaron como XML correctamente (aprox. 45 KB en total). Son dibujos vectoriales propios, creados para esta maqueta, sin recursos externos.
- Limitación: estas comprobaciones son de código y simulación lógica, no de renderizado. Pendientes validación visual, fluidez y consumo en navegador/teléfono real. El acceso del navegador al archivo local fue bloqueado; no se eludió.


Plan de pruebas por etapa, resultados fechados e incidencias. Cada resultado anota la fecha, el entorno (local, `*.pages.dev` o producción), el dispositivo y la cifra que decide.

## Plan por etapa

### Etapa B: preparación
- La compilación (`npm run build`) termina sin errores ni advertencias de tipos.
- La revisión de secretos no encuentra claves, tokens ni `.env` en el repositorio.
- Las pruebas base de Playwright corren contra el servidor local.

### Etapa C: implementación visual
- **Anchos:** 360, 390, 768, 1024, 1280 y 1920 px, sin desborde horizontal.
- **Hero:**
  - la animación corre fluida en escritorio y en un teléfono real;
  - se pausa fuera de pantalla y cuando la pestaña está oculta;
  - con `prefers-reduced-motion` se ve estático;
  - el botón de pausa funciona.
- **Navegación:**
  - cada enlace lleva a su sección;
  - el menú móvil abre y cierra con mouse, toque y teclado (Escape);
  - el foco es visible.
- **Tarjetas:** las cuatro tienen el mismo tamaño y la misma jerarquía en todos los anchos.
- **Lighthouse en teléfono** (mediana de 3): rendimiento ≥ 90, accesibilidad 100, buenas prácticas ≥ 95 y SEO 100.
- **Core Web Vitals de laboratorio:** LCP < 2,5 s y CLS < 0,1.
- **Revisión visual de Jenny** en PC y en su iPhone.

### Etapa D: funcionalidad
- **Enlaces:** todos los internos y externos responden; se excluye WhatsApp.
- **Formulario:**
  - campos obligatorios, formato de correo, largo máximo y motivo dentro de la lista;
  - aceptación de privacidad obligatoria;
  - mensajes de error accesibles;
  - rechazo sin token de Turnstile y frecuencia limitada;
  - texto con HTML o scripts tratado como texto plano en el correo;
  - envío real de prueba o simulación, según la D-05.
- **WhatsApp:** abre `wa.me` con el mensaje correcto, no tapa el formulario ni el botón de enviar en el teléfono y tiene una etiqueta accesible.
- **Accesibilidad:** axe sin violaciones en todas las páginas, recorrido completo con teclado y contraste AA.
- **SEO:**
  - un solo `h1`;
  - título, descripción y canonical correctos;
  - Open Graph visible al compartir por WhatsApp;
  - JSON-LD válido (Rich Results Test);
  - sitemap y robots correctos en producción.
- **Seguridad:** cabeceras presentes y CSP sin violaciones (primero en Report-Only).

### Etapa E: publicación
- `*.pages.dev` responde con `X-Robots-Tag: noindex` y pide acceso con Cloudflare Access.
- Prueba completa en `*.pages.dev`, en PC y en el iPhone de Jenny.
- Lista de lanzamiento aprobada por Jenny antes de conectar el dominio.

## Resultados

Todavía no hay resultados.

## Incidencias

Ninguna.

## Recursos y licencias

Aquí se anota cada imagen, ícono o fuente que se incorpore al proyecto, con su origen y su licencia.

| Recurso | Origen | Licencia | Dónde se usa |
| --- | --- | --- | --- |
| Plus Jakarta Sans 500 y 800 | Paquete npm `@fontsource/plus-jakarta-sans` 5.3.0 (The Plus Jakarta Sans Project Authors) | SIL OFL 1.1, permite el uso comercial | Texto del logo, convertido a trazos (`diseno/logo/`) |
| Foto de fondo del hero (`diseno/hero/fondo-persona.png`) | Generada con IA en Canva por Jenny (18 nov), a partir de la opción 3 y sin pantallas | Uso según los términos de Canva para imágenes generadas | Hero |
| Recorte de la persona (`persona-recorte.png`) | Hecho por Claude con rembg (isnet-general-use) a partir del fondo | Derivado del anterior | Hero |
| Ilustraciones de las pantallas (`diseno/hero/pantallas/*.svg`) | Dibujadas por Claude con `herramientas/generar_pantallas.py` (18 nov). Reemplazan las fotos reales, que se descartaron por decisión de Jenny | Propias | Pantallas del hero |
| Imagen de Medical Shields en el hero (`diseno/maqueta/escenas-ecosistema/medical-fondo.webp`) | Recorte hecho por Claude (23 nov) de la ilustración con IA `medical.jpg`, sin la pareja del primer plano | Derivado de la ilustración original | Tarjeta de Medical Shields en el hero |
| Logo de Medical Shields (`logos-empresas/medical-shields.svg`) | Copia sin cambios de `cumbre-web/assets/img/marcas/logo-medical-shields-claro.svg` (autorizado por Jenny, 23 nov) | Propiedad del grupo | Ecosistema |
| Logo de Cuidamos tu Herida (`logos-empresas/cuidamos-tu-herida.png`) | "Logo-cuidamos-tu-heridaPNG.png" de la carpeta de Drive compartida por Jenny (23 nov) | Propiedad del grupo | Ecosistema |
| Logo de Cumbre CHP (`logos-empresas/cumbre-chp.png`) | `cumbre-web/assets/img/logo-cumbre-27-oscuro.png` (II Cumbre), recortado y reducido a 1000 px | Propiedad del grupo | Ecosistema |
| Logo de Ethical Shields AI (`logos-empresas/ethical-shields-ai.png`) | Imagen enviada por Jenny en el chat (23 nov); Claude le quitó el fondo blanco y la recortó | Propiedad del grupo | Ecosistema |
| Símbolo "Evolución de origen" | Redibujado en vector a partir de la imagen aprobada por el comité (16 nov); no se copió ningún archivo | Propiedad del grupo | `diseno/logo/` |
