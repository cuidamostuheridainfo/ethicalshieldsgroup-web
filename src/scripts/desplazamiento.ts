// @ts-nocheck — trasladado tal cual desde la maqueta aprobada.
// 3 dic 2026 (Jenny): "Conoce nuestras empresas" desplaza en 360 ms hasta el título del ecosistema y le pasa el foco.
(function(){
  var enlace=document.querySelector('.hero a[href="#empresas"]');
  var titulo=document.getElementById('titulo-empresas');
  if(!enlace||!titulo)return;

  var cuadro=null;
  function cancelar(){
    if(cuadro!==null)cancelAnimationFrame(cuadro);
    cuadro=null;
  }
  window.addEventListener('wheel',cancelar,{passive:true});
  window.addEventListener('touchstart',cancelar,{passive:true});
  window.addEventListener('popstate',cancelar);
  window.addEventListener('keydown',function(event){
    if(['ArrowUp','ArrowDown','PageUp','PageDown','Home','End',' ','Escape'].includes(event.key))cancelar();
  });

  enlace.addEventListener('click',function(event){
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    cancelar();

    var origen=window.scrollY;
    var margen=window.innerWidth<=560?24:36;
    var destino=Math.max(0,Math.min(document.documentElement.scrollHeight-window.innerHeight,origen+titulo.getBoundingClientRect().top-margen));
    function ir(y){
      // Sin desplazamiento suave de CSS mientras se anima, para que cada paso sea exacto (también en Safari).
      var raiz=document.documentElement, previo=raiz.style.scrollBehavior;
      raiz.style.scrollBehavior='auto';window.scrollTo(0,y);raiz.style.scrollBehavior=previo;
    }
    function terminar(){
      ir(destino);
      if(location.hash!=='#empresas')history.pushState(null,'','#empresas');
      titulo.focus({preventScroll:true});
    }

    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches||Math.abs(destino-origen)<2){
      terminar();
      return;
    }
    var inicio;
    function animar(ahora){
      if(inicio===undefined)inicio=ahora;
      var avance=Math.min(1,(ahora-inicio)/360);
      if(avance===1){
        cuadro=null;
        terminar();
        return;
      }
      var ritmo=avance<.5?4*avance*avance*avance:1-Math.pow(-2*avance+2,3)/2;
      ir(origen+(destino-origen)*ritmo);
      cuadro=requestAnimationFrame(animar);
    }
    cuadro=requestAnimationFrame(animar);
  });
})();
