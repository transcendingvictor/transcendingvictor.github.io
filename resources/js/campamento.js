/* Recursos → Musicales → «Canciones de grupo» (antes «de ruta» y «de velada»; juntas desde el 17-dic-2026).
   Se pinta desde resources/data/canciones-campamento.json. Campos de cada canción:
   c (momento: "ruta" | "repe" | "velada" | "masaje" | "bendecir" | "villancico"), t / te (título ES/EN),
   otro / otro_en (otro nombre), nota / nota_en, letra (estrofas = listas de versos),
   ver (cuántas estrofas se ven al abrirla; el resto, con «Ver entera»),
   yt (id de YouTube: botón ▶ que la pone aquí mismo), links ([texto ES, texto EN, url]),
   pend / pend_en (lo que falta), prop: 1 = propuesta de Claude, por depurar.
   Cada canción sale cerrada (solo el título): se abre al tocarla. Arriba, botones para filtrar por momento. */
(function () {
  var MOM = [
    ['ruta', 'De ruta', 'On the trail'],
    ['repe', 'De repetir', 'Repeat-after-me'],
    ['velada', 'De velada', 'Campfire'],
    ['masaje', 'Masajes', 'Massages'],
    ['bendecir', 'De bendecir', 'Graces'],
    ['villancico', 'Villancicos', 'Christmas carols']
  ];
  function esc(x) { return String(x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function L(es, en) { return '<span data-l="es">' + esc(es) + '</span><span data-l="en">' + esc(en || es) + '</span>'; }
  function estrofas(a) { return a.map(function (e) { return '<p>' + e.map(esc).join('<br>') + '</p>'; }).join(''); }
  function cancion(s) {
    var h = '<details class="cc-song' + (s.prop ? ' cc-prop' : '') + '" data-c="' + esc(s.c) + '"><summary>';
    h += '<h3>' + L(s.t, s.te) + (s.prop ? ' <small class="cc-tag">' + L('por depurar', 'to review') + '</small>' : '') + '</h3></summary>';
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
    return h + '</details>';
  }
  fetch('resources/data/canciones-campamento.json?v=20261217').then(function (r) { return r.json(); }).then(function (d) {
    document.querySelectorAll('.cc-songs').forEach(function (box) {
      var chips = '<div class="cc-chips" role="group"><button type="button" class="cc-chip" data-f="" aria-pressed="true">' + L('Todas', 'All') + '</button>';
      var grupos = '';
      MOM.forEach(function (m) {
        var ss = d.filter(function (s) { return s.c === m[0]; });
        if (!ss.length) return;
        chips += '<button type="button" class="cc-chip" data-f="' + m[0] + '" aria-pressed="false">' + L(m[1], m[2]) + ' <small>' + ss.length + '</small></button>';
        grupos += '<section class="cc-grupo" data-c="' + m[0] + '"><h4 class="cc-gh">' + L(m[1], m[2]) + '</h4>' + ss.map(cancion).join('') + '</section>';
      });
      box.innerHTML = chips + '</div>' + grupos;
    });
  }).catch(function () {});
  document.addEventListener('click', function (e) {
    var f = e.target.closest('.cc-chip');
    if (f) {
      var box = f.closest('.cc-songs');
      box.querySelectorAll('.cc-chip').forEach(function (c) { c.setAttribute('aria-pressed', c === f ? 'true' : 'false'); });
      box.querySelectorAll('.cc-grupo').forEach(function (g) { g.hidden = !!f.dataset.f && g.dataset.c !== f.dataset.f; });
      return;
    }
    var a = e.target.closest('.cc-abre');
    if (a) {
      var m = a.previousElementSibling; m.hidden = !m.hidden;
      a.innerHTML = m.hidden ? L('Ver entera ↓', 'Show all ↓') : L('Ver menos ↑', 'Show less ↑');
      return;
    }
    var p = e.target.closest('.cc-play');
    if (p) {
      var v = p.closest('.cc-song').querySelector('.cc-video');
      v.innerHTML = v.innerHTML ? '' : '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(p.dataset.yt)
        + '?autoplay=1" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>';
    }
  });
})();
