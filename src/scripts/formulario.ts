// @ts-nocheck — trasladado desde la maqueta aprobada (3 y 4 dic 2026); los textos ahora vienen de es.ts.
// 3 dic 2026 (Jenny): estados simulados del formulario. En producción, la confirmación y la limpieza de los campos dependerán de una respuesta exitosa del servidor.
// Para ver el error en la maqueta: abrir la página con ?demostracion=error.
(function(){
  var formulario=document.getElementById('form-contacto');
  var boton=formulario.querySelector('button[type="submit"]');
  var aviso=document.getElementById('aviso-form');
  var movimientoReducido=window.matchMedia('(prefers-reduced-motion: reduce)');
  var textoInicial=boton.textContent;
  var enCurso=false;
  var falloDePrueba=new URLSearchParams(window.location.search).get('demostracion')==='error';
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

    // MODO SIMULADO (D-05): respuesta local; los campos nunca salen del navegador.
    // En la Etapa D esto se reemplaza por el envío a la función de Cloudflare, y la confirmación
    // y la limpieza de los campos dependerán de una respuesta exitosa del servidor.
    window.setTimeout(function(){
      enCurso=false;
      boton.removeAttribute('aria-disabled');
      boton.textContent=textoInicial;
      if(falloDePrueba){
        falloDePrueba=false;
        mostrar('error',T.error);
        return;
      }
      formulario.reset();
      correoRevisado=null;
      mostrar('exito',T.exito);
    },1100);
  });
})();
