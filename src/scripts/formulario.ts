// @ts-nocheck — trasladado desde la maqueta aprobada (3 y 4 dic 2026); los textos vienen de es.ts.
// 11 dic 2026 (Etapa D): envío real a /api/contacto. La confirmación y la limpieza de los campos dependen de una respuesta exitosa del servidor.
(function(){
  var formulario=document.getElementById('form-contacto');
  var boton=formulario.querySelector('button[type="submit"]');
  var aviso=document.getElementById('aviso-form');
  var movimientoReducido=window.matchMedia('(prefers-reduced-motion: reduce)');
  var textoInicial=boton.textContent;
  var enCurso=false;
  var animacion=null;
  // Textos aprobados: vienen de src/contenido/es.ts a través de atributos data-* del formulario.
  var T=formulario.dataset;

  // 4 dic 2026 (Jenny): errores de escritura frecuentes en el correo. Solo se sugiere: si la persona vuelve a enviar sin cambiarlo, se acepta.
  var correo=document.getElementById('f-correo');
  var cajaSugerencia=document.getElementById('sugerencia-correo');
  var correoRevisado=null;
  var TERMINACIONES={con:'com',cpm:'com',ocm:'com',cmo:'com',comm:'com',coom:'com',vom:'com',xom:'com',clm:'com',
                     ner:'net',nte:'net',nett:'net',nwt:'net',
                     ogr:'org',orgg:'org',prg:'org',irg:'org'};
  var PROVEEDORES={gmial:'gmail',gmal:'gmail',gmai:'gmail',gamil:'gmail',gnail:'gmail',gmali:'gmail',gmaill:'gmail',gmil:'gmail',gemail:'gmail',
                   hotmial:'hotmail',hotmal:'hotmail',hotmai:'hotmail',hotmil:'hotmail',hotmaill:'hotmail',homail:'hotmail',hotamil:'hotmail',hormail:'hotmail',
                   yahooo:'yahoo',yaho:'yahoo',yhoo:'yahoo',yahho:'yahoo',
                   outlok:'outlook',outllok:'outlook',otlook:'outlook',outloo:'outlook',outlool:'outlook',
                   iclud:'icloud',icoud:'icloud',iclod:'icloud'};
  var CONOCIDOS=['gmail','hotmail','yahoo','outlook','icloud'];
  function sugerir(valor){
    var v=valor.trim(), arroba=v.lastIndexOf('@');
    if(arroba<1)return null;
    var partes=v.slice(arroba+1).toLowerCase().split('.');
    if(partes.length<2)return null;
    var cambio=false;
    if(PROVEEDORES[partes[0]]){partes[0]=PROVEEDORES[partes[0]];cambio=true;}
    for(var i=1;i<partes.length;i++){if(TERMINACIONES[partes[i]]){partes[i]=TERMINACIONES[partes[i]];cambio=true;}}
    // gmail.co, hotmail.cm…: a los proveedores conocidos les falta una letra de .com.
    if(partes.length===2&&CONOCIDOS.indexOf(partes[0])>-1&&['co','cm','om','cpm'].indexOf(partes[1])>-1){partes[1]='com';cambio=true;}
    return cambio?v.slice(0,arroba+1)+partes.join('.'):null;
  }
  function ocultarSugerencia(){
    cajaSugerencia.hidden=true;cajaSugerencia.textContent='';correo.removeAttribute('aria-describedby');
  }
  function mostrarSugerencia(propuesta){
    cajaSugerencia.textContent='';
    var p=document.createElement('p'), b=document.createElement('strong');
    p.appendChild(document.createTextNode(T.sugerenciaAntes));b.textContent=propuesta;p.appendChild(b);
    p.appendChild(document.createTextNode(T.sugerenciaDespues));
    var corregir=document.createElement('button');corregir.type='button';corregir.textContent=T.sugerenciaBoton;
    corregir.addEventListener('click',function(){correo.value=propuesta;correoRevisado=null;ocultarSugerencia();correo.focus();});
    cajaSugerencia.appendChild(p);cajaSugerencia.appendChild(corregir);
    cajaSugerencia.hidden=false;correo.setAttribute('aria-describedby','sugerencia-correo');
  }
  correo.addEventListener('input',function(){if(!cajaSugerencia.hidden)ocultarSugerencia();correoRevisado=null;});

  function mostrar(estado,texto){
    aviso.dataset.estado=estado;
    aviso.textContent=texto;
    if(animacion)animacion.cancel();
    if(estado!=='enviando'&&!movimientoReducido.matches&&aviso.animate){
      animacion=aviso.animate([{opacity:.55},{opacity:1}],{duration:180,easing:'ease-out'});
    }
  }

  formulario.addEventListener('submit',function(evento){
    evento.preventDefault();
    if(enCurso)return;
    var propuesta=sugerir(correo.value);
    if(propuesta&&correoRevisado!==correo.value){
      correoRevisado=correo.value;
      mostrarSugerencia(propuesta);
      var corregir=cajaSugerencia.querySelector('button');if(corregir)corregir.focus();
      return;
    }
    ocultarSugerencia();
    enCurso=true;
    boton.setAttribute('aria-disabled','true');
    boton.textContent=T.textoEnviando;
    mostrar('enviando',T.avisoEnviando);

    // Envío real (D-05): el Worker valida, comprueba Turnstile y envía el correo a info@.
    var campo=function(n){var e=formulario.elements.namedItem(n);return e?e.value:'';};
    var token=formulario.querySelector('[name="cf-turnstile-response"]');
    var datos={
      nombre:campo('nombre'),correo:campo('correo'),empresa:campo('empresa'),motivo:campo('motivo'),mensaje:campo('mensaje'),
      privacidad:document.getElementById('f-privacidad').checked,
      sitio_web:campo('sitio_web'),
      turnstile:token?token.value:''
    };
    function terminar(exito){
      enCurso=false;
      boton.removeAttribute('aria-disabled');
      boton.textContent=textoInicial;
      // Cada token de Turnstile sirve una sola vez: se pide uno nuevo después de cada intento.
      if(window.turnstile&&formulario.querySelector('.cf-turnstile')){try{window.turnstile.reset(formulario.querySelector('.cf-turnstile'));}catch(e){}}
      if(!exito){mostrar('error',T.error);return;}
      formulario.reset();
      correoRevisado=null;
      mostrar('exito',T.exito);
    }
    fetch('/api/contacto',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(datos),credentials:'same-origin'})
      .then(function(r){return r.ok?r.json():{ok:false};})
      .then(function(r){terminar(!!(r&&r.ok));})
      .catch(function(){terminar(false);});
  });
})();
