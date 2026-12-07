# Pendientes

Última actualización: 7 de diciembre de 2026 (tarde).

## Siguiente paso, en este orden

- **Etapa B, parte local:** hecha y en el commit `2d10345` (7 dic).
- **Etapa C, en local: hecha el 7 dic, sin commit** (ver ESTADO y PRUEBAS). Jenny la revisó en Windows (15 de 15 pruebas, igual a la maqueta). Falta el commit y la revisión en el iPhone. Para confirmar:
  - el mensaje de WhatsApp, con o sin punto final;
  - el título de la pestaña y la descripción (propuesta SEO);
  - los motivos de contacto (P-07). Para continuar en Cloudflare hacen falta: la cuenta de Cloudflare del grupo (confirmar si existe y con qué correo se administra), la lista de correos autorizados para Access y la autorización específica de Jenny.
- **Repositorio:** sigue público al 7 dic. Jenny decide cuándo volverlo privado; no se cambia sin su indicación.
- **Correo del grupo (4 dic):** el buzón ya funciona. Queda que gane reputación: los primeros correos que envía caen en spam en Gmail, aunque la autenticación da PASS. Cuando el dominio pase a Cloudflare, hay que copiar todos los registros de correo (MX, SPF, DMARC, DKIM, autodescubrimiento y verificación de Microsoft).
- **Tarjeta de pago de GoDaddy (4 dic):** el acceso de delegada de Jenny no permite cambiar los métodos de pago de la cuenta de Daniel. Lo hace Daniel desde su sesión, o se confirma con el soporte de GoDaddy si existe un nivel de delegada con pagos. Renovación más próxima: `cumbrechp.org`, el 6 feb 2027.
- **Hoy, 4 dic, al final de la tarde: volver privado el repositorio** (decisión de Jenny, ver DECISIONES-VIGENTES). Lo hace Jenny en GitHub: Settings → General → Danger Zone → Change visibility. En el plan gratuito, GitHub Pages se apaga y el enlace del comité deja de funcionar: antes, recoger las observaciones finales del comité. Desde ese momento, la maqueta se revisa abriéndola desde la carpeta. Opcional: en GitHub Desktop, usar el correo privado de GitHub para los próximos commits.
0. ~~Commit del aviso de errores en el correo~~ **Hecho el 4 dic** (`f39672b`) y probado por Jenny en su iPhone.
1. **Respuesta del comité** sobre la maqueta con los cambios del 23 nov: la portada ("mar de soluciones"), las tarjetas, los textos nuevos de todas las secciones y el orden. Enlace: https://cuidamostuheridainfo.github.io/ethicalshieldsgroup-web/ (GitHub Pages; se actualiza con cada push). El mensaje para el comité está en el chat del 18 nov.
2. ~~Prueba en el iPhone de Jenny~~ **Hecha el 4 dic:** todo se ve bien. Lo único que encontró fue el correo con ".con", ya resuelto con el aviso (paso 0).
3. **Opcional: imagen nueva de Medical Shields.** El recorte actual (406×254) se ve bien en PC, pero puede verse algo menos nítido en pantallas de alta densidad. Si se quiere una imagen nueva sin personas en primer plano, Jenny la genera en Canva o ChatGPT (Claude prepara el texto para pedirla) o autoriza el uso de Canva desde Claude.
4. **Fecha de inicio para la trayectoria:** Jenny confirma que la actividad de importación empezó en 2019 (base de "hace más de seis años" en Quiénes somos). Si es otra, se ajusta el texto.
5. **Versión plana del logo de Ethical Shields AI** (sin sombras, o en blanco), para usarlo sobre fondos oscuros, como el pie. El archivo actual solo funciona sobre fondo blanco.
6. **Dirección final de la web de péptidos** (decidido el 23 nov: el botón "Conoce nuestra visión de innovación" lleva a la web de péptidos, que pasará a alojarse en Ethical Shields Group). Falta definir si será un subdominio (por ejemplo, peptidos.ethicalshieldsgroup.com) o una ruta dentro de este sitio (ethicalshieldsgroup.com/peptidos). Mientras tanto, el enlace sigue en peptidos.medical-shields.com. La migración de esa web es otro proyecto: aquí solo se actualiza el enlace.
7. ~~Jenny responde las decisiones D-09 a D-11 y autoriza la Etapa B.~~ **Hecho el 7 dic:** D-09, D-10 y D-11 decididas; la parte local de la Etapa B está autorizada.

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
| D-05 | **Mecanismo aprobado el 4 dic:** función de Cloudflare + Turnstile, sin guardar datos, destino `info@ethicalshieldsgroup.com`, modo simulado durante la construcción y WhatsApp como canal activo. Textos de los estados: los de la maqueta del 3 dic (7 dic). **Pendiente para la Etapa D:** proveedor de envío y remitente; sus registros en GoDaddy necesitan autorización específica. | Se comparan proveedores en la Etapa D | Decidir en la Etapa D, con la política de privacidad lista (P-06, P-09). |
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
| P-07 | Lista de motivos de contacto. Propuesta para aprobar: Información general · Alianzas estratégicas · Prensa y medios · Proveedores · Otro. | Jenny | Formulario |
| ~~P-08~~ | **Hecho el 4 dic:** `info@ethicalshieldsgroup.com` (Microsoft 365 de GoDaddy, con SPF, DKIM y DMARC). Ver ESTADO. | | |
| P-09 | Responsable del tratamiento de datos y plazo de conservación de los correos recibidos, para la política de privacidad. | Jenny | Política de privacidad |
| P-10 | Imagen para redes (1200×630). El favicon ya está hecho (18 nov). | Claude, en la Etapa C | SEO final |
| P-11 | **Ya no aplica (23 nov):** la sección Innovación no describe el Vademécum de Péptidos. | | |

## Verificaciones que no pude hacer en esta sesión

- **No pude abrir** la plantilla de referencia (scrolltide.co) ni las webs de las empresas: no están en la lista de acceso de este entorno. Se verifican en la Etapa D, o puedes enviarme capturas de lo que te interese de la referencia.
- **Medical Shields:** en la cuenta de GoDaddy de Daniel aparece `medicalshields.com`, mientras que el correo y el Vademécum usan `medical-shields.com`. Hay que confirmar cuál es la web pública.
