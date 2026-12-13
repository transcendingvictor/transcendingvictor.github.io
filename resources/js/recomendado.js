// «Lo que me han recomendado»: se pinta desde resources/data/me-han-recomendado.json (5-dic-2026).
// Una entrada por recomendación. Se agrupan por fecha (f) + persona (quien), lo más nuevo arriba.
// Campos: f (AAAA-MM-DD), quien/quien_en, donde/donde_en, cuando/cuando_en (sustituye a la fecha:
// «me lo recomienda siempre»), tipo (pelicula, serie, libro, video, cancion, post, lugar, plan...),
// t/te (título ES/EN), a/a_en (autor, año), url, yt + dur (vídeos de YouTube), dice/dice_en (lo que
// dijo o el contexto), duda/duda_en (si no es seguro: «por confirmar»), com/com_en (mi comentario).
(function () {
    var box = document.getElementById('rc-recibidas');
    if (!box) return;
    var MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sept', 'oct', 'nov', 'dic'];
    var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
    var ICO = { pelicula: '🎬', serie: '📺', libro: '📖', video: '▶️', cancion: '🎵', musica: '🎵', post: '📝', podcast: '🎧', lugar: '🥾', plan: '✨', teatro: '🎭' };
    function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
    function bi(es, en, cls) {
        if (!es && !en) return '';
        return '<span data-l="es"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(es || en) + '</span><span data-l="en"' + (cls ? ' class="' + cls + '"' : '') + '>' + esc(en || es) + '</span>';
    }
    function fecha(f) {
        var p = (f || '').split('-');
        if (p.length < 2) return ['', ''];
        var m = +p[1] - 1, d = p[2] ? +p[2] : 0;
        return [(d ? d + ' ' : '') + MES[m] + ' ' + p[0], (d ? d + ' ' : '') + MON[m] + ' ' + p[0]];
    }
    function item(r) {
        var h = '<li class="rc-r' + (r.duda ? ' rc-dudosa' : '') + '">';
        var tit = (r.yt ? '' : '<span class="rc-ico" aria-hidden="true">' + (ICO[r.tipo] || '•') + '</span> ') + '<b>' + bi(r.t, r.te) + '</b>';
        if (r.yt) tit = '<span class="rc-thumb"><img src="https://i.ytimg.com/vi/' + esc(r.yt) + '/hqdefault.jpg" alt="" loading="lazy" width="480" height="360">' + (r.dur ? '<span class="rc-dur">' + esc(r.dur) + '</span>' : '') + '</span>' + tit;
        var url = r.url || (r.yt ? 'https://www.youtube.com/watch?v=' + r.yt : '');
        h += url ? '<a href="' + esc(url) + '" target="_blank" rel="noopener">' + tit + '</a>' : '<span class="rc-name">' + tit + '</span>';
        if (r.a) h += '<small>' + bi(r.a, r.a_en) + '</small>';
        if (r.duda) h += '<small class="rc-duda">' + bi('Por confirmar: ' + r.duda, 'To be confirmed: ' + (r.duda_en || r.duda)) + '</small>';
        if (r.dice) h += '<p class="rc-dice">' + bi(r.dice, r.dice_en) + '</p>';
        if (r.com) h += '<p class="rc-com">' + bi(r.com, r.com_en) + '</p>';
        return h + '</li>';
    }
    fetch('resources/data/me-han-recomendado.json').then(function (res) { return res.json(); }).then(function (d) {
        var grupos = [], porClave = {};
        d.forEach(function (r) {
            var k = (r.f || '') + '|' + (r.quien || '');
            if (!porClave[k]) { porClave[k] = { f: r.f || '', r: r, items: [] }; grupos.push(porClave[k]); }
            porClave[k].items.push(r);
        });
        grupos.sort(function (a, b) { return a.f < b.f ? 1 : a.f > b.f ? -1 : 0; });
        box.innerHTML = grupos.map(function (g) {
            var r = g.r, fe = fecha(g.f);
            var cuando = r.cuando ? [r.cuando, r.cuando_en || r.cuando] : fe;
            var cab = '<h2 class="rc-quien-h">' + bi(r.quien, r.quien_en) + ' <small>' + bi(cuando[0], cuando[1]) + (r.donde ? ' · ' + bi(r.donde, r.donde_en) : '') + '</small></h2>';
            if (r.cuando && g.f) cab += '<p class="rc-apunte">' + bi('Apuntado el ' + fe[0] + '.', 'Noted on ' + fe[1] + '.') + '</p>';
            var vid = g.items.filter(function (x) { return x.yt; }), otros = g.items.filter(function (x) { return !x.yt; });
            return '<section class="rc-group rc-encuentro">' + cab +
                (otros.length ? '<ul class="rc-list">' + otros.map(item).join('') + '</ul>' : '') +
                (vid.length ? '<ul class="rc-list rc-videos">' + vid.map(item).join('') + '</ul>' : '') + '</section>';
        }).join('');
    }).catch(function () { box.innerHTML = '<p class="rc-pend">…</p>'; });
})();
