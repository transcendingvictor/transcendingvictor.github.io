/* Recursos → Musicales → «Canciones de ruta» y «Canciones de velada».
   Se pinta desde resources/data/canciones-campamento.json. Campos de cada canción:
   c ("ruta" | "velada"), t / te (título ES/EN), otro / otro_en (otro nombre), nota / nota_en,
   letra (estrofas = listas de versos), ver (cuántas estrofas se ven de primeras; el resto, con «Ver entera»),
   yt (id de YouTube: botón ▶ que la pone aquí mismo), links ([texto ES, texto EN, url]),
   pend / pend_en (lo que falta), prop: 1 = propuesta de Claude, por depurar. */
(function () {
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(es, en) { return '<span data-l="es">' + esc(es) + '</span><span data-l="en">' + esc(en || es) + '</span>'; }
  function estrofas(a) { return a.map(function (e) { return '<p>' + e.map(esc).join('<br>') + '</p>'; }).join(''); }
  function cancion(s) {
    var h = '<article class="cc-song' + (s.prop ? ' cc-prop' : '') + '">';
    h += '<h3>' + L(s.t, s.te) + (s.prop ? ' <small class="cc-tag">' + L('por depurar', 'to review') + '</small>' : '') + '</h3>';
    if (s.otro) h += '<p class="cc-otro">' + L(s.otro, s.otro_en) + '</p>';
    if (s.nota) h += '<p class="cc-nota">' + L(s.nota, s.nota_en) + '</p>';
    if (s.letra) {
      var v = s.ver || s.letra.length;
      h += '<div class="cc-letra">' + estrofas(s.letra.slice(0, v));
      if (s.letra.length > v) h += '<div class="cc-mas" hidden>' + estrofas(s.letra.slice(v)) + '</div>'
        + '<button type="button" class="cc-btn cc-abre">' + L('Ver entera ↓', 'Show all ↓') + '</button>';
      h += '</div>';
    }
    if (s.pend) h += '<p class="rc-pend">' + L(s.pend, s.pend_en) + '</p>';
    var b = '';
    if (s.yt) b += '<button type="button" class="cc-btn cc-play" data-yt="' + esc(s.yt) + '">▶ ' + L('Escuchar', 'Listen') + '</button>';
    (s.links || []).forEach(function (k) { b += '<a class="cc-link" href="' + esc(k[2]) + '" target="_blank" rel="noopener">' + L(k[0], k[1]) + '</a>'; });
    if (b) h += '<div class="cc-acc">' + b + '</div><div class="cc-video"></div>';
    return h + '</article>';
  }
  fetch('resources/data/canciones-campamento.json').then(function (r) { return r.json(); }).then(function (d) {
    document.querySelectorAll('.cc-songs').forEach(function (box) {
      box.innerHTML = d.filter(function (s) { return s.c === box.dataset.c; }).map(cancion).join('');
    });
  }).catch(function () {});
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.cc-abre');
    if (a) {
      var m = a.previousElementSibling; m.hidden = !m.hidden;
      a.innerHTML = m.hidden ? L('Ver entera ↓', 'Show all ↓') : L('Ver menos ↑', 'Show less ↑');
      return;
    }
    var p = e.target.closest('.cc-play');
    if (p) {
      var box = p.closest('.cc-song').querySelector('.cc-video');
      box.innerHTML = box.innerHTML ? '' : '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.dataset.yt)
        + '?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
  });
})();
