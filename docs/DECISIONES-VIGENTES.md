# Decisiones vigentes

## 11 dic 2026: sin datos legales en el sitio (Jenny)

- El sitio no lleva razón social, RIF ni domicilio, ni en el pie, ni en la política de privacidad, ni en los datos estructurados. El pie dice «© [año] Ethical Shields Group. Todos los derechos reservados.». P-06 queda cerrado.

## 11 dic 2026: política de privacidad (Jenny)

- Se usa el texto aprobado por el abogado (el de la Cumbre y las charlas), con «Ethical Shields Group» como entidad. No se edita sin aprobación.
- Única excepción: el apartado «Cookies» dice que el sitio no usa cookies de estadística, publicidad ni seguimiento, porque no tiene analítica (D-10).

## 11 dic 2026: azul para textos sobre fondo claro (Jenny)

- Los textos en el azul de acento sobre fondo claro pasan de `#0E8FCB` a **`#0A76A8`** (token `--azul-texto`), porque `#0E8FCB` no cumple el contraste WCAG AA en tamaños pequeños. Se aplica a las etiquetas de sección, los enlaces sobre fondo claro (el de privacidad del formulario y el de la 404, entre otros), el aviso de estado del formulario y el botón «Sí, corregir». Estos dos últimos tenían el mismo problema y solo aparecen al usar el formulario.
- **No cambian:** el logo, los bordes de los campos, la casilla, los detalles decorativos ni los colores de las secciones oscuras. `--azul` sigue siendo `#0E8FCB`.

## 9 dic 2026: Etapa D autorizada; envío del formulario con Cloudflare (Jenny)

- **Etapa D autorizada** (9 dic, después de cerrar la Etapa B). Se trabaja y se prueba en el entorno protegido de Cloudflare.
- **D-05, proveedor de envío: Cloudflare Email Service** (opción 1 elegida por Jenny; se descartó Resend). El formulario envía solo a `info@ethicalshieldsgroup.com`, registrado como destinatario verificado en Cloudflare. En el plan gratuito, Email Service solo envía a destinatarios verificados, que es justo este caso. Sin otro proveedor ni otra cuenta, y los datos no pasan por un tercero.
- **Consecuencia: el DNS de `ethicalshieldsgroup.com` pasa a Cloudflare en la Etapa D**, antes de la publicación. Email Service lo exige, y la Etapa E también lo exigía: un dominio propio en Workers necesita una zona activa en Cloudflare. El dominio sigue registrado en GoDaddy; solo cambian los servidores de nombres.
  - El cambio necesita la **autorización específica de Jenny** y un procedimiento escrito antes, con el inventario completo de los registros actuales, para que el correo de Microsoft 365 no se interrumpa.
  - Mover el DNS no publica el sitio: la web sigue en el entorno protegido hasta la Etapa E.
- **Por confirmar con una prueba real antes de construir el formulario:** qué remitente admite Email Service y que el envío llegue a la bandeja del buzón. El envío de Email Service está en beta.
- **Remitente (9 dic, tarde):** el envío se dio de alta en el subdominio `formulario.ethicalshieldsgroup.com`, no en el dominio principal, para no reemplazar el DMARC de Microsoft 365 y para separar la reputación del formulario de la de `info@`. Remitente: `formulario@formulario.ethicalshieldsgroup.com`.
- **La función del formulario** se escribe como script del Worker, no como función de Pages (decisión del 9 dic de usar Workers). `functions/api/` se traslada en ese momento.

## 9 dic 2026: Cloudflare Workers en lugar de Pages, y cuenta de Cloudflare (Jenny)

- **Hosting:** el sitio se publica en **Cloudflare Workers con recursos estáticos** (plan Workers Free), no en Cloudflare Pages. Reemplaza "Cloudflare Pages Free" (17 y 18 nov). Motivo nuevo:
  - la guía oficial de Cloudflare recomienda Workers para los proyectos nuevos; Pages sigue funcionando, pero las mejoras se concentran en Workers;
  - en Workers, Access protege el Worker completo con una sola política: la dirección `workers.dev`, las vistas previas y, más adelante, el dominio. En Pages, proteger la dirección principal `*.pages.dev` exigía un procedimiento manual.
- **Cuenta (opción elegida por Jenny):** la cuenta de Cloudflare donde ya está la zona `cumbrechp.org` (Workers Free activo) se usa como cuenta del grupo. Reglas:
  - Access se activa solo en el Worker `ethicalshieldsgroup-web`. La opción de proteger todos los Workers de la cuenta afecta a la Cumbre y necesita una autorización aparte;
  - el nombre del equipo de Zero Trust es del grupo, porque se comparte en toda la cuenta;
  - cambiar el nombre de la cuenta a «Ethical Shields Group» es opcional y lo hace Jenny.
- **D-09, ajustada (Jenny, 9 dic):**
  - por ahora solo entra Jenny (`ethicalshields@gmail.com`); el comité ya aprobó el diseño y no necesita acceso;
  - la política es «Cloudflare account»: solo entran los miembros de la cuenta de Cloudflare, con su inicio de sesión de Cloudflare. Reemplaza, por ahora, el código por correo. Si más adelante debe entrar alguien que no es miembro de la cuenta, se agrega en Zero Trust una política por correo exacto con código (nunca «Email domain», que dejaría entrar a cualquier correo de ese dominio);
  - alcance «All traffic»: dirección principal y vistas previas; sesión de 24 horas.
- **Sin cambios:** el plan gratuito, `noindex` en el entorno de prueba y las demás reglas de publicación.

## 7 dic 2026: decisiones para iniciar la Etapa B (Jenny)

- **D-05, formulario.** Aprobado el 4 dic: el mecanismo (función de Cloudflare que vuelve a validar, comprueba Turnstile, limita la frecuencia y envía al buzón sin guardar datos), el destino `info@ethicalshieldsgroup.com`, las claves como secretos de Cloudflare y el modo simulado durante la construcción, con WhatsApp como canal activo. **Queda para la Etapa D:** el proveedor de envío y la dirección remitente. Los registros SPF y DKIM del proveedor en el DNS de GoDaddy necesitan una autorización específica aparte. Los textos de los estados del formulario son los de la maqueta del 3 dic (ver CONTENIDOS).
- **D-09, entorno de prueba.** Se protegerá con Cloudflare Access: solo entran los correos autorizados, con un código que les llega por correo. Antes de configurarlo se verifican las condiciones vigentes del plan y los requisitos de la cuenta. **Pendiente de confirmar:** la cuenta de Cloudflare del grupo y la lista de correos autorizados.
- **D-10, analítica.** El sitio se lanza sin analítica. Se decide más adelante; la opción prevista es Cloudflare Web Analytics, que no usa cookies.
- **D-11, alternancia.** Queda confirmada la secuencia que ya aplica la maqueta: hero oscuro → Quiénes somos claro → Ecosistema oscuro → Innovación claro (gris) → Contacto oscuro → pie claro.
- **Etapa B, parte local.** Autorizada: preparar Astro y la estructura del proyecto, con la maqueta como referencia. No incluye crear cuentas, configurar Cloudflare, publicar, cambiar la visibilidad del repositorio ni hacer commits o push. GoDaddy, el DNS, el dominio y el correo no se tocan sin una autorización específica.

## 4 dic 2026: correo del grupo (Jenny)

- El correo institucional es `info@ethicalshieldsgroup.com`, en Microsoft 365 contratado en GoDaddy, en un espacio propio del grupo, separado del de Ethical Shields AI («Do not share»). Así la matriz no depende de una de sus empresas, y ese espacio puede ser más adelante el centro de los servicios compartidos del grupo.
- Es el buzón de destino del formulario (P-08).
- **Formulario (D-05, Jenny, 4 dic):** aprobado el mecanismo; el proveedor y el remitente quedan para la Etapa D. Ver la entrada del 7 dic.

## 4 dic 2026: el repositorio vuelve a ser privado (Jenny)

- **Estado al 7 dic:** el repositorio sigue público (verificado en la información pública de GitHub, `"private": false`). Jenny pidió no cambiar la visibilidad todavía.

- La revisión de seguridad encontró que la documentación interna es pública en GitHub y en GitHub Pages (ver PRUEBAS, 4 dic). Jenny decidió dejar el repositorio abierto hasta el final de la tarde del 4 dic, para recibir las observaciones finales del comité, y después volverlo privado. Al hacerlo, se reemplaza la decisión "repositorio público con GitHub Pages" del 18 nov.
- Para revisiones posteriores, el comité usará el entorno de prueba de Cloudflare con acceso protegido, en la Etapa B (D-09).

## 3 dic 2026: seis cambios de animación (Jenny)

- Aprobados por Jenny y descritos en ESTADO (3 dic): profundidad del hero con cúpula quieta al final y «Repetir animación», llegada con desaceleración, desplazamiento de 360 ms a Nuestras empresas, entrada de 280 ms al bajar, menú del teléfono animado y estados simulados del formulario.
- Se descartaron dos propuestas: cambiar la interacción de las tarjetas de empresa y cambiar los enlaces de privacidad. Ambos se mantienen como estaban.
- Producción: la confirmación del formulario y la limpieza de los campos dependerán de una respuesta exitosa del servidor, cuando el formulario se conecte (D-05).

## 23 nov 2026: efecto 3D del ecosistema (Jenny)

- Las tarjetas del ecosistema se inclinan con el puntero. Los botones tienen una línea de luz nítida que recorre su borde al pasar el mouse, sin sombra ni difuminado. Es sutil (sin neones agresivos, según el brief) y respeta el movimiento reducido.

## 23 nov 2026: sección Innovación (Jenny)

- La sección presenta la visión de longevidad ("Más años de vida. Más vida en esos años.") en lugar del Vademécum de Investigación en Péptidos. Reemplaza en lo visible lo decidido en D-07. El botón sigue llevando a la web de péptidos (Jenny, 23 nov). Esa web pasará a alojarse en Ethical Shields Group; el enlace se actualiza cuando exista la dirección nueva.

## 23 nov 2026: textos y botones del ecosistema (Jenny)

- Cada tarjeta tiene su propio botón ("Conoce nuestras soluciones", "Explora nuestros servicios", "Descubre la próxima Cumbre", "Explora lo que desarrollamos"), en lugar de "Visitar sitio web". Las descripciones son las de CONTENIDOS (23 nov, tarde).

## 23 nov 2026: formulario de contacto (Jenny)

- Formulario blanco sobre el fondo azul oscuro de la sección, letras negras y bordes de los campos en azul.

## 23 nov 2026: Conoce nuestro ecosistema (Jenny)

- Las tarjetas muestran el logo oficial de cada empresa en lugar del título visible. El nombre queda oculto para lectores de pantalla y buscadores.
- Orden igual que en el hero: Medical Shields, Cuidamos tu Herida, Cumbre CHP y Ethical Shields AI.
- La Cumbre CHP usa el logo de la II Cumbre.
- Descripciones de CONTENIDOS del 23 nov; reemplazan las del brief.
- Excepción autorizada por Jenny: se leyó `cumbre-web` solo para copiar logos.

## 23 nov 2026: tarjetas del hero (Jenny)

- **Diseño:** imagen arriba con corte limpio y texto abajo, centrado, sobre fondo casi blanco (#fbfcfe), con nombre azul marino y puntos de color oscurecidos. Las cuatro tarjetas tienen el mismo tamaño. Reemplaza el texto sobre la imagen con degradado oscuro.
- **Posiciones y orden de bajada:** Medical Shields arriba a la izquierda, Cuidamos tu Herida arriba a la derecha, Cumbre CHP abajo a la izquierda y Ethical Shields AI abajo a la derecha. Reemplaza el orden CTH, Cumbre, Medical Shields, AI.
- **Textos:** los de CONTENIDOS del 23 nov. Medical Shields se presenta como representante exclusivo en Venezuela de laboratorios internacionales y marcas (confirmado por Jenny). CTH, como atención médica especializada.
- **Imagen de Medical Shields:** solo el fondo de la ilustración original, sin la pareja del primer plano.
- **Alto del hero:** el de la pantalla (mínimo 620 px), con las tarjetas siempre debajo del botón principal. Reemplaza el mínimo de 900 px.
- **WhatsApp:** en el teléfono aparece al salir del hero.


## 18 nov 2026: órbita única y ordenada — REEMPLAZADA

*Reemplazada por el hero «mar de soluciones» (18 nov, noche) y las tarjetas del 23 nov. Se conserva como historial.*

Jenny solicita una vuelta ordenada alrededor del hombre. Se adopta una sola elipse con 16 ángulos equidistantes, velocidad común y un solo sentido; se reemplazan las dos bandas contrapuestas y los movimientos independientes. Sin líneas de conexión. Se conservan las 16 escenas y los nombres.


## 18 nov 2026: todas las pantallas en órbita — REEMPLAZADA

*Reemplazada por el hero «mar de soluciones» (18 nov, noche) y las tarjetas del 23 nov. Se conserva como historial.*

Jenny pidió eliminar las cuatro ventanas grandes fijas e integrar sus imágenes y nombres en las que giran. Se conserva un total de 16 pantallas compactas en movimiento, con los mismos contenidos y estados de apertura/desarrollo. Esta decisión reemplaza la distribución de cuatro protagonistas fijas y doce satélites.


## Hero narrativo autorizado por Jenny (18 nov 2026) — REEMPLAZADA

*Reemplazada por el hero «mar de soluciones» (18 nov, noche) y las tarjetas del 23 nov. Se conserva como historial.*

- Se reemplaza la representación genérica por 16 escenas: cuatro protagonistas y doce de actividades concretas, con conexiones y movimiento interno. La persona y el mensaje se conservan.
- CTH: atención especializada y a domicilio; apertura B2B para seguros, empresas y organizaciones; organizadora de la Cumbre y participante en adiestramientos para farmaceutas.
- Cumbre: encuentro multidisciplinario para profesionales de la medicina; próxima edición enfocada en medicina en desastres y avances tecnológicos en longevidad. Sin fecha inventada.
- Medical Shields: crecimiento con nuevas alianzas internacionales para cuidado de la piel e innovación farmacéutica; sin atribuir fabricación ni resultados propios.
- Ethical Shields AI: aplicaciones completas en desarrollo para procesos desde antes de captar clientes hasta cobranza, pagos y bancos. IRIS: gestión de pacientes y consultorios con IA, en desarrollo; sin atribuir decisiones clínicas automatizadas.
- El pedido actual autoriza representar IRIS dentro del hero como desarrollo; esto reemplaza para esta escena la exclusión anterior de IRIS. No altera la sección Innovación ni autoriza oferta comercial.
- Se permiten las nuevas ilustraciones conceptuales originales y rótulos de empresa/actividad en las ventanas, para reconocerlas; reemplaza en este hero la restricción anterior a dibujos lineales sin texto. No son registros reales de equipos, pacientes, eventos o alianzas.


## Ajuste autorizado del hero local (18 nov 2026) — REEMPLAZADA

*Reemplazada por el hero «mar de soluciones» (18 nov, noche) y las tarjetas del 23 nov. Se conserva como historial.*

- Jenny aprobó mayor profundidad, escenas más creativas y corrección de reversos vacíos, conservando persona y mensaje aprobado.
- Solicitó más de diez pantallas: se implementan 16, con tres distancias y dos caras ilustradas. Se mantienen las 16 en móvil, con dimensiones y órbitas adaptadas.
- Se conserva el estilo de ilustración propia, sin fotos reales ni texto dentro de las pantallas.
- Reemplaza en esta maqueta el reverso de vidrio vacío anterior. Sin autorización para publicar ni intervenir otros proyectos.


Lo que está aquí ya se decidió. No se reabre salvo que Jenny lo pida o aparezca un motivo nuevo. En ese caso se tacha la línea, se anota la fecha y se escribe la decisión que la reemplaza.

## Identidad (brief del 18 nov 2026 y decisiones del grupo)

- **Matriz:** Ethical Shields Group es la empresa matriz de cuatro empresas: Medical Shields, Cuidamos tu Herida (CTH), Ethical Shields AI y Cumbre CHP. Ethical Shields AI es una empresa integrante, no la matriz, y `ethicalshields.ai` no representa al grupo.
- **Nombre visible (D-01, decidido por Jenny el 18 nov):** **Ethical Shields Group**, en línea con el dominio `ethicalshieldsgroup.com`. Se usa en el logo, los títulos, el SEO, los datos estructurados, el WhatsApp y todos los textos. Reemplaza a "Grupo Ethical Shields" en este proyecto. Los otros proyectos (Cumbre, CTH, MS, Ethical Shields AI) actualizan el nombre por separado; este repositorio no los toca.
- **Descriptor:** Salud · Tecnología · Innovación.
- **Dominio:** `ethicalshieldsgroup.com`, comprado en GoDaddy el 18 nov 2026. Sigue registrado en GoDaddy. No se cambian sus DNS sin autorización expresa.
- **Proyección:** internacional.
- **Logo:** símbolo **"Evolución de origen"** (propuesta 4, elegida por el comité el 16 nov). Son dos piezas entrelazadas en azul marino y turquesa que forman un cuadrado, a partir de la cruz de Medical Shields. El símbolo no se crea ni se sustituye sin autorización. Solo se actualiza su composición, que queda así: ETHICAL SHIELDS GROUP / Salud · Tecnología · Innovación. Ya no dice "Grupo Medical Shields" ni "Grupo Ethical Shields".
- **Logo aprobado (18 nov, Jenny): propuesta B.**
  - Símbolo "Evolución de origen", redibujado en vector.
  - ETHICAL SHIELDS GROUP en mayúsculas, con GROUP en peso medio y color de acento.
  - Raya de acento debajo de ETHICAL.
  - Descriptor: Salud · Tecnología · Innovación.
  - Tipografía Plus Jakarta Sans, con el texto convertido a trazos.
  - Archivos y reglas de uso en `diseno/logo/LEEME.md`. Los cambios se hacen en `herramientas/generar_logo.py`.
  - Descartada: la propuesta A ("Ethical Shields Group" en una línea), archivada en `diseno/logo/propuestas-18nov/`.
- **Colores:** azul marino, turquesa, blanco y gris muy claro. Los valores exactos se sacan del logo original (P-02).
- **Datos legales:** el nombre visible es comercial. La denominación jurídica se verifica antes de publicar información legal.

## Propósito y alcance (brief, secciones 2, 3 y 6)

- **Es la puerta de entrada al ecosistema, no un catálogo.** No se duplican los catálogos, servicios, formularios ni la información comercial de las empresas.
- **Mensaje rector:** "Cuatro empresas especializadas. Una visión compartida."
- **Una homepage con navegación por secciones:** Hero, Quiénes somos, Nuestro ecosistema, Innovación aplicada y Contacto. Sin páginas internas extensas por empresa. Sin una sección de historia independiente: la trayectoria va breve dentro de Quiénes somos.
- **Tarjetas de empresa:**
  - cuatro, con igual jerarquía visual;
  - ~~cada una con logo oficial, nombre, descripción breve y el botón "Visitar sitio web";~~ Reemplazado el 23 nov: logo oficial (el nombre queda oculto para lectores de pantalla), descripción y un botón propio por empresa.
  - son el elemento principal de navegación.
- **Mensajes aprobados:** son los del brief, copiados en `CONTENIDOS.md`. No se sustituyen sin autorización.
- **Innovación (D-06 y D-07, Jenny, 18 nov):**
  - GesPro e IRIS **no se muestran en la sección Innovación**: se presentan dentro de la web de Ethical Shields AI, a la que se llega desde su tarjeta. ~~No se muestran en la página del grupo~~ (19 nov: en el hero actual tampoco aparece; solo están las cuatro empresas).
  - ~~La sección muestra el título, los dos textos aprobados y una sola iniciativa: el Vademécum de Investigación en Péptidos, con el botón "Descubre nuestra innovación", que lleva a peptidos.medical-shields.com.~~ Reemplazado el 23 nov: la sección presenta la visión de longevidad, y el botón «Conoce nuestra visión de innovación» lleva a la web de péptidos.
- **Innovación, reglas generales:** solo iniciativas verificadas. GesPro e IRIS pertenecen a Ethical Shields AI. El Vademécum de Investigación en Péptidos es una iniciativa de Medical Shields, no una empresa. No se presentan compuestos de investigación como tratamientos aprobados.
- **WhatsApp flotante:**
  - número de Medical Shields, +58 412-2853958;
  - enlace `https://wa.me/584122853958`;
  - mensaje precargado: "Hola, estoy visitando la página de Ethical Shields Group y quisiera recibir más información";
  - sin chatbot ni automatizaciones.
- **Idiomas:** la web queda preparada para español e inglés, pero solo se publica el español. Sin traducción automática.

## Dirección visual (brief, secciones 4 y 5)

- **Opción C aprobada:** alternancia equilibrada de secciones claras y oscuras. Secuencia confirmada el 7 dic (D-11): hero oscuro → Quiénes somos claro → Ecosistema oscuro → Innovación claro (gris) → Contacto oscuro → pie claro.
- **Hero:**
  - azul marino oscuro con iluminación turquesa y tipografía blanca;
  - concepto: una persona contempla un universo de pantallas pequeñas que giran despacio;
  - ~~las pantallas representan las nueve áreas del ecosistema, no solo IA;~~ Reemplazado por el hero «mar de soluciones»: pantallas genéricas del mercado y las cuatro empresas;
  - debe transmitir orden y no caos;
  - incluye una versión estática para movimiento reducido.
- ~~**Textos de las tarjetas del hero (19 nov, Jenny):** Ethical Shields AI se describe como "Inteligencia artificial para empresas", sin la etiqueta "En desarrollo".~~ Reemplazado el 23 nov: ver CONTENIDOS.
- **Hero "mar de soluciones" (18 nov, noche, Jenny; reemplaza la órbita de ventanas):** arriba, una cúpula de pantallas genéricas del mercado, todas distintas. La persona "elige" y bajan las cuatro empresas del grupo, que quedan dos a cada lado de ella. Mensaje: en un mar de opciones, la solución está en el grupo.
- ~~Órbita del hero~~ (reemplazada el mismo día): una sola órbita, separación y velocidad iguales para todas las ventanas, sin amontonamientos. Son 8 ventanas en PC y tableta y 6 en teléfono, alternadas por empresa. Cada ventana lleva empresa, título corto y estado.
- **Hero (18 nov, Jenny), en parte reemplazado:**
  - fondo con la foto realista de la persona de espaldas (opción 3 de Canva, sin pantallas);
  - ~~encima, pantallas que giran en 3D alrededor de la persona;~~ Reemplazado por la cúpula de pantallas y la llegada de las cuatro empresas;
  - ~~las pantallas llevan **ilustraciones propias de un solo estilo, sin fotos reales y sin texto**.~~ Reemplazado: la cúpula usa pantallas genéricas sin texto, y las tarjetas de las empresas llevan nombre y una línea.
- **Se evita:** saturación, exceso de efectos, neones agresivos y estética de videojuego.
- **Referencia (Aperture, de Scrolltide):** solo conceptual. No se copian su código, su diseño exacto, sus imágenes ni sus animaciones.

## Tecnología y organización

- **Proyecto independiente:** repositorio y configuración propios. No se tocan los repositorios, sitios, configuraciones ni bases de datos de la Cumbre, CTH, Medical Shields, Ethical Shields AI, GesPro ni IRIS.
- **Hosting:** ~~Cloudflare Pages Free, en la cuenta corporativa del grupo, con un proyecto propio. Decisión del grupo del 17 y 18 nov.~~ Reemplazado el 9 dic: Cloudflare Workers con recursos estáticos (Workers Free), en la cuenta de Cloudflare elegida por Jenny, con un Worker propio (ver la entrada del 9 dic).
- **Stack (D-02, Jenny, 4 dic):** Astro en modo estático, con TypeScript y CSS propio. Los estilos y la animación de la maqueta se trasladan casi tal cual. Antes de escribir código, en la Etapa B, se revisan las fallas de seguridad publicadas de la versión exacta que se instale. Las dependencias se mantienen al mínimo, con `package-lock.json` y `npm audit` antes de publicar.
- **Sin CMS, backend, Supabase, bases de datos ni servicios externos** sin una justificación concreta y la aprobación de Jenny.
- **SEO técnico desde el inicio.** El entorno de prueba no se indexa.
- **Publicación:** primero un entorno de prueba protegido. La producción y el dominio requieren aprobación expresa.
- **Repositorio público con GitHub Pages (18 nov, noche, Jenny; reemplaza "privado"):** el comité revisa la maqueta con un enlace de GitHub Pages que se actualiza con cada commit, igual que en cumbre-web. Enlace: https://cuidamostuheridainfo.github.io/ethicalshieldsgroup-web/ (la raíz lleva a `diseno/maqueta/`). Las páginas llevan `noindex`. En el repositorio no van claves ni datos sensibles. Antes: `ethicalshieldsgroup-web`, ~~privado~~, en la cuenta de GitHub **cuidamostuheridainfo** (la misma de la Cumbre), rama `main`. Dirección: https://github.com/cuidamostuheridainfo/ethicalshieldsgroup-web. Carpeta local: `C:\Users\Jenny Lopez\Documents\GitHub\ethicalshieldsgroup-web`.
- **Commits:** los hace Jenny con GitHub Desktop.
- **Etapas:** A → B → C → D → E. Cada una necesita autorización.

## Propuestas de la Etapa A, en espera de aprobación

Pasan a la sección de decisiones cuando Jenny las apruebe (ver `PENDIENTES.md`):

- ~~Astro estático con TypeScript y CSS propio (D-02).~~ Aprobada el 4 dic: ver «Tecnología y organización».
- ~~Hero con CSS 3D y una imagen fija como primer contenido (D-03), y figura en ilustración vectorial original (D-04).~~ Reemplazadas el 18 nov: ver «Decisiones reemplazadas».
- ~~Formulario: función de Cloudflare + Turnstile + proveedor de correo, sin guardar datos; modo simulado hasta tener destino (D-05).~~ Aprobada el 4 dic.
- ~~Cloudflare Access en el entorno de prueba (D-09).~~ Aprobada el 7 dic.
- ~~Sin analítica en la primera versión (D-10).~~ Aprobada el 7 dic.

## Decisiones reemplazadas

| Decisión anterior | Reemplazada por | Fecha |
| --- | --- | --- |
| D-03: hero con CSS 3D y una imagen fija | Animación propia en JavaScript y CSS, sin librerías ni video | 18 nov |
| D-04: figura en ilustración vectorial original | Foto realista generada en Canva (opción 3, sin pantallas), con el recorte de la persona | 18 nov |
| Pantallas en órbita alrededor de la persona (16 escenas, luego 8 ventanas) | Hero «mar de soluciones»: cúpula de pantallas genéricas y llegada de las cuatro empresas | 18 nov, noche |
| Botón "Visitar sitio web" en las tarjetas del ecosistema | Un botón propio por empresa | 23 nov |
| D-07: Innovación con el Vademécum de Péptidos como única iniciativa | Visión de longevidad; el botón sigue llevando a la web de péptidos | 23 nov |
| Mensajes de éxito y error del formulario (propuesta de la Etapa A) | Textos de la maqueta del 3 dic | 7 dic |
| Hosting en Cloudflare Pages Free | Cloudflare Workers con recursos estáticos (Workers Free) | 9 dic |
