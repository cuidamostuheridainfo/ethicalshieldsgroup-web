// @ts-nocheck — trasladado tal cual desde la maqueta aprobada (23 nov 2026).
// Las tarjetas y los enlaces del pie ya vienen en el HTML (antes se creaban con JavaScript).
(function(){
  // Inclinación 3D de las tarjetas del ecosistema: solo con mouse (no en pantallas táctiles) y sin movimiento reducido.
  var puedeInclinar = window.matchMedia('(hover:hover) and (pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (puedeInclinar) {
    document.querySelectorAll('#tarjetas .tarjeta').forEach(function(t){
      var cuadro = null;
      t.addEventListener('pointermove', function(ev){
        var r = t.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width, y = (ev.clientY - r.top) / r.height;
        if (cuadro) cancelAnimationFrame(cuadro);
        cuadro = requestAnimationFrame(function(){
          t.classList.add('activa');
          t.style.transform = 'rotateX(' + ((0.5 - y) * 10).toFixed(2) + 'deg) rotateY(' + ((x - 0.5) * 12).toFixed(2) + 'deg) translateY(-6px)';
                  });
      });
      t.addEventListener('pointerleave', function(){ if (cuadro) cancelAnimationFrame(cuadro); t.classList.remove('activa'); t.style.transform = ''; });
    });
  }

})();
