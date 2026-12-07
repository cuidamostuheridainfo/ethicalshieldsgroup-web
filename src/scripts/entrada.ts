// @ts-nocheck — trasladado tal cual desde la maqueta aprobada.
// 3 dic 2026 (Jenny): entrada al bajar por la página (flecha de Quiénes somos y recuadro de Innovación).
(function(){
  var movimientoReducido=window.matchMedia('(prefers-reduced-motion: reduce)');
  if(!('IntersectionObserver' in window)||!Element.prototype.animate||movimientoReducido.matches)return;
  var elementos=document.querySelectorAll('[data-entrada-seccion]');
  var animaciones=new Set();
  var observador=new IntersectionObserver(function(entradas){
    entradas.forEach(function(entrada){
      if(!entrada.isIntersecting||entrada.intersectionRatio<.22)return;
      var elemento=entrada.target;
      observador.unobserve(elemento);
      if(!elemento.hasAttribute('data-entrada-pendiente'))return;
      var opacidad=elemento.dataset.entradaSeccion==='recuadro'?.82:.35;
      elemento.removeAttribute('data-entrada-pendiente');
      var animacion=elemento.animate(
        [{opacity:opacidad,translate:'0 10px'},{opacity:1,translate:'0 0'}],
        {duration:280,easing:'cubic-bezier(.2,.65,.3,1)'}
      );
      animaciones.add(animacion);
      animacion.finished.then(function(){animaciones.delete(animacion);},function(){animaciones.delete(animacion);});
    });
  },{threshold:.22});
  elementos.forEach(function(elemento){
    if(elemento.getBoundingClientRect().top>=window.innerHeight)elemento.setAttribute('data-entrada-pendiente','');
    observador.observe(elemento);
  });
  if(movimientoReducido.addEventListener)movimientoReducido.addEventListener('change',function(evento){
    if(!evento.matches)return;
    observador.disconnect();
    animaciones.forEach(function(animacion){animacion.cancel();});
    elementos.forEach(function(elemento){elemento.removeAttribute('data-entrada-pendiente');});
  });
})();
