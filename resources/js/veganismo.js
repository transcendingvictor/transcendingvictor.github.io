// Recursos → Veganismo: counter of animals killed, life explorer, face-down cards and old tab names.
(function () {
    function t(es, en) { return '<span data-l="es">' + es + '</span><span data-l="en">' + en + '</span>'; }
    function n(x, lang) { return Math.round(x).toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { useGrouping: 'always' }); }
    function nn(x) { return t(n(x, 'es'), n(x, 'en')); }

    // Old sub-tab names in links (#empezar, #untar, #chuches) open their new home.
    var ALIAS = { empezar: 'bivalvegano', untar: 'dulce', chuches: 'dulce' };
    var h = location.hash.slice(1);
    if (ALIAS[h]) {
        var b = document.querySelector('.vg-tabs [data-tab="' + ALIAS[h] + '"]');
        if (b) b.click();
    }

    // 1. Counter. Land animals killed for meat in 2024, FAO via Our World in Data (animals-slaughtered-for-meat).
    var DATOS = {
        es: { pollo: 771590000, pato: 1506000, pavo: 25349000, cerdo: 53903600, oveja: 7899700, cabra: 1056340, vaca: 2483570 },
        uk: { pollo: 1178200000, pato: 10157000, pavo: 8800000, cerdo: 10540000, oveja: 12871000, vaca: 2852000 },
        us: { pollo: 9574243000, pato: 24802000, pavo: 196149000, cerdo: 129744400, oveja: 2308500, cabra: 682900, vaca: 32155400 },
        mundo: { pollo: 78533920000, pato: 4227882000, pavo: 504128000, cerdo: 1493796992, oveja: 703861376, cabra: 563722560, vaca: 304744672 }
    };
    var LUGAR = { es: ['en España', 'in Spain'], uk: ['en el Reino Unido', 'in the UK'], us: ['en Estados Unidos', 'in the US'], mundo: ['en el mundo', 'worldwide'] };
    // Share from factory farms, only where there is a solid figure. [number, text es, text en, source url, source label es, source label en]
    var A = '" target="_blank" rel="noopener">';
    var OWID_F = 'https://ourworldindata.org/how-many-animals-are-factory-farmed';
    var PCT = {
        es: { s: [['64 %', 'de las gallinas ponedoras viven en jaula.', 'of laying hens live in cages.', 'https://mapa.gob.es/en/ganaderia/estadisticas/indicadoresaviculturadepuesta2023_tcm38-628661.pdf', 'MAPA, datos de 2024', 'MAPA, 2024 data']],
              x: ['De la carne y la leche en España no hay un dato oficial de cuánto es intensivo, así que no lo pongo.', 'For meat and milk in Spain there is no official figure on how much is intensive, so I have left it out.'] },
        uk: { s: [], x: ['No hay un dato oficial. Las ONG dan entre el 70 y el 85 %, según cómo cuenten «granja industrial», así que no lo pongo.', 'There is no official figure. NGOs put it at 70 to 85%, depending on how they define “factory farm”, so I have left it out.'] },
        us: { s: [['99 %', 'de los animales de granja viven en granjas industriales.', 'of farmed animals live on factory farms.', 'https://www.sentienceinstitute.org/us-factory-farming-estimates', 'Sentience Institute, datos de 2022', 'Sentience Institute, 2022 data']], x: null },
        mundo: { s: [['74 %', 'de los animales de granja terrestres viven en granjas industriales.', 'of farmed land animals live on factory farms.', OWID_F, 'Sentience Institute, 2019', 'Sentience Institute, 2019'],
                     ['94 %', 'si cuentas también los peces de piscifactoría.', 'if you also count farmed fish.', OWID_F, 'Sentience Institute, 2019', 'Sentience Institute, 2019']],
                 x: ['Son estimaciones con bastante margen.', 'These are rough estimates.'] }
    };
    var NOMBRE = {
        pollo: ['pollos', 'chickens'], pato: ['patos', 'ducks'], pavo: ['pavos', 'turkeys'], cerdo: ['cerdos', 'pigs'],
        oveja: ['ovejas y corderos', 'sheep and lambs'], cabra: ['cabras', 'goats'], vaca: ['vacas y terneros', 'cattle']
    };
    var SEG = { s: 1, h: 3600, d: 86400, a: 365 * 86400 };
    var UNIDAD = { s: ['cada segundo', 'every second'], h: ['cada hora', 'every hour'], d: ['cada día', 'every day'], a: ['cada año', 'every year'] };
    var AN = 365 * 86400;
    var box = document.querySelector('[data-vg-contador]');
    if (box) {
        var st = { ambito: 'es', per: 's' }, t0 = performance.now();
        var stats = box.querySelector('.vg-stats'), big = box.querySelector('.vg-big'), esp = box.querySelector('.vg-esp'), live = box.querySelector('.vg-live-n');
        var total = function (amb) { var d = DATOS[amb], s = 0; for (var k in d) s += d[k]; return s; };
        var pinta = function () {
            var d = DATOS[st.ambito], f = SEG[st.per] / AN, tot = total(st.ambito) * f;
            var lugar = LUGAR[st.ambito], P = PCT[st.ambito];
            stats.innerHTML = P.s.map(function (s) {
                return '<div class="vg-stat"><b class="vg-stat-n">' + s[0] + '</b><span class="vg-stat-t">' + t(s[1], s[2]) + '</span>'
                    + '<small class="vg-fuente"><a href="' + s[3] + A + t(s[4], s[5]) + '</a></small></div>';
            }).join('') + (P.x ? '<p class="vg-nota-p">' + t(P.x[0], P.x[1]) + '</p>' : '');
            big.innerHTML = '<b class="vg-num">' + nn(tot) + '</b> <span>' + t('animales ' + UNIDAD[st.per][0] + ' ' + lugar[0], 'animals ' + UNIDAD[st.per][1] + ' ' + lugar[1]) + '</span>';
            var keys = Object.keys(d).sort(function (x, y) { return d[y] - d[x]; }), max = d[keys[0]];
            esp.innerHTML = keys.map(function (k) {
                var v = d[k] * f, w = Math.max(0.6, 100 * d[k] / max);
                var txt = v < 1 ? t('1 cada ' + n(1 / v, 'es') + ' ' + (st.per === 's' ? 's' : '…'), '1 every ' + n(1 / v, 'en') + ' ' + (st.per === 's' ? 's' : '…')) : nn(v);
                if (v < 1 && st.per !== 's') txt = t('menos de 1', 'fewer than 1');
                return '<li><span class="vg-esp-n">' + t(NOMBRE[k][0], NOMBRE[k][1]) + '</span><span class="vg-esp-bar"><i style="width:' + w.toFixed(2) + '%"></i></span><span class="vg-esp-v">' + txt + '</span></li>';
            }).join('');
            box.querySelectorAll('[data-ambito]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.ambito === st.ambito)); });
            box.querySelectorAll('[data-per]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.per === st.per)); });
        };
        box.addEventListener('click', function (e) {
            var b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.ambito) st.ambito = b.dataset.ambito;
            if (b.dataset.per) st.per = b.dataset.per;
            pinta();
        });
        var last = -1;
        var tic = function () {
            if (box.offsetParent !== null) {
                var c = Math.floor(total(st.ambito) / AN * (performance.now() - t0) / 1000);
                if (c !== last) { live.innerHTML = nn(c); last = c; }
            }
            requestAnimationFrame(tic);
        };
        pinta();
        requestAnimationFrame(tic);
    }

    // 2. Life explorer: age at slaughter vs possible lifespan (Swissveg, approximate).
    // d = days lived on the farm, v = possible lifespan in days; texts as the source gives them.
    var VIDA = {
        pollo: { d: 42, v: 8 * 365.25, m: ['5-6 semanas', '5-6 weeks'], p: ['unos 8 años', 'about 8 years'] },
        gallina: { d: 1.5 * 365.25, v: 8 * 365.25, m: ['año y medio', 'a year and a half'], p: ['unos 8 años', 'about 8 years'] },
        cerdo: { d: 152, v: 21 * 365.25, m: ['5 meses', '5 months'], p: ['unos 21 años', 'about 21 years'] },
        ternero: { d: 122, v: 25 * 365.25, m: ['3-5 meses', '3-5 months'], p: ['unos 25 años', 'about 25 years'] },
        vaca: { d: 4.5 * 365.25, v: 25 * 365.25, m: ['4-5 años', '4-5 years'], p: ['unos 25 años', 'about 25 years'] },
        toro: { d: 578, v: 25 * 365.25, m: ['18-20 meses', '18-20 months'], p: ['unos 25 años', 'about 25 years'] },
        cordero: { d: 183, v: 20 * 365.25, m: ['6 meses', '6 months'], p: ['unos 20 años', 'about 20 years'] },
        pavo: { d: 76, v: 15 * 365.25, m: ['2-3 meses', '2-3 months'], p: ['unos 15 años', 'about 15 years'] },
        conejo: { d: 77, v: 10 * 365.25, m: ['10-12 semanas', '10-12 weeks'], p: ['unos 10 años', 'about 10 years'] }
    };
    var pct = function (x, lang) { return x.toLocaleString(lang === 'en' ? 'en-GB' : 'es-ES', { maximumFractionDigits: 1 }) + (lang === 'en' ? '%' : ' %'); };
    var humano = function (frac, lang) {
        var meses = frac * 80 * 12;
        if (meses < 24) { var m = Math.max(1, Math.round(meses)); return lang === 'en' ? m + (m === 1 ? ' month' : ' months') : m + (m === 1 ? ' mes' : ' meses'); }
        var a = Math.round(meses / 12); return lang === 'en' ? a + ' years' : a + ' años';
    };
    var vida = document.querySelector('[data-vg-vida]');
    if (vida) {
        var out = vida.querySelector('.vg-vida-out');
        var muestra = function (k) {
            var x = VIDA[k], fr = x.d / x.v, p = 100 * fr;
            out.innerHTML = '<div class="vg-vida-bar" role="img" aria-label="' + pct(p, 'es') + '"><i style="width:' + Math.max(0.8, p).toFixed(2) + '%"></i></div>'
                + '<div class="vg-vida-ley"><span class="vg-vida-a">' + t('Lo matan con <b>' + x.m[0] + '</b>', 'Killed at <b>' + x.m[1] + '</b>') + '</span>'
                + '<span class="vg-vida-b">' + t('Podría vivir <b>' + x.p[0] + '</b>', 'Could live <b>' + x.p[1] + '</b>') + '</span></div>'
                + '<p class="vg-vida-p">' + t('Vive el <b>' + pct(p, 'es') + '</b> de su vida. En una persona de 80 años, sería morir con <b>' + humano(fr, 'es') + '</b>.',
                    'It lives <b>' + pct(p, 'en') + '</b> of its life. For a person who lives to 80, that would be dying at <b>' + humano(fr, 'en') + '</b>.') + '</p>';
            vida.querySelectorAll('[data-a]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.a === k)); });
        };
        vida.addEventListener('click', function (e) { var b = e.target.closest('[data-a]'); if (b) muestra(b.dataset.a); });
        muestra('pollo');
    }

    // 3. Face-down cards: tap to turn over (and back).
    document.querySelectorAll('.vg-flip').forEach(function (c) {
        c.addEventListener('click', function (e) {
            if (e.target.closest('a')) return;
            c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true'));
        });
    });
})();
