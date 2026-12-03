/* Filosofía de la web (3-dic-2026): nada te saca de la página. Todo enlace a otra web, a un documento
   (documentos/…) o a un PDF se abre en una pestaña nueva; el menú entre mis páginas sigue en la misma.
   Vale también para los enlaces que se pintan después con JavaScript (Recursos, Espectador…). */
(function () {
  function fuera(a) {
    if (!a.href || a.hasAttribute('download')) return false;
    var u; try { u = new URL(a.href, location.href); } catch (e) { return false; }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return false;
    return u.origin !== location.origin || /\/documentos\/|\.pdf$/i.test(u.pathname);
  }
  function marca(a) { if (fuera(a)) { a.target = '_blank'; a.rel = 'noopener'; } }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a) marca(a);
  }, true);
  function todas() { document.querySelectorAll('a[href]').forEach(marca); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', todas); else todas();
})();
