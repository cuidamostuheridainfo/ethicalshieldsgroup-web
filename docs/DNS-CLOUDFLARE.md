# Cambio del DNS de ethicalshieldsgroup.com a Cloudflare

Procedimiento de la Etapa D (bloques 1 y 2 de PENDIENTES). Escrito el 9 dic 2026, **antes** de tocar nada. Cada paso en GoDaddy o en Cloudflare necesita la autorización específica de Jenny.

## Por qué

- Cloudflare Email Service, el proveedor del formulario (D-05), exige que el DNS del dominio esté en Cloudflare.
- La Etapa E también lo exige: un dominio propio en Workers necesita una zona activa en Cloudflare.

## Qué cambia y qué no

- **Cambia:** los servidores de nombres del dominio, que pasan de GoDaddy (`ns19` y `ns20.domaincontrol.com`) a los dos que asigne Cloudflare.
- **No cambia:** el dominio sigue registrado y renovándose en GoDaddy. El buzón `info@` sigue en Microsoft 365 de GoDaddy. La web sigue protegida en `workers.dev`: mover el DNS no la publica.
- **Riesgo principal:** si falta o queda mal copiado un registro de correo, `info@` deja de recibir o sus envíos caen en spam. Por eso se copian todos antes del cambio y se comprueban contra los servidores de Cloudflare antes de cambiar nada en GoDaddy.

## Inventario de la zona actual (exportada de GoDaddy el 9 dic, 16:24)

Respaldo completo: `docs/dns/godaddy-zona-2026-12-09.txt`. Comprobado contra el DNS público el mismo día.

Todos los registros que se copian van en Cloudflare como **«DNS only» (nube gris)**, nunca como «Proxied»: con proxy, el correo y la verificación de Microsoft dejan de funcionar.

| Tipo | Nombre | Valor | En Cloudflare | Para qué sirve |
| --- | --- | --- | --- | --- |
| MX | `@` | `ethicalshieldsgroup-com.mail.protection.outlook.com` (prioridad 0) | **Copiar** | Recibir correo en Microsoft 365. |
| TXT | `@` | `v=spf1 include:secureserver.net -all` | **Copiar** | SPF. Incluye a Microsoft (comprobado: `secureserver.net` → `spf-0.secureserver.net` → `spf.protection.outlook.com`). |
| TXT | `@` | `NETORGFT21364427.onmicrosoft.com` | **Copiar** | Verificación del dominio en Microsoft 365. |
| TXT | `_dmarc` | `v=DMARC1; p=quarantine; adkim=r; aspf=r; rua=mailto:dmarc_rua@onsecureserver.net;` | **Copiar** | DMARC. |
| CNAME | `selector1._domainkey` | `selector1-ethicalshieldsgroup-com._domainkey.netorgft21364427.n-v1.dkim.mail.microsoft` | **Copiar** | DKIM de Microsoft. |
| CNAME | `selector2._domainkey` | `selector2-ethicalshieldsgroup-com._domainkey.netorgft21364427.n-v1.dkim.mail.microsoft` | **Copiar** | DKIM de Microsoft. |
| CNAME | `autodiscover` | `autodiscover.outlook.com` | **Copiar** | Configuración automática de Outlook. |
| CNAME | `msoid` | `clientconfig.microsoftonline-p.net` | **Copiar** | Inicio de sesión de Microsoft 365 (lo agregó GoDaddy). |
| CNAME | `lyncdiscover` | `webdir.online.lync.com` | **Copiar** | Skype/Teams (lo agregó GoDaddy). Se copia igual, para no cambiar nada del correo. |
| CNAME | `sip` | `sipdir.online.lync.com` | **Copiar** | Igual que el anterior. |
| SRV | `_sip._tls` | `100 1 443 sipdir.online.lync.com` | **Copiar** | Igual que el anterior. |
| SRV | `_sipfederationtls._tcp` | `100 1 5061 sipfed.online.lync.com` | **Copiar** | Igual que el anterior. |
| CNAME | `email` | `email.secureserver.net` | **Copiar** | Acceso al correo web de GoDaddy en `email.ethicalshieldsgroup.com`. |
| A | `@` | «Parked» (hoy `15.197.148.33` y `3.33.130.190`) | **No copiar** | Página de estacionamiento de GoDaddy. El dominio queda sin web hasta la Etapa E, que crea el registro del Worker. |
| CNAME | `www` | `@` | **No copiar** | Apunta al estacionamiento. Se crea en la Etapa E. |
| CNAME | `_domainconnect` | `_domainconnect.gd.domaincontrol.com` | **No copiar** | Función propia de GoDaddy para configurar servicios automáticamente; no aplica fuera de su DNS. |
| NS y SOA | `@` | `ns19`/`ns20.domaincontrol.com` | **No copiar** | Los reemplaza Cloudflare. |

**DNSSEC:** no está activo (el registro `.com` no tiene DS para el dominio, comprobado el 9 dic). No hay que desactivarlo antes del cambio.

## Procedimiento

1. **Agregar el dominio en Cloudflare** (Jenny, en la cuenta del grupo): *Add a domain* → `ethicalshieldsgroup.com` → plan **Free**. Cloudflare lee los registros actuales y propone una lista.
2. **Revisar la lista contra la tabla** (Jenny con Claude, por capturas): que estén todos los registros marcados «Copiar», todos en «DNS only», y que no queden el A de la raíz ni `www` apuntando al estacionamiento. Corregir lo que falte. Todavía no cambia nada para el público.
3. **Comprobar antes del cambio** (Claude): consultar cada registro directamente a los dos servidores de nombres que asignó Cloudflare y compararlo con esta tabla. Si algo no coincide, se corrige y se repite. No se sigue sin este paso.
4. **Cambiar los servidores de nombres en GoDaddy** (Jenny, con autorización específica): reemplazar `ns19`/`ns20.domaincontrol.com` por los dos de Cloudflare. No se borra nada de la zona de GoDaddy: queda como respaldo.
5. **Esperar a que Cloudflare muestre el dominio como activo.** Suele tardar de minutos a unas horas; puede llegar a 24 horas. Durante ese tiempo responden los dos DNS con los mismos registros, así que el correo no se corta.
6. **Comprobar después del cambio:**
   - Claude: MX, SPF, DKIM, DMARC y la verificación de Microsoft desde el DNS público;
   - Jenny: enviar un correo de Gmail a `info@` y responderlo desde `info@`; revisar que llegue y que la respuesta no caiga en spam más que antes;
   - Jenny o Claude: DKIM en Microsoft Defender sigue en «Valid».
7. **Registrar** en ESTADO y PRUEBAS.

## Registro de la ejecución

- **9 dic, pasos 1 y 2 (Jenny, guiada por Claude):** dominio agregado en Cloudflare, plan Free. El escaneo trajo 17 registros: se borraron los 4 que no se copian (los dos A del estacionamiento, `www` y `_domainconnect`) y los 7 CNAME, que venían en «Proxied», se pasaron a «DNS only». Quedaron los 13 de la tabla. Las reglas de bots de IA quedaron como venían (permitidas); se deciden en la Etapa E. Servidores asignados: `tess.ns.cloudflare.com` y `west.ns.cloudflare.com`.
- **9 dic, paso 3 (Claude, con `dig` directo a `tess`, `west` y `ns19`):** los 13 registros responden en los dos servidores de Cloudflare con el mismo valor que en GoDaddy. Los CNAME responden como CNAME, lo que confirma que no tienen proxy. El A de la raíz, `www` y `_domainconnect` no existen en Cloudflare. **Resultado: listo para el paso 4.**
- **9 dic, 11:49, paso 4 (Jenny, autorizado por ella):** servidores de nombres cambiados en GoDaddy a `tess` y `west.ns.cloudflare.com`. La zona de GoDaddy no se borró.
- **9 dic, paso 6, parte de Claude (minutos después):** el registro de `.com` ya delega en Cloudflare, y Google (8.8.8.8) y Cloudflare (1.1.1.1) ya responden con los servidores nuevos. MX, SPF, verificación de Microsoft, DMARC, los dos DKIM (la cadena llega a la clave pública de Microsoft) y autodiscover responden igual que antes. La raíz ya no tiene A: el estacionamiento de GoDaddy desapareció, como se esperaba. La prueba de correo y el DKIM se registran en la línea siguiente.
- **9 dic, 11:59, paso 6, parte de Jenny:** correo de prueba de Gmail a `info@` recibido, y respuesta de `info@` a Gmail entregada en 21 segundos. En Gmail, «Mostrar original»: **SPF PASS, DKIM PASS con el dominio `ethicalshieldsgroup.com` y DMARC PASS.** El DKIM firmado con el dominio propio sustituye la revisión en Microsoft Defender. **Cambio del DNS a Cloudflare terminado; el correo funciona en los dos sentidos.**

## Cómo volver atrás

En GoDaddy, devolver los servidores de nombres a `ns19.domaincontrol.com` y `ns20.domaincontrol.com`. La zona de GoDaddy sigue intacta, así que todo vuelve a como estaba en cuanto se propaga el cambio.

## Lo que no está confirmado

- **Permisos de delegada:** no sé si el acceso de delegada de Jenny en la cuenta de GoDaddy de Daniel permite cambiar los servidores de nombres. Si no lo permite, ese paso lo hace Daniel.
- **Avisos de GoDaddy:** al salir el DNS de GoDaddy, el panel de Microsoft 365 de GoDaddy puede mostrar avisos de que los registros «no están configurados». El correo depende de que los registros existan en el DNS que responde, no del panel. Si aparece un aviso, se revisa en ese momento.
- **Registros de Email Service:** al dar de alta el dominio para el envío (bloque 3), Cloudflare agrega registros propios en el subdominio `cf-bounce`. Hay que confirmar entonces que no cambien el SPF ni el MX de la raíz.
