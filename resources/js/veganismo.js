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
        var big = box.querySelector('.vg-big'), esp = box.querySelector('.vg-esp'), live = box.querySelector('.vg-live-n');
        var total = function (amb) { var d = DATOS[amb], s = 0; for (var k in d) s += d[k]; return s; };
        var pinta = function () {
            var d = DATOS[st.ambito], f = SEG[st.per] / AN, tot = total(st.ambito) * f;
            var lugar = LUGAR[st.ambito];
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

    // 1b. Factory farms by place and animal. Each row: [animal, % or null, aprox?, what es, what en, source url, source es, source en].
    var LNK = '" target="_blank" rel="noopener">';
    var SRC = {
        si: 'https://www.sentienceinstitute.org/global-animal-farming-estimates',
        siUS: 'https://www.sentienceinstitute.org/us-factory-farming-estimates',
        owid: 'https://ourworldindata.org/how-many-animals-are-factory-farmed',
        fao: 'https://humaneworld.org/sites/default/files/uploads/assets/pdfs/hsi-fa-white-papers/the_industrialization_of.pdf',
        mapaH: 'https://mapa.gob.es/en/ganaderia/estadisticas/indicadoresaviculturadepuesta2023_tcm38-628661.pdf',
        mercasa: 'https://www.mercasa.es/wp-content/uploads/2026/01/porcino.pdf',
        ciwfEU: 'https://www.compassioninfoodbusiness.com/media/7455892/info-sheet-1-broiler-production-eu-and-uk.pdf',
        efsaC: 'https://www.efsa.europa.eu/en/news/rabbit-cages-efsa-identifies-welfare-issues',
        defraH: 'https://www.gov.uk/government/statistics/historical-statistic-notices-on-uk-egg-production-and-prices-2024/united-kingdom-egg-statistics-quarter-4-2024',
        rspca: 'https://www.rspca.org.uk/documents/1494939/7712578/FAD-Meat-Chickens-Information-Sheet-2022.pdf',
        ukCerdas: 'https://parallelparliament.co.uk/question/58480/pigs-animal-housing',
        ciwfUK: 'https://ciwf.org.uk/our-campaigns/factory-farming-map',
        wapUK: 'https://www.worldanimalprotection.org.uk/blogs/myth-uk-farming'
    };
    var ANI = {
        total: ['Todos', 'All animals'], pollo: ['Pollos de carne', 'Broiler chickens'], gallina: ['Gallinas ponedoras', 'Laying hens'],
        aves: ['Pollos y gallinas', 'Chickens and hens'], cerdo: ['Cerdos', 'Pigs'], vacaC: ['Vacas de carne', 'Beef cattle'], vacaL: ['Vacas de leche', 'Dairy cows'],
        vacas: ['Vacas (carne y leche)', 'Cattle (beef and dairy)'], pavo: ['Pavos', 'Turkeys'], conejo: ['Conejos', 'Rabbits'], pez: ['Peces de piscifactoría', 'Farmed fish']
    };
    var SIN = ['Sin dato fiable.', 'No reliable figure.'];
    var PEZ = ['pez', 100, true, 'prácticamente todos.', 'practically all of them.', SRC.si, 'Sentience Institute, 2019', 'Sentience Institute, 2019'];
    var FF = {
        es: [
            ['total', 90, true, 'No hay cifra oficial: es mi cálculo con las de abajo, contando animales (casi todos son pollos y gallinas).', 'There is no official figure: this is my own estimate from the figures below, counting animals (nearly all are chickens and hens).'],
            ['pollo', 90, true, 'en naves intensivas. Es el dato de la UE: el de España no existe, pero aquí el pollo campero y el ecológico son poca cosa.', 'in intensive indoor units. That is the EU figure: there is none for Spain, where free-range and organic chicken is a small niche.', SRC.ciwfEU, 'CIWF, UE, c. 2020', 'CIWF, EU, c. 2020'],
            ['gallina', 64, false, 'en jaula. Sumando las de suelo, unas 9 de cada 10 nunca salen fuera (aprox.).', 'in cages. Adding barn hens, about 9 in 10 never go outside (approx.).', SRC.mapaH, 'MAPA, 2024', 'MAPA, 2024'],
            ['cerdo', 89, true, 'son cerdo blanco, criado en naves. El ibérico es el otro 11 %, y no todo es de campo.', 'are white pigs, raised indoors. Iberian pigs are the other 11%, and not all of them roam outdoors.', SRC.mercasa, 'Mercasa con datos del MAPA, 2024', 'Mercasa, MAPA data, 2024'],
            ['vacaL', null, false, 'Sin cifra oficial. El modelo más común es la vaca estabulada, que no pasta.', 'No official figure. The most common model is the housed cow that never grazes.'],
            ['vacaC', null, false, SIN[0], SIN[1]],
            ['pavo', null, false, SIN[0], SIN[1]],
            ['conejo', null, false, 'Sin cifra. En la UE no hay ninguna ley específica que los proteja, y la EFSA dice que la jaula convencional es donde peor están.', 'No figure. There is no specific EU law protecting them, and EFSA says conventional cages are where they fare worst.', SRC.efsaC, 'EFSA, 2020', 'EFSA, 2020'],
            PEZ
        ],
        uk: [
            ['total', 78, true, 'de los animales de granja. Las ONG dan entre el 70 y el 85 %, según cómo cuenten; aquí, el punto medio.', 'of farmed animals. NGOs put it at 70 to 85%, depending on how they count; this is the midpoint.', SRC.ciwfUK, 'CIWF (85 %) y World Animal Protection (70 %)', 'CIWF (85%) and World Animal Protection (70%)'],
            ['pollo', 95, true, 'en naves intensivas: solo un 3,5 % es campero y menos de un 1 %, ecológico.', 'in intensive indoor units: only 3.5% are free-range and under 1% organic.', SRC.rspca, 'RSPCA, 2022', 'RSPCA, 2022'],
            ['gallina', 20, false, 'de los huevos son de jaula; el 69 %, de gallinas camperas.', 'of eggs come from caged hens; 69% from free-range hens.', SRC.defraH, 'Defra, finales de 2024', 'Defra, late 2024'],
            ['cerdo', 60, true, 'de las cerdas viven dentro, según la estimación de siempre; el sector dice que ya son la mitad.', 'of sows are kept indoors, by the long-standing estimate; the industry says it is now half.', SRC.ukCerdas, 'Defra en el Parlamento', 'Defra in Parliament'],
            ['vacaL', null, false, SIN[0], SIN[1]],
            ['vacaC', null, false, SIN[0], SIN[1]],
            ['pavo', null, false, SIN[0], SIN[1]],
            PEZ
        ],
        us: [
            ['total', 99, false, 'de los animales de granja.', 'of farmed animals.', SRC.siUS, 'Sentience Institute, censo USDA 2022', 'Sentience Institute, USDA 2022 census'],
            ['pollo', 99.9, false, 'o más.', 'or more.', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022'],
            ['gallina', 98.3, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022'],
            ['pavo', 99.8, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022'],
            ['cerdo', 98.6, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022'],
            ['vacas', 74.9, false, 'Carne y leche juntas.', 'Beef and dairy together.', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022'],
            PEZ
        ],
        mundo: [
            ['total', 74, true, 'de los animales de granja terrestres. Con los peces, el 94 %.', 'of farmed land animals. Counting fish, 94%.', SRC.owid, 'Sentience Institute, 2019, vía OWID', 'Sentience Institute, 2019, via OWID'],
            ['aves', 67, true, 'de la carne de pollo y de los huevos sale de granjas industriales.', 'of chicken meat and eggs comes from industrial farms.', SRC.fao, 'FAO, 2007 (vía HSI)', 'FAO, 2007 (via HSI)'],
            ['cerdo', 50, true, 'o más de la carne de cerdo.', 'or more of pork.', SRC.fao, 'FAO, 2007 (vía HSI)', 'FAO, 2007 (via HSI)'],
            ['vacas', null, false, SIN[0], SIN[1]],
            PEZ
        ]
    };
    var ffBox = document.querySelector('[data-vg-granjas]');
    if (ffBox) {
        var ffOut = ffBox.querySelector('.vg-ff');
        var pcf = function (x, lang) { return (lang === 'en' ? String(x) + '%' : String(x).replace('.', ',') + ' %'); };
        var ffPinta = function (k) {
            ffOut.innerHTML = FF[k].map(function (r) {
                var num = r[1] === null ? '<span class="vg-ff-nd">' + t('sin dato', 'no data') + '</span>'
                    : '<b class="vg-ff-n">' + t(pcf(r[1], 'es'), pcf(r[1], 'en')) + '</b>' + (r[2] ? ' <span class="vg-aprox">' + t('aprox.', 'approx.') + '</span>' : '');
                var bar = r[1] === null ? '' : '<span class="vg-ff-bar"><i style="width:' + r[1] + '%"></i></span>';
                var src = r[5] ? ' <small class="vg-fuente-i"><a href="' + r[5] + LNK + t(r[6], r[7]) + '</a></small>' : '';
                return '<li class="vg-ff-r' + (r[0] === 'total' ? ' vg-ff-total' : '') + (r[1] === null ? ' vg-ff-vacio' : '') + '">'
                    + '<span class="vg-ff-a">' + t(ANI[r[0]][0], ANI[r[0]][1]) + '</span>'
                    + '<span class="vg-ff-v">' + num + bar + '</span>'
                    + '<span class="vg-ff-q">' + (r[3] ? t(r[3], r[4]) : '') + src + '</span></li>';
            }).join('');
            ffBox.querySelectorAll('[data-granja]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.granja === k)); });
        };
        ffBox.addEventListener('click', function (e) { var b = e.target.closest('[data-granja]'); if (b) ffPinta(b.dataset.granja); });
        ffPinta('es');
    }

    // 1c. The 100 animals: how many live in factory farms (world, land only or with fish).
    var cien = document.querySelector('[data-vg-cien]');
    if (cien) {
        var grid = cien.querySelector('.vg-cien-g'), cap = cien.querySelector('.vg-cien-t');
        var cienPinta = function (modo) {
            var ind = modo === 'peces' ? 94 : 74, i;
            var libres = [], nave = [];
            for (i = 0; i < 100 - ind; i++) libres.push('<i class="vg-libre"></i>');
            for (i = 0; i < ind; i++) nave.push('<i class="vg-nave"></i>');
            grid.innerHTML = '<div class="vg-campo">' + libres.join('') + '</div><div class="vg-naveb">' + nave.join('') + '</div>';
            cap.innerHTML = t('De cada 100 animales de granja' + (modo === 'peces' ? ', contando peces' : ' terrestres') + ', <b>' + ind + '</b> viven en granjas industriales. Solo <b>' + (100 - ind) + '</b> se parecen a esa foto.',
                'Out of every 100 farmed ' + (modo === 'peces' ? 'animals, counting fish' : 'land animals') + ', <b>' + ind + '</b> live on factory farms. Only <b>' + (100 - ind) + '</b> look anything like that picture.');
            cien.querySelectorAll('[data-cien]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.cien === modo)); });
        };
        cien.addEventListener('click', function (e) { var b = e.target.closest('[data-cien]'); if (b) cienPinta(b.dataset.cien); });
        cienPinta('tierra');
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
