# Estado del proyecto

Última actualización: 9 de diciembre de 2026.

**Resumen para retomar (11 dic, tarde):** **la Etapa D está terminada en lo técnico.** En el entorno protegido funcionan el DNS en Cloudflare, el formulario real (Turnstile y Email Service), la política de privacidad (texto aprobado por el abogado), la CSP activa, la imagen para redes, Open Graph y los datos estructurados; axe no encuentra fallas y Lighthouse da 100 en accesibilidad. **Quedan decisiones, no trabajo técnico:** avisarle al abogado del ajuste en el apartado de cookies, el destino del botón de Innovación (gerencia) y cuándo pasar el repositorio a privado. Después viene la Etapa E, con autorización aparte.

**Resumen del 11 dic, mediodía:** el **formulario real funciona** en el entorno de prueba, probado por Jenny en PC y en iPhone: Turnstile, envío con Cloudflare Email Service a `info@` desde `formulario@formulario.ethicalshieldsgroup.com` y respuesta directa a quien escribe. Los bloques 1 a 4 de la Etapa D están terminados. Quedan los datos legales, la política de privacidad, y el SEO y la seguridad (ver PENDIENTES).

**Resumen del 9 dic, 12:00:** **el DNS de `ethicalshieldsgroup.com` está en Cloudflare** desde las 11:49, con los 13 registros de correo copiados y comprobados. El correo de `info@` funciona en los dos sentidos: SPF, DKIM y DMARC en PASS. El dominio sigue registrado en GoDaddy, y la zona de GoDaddy se conserva como respaldo. La raíz del dominio no tiene web hasta la Etapa E. Detalle en `docs/DNS-CLOUDFLARE.md`. Siguiente bloque de la Etapa D: prueba de Cloudflare Email Service (ver PENDIENTES).

**Resumen de la tarde del 9 dic (antes del cambio):** Jenny autorizó la **Etapa D** y eligió **Cloudflare Email Service** para el formulario. Eso adelanta a la Etapa D el cambio del DNS de `ethicalshieldsgroup.com` a Cloudflare, con autorización específica y procedimiento escrito antes. Primer paso: el inventario del DNS actual en GoDaddy (ver PENDIENTES).

**Resumen del mediodía del 9 dic:** **la parte de la Etapa B en Cloudflare está terminada.** El sitio está publicado en Cloudflare Workers, en https://ethicalshieldsgroup-web.ethicalshields.workers.dev, protegido con Access (solo entra Jenny) y probado por Jenny en PC y en iPhone. Cada push a `main` lo vuelve a publicar. El siguiente paso es la Etapa D, que necesita autorización (ver PENDIENTES).

**Resumen de la mañana del 9 dic:** Jenny decidió publicar en **Cloudflare Workers** en lugar de Pages y usar la cuenta de Cloudflare donde está `cumbrechp.org` como cuenta del grupo (ver DECISIONES-VIGENTES). En el repositorio está lista la configuración de Workers (`wrangler.jsonc`), probada en local: 18 de 18 pruebas y validación de Wrangler sin conectarse a la cuenta. Falta el commit de Jenny y, después, los pasos en el panel de Cloudflare (ver PENDIENTES). En Cloudflare todavía no se configuró nada.

**Resumen del 7 dic:** las **Etapas B y C están hechas en local** y en GitHub (commits `2d10345` y `95f69d2`). El sitio en Astro (`src/`) reproduce la maqueta aprobada (`diseno/maqueta/`) en PC, tableta y teléfono, con el formulario en modo simulado. Pasa 15 de 15 pruebas (`npm run verificar`), y Jenny lo revisó en Windows (Node.js 24.18.0) y en su iPhone. No hay cuentas ni servicios creados, y no se tocaron Cloudflare, GoDaddy, el DNS, el dominio ni el correo. El repositorio sigue público. El siguiente paso es la parte de la Etapa B en Cloudflare, que necesita la cuenta del grupo, los correos para Access y la autorización de Jenny (ver PENDIENTES).

**Historial de los resúmenes anteriores:** el 4 dic se publicaron los seis cambios de animación (`0db977f`) y el aviso del correo (`f39672b`), probados en el iPhone de Jenny; ese día también se creó el buzón `info@ethicalshieldsgroup.com`. Hasta el 23 nov la maqueta estaba en revisión del comité (Etapa A).

## 11 dic 2026, tarde: sin datos legales en el sitio

- Decisión de Jenny: no se colocan razón social, RIF ni domicilio. Se quitaron `razonSocial` y `rif` de `src/datos/sitio.ts` y la marca `data-pendiente="P-06"` del pie. P-06 queda cerrado.

## 11 dic 2026, tarde: política de privacidad aprobada por el abogado

- Jenny confirmó que la política aprobada por el abogado es la de la Cumbre, que también usan las charlas, y autorizó leer `cumbre-web/politica-de-privacidad.html` solo para copiarla. No se modificó nada en `cumbre-web`.
- `/privacidad/` tiene ahora ese texto, con el nombre «Ethical Shields Group» y la concordancia gramatical que exige el cambio. Reemplaza al borrador de Claude.
- Se señaló a Jenny que el apartado de cookies afirma un uso de cookies para estadística que este sitio no tiene (D-10). **Decisión de Jenny (11 dic):** se quita ese texto y el apartado dice que el sitio no usa cookies de estadística, publicidad ni seguimiento.
- El plazo de conservación de 12 meses que Jenny aprobó para el borrador no figura en el texto aprobado. Si se quiere publicar, también pasa por el abogado.

## 11 dic 2026, tarde: cierre del bloque 7 en el entorno publicado

- Versión publicada con el commit `3e2f51c`. El sitio responde con `Content-Security-Policy` activa (sin Report-Only), `og:image` y JSON-LD.
- Chrome de Jenny, con sesión de Access: página completa recorrida, Turnstile verifica («¡Operación exitosa!») y `ReportingObserver` con reportes acumulados da 0 infracciones. Las etiquetas ya se ven en `#0A76A8` y el pie dice «© 2026 Ethical Shields Group».
- **Prueba con teclado** (local, 1440 px): 31 paradas en orden lógico (encabezado, hero, ecosistema, formulario, pie y WhatsApp), todas con indicador de foco visible. El campo trampa y el botón desactivado de Innovación no reciben foco. Las paradas de Turnstile en local corresponden a su aviso de error por dominio no reconocido, que solo ocurre en local.

## 11 dic 2026, tarde: SEO y seguridad (Etapa D, bloque 7)

- **CSP activa** (`public/_headers`: `Content-Security-Policy` en lugar de Report-Only). Antes se comprobó en el entorno de prueba publicado, con un `ReportingObserver` de reportes acumulados y la página completa recorrida con Turnstile cargado: 0 infracciones. Después se comprobó activa en local, en `/`, `/privacidad/` y la 404, en PC y en teléfono: 0 infracciones.
- **Imagen para redes** (P-10): `public/imagenes/compartir.jpg`, 1200×630, 49 KB, con el logo aprobado sobre marino y el mensaje rector. Se regenera con `herramientas/imagen-redes/plantilla.html`.
- **Etiquetas para redes:** Open Graph y Twitter Card en todas las páginas (`Base.astro`), más `theme-color`. La imagen apunta a `https://ethicalshieldsgroup.com/imagenes/compartir.jpg`, así que solo se verá al compartir cuando el dominio esté conectado (Etapa E).
- **Datos estructurados (JSON-LD)** en la homepage: `Organization` (nombre, URL, logo cuadrado `simbolo-512.png`, correo, descripción y las cuatro empresas como `subOrganization`) y `WebSite`. Sin razón social ni RIF (P-06). Es un bloque de datos, no código: la CSP no lo ejecuta ni lo bloquea.
- **Logos de las empresas con medidas declaradas** (`width` y `height`). Se midió en PC y en teléfono: el tamaño visible no cambia.
- **Revisión de accesibilidad (axe, WCAG 2.1 AA):** la política de privacidad no tiene fallas. En la homepage y la 404 solo falla el contraste del azul de acento `#0E8FCB` en textos pequeños sobre fondo claro (las etiquetas «Quiénes somos» e «Innovación aplicada», el enlace de privacidad del formulario y el enlace de la 404). Jenny aprobó `#0A76A8` (`--azul-texto`) para los textos sobre fondo claro (ver DECISIONES-VIGENTES, 11 dic). Después del cambio: axe sin fallas en las tres páginas y Lighthouse 100 en accesibilidad.
- **Lighthouse en local:** teléfono 93 en rendimiento, 96 en accesibilidad (solo por el contraste), 96 en buenas prácticas (por el error de Turnstile fuera de su dominio, que solo ocurre en local) y 69 en SEO (por el `noindex`, a propósito hasta la Etapa E). En PC: 100, 96, 96 y 69. El rendimiento real se mide sobre el dominio en la Etapa E: el servidor local no comprime ni usa HTTP/2.
- **Para la Etapa E:** en la zona `ethicalshieldsgroup.com` hay que apagar las funciones de Cloudflare que insertan código (Email Address Obfuscation, Rocket Loader y otras similares), porque la CSP activa las bloquearía.

## 11 dic 2026, tarde: borrador de la política de privacidad (Etapa D, bloque 6)

- Nueva página `/privacidad/` (`src/pages/privacidad.astro`), con `noindex` como todo el sitio, enlazada desde el formulario y el pie (`sitio.politicaPrivacidad`).
- Contenido: solo datos confirmados. Lo que falta va entre corchetes con su marca (`data-pendiente`): razón social, RIF y domicilio (P-06), plazo de conservación (P-09) y fecha de aprobación. Claude no es abogado: antes de publicar conviene una revisión legal.
- Revisada en Chrome a 1440 y 390 px: sin desborde ni errores. Pruebas: 30 de 30 (una nueva para esta página).
- **Aprobado por Jenny (11 dic):** el pie dice «© [año] Ethical Shields Group. Todos los derechos reservados.» mientras la empresa no esté constituida, y el plazo de conservación es de hasta 12 meses después de atender la solicitud.

## 11 dic 2026, tarde: datos y textos (Etapa D, bloque 5)

- **Decisiones de Jenny:** la empresa matriz todavía no está constituida (sin razón social, RIF ni domicilio); responsable de los datos y plazo de conservación sin definir, por ahora los correos los recibe Jenny; URL de las empresas: las actuales, que se cambian cuando cada web se actualice; año de inicio 2019 confirmado; título y descripción para Google aprobados; mensaje de WhatsApp a criterio de Claude: va con punto final, como en CONTENIDOS.
- **Aplicado en el sitio:** las cuatro URL de las empresas marcadas como confirmadas (`urlConfirmada: true`), WhatsApp con punto final y los comentarios actualizados. Pruebas: 29 de 29.
- **Comprobado el 11 dic:** las cuatro webs responden 200. `medical-shields.com` y `www.medical-shields.com` redirigen a `medicalshields.com`, la que usa el sitio, así que la duda de P-04 sobre Medical Shields queda resuelta.
- **Problema encontrado: el botón de Innovación lleva a `peptidos.medical-shields.com`, que hoy responde 404.** Según Jenny (11 dic, en el proyecto de péptidos), ese sitio se traslada a `peptidos.longevityshields.com` como empresa independiente, sin relación visible con Medical Shields ni con Ethical Shields Group. Por eso el botón no debe llevar a la web nueva sin una decisión de Jenny.
- **Decisión de Jenny (11 dic):** mientras la gerencia decide, el recuadro lleva una cinta diagonal «Próximamente» y el botón queda visible pero desactivado, sin enlace. Para reactivarlo basta con poner la dirección en `enlaceInnovacion.url` (`src/datos/empresas.ts`).

## 11 dic 2026, mediodía: formulario real publicado y probado

- **Publicado** en el entorno de prueba: versión `14cf48bb`, compilada desde el commit «Etapa D: formulario real…». El Worker tiene el secreto `TURNSTILE_SECRET` (cifrado), `CORREO` y `LIMITE_CONTACTO`. **El límite de frecuencia sí está disponible en el plan gratuito** (queda resuelta la duda).
- **Prueba de Jenny en PC y en iPhone:** Turnstile verifica solo («¡Operación exitosa!», modo Managed), el formulario muestra «Recibimos tu solicitud. Gracias por contactarnos.» y deja los campos vacíos, el correo llega a `info@` y «Responder» va al correo escrito en el formulario. **Bloque 4 de la Etapa D terminado.**

## 11 dic 2026: Etapa D, bloque 4 (formulario real), código listo

- **Motivos de contacto aprobados por Jenny (P-07):** Información general · Alianzas estratégicas · Prensa y medios · Proveedores · Otro.
- **`/api/contacto`** (`worker/index.js`): solo POST, mismo origen y JSON de hasta 16 000 caracteres. Valida los campos (nombre 2–100, correo hasta 254 con formato, empresa hasta 150, motivo de la lista, mensaje 10–4000, privacidad aceptada) y quita los saltos de línea del nombre y del asunto. Tiene un campo trampa (si llega lleno, responde ok sin enviar), un límite de 5 envíos por minuto por IP y la comprobación de Turnstile en el servidor (éxito, mismo dominio y acción `contacto`). Envía con Email Service a `info@`, con «Responder» dirigido al correo de la persona. No guarda nada, y los registros solo llevan códigos de error.
- **Ruta temporal `/api/prueba-correo` retirada.**
- **Formulario** (`FormularioContacto.astro` y `src/scripts/formulario.ts`): sin modo simulado ni nota de demostración. Envía a `/api/contacto`, y la confirmación y la limpieza de los campos dependen de la respuesta del servidor; en cualquier fallo muestra el texto de error aprobado. Se conservó el aviso de correo mal escrito. Turnstile aparece cuando exista la clave pública; mientras tanto, el formulario marca `data-turnstile="pendiente"`.
- **CSP (Report-Only):** se permite solo `https://challenges.cloudflare.com` en `script-src` y `frame-src`, como pide Turnstile.
- **Pruebas:** 29 de 29. Wrangler en modo simulado reconoce `CORREO` (solo `info@`), `LIMITE_CONTACTO` (5 por 60 s) y `ASSETS`.
- **Turnstile:** widget «Formulario web Ethical Shields Group» creado el 11 dic (modo Managed, sin pre-clearance; hostnames: `ethicalshieldsgroup-web.ethicalshields.workers.dev`, `ethicalshieldsgroup.com` y `www.ethicalshieldsgroup.com`). La clave pública va en `src/datos/sitio.ts`. La secreta la guarda Jenny como secreto `TURNSTILE_SECRET` del Worker; no está en el repositorio.
- **Sin confirmar:** si el límite de frecuencia de Workers está disponible en el plan gratuito; la documentación no lo dice. El código funciona igual sin él.

## 9 dic 2026, 16:28: envío de prueba con Email Service, correcto

- Compilación del commit `39ecc3f` en Workers Builds, ya con el script del Worker.
- `/api/prueba-correo?confirmar=si`, abierta por Jenny con sesión de Access, respondió `{"ok":true,"messageId":"<…@formulario.ethicalshieldsgroup.com>"}`.
- El correo llegó a la **bandeja de entrada** de `info@` («Prioritarios», no spam), con el remitente «Formulario web · Ethical Shields Group» `<formulario@formulario.ethicalshieldsgroup.com>`. Llegaron dos copias porque la página se cargó dos veces.
- **Queda confirmado** lo que la documentación de Cloudflare no aclaraba: el plan gratuito envía a un destinatario verificado y admite este remitente del subdominio. **Bloque 3 de la Etapa D terminado.**

## 9 dic 2026, tarde: incidencia, los push no compilaban en Cloudflare

- **Síntoma:** después del primer deploy, ningún push generó compilación en Workers Builds; `/api/prueba-correo` mostraba la 404 del sitio. En el panel del Worker, Build decía «This project is disconnected from your Git account».
- **Causa:** la app de GitHub «Cloudflare Workers and Pages» de `cuidamostuheridainfo` tenía acceso solo a `cumbre-web`. La primera compilación funcionó porque el repositorio es público, pero GitHub no avisaba de los push.
- **Corrección (Jenny, 9 dic):** en GitHub → Settings → Applications → Cloudflare Workers and Pages → Repository access, «Only select repositories» con `cumbre-web` y `ethicalshieldsgroup-web`. Esto también es necesario para cuando el repositorio pase a privado.

## 9 dic 2026, tarde: Etapa D, bloque 3 (Email Service)

- **Destinatario verificado:** `info@ethicalshieldsgroup.com`, en Email Service → Destination addresses (a nivel de cuenta). No se activó Email Routing en el dominio, así que el MX no cambió.
- **Alta para envío en el subdominio `formulario.ethicalshieldsgroup.com`** (autorizada por Jenny). El alta en el dominio principal se canceló antes de activarla: proponía reemplazar nuestro `_dmarc` (`p=quarantine` con reportes) por `v=DMARC1; p=reject;`. En el subdominio, los 6 registros quedan en `cf-bounce.formulario` y `_dmarc.formulario`. Comprobado con `dig`: la raíz (MX, SPF, DMARC y DKIM de Microsoft 365) está intacta.
- **Script del Worker** (`worker/index.js`): atiende solo `/api/*`. Tiene una ruta temporal, `/api/prueba-correo?confirmar=si`, que envía un correo fijo a `info@` desde `formulario@formulario.ethicalshieldsgroup.com`. El binding `CORREO` solo puede enviar a `info@`. Pruebas: 24 de 24; Wrangler en modo simulado reconoce los bindings `CORREO` y `ASSETS`.

## 9 dic 2026: Etapa B en Cloudflare, entorno de prueba (Jenny en el panel, Claude guiando y comprobando)

- **Zero Trust Free activado** por Jenny (método de pago agregado por ella; $0). No pidió nombre de equipo: la cuenta ya tenía una organización, creada al proteger la Cumbre en Pages. Su dominio de inicio de sesión es `throbbing-shape-a766.cloudflareaccess.com`, generado por Cloudflare y compartido con la Cumbre; no se cambió.
- **Worker `ethicalshieldsgroup-web`** creado por Jenny con Workers Builds, conectado a `cuidamostuheridainfo/ethicalshieldsgroup-web` (rama `main`): `npm run build` y `npx wrangler deploy`; vistas previas activadas. Subdominio de la cuenta: `ethicalshields.workers.dev`.
- **Dirección de prueba:** https://ethicalshieldsgroup-web.ethicalshields.workers.dev.
- **Access solo en este Worker** (pestaña Access del Worker, no el interruptor de toda la cuenta): «All traffic», política «Cloudflare account», sesión de 24 horas.
- **Comprobaciones:** ver PRUEBAS (9 dic). Hubo unos minutos sin protección entre el deploy y la activación de Access; el sitio tiene `noindex` y el diseño ya era público en GitHub Pages.
- **En la cuenta hay otros proyectos que no son de este repositorio:** `cumbrechp` (Pages, protegido) y `escudito-receptor-pruebas` (Worker). No se tocaron.
- **No se tocó:** GoDaddy, el DNS, el dominio, el correo ni la visibilidad del repositorio.

## 9 dic 2026: Etapa B en Cloudflare, preparación local (autorizada por Jenny)

- **Condiciones verificadas en la documentación oficial de Cloudflare (9 dic):**
  - Zero Trust Free: hasta 50 usuarios, y cada persona ocupa un puesto al autenticarse; 24 horas de registros; soporte solo por foros y Discord;
  - al activar Zero Trust hay que elegir el plan y poner un método de pago, aunque el plan sea gratuito y no se cobre. Lo agrega Jenny o Daniel;
  - la cuenta necesita la verificación en dos pasos;
  - si se borra la organización de Zero Trust, su nombre de equipo queda reservado para siempre;
  - Access con código por correo: cada código sirve una vez y vence a los 10 minutos;
  - Workers Builds trae preinstalados Node.js 22.23.4 y 24.22.1 y respeta `.nvmrc`.
- **Cuenta revisada por Jenny (captura del 9 dic):** Workers Free activo, zona `cumbrechp.org` en plan gratuito y sin método de pago.
- **Cambios en el repositorio:**
  - `wrangler.jsonc` nuevo: publica solo `dist/`, sin script, con la 404 propia, la dirección `workers.dev` y las vistas previas. No lleva claves ni el ID de la cuenta;
  - `pruebas/cloudflare.test.mjs` nuevo: tres pruebas de esa configuración;
  - comentarios de `astro.config.mjs`, `public/_headers` y `functions/api/LEEME.md`, que todavía nombraban Pages.
- **Observación:** `.nvmrc` pide Node.js 22.23.5. Workers Builds trae la 22.23.4, así que al compilar descargará la 22.23.5. Cloudflare acepta cualquier versión por `.nvmrc`; no se cambió nada.
- **No se tocó:** el panel de Cloudflare, GoDaddy, el DNS, el dominio, el correo ni la visibilidad del repositorio.
- **Pruebas:** ver PRUEBAS (9 dic).

## 7 dic 2026: Etapa C, sitio en Astro a partir de la maqueta (autorizada por Jenny, solo en local)

- **Origen:** la maqueta aprobada del 3 y 4 dic (`diseno/maqueta/`), que no se modificó. Solo se trasladaron las reglas vigentes; las órbitas, las ventanas y las escenas reemplazadas no se recuperaron.
- **Componentes:** Encabezado, Hero, QuienesSomos, Ecosistema y TarjetaEmpresa, Innovacion, Contacto y FormularioContacto, Pie y BotonWhatsApp (`src/components/`). Textos en `src/contenido/es.ts`; empresas y enlaces en `src/datos/`.
- **Scripts** (`src/scripts/`): hero, desplazamiento, menú, inclinación del ecosistema, entrada al bajar y formulario. Se trasladaron tal cual; solo cambian el origen de los datos y las rutas de las imágenes. Astro los publica como archivos aparte.
- **Estilos** (`src/estilos/`): los atributos `style=""` de la maqueta pasaron a clases. Así la CSP no tiene que permitir estilos en línea.
- **Cambios internos que no se ven:**
  - las tarjetas del ecosistema y los enlaces del pie ya vienen en el HTML; antes se creaban con JavaScript, así que ahora los buscadores los leen;
  - la tipografía se aloja en el propio sitio, sin Google Fonts;
  - las fotos del hero pasaron de PNG (1,3 MB y 207 KB) a WebP (50 y 34 KB), con la misma resolución. La diferencia media es menor que 1 en una escala de 0 a 255;
  - los logos de las empresas y del pie cargan al acercarse a la pantalla.
- **Pendientes marcados en el código:**
  - URL de las empresas y de la web de péptidos: `data-url-confirmada="false"` (P-04);
  - «[Razón social]» en el pie (P-06);
  - el enlace de la política de privacidad sigue en «#» (P-06, P-09; la página se escribe en la Etapa D);
  - los motivos de contacto son la propuesta de P-07;
  - el título de la pestaña y la descripción son la propuesta de CONTENIDOS (SEO);
  - el formulario está en modo simulado (D-05) y conserva la nota «Demostración…».
- **Diferencia de texto encontrada:** el mensaje de WhatsApp de la maqueta no lleva punto final y CONTENIDOS sí lo lleva. Se conservó el de la maqueta; falta que Jenny lo confirme.
- **Pruebas:** ver PRUEBAS (7 dic, Etapa C).

## 7 dic 2026: Etapa B, parte local (autorizada por Jenny)

- **Decisiones del día:** D-09 (Cloudflare Access), D-10 (sin analítica), D-11 (alternancia confirmada) y la corrección de D-05 (mecanismo aprobado; proveedor y remitente en la Etapa D). Ver DECISIONES-VIGENTES.
- **Documentación:** se registraron las decisiones reemplazadas (D-03, D-04, órbitas del hero, botón "Visitar sitio web", Innovación con el Vademécum) y se pasaron a CONTENIDOS los textos de los estados del formulario de la maqueta del 3 dic.
- **Versión de Astro:** 7.4.14, la estable más reciente (publicada el 1 dic 2026). La falla más reciente que se encontró publicada afecta a versiones anteriores a la 7.4.5 (13 nov 2026), así que esta versión ya tiene la corrección. Las fallas recientes de Astro afectan sobre todo al modo con servidor, que este sitio no usa. `npm audit`: 0 vulnerabilidades. Astro 7.4.14 pide Node.js 22.23.4 o superior.
- **Proyecto creado** según ESTRUCTURA, sección 9: configuración de Astro, `src/` (páginas, plantilla base, tokens de la maqueta, datos, contenidos), `public/` (`_headers`, `robots.txt` de prueba, favicons del logo aprobado), `functions/api/` y `pruebas/`. Dependencias: solo `astro` y la tipografía Plus Jakarta Sans alojada en el sitio (`@fontsource-variable/plus-jakarta-sans`, licencia OFL), ya sin Google Fonts.
- **Homepage:** por ahora es un marcador de "sitio en preparación". La maqueta aprobada no se tocó y sigue siendo la referencia para la Etapa C.
- **Datos sin confirmar:** las URL de las empresas y de la web de péptidos se copiaron de la maqueta y llevan `urlConfirmada: false` (P-04). La razón social y el RIF quedan en `null` (P-06).
- **Seguridad:** todo el sitio lleva `noindex` (meta y `X-Robots-Tag`), `robots.txt` bloquea todo y la CSP va en Report-Only con `default-src 'self'`. El proyecto evita estilos en línea y recursos incrustados como data:, para no tener que relajar la CSP.
- **Pruebas:** ver PRUEBAS (7 dic).

## 4 dic 2026: buzón info@ethicalshieldsgroup.com (Jenny)

- **Dónde:** en la cuenta de GoDaddy de Daniel (Jenny entra como delegada), con una licencia libre de Microsoft 365 Email Essentials que ya estaba pagada en su plan (renovación: 18 nov 2027). Sin costo nuevo.
- **Separado de Ethical Shields AI:** en «Link domains» se eligió «Do not share» (decisión de Jenny). El grupo tiene su propio espacio de Microsoft 365 (NETORGFT21364427.onmicrosoft.com), y `info@ethicalshieldsgroup.com` es su administradora. El inicio de sesión pasa por GoDaddy.
- **Contrato:** Jenny aceptó el Microsoft Customer Agreement en nombre de la cuenta de Daniel.
- **DNS de `ethicalshieldsgroup.com`:** GoDaddy creó los registros de correo: MX a Microsoft, SPF, autodescubrimiento, verificación de Microsoft, DMARC en cuarentena y los dos CNAME de DKIM (`selector1` y `selector2._domainkey`). La web no se tocó: el registro A sigue en «Parked».
- **DKIM:** activado por Claude en Microsoft Defender, con estado «Valid».
- **Prueba de envío a Gmail:** SPF, DKIM y DMARC dan PASS, pero el correo llega a spam. La causa es la falta de historial del dominio nuevo, no la configuración. Se recomendó agregar el contacto, mantener conversaciones de ida y vuelta y usar el buzón de forma real y gradual.

## 4 dic 2026: aviso de errores de escritura en el correo (Jenny)

En la prueba del iPhone, Jenny escribió un correo terminado en ".con" y el formulario lo aceptó: el navegador solo revisa que el correo tenga la forma algo@algo.algo. Ahora, al enviar, si el correo trae un error frecuente, el formulario se detiene y muestra bajo el campo «¿Quisiste decir …?» con el botón «Sí, corregir». Si la persona vuelve a enviar sin cambiar el correo, se acepta, porque hay dominios reales parecidos, como .co.
- **Terminaciones:** .con, .cpm, .ocm, .cmo, .comm, .coom, .vom, .xom y .clm pasan a .com; .ner, .nte, .nett y .nwt a .net; .ogr, .orgg, .prg e .irg a .org. Esto también vale para terminaciones como .con.ve.
- **Proveedores:** errores frecuentes de gmail, hotmail, yahoo, outlook e icloud (por ejemplo, gmial, hotmial, yahooo, outlok), y gmail.co o hotmail.cm, que pasan a .com.
- No se tocan .es, .co ni los demás dominios reales.
- Al escribir en el campo, el aviso desaparece. El foco pasa al botón «Sí, corregir» y, al corregir, vuelve al campo.

## 3 dic 2026: seis cambios de animación (aprobados por Jenny)

Se integraron desde los archivos de referencia que preparó Jenny con ChatGPT (`Documents/Codex/2026-12-03/new-chat-2/entrega-claude/diseno/maqueta/`), hechos sobre la versión del 23 nov. El repositorio no tenía ediciones posteriores. Cambian `diseno/maqueta/index.html` y `hero-ecosistema.js`; `hero-ecosistema.css` no necesitó cambios.
1. **Profundidad del hero:** las pantallas lejanas se ven más (opacidad mínima de 0,62) y conservan su contenido detrás de la silueta. Algunas del anillo inferior bajan un poco y pasan por delante de la persona solo a los lados, sin tapar el rostro. Al terminar la secuencia, la cúpula queda quieta y atenuada, y el botón de pausa pasa a decir «Repetir animación».
2. **Llegada de las empresas:** la secuencia es algo más rápida (empieza a los 2,4 s y sale una cada 1,9 s, con un vuelo de 1,35 s). Cada tarjeta desacelera al llegar y su texto aparece en el último tercio del vuelo. Se mantienen el orden y las posiciones.
3. **«Conoce nuestras empresas»:** desplaza en 360 ms hasta el título «Conoce nuestro ecosistema», cambia la dirección a `#empresas` y le pasa el foco al título. Con movimiento reducido, el salto es inmediato.
4. **Entrada al bajar:** la flecha del enlace de Quiénes somos y el recuadro «Una mirada hacia la longevidad» suben 10 px y ganan opacidad en 280 ms, una sola vez.
5. **Menú del teléfono:** abre en 200 ms bajando un poco y cierra en 150 ms al elegir una sección, al tocar «Menú» otra vez o con Escape (el foco vuelve al botón). Cerrado, no recibe el foco del teclado. Con movimiento reducido, sin animación.
6. **Formulario:** estados simulados «Enviando…», error y confirmación. Bloquea la doble activación; en caso de error conserva los datos. El error se ve abriendo la maqueta con `?demostracion=error`. La nota dice ahora «Demostración. Los datos se quedan en este navegador.».

Ajustes de Claude al integrar, sin cambiar el comportamiento aprobado:
- Los estilos nuevos van en el bloque de estilos principal, con su fecha, en lugar de dos bloques sueltos.
- El desplazamiento del punto 3 ya no depende de `behavior:'instant'`, que algunas versiones de Safari no aceptan.
- La entrada del punto 4 no se anima si el elemento ya estaba a la vista al cargar la página, para evitar un parpadeo.

Pruebas: ver PRUEBAS. Falta la prueba en el iPhone de Jenny.

## 23 nov 2026: efecto 3D en Conoce nuestro ecosistema (Jenny)

- **Tarjetas:** con el mouse encima se inclinan siguiendo el puntero (hasta 5° en vertical y 6° en horizontal) y se elevan 6 px con una sombra oscura. Al salir vuelven a su lugar. Jenny pidió quitar el reflejo turquesa y el borde de color (23 nov, 12:21).
- **Botones** (corregido por Jenny el mismo día: sin sombra ni difuminado): al pasar el mouse o enfocarlos con el teclado, una línea turquesa nítida de 2 px recorre el borde del botón en 0,6 s y queda encendida mientras el mouse está encima, y la flecha avanza un poco. Al salir, la línea se apaga.
- Solo funciona con mouse: en pantallas táctiles no hay inclinación. Con movimiento reducido no hay inclinación, línea de luz ni elevación.

## 23 nov 2026: sección Innovación (Jenny)

- Textos nuevos de Jenny (ver CONTENIDOS): "Más años de vida. Más vida en esos años." y el recuadro "Una mirada hacia la longevidad". Ya no se menciona el Vademécum de Péptidos ni la descripción pendiente (P-11).
- El botón "Conoce nuestra visión de innovación" lleva a la web de péptidos (Jenny, 23 nov). Esa web pasará a alojarse en Ethical Shields Group; mientras se define la dirección, el enlace sigue en peptidos.medical-shields.com.
- En el teléfono el botón ocupa todo el ancho del recuadro, con el texto centrado y la flecha fija.

## 23 nov 2026: textos y botones de Conoce nuestro ecosistema (Jenny)

- Descripciones nuevas de Jenny y un botón propio por empresa (ver CONTENIDOS).
- Los botones ocupan todo el ancho de la tarjeta, con letra de 14 px, texto centrado y la flecha fija. En PC y tableta horizontal el texto va en dos líneas; en el teléfono, en una. Así se evitó que la flecha quedara suelta o que cada botón tuviera un alto distinto.
- Los botones tienen una etiqueta accesible con el nombre de la empresa e indican que se abren en otra pestaña.

## 23 nov 2026: formulario de contacto en blanco (Jenny)

- El formulario de "Conectemos nuevas oportunidades" es ahora una tarjeta blanca sobre el fondo azul oscuro.
- Etiquetas en negro; "(opcional)" y la nota de la maqueta en gris.
- Campos con fondo blanco y borde azul de la marca (#0E8FCB). Al enfocarlos, el borde pasa a marino y aparece un halo azul.
- La casilla y el enlace de privacidad pasan a azul. El botón "Solicitar información" sigue turquesa y ahora usa la tipografía de la página (antes usaba la del navegador).

## 23 nov 2026: logos y textos en Conoce nuestro ecosistema (Jenny)

- **Logos oficiales** en las cuatro tarjetas, en `diseno/maqueta/logos-empresas/`:
  - Medical Shields: SVG en vector para fondo claro, copiado de `cumbre-web`;
  - Cuidamos tu Herida: PNG a color de 1000 px, de la carpeta de Drive que pasó Jenny;
  - Cumbre CHP: logo de la II Cumbre ("Heridas, Piel y Longevidad"), versión oscura de `cumbre-web`, reducida a 1000 px;
  - Ethical Shields AI: imagen que envió Jenny por el chat, sin el fondo blanco y recortada (1000 px).
  Jenny autorizó leer `cumbre-web` solo para copiar los logos; no se modificó nada ahí.
- **Sin título visible:** el nombre está en el logo. Queda como h3 oculto para lectores de pantalla y buscadores.
- **Orden** igual que en el hero: Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI. El pie usa el mismo orden.
- **Descripciones nuevas** (ver CONTENIDOS).
- El PNG del primer enlace de Drive ("medebesunosperros.png") era el logo de CTH en blanco: no se usó, porque no se ve sobre fondo blanco.

## 23 nov 2026: texto de trayectoria en Quiénes somos (Jenny)

- El recuadro "[Trayectoria breve…]" se reemplazó por el texto de Jenny (ver CONTENIDOS). "Hace más de seis años" cuenta desde 2019, cuando empezó Medical Shields; Jenny confirmará la fecha.
- El botón "Conoce nuestras empresas" de esta sección pasó a ser el enlace "Descubre cómo nuestras empresas pueden conectar contigo →". Es un enlace y no un botón porque la frase es larga: como botón se partía en dos líneas en PC y en tres en el teléfono.
- Probado en Chrome a 1440, 390 y 360 px: sin errores ni desborde y con un solo h1.

## 23 nov 2026: rediseño de las tarjetas del hero (pedido de Jenny, a partir de una observación de Marisol)

- **Diseño de la tarjeta:** la imagen va arriba, completa y con un corte limpio. Debajo hay una franja casi blanca (#fbfcfe) con el nombre en azul marino y la línea en gris azulado, ambos centrados. El texto ya no tapa la imagen, que antes ocultaba la curación del brazo en CTH y los productos en Medical Shields. La letra es un 5 % más pequeña: los cuatro nombres caben en una línea en todos los anchos. Los puntos de color son más oscuros y llevan un aro suave para verse sobre el fondo claro. El borde y el brillo de cada tarjeta no cambian.
- **Textos:** ver CONTENIDOS. Hay una línea para PC y otra corta para tableta y teléfono.
- **Posiciones y orden:** arriba Medical Shields (izquierda) y Cuidamos tu Herida (derecha); abajo Cumbre CHP (izquierda) y Ethical Shields AI (derecha). En PC, "arriba" es el par exterior, más alto. Las empresas bajan de la cúpula en ese mismo orden.
- **Imagen de Medical Shields:** se quitó la pareja del primer plano, porque no se entendía qué miraban. Se recortó la zona del fondo de la ilustración original: el globo con su red de conexiones y personas cerrando una alianza. Archivo: `escenas-ecosistema/medical-fondo.webp` (406×254). Se intentó editar la imagen con IA en Canva, pero el sistema bloqueó el envío y no se forzó.
- **Alto del hero:** antes medía 900 px como mínimo y la fila de abajo quedaba fuera de pantalla en portátiles, tabletas y teléfonos bajos. Ahora mide lo que la pantalla (mínimo 620 px). Las tarjetas se ubican entre el botón "Conoce nuestras empresas" y el botón de pausa, y el hero solo crece si no caben.
- **WhatsApp en el teléfono:** se oculta mientras se ve el hero, para no tapar las tarjetas, y aparece al bajar. En PC y tableta no cambia.
- **Pruebas:** ver PRUEBAS. Falta la prueba en el iPhone de Jenny.

## 19 nov 2026: textos de las tarjetas del hero (pedido de Jenny)

- Medical Shields: "Especializada en soluciones y tecnología para el sector salud".
- Cuidamos tu Herida: "Especialistas en heridas y piel, para pacientes e instituciones" (propuesta de Claude a partir de la idea de Jenny).
- Ethical Shields AI: "Inteligencia artificial para empresas". Se quitó la etiqueta "En desarrollo" de la tarjeta, porque ahora describe a la empresa y no un producto.
- Cumbre CHP: "Encuentro interdisciplinario de la medicina para el cuidado de heridas y longevidad".

Comprobado en Chrome a 1440, 1024, 390 y 360 px: el texto cabe en las tarjetas y no hay errores.

## 18 nov 2026, noche: hero "mar de soluciones" (concepto de Jenny)

Idea: en el mercado hay miles de opciones y no sabes dónde buscar, pero en Ethical Shields Group están las soluciones. Reemplaza las ventanas en órbita.
- **Cúpula de arriba:** pantallas genéricas del mercado, sin marcas ni texto, todas distintas: 62 en PC (tres anillos) y 16 en teléfono (dos anillos), comprobado en Chrome. Son 72 ilustraciones de rubros variados (tiendas, envíos, bancos, apps, comida, viajes y más), en tonos apagados, generadas con `herramientas/generar_mercado.py` en `diseno/maqueta/mercado/`. Giran despacio, todas juntas.
- **La elección:** a los 2,6 s, y cada 2,3 s después, una pantalla del frente de la cúpula sale y baja hasta quedar junto a la persona, convertida en una empresa del grupo, en este orden: Cuidamos tu Herida, Cumbre CHP, Medical Shields y Ethical Shields AI ("En desarrollo"). Quedan dos a cada lado. Al terminar (unos 11 s), la cúpula se atenúa y las cuatro empresas quedan destacadas. La animación ocurre una sola vez.
- **Teléfono:** las cuatro tarjetas quedan grandes, dos a cada lado de la persona, con nombre y una línea.
- Con movimiento reducido se ve directamente el estado final; la pausa manual y la automática siguen funcionando. Probado en Chrome a 1440 y 390 px, en cuatro momentos de la secuencia, sin errores. Falta la prueba en el teléfono de Jenny.

## 18 nov 2026, noche: cúpula de pantallas y enlace de GitHub Pages

- **Balance con la referencia** (pedido de Jenny, viendo la PC). La persona se ve más pequeña (44 % del alto del hero en PC, 42 % en teléfono) y está un poco más arriba del borde. Las 8 ventanas con nombre quedan más cerca de ella. Encima se agregó una cúpula de tres anillos de pantallas pequeñas, solo con imagen (28, 32 y 36 en PC; 12, 14 y 16 en teléfono), que giran junto con las ventanas en el mismo sentido, con la misma velocidad y con separación uniforme. Las pantallas pequeñas siempre quedan detrás de las ventanas con nombre y de la persona. En Chrome, en 6 anchos, la superposición máxima entre ventanas con nombre es del 5 % en PC y del 0 % en teléfono. Sin errores. Falta la prueba en el teléfono de Jenny.
- **GitHub Pages activo** (18 nov, 18:18): repositorio público, rama `main`, carpeta raíz. https://cuidamostuheridainfo.github.io/ethicalshieldsgroup-web/ abre la maqueta. Comprobado sobre el sitio publicado: el HTML, el JS, las imágenes y el logo responden 200. Probado en Chrome en 6 anchos, sin errores; la superposición máxima entre ventanas con nombre es del 3 %. Cada commit con push lo actualiza en uno o dos minutos.
- **Enlace para el comité:** Jenny eligió hacer público el repositorio y usar GitHub Pages (ver DECISIONES-VIGENTES). Se agregaron `index.html` en la raíz, que lleva a la maqueta, y `.nojekyll`. La copia publicada en Claude queda reemplazada por este enlace.

## 18 nov 2026, noche: copia para el comité

Copia de la maqueta publicada como página privada de Claude para que la revise el comité: "Ethical Shields Group · Propuesta de homepage para el comité", https://claude.ai/artifact/TP96jmDBpF1rEEZ25jmxq6. Es igual a `diseno/maqueta/`, con rutas planas y la foto de fondo y el recorte en WebP (22 y 26 KB). Comprobada en Chrome en 6 anchos, sin errores. Solo la ve Jenny hasta que ella la comparta. No es el sitio ni el entorno de prueba de Cloudflare. Si la maqueta cambia, la copia hay que volver a publicarla.

## 18 nov 2026, noche: paso uniforme y sincronizado (pedido de Jenny)

Las ventanas se amontonaban abajo, al frente, porque el reparto corregido las hacía ir más lento al pasar por delante y por detrás. Se volvió a la separación exacta: todas a la misma distancia y a la misma velocidad. Para que no se tapen, ahora hay **8 ventanas en PC y tableta** (dos por empresa: las cuatro de empresa, Unidad B2B, Medicina en desastres, Nuevas alianzas e IRIS) y **6 en teléfono** (las cuatro de empresa, Unidad B2B e IRIS), en orden alternado por empresa. El cálculo de una vuelta completa da 0 % de superposición entre ventanas en 1440, 1280, 1024, 768, 390 y 360 px, y Chrome no muestra errores. Las otras 8 escenas siguen en el código, sin mostrarse.

## 18 nov 2026, noche: corrección del hero (revisión visual de Claude)

Revisión en Chrome a 1440, 1280, 1024, 768, 390 y 360 px, con la animación en marcha y con movimiento reducido, antes y después de los cambios: sin errores de consola y sin desborde horizontal. Se mantiene la órbita única. Correcciones:
- **Teléfono (hasta 820 px):** menos ventanas y más grandes (reemplazado después: ver la entrada "paso uniforme y sincronizado").
- **Legibilidad:** cada ventana muestra solo la empresa, un título corto y el estado ("En desarrollo" o "En apertura"). Se quitaron las descripciones y los mini dibujos. Texto de 12 px como mínimo (título de 15 px en PC y de 13 px en teléfono); las ventanas del fondo se ven al 80 % por la distancia.
- **Extremos de la órbita:** la rotación lateral máxima bajó de 52° a 38°. El reparto acelerado en los lados se retiró después, porque amontonaba las ventanas al frente.
- **Tableta vertical:** persona más grande y órbita más arriba, para no dejar un hueco bajo el botón.
- **Peso:** las escenas se muestran en WebP de 640 px (35 a 46 KB cada una, unos 160 KB en total, antes 1,2 MB). Los JPG originales quedan en `escenas-ecosistema/` como archivos maestros.
- **Pendiente:** prueba en el iPhone de Jenny.

## 18 nov 2026: órbita única y ordenada

Jenny pidió ordenar el movimiento alrededor de la persona. Las 16 ventanas comparten una sola órbita elíptica, separación angular uniforme, sentido y velocidad comunes. Se eliminan las órbitas contrapuestas, alturas oscilantes, inclinación lateral y desplazamiento por puntero; se ocultan las líneas de conexión y se detienen los movimientos internos para reducir ruido. Se mantienen imágenes, nombres y contenidos, intercalados por empresa. Persona y mensaje conservados.


## 18 nov 2026: todas las pantallas en órbita

Se retiraron las cuatro ventanas grandes de posiciones fijas. Sus imágenes y nombres ahora forman parte de las 16 pantallas orbitales, todas de tamaño compacto y con dos bandas de movimiento. No se borraron las imágenes: se reutilizan dentro de las pantallas. Persona, mensaje y demás secciones conservados.


## 18 nov 2026: hero narrativo de las cuatro empresas

Jenny autorizó aplicar el concepto revisado: cuatro escenas protagonistas y doce ventanas de actividades (16 en total), con movimiento creativo y conexiones. Se conservan la persona, el mensaje y las demás secciones. Nuevos archivos de la maqueta: `hero-ecosistema.css`, `hero-ecosistema.js` y cuatro imágenes originales en `escenas-ecosistema/`. Las ventanas pequeñas incorporan flujos, agenda, redes, capas y estructuras en movimiento. Un pulso vincula explícitamente CTH con Cumbre. B2B se presenta en apertura; AI e IRIS, en desarrollo. Sin publicación ni intervención de otros proyectos. Imágenes generadas como ilustraciones conceptuales: no son fotografías de personal, productos o eventos reales. Las ilustraciones previas se conservan.


## 18 nov 2026: mejora autorizada del hero de la maqueta

Jenny autorizó mejorar solo el hero local, conservar la persona y el mensaje y mantener más de diez pantallas. Se implementaron 16 ventanas en tres distancias, dos caras ilustradas por ventana, orden explícito delante/detrás de la persona, variaciones de escala/altura/contraste, luz ambiental y diez escenas vectoriales originales en `diseno/maqueta/escenas/`. Se conservan los archivos originales de la persona y de las ilustraciones anteriores. Animación sin dependencias; pausa manual, fuera de pantalla, pestaña oculta y preferencia de movimiento reducido. Sin publicación, commits ni cambios en otros proyectos. Validación lógica completada; revisión visual del navegador y teléfono real pendiente. Esta entrada reemplaza el comportamiento previo del reverso transparente.



**18 nov, tarde: pantallas orientadas hacia la persona** (observación de Jenny). La cara ilustrada de las pantallas mira al centro del anillo, es decir, a la persona. Las pantallas más cercanas a la cámara muestran su reverso como un vidrio casi transparente. Probado en Chrome a 1440 y 390 px.

**18 nov, tarde: pantallas con ilustraciones propias** (decisión de Jenny). Las fotos reales no van en las pantallas: rompían la unidad con el resto de la página. Las reemplazan 10 ilustraciones de un solo estilo, líneas turquesa y azul sobre marino, sin texto, generadas con `herramientas/generar_pantallas.py` en `diseno/hero/pantallas/`:
- cuidado de heridas;
- apósitos y productos;
- Cumbre internacional;
- charlas y educación;
- investigación;
- tecnología e IA;
- atención a domicilio;
- gestión;
- formación;
- salud.

Las copias de fotos que se habían traído pasaron a `_borrar/`, que está excluida en `.gitignore`; Jenny la borra a mano. Probado en Chrome a 1440 y 390 px, sin errores.

**18 nov, tarde: la maqueta pasa al repositorio** (pedido de Jenny: ver cómo va quedando de verdad). La maqueta está en `diseno/maqueta/index.html` y se abre en el navegador directo desde la carpeta.
- Jenny eligió la opción 3 de las imágenes de Canva, con las pantallas girando. Por eso el hero tiene:
  - de fondo, una foto realista de la persona de espaldas, sin pantallas (`diseno/hero/fondo-persona.png`, 1680×944, descargada de Canva por Jenny);
  - encima, dos anillos de pantallas en 3D con las nueve áreas, que giran;
  - un recorte de la persona (`diseno/hero/persona-recorte.png`), para que las pantallas de atrás pasen detrás de ella.
- Si falta la foto, la maqueta usa un fondo de respaldo.
- Recorte hecho con rembg (modelo isnet-general-use): `persona-recorte.png`, 206 KB, mismo tamaño que el fondo. Probado en Chrome a 1440 px y a 390 px con la foto real y sin errores: las pantallas pasan por detrás y por delante de la persona.
- El lienzo de diseño queda descartado: se trabaja en el repositorio.

**18 nov, tarde: propuesta de diseño de la homepage (reemplazada por la maqueta del repositorio).** Es un lienzo de diseño (https://claude.ai/artifact/PHntwTBAc38tKZ7TC4nMTh) con la versión de escritorio y la de teléfono. Incluye el hero con dos anillos de pantallas que giran en 3D, la silueta y el botón de pausa, y las cinco secciones con la alternancia propuesta en la D-11. Usa el logo aprobado; los datos que faltan van entre corchetes. Es solo una maqueta: no es código del sitio. Además quedaron decididas la D-06 y la D-07: GesPro e IRIS se presentan en ethicalshields.ai, y el Vademécum de Péptidos se muestra solo en "Descubre nuestra innovación".

**18 nov, tarde: repositorio en GitHub.** Publicado como privado en https://github.com/cuidamostuheridainfo/ethicalshieldsgroup-web, rama `main` (D-08). El primer commit (`b6bba62`) incluye la documentación, el logo y el generador. Se verificó que sin sesión GitHub responde 404, es decir, que el repositorio es privado.

**18 nov, tarde: logo aprobado (propuesta B).** Se generaron:
- las versiones horizontal y vertical, cada una en claro, oscuro, monocromático marino y monocromático blanco;
- el símbolo solo;
- el favicon (SVG y PNG de 32, 180 y 512).

Todo está en `diseno/logo/` (ver `LEEME.md` y `hoja-logo-aprobado.png`). La propuesta A quedó archivada en `propuestas-18nov/`.

**18 nov, tarde: propuesta del logo.** Se redibujó en vector el símbolo "Evolución de origen", tomando como referencia la imagen del logo que aprobó Jenny. Con él se armaron dos composiciones con el nombre nuevo, A y B, cada una en versión clara y oscura, más el símbolo solo. Están en `diseno/logo/`: ver `LEEME.md` y `hoja-comparacion.png`. El generador está en `herramientas/generar_logo.py`. Falta que Jenny confirme que el símbolo es fiel y elija A o B.

**18 nov, tarde: D-01 decidida.** El nombre visible es **Ethical Shields Group**, por el dominio comprado. El logo cambia su composición a ETHICAL SHIELDS GROUP / Salud · Tecnología · Innovación, y el símbolo se mantiene. Se actualizaron DECISIONES-VIGENTES, PENDIENTES, CONTENIDOS y ESTRUCTURA.

**Etapa actual: A, análisis y arquitectura, entregada y en espera de las decisiones de Jenny.** No hay código, no hay cuentas ni servicios creados y no se tocó ningún DNS.

## 18 nov 2026: inicio del proyecto

- **Brief recibido:** la página corporativa de la matriz del grupo, guardado en `docs/BRIEF.md`.
- **Repositorio local creado** (sin código): `Documents/GitHub/ethicalshieldsgroup-web`, con:
  - `CLAUDE.md` y su ritual de inicio;
  - `README.md` y `.gitignore`;
  - `docs/`: ESTADO, PENDIENTES, DECISIONES-VIGENTES, CONTENIDOS, ESTRUCTURA, PRUEBAS y BRIEF.
- **Análisis de la Etapa A**, en `docs/ESTRUCTURA.md`:
  - alcance;
  - arquitectura (Astro estático, recomendado frente a React + Vite);
  - componentes y hero (CSS 3D);
  - dependencias y licencias;
  - formulario sin base de datos;
  - SEO y seguridad;
  - 11 riesgos;
  - estructura del repositorio;
  - plan por etapas con criterios verificables.
- **Fuentes revisadas, solo para leer y sin modificar nada:**
  - documentación y maqueta del ecosistema del repositorio `cumbre-web`, para seguir el mismo método y conocer las decisiones del grupo;
  - carpeta "Prueba de logos para Grupo": solo hay imágenes rasterizadas generadas con IA y no existe un vector del logo.
- **No se pudo verificar:** la plantilla de referencia ni las webs de las empresas, porque no están en la lista de acceso de este entorno.
- **Siguiente paso:** respuestas a D-02 – D-11 y el símbolo del logo en vector (P-01) y autorización de la Etapa B (ver `PENDIENTES.md`).
