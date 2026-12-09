/* Burbuja «Arriba» para el móvil.
   Aparece cuando has bajado bastante. Al tocarla sube del tirón y se convierte
   en «Volver» (te devuelve donde estabas) durante 5 segundos; luego desaparece.
   Ajustes opcionales en CSS: --subir-bottom (distancia al borde de abajo),
   --subir-bg y --subir-fg (colores). */
(function () {
  if (window.__subirArriba) return; window.__subirArriba = true;
  var movil = matchMedia('(pointer:coarse), (max-width: 820px)');
  var css = '.subir-burbuja{position:fixed;right:max(14px,env(safe-area-inset-right));bottom:calc(var(--subir-bottom,18px) + env(safe-area-inset-bottom));z-index:8;display:flex;align-items:center;gap:6px;min-height:44px;padding:0 16px;border:0;border-radius:999px;background:var(--subir-bg,rgba(29,25,34,.88));color:var(--subir-fg,#f6f1e8);font:600 15px/1 system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.28);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);cursor:pointer;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .2s,transform .2s}' +
    '.subir-burbuja.vis{opacity:1;transform:none;pointer-events:auto}' +
    '.subir-burbuja:focus-visible{outline:3px solid currentColor;outline-offset:3px}' +
    '@media (prefers-reduced-motion:reduce){.subir-burbuja{transition:none}}';
  function init() {
    var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'subir-burbuja';
    document.body.appendChild(b);
    var modo = 'arriba', vuelta = 0, t = 0;
    function pinta(m) { modo = m; b.textContent = m === 'arriba' ? '↑ Arriba' : '↓ Volver'; b.setAttribute('aria-label', m === 'arriba' ? 'Subir arriba del todo' : 'Volver a donde estaba'); }
    function lejos() { return scrollY > innerHeight * 1.2; }
    function mira() {
      if (!movil.matches) { b.classList.remove('vis'); return; }
      if (modo === 'volver') { if (lejos()) { clearTimeout(t); pinta('arriba'); } else return; }
      b.classList.toggle('vis', lejos());
    }
    pinta('arriba');
    b.addEventListener('click', function () {
      clearTimeout(t);
      if (modo === 'arriba') {
        vuelta = scrollY; scrollTo({ top: 0, behavior: 'instant' });
        pinta('volver'); b.classList.add('vis');
        t = setTimeout(function () { b.classList.remove('vis'); pinta('arriba'); }, 5000);
      } else {
        var y = vuelta; pinta('arriba'); scrollTo({ top: y, behavior: 'instant' }); mira();
      }
    });
    addEventListener('scroll', mira, { passive: true });
    addEventListener('resize', mira);
    mira();
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
