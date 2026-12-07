// @ts-nocheck — trasladado tal cual desde la maqueta aprobada (3 dic 2026).
(function(){
  // Menú del teléfono (3 dic 2026, Jenny): abre en 200 ms bajando un poco y cierra en 150 ms; con movimiento reducido, sin animación.
  var bm = document.querySelector('.boton-menu'), mm = document.getElementById('menu-movil');
  var animacionMenu = null;
  var movimientoReducidoMenu = window.matchMedia('(prefers-reduced-motion: reduce)');
  function estadoMenu(abierto) {
    var visible = mm.classList.contains('abierto');
    var opacidad = visible ? getComputedStyle(mm).opacity : '0';
    var transformacion = visible ? getComputedStyle(mm).transform : 'translateY(-8px)';
    if (animacionMenu) {
      animacionMenu.cancel();
      animacionMenu = null;
    }
    bm.setAttribute('aria-expanded', String(abierto));
    mm.inert = !abierto;
    if (movimientoReducidoMenu.matches || !mm.animate || !bm.getClientRects().length) {
      mm.classList.toggle('abierto', abierto);
      return;
    }
    if (abierto) mm.classList.add('abierto');
    if (!mm.classList.contains('abierto')) return;
    animacionMenu = mm.animate([
      {opacity: opacidad, transform: transformacion},
      {opacity: abierto ? 1 : 0, transform: abierto ? 'translateY(0)' : 'translateY(-8px)'}
    ], {
      duration: abierto ? 200 : 150,
      easing: abierto ? 'cubic-bezier(.2,.65,.3,1)' : 'ease-in',
      fill: 'forwards'
    });
    animacionMenu.onfinish = function() {
      if (!abierto) mm.classList.remove('abierto');
      animacionMenu.cancel();
      animacionMenu = null;
    };
  }
  bm.addEventListener('click', function() {
    estadoMenu(bm.getAttribute('aria-expanded') !== 'true');
  });
  mm.addEventListener('click', function(evento) {
    if (evento.target.closest('a')) estadoMenu(false);
  });
  document.addEventListener('keydown', function(evento) {
    if (evento.key !== 'Escape' || bm.getAttribute('aria-expanded') !== 'true') return;
    bm.focus({preventScroll:true});
    estadoMenu(false);
  });
  window.addEventListener('resize', function() {
    if (!bm.getClientRects().length && mm.classList.contains('abierto')) estadoMenu(false);
  });
})();
