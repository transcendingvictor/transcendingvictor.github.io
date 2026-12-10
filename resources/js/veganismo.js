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

    // 1b. How many live on factory farms: one big figure, filtered by animal and place. Opens on the world, fish included.
    // Every cell has a number; approximations carry «aprox.» and a dropdown explaining the calculation and sources.
    var LNK = '" target="_blank" rel="noopener">';
    var a = function (u, x) { return '<a href="' + u + LNK + x + '</a>'; };
    var SRC = {
        si: 'https://www.sentienceinstitute.org/global-animal-farming-estimates',
        siUS: 'https://www.sentienceinstitute.org/us-factory-farming-estimates',
        owid: 'https://ourworldindata.org/how-many-animals-are-factory-farmed',
        jrc: 'https://wad.jrc.ec.europa.eu/livestockdistribution',
        jrc2: 'https://wad.jrc.ec.europa.eu/impactlivestock',
        mapaH: 'https://mapa.gob.es/en/ganaderia/estadisticas/indicadoresaviculturadepuesta2023_tcm38-628661.pdf',
        mercasa: 'https://www.mercasa.es/wp-content/uploads/2026/01/porcino.pdf',
        ciwfEU: 'https://www.compassioninfoodbusiness.com/media/7455892/info-sheet-1-broiler-production-eu-and-uk.pdf',
        ciwfJaulas: 'https://ciwf.com/media/7459392/eu-rabbit-investigation-report-2024_us-version_compressed.pdf',
        ciwfLeche: 'https://www.ciwf.org.uk/media/7425976/compassion-and-eurogroup-2015-report-on-welfare-of-eu-dairy-cows.pdf',
        galicia: 'https://sjar.revistas.csic.es/index.php/sjar/article/download/19920/6276',
        cebo: 'https://mapa.gob.es/ministerio/pags/Biblioteca/Revistas/pdf%5FMG%2FMG%5F2012%5F245%5F40%5F46%2Epdf',
        efsaC: 'https://www.efsa.europa.eu/en/news/rabbit-cages-efsa-identifies-welfare-issues',
        defraH: 'https://www.gov.uk/government/statistics/historical-statistic-notices-on-uk-egg-production-and-prices-2024/united-kingdom-egg-statistics-quarter-4-2024',
        rspca: 'https://www.rspca.org.uk/documents/1494939/7712578/FAD-Meat-Chickens-Information-Sheet-2022.pdf',
        ukCerdas: 'https://parallelparliament.co.uk/question/58480/pigs-animal-housing',
        kingshay: 'https://www.farmersjournal.ie/amp/more/northern-ireland/high-input-dairy-with-highest-margins-report-kingshay-877363',
        ciwfUK: 'https://ciwf.org.uk/our-campaigns/factory-farming-map',
        wapUK: 'https://www.worldanimalprotection.org.uk/blogs/myth-uk-farming',
        fao: 'https://ourworldindata.org/grapher/animals-slaughtered-for-meat',
        defraH26: 'https://www.gov.uk/government/statistics/egg-statistics/quarterly-uk-statistics-about-eggs-statistics-notice-data-to-q3-2026',
        rango: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4880845',
        ukPigs: 'https://assets.publishing.service.gov.uk/media/65f31d779d99de001103df26/Review_of_the_GB_Pig_Industry_Structure.pdf',
        usdaH: 'https://www.humaneworld.org/sites/default/files/docs/HumaneWorld_USDA-Egg-Markets-Overview.pdf',
        campero: 'https://eur-lex.europa.eu/eli/reg_del/2026/343/oj',
        // 10-dic-2026: fuentes para los huecos de vacas, pavos y conejos
        pastoreoUE: 'https://www.mdpi.com/2071-1050/12/3/1098',
        mapaVC: 'https://mapa.gob.es/en/ganaderia/temas/produccion-y-mercados-ganaderos/informecaracterizacionsectorvacunodecarne_datos2023_tcm38-553721.pdf',
        mapaConejo: 'https://mapa.gob.es/en/estadistica/temas/estadisticas-agrarias/informe_final_resultados_2022_tcm38-680178.pdf',
        mercasaEco: 'https://www.mercasa.es/documento/aee-2024-agricultura-y-ganaderia-ecologica',
        awc: 'https://assets.publishing.service.gov.uk/media/602e4d89d3bf7f72154fab78/awc-opinion-welfare-of-cattle-in-different-production-systems.pdf',
        hansardPavo: 'https://api.parliament.uk/historic-hansard/written-answers/2002/dec/12/turkey-producers',
        rspcaPavo: 'https://www.rspca.org.uk/adviceandwelfare/farm/turkeys/farming'
    };
    var ANI = {
        total: ['Todos', 'All animals'], pollo: ['Pollos de carne', 'Broiler chickens'], gallina: ['Gallinas ponedoras', 'Laying hens'],
        cerdo: ['Cerdos', 'Pigs'], vacaL: ['Vacas de leche', 'Dairy cows'], vacaC: ['Vacuno de carne', 'Beef cattle'],
        pavo: ['Pavos', 'Turkeys'], conejo: ['Conejos', 'Rabbits'], pez: ['Peces de piscifactoría', 'Farmed fish']
    };
    // [animal, %, aprox?, what es, what en, source url, source es, source en, detail es, detail en]
    var PEZ = ['pez', 100, true, 'prácticamente todos.', 'practically all of them.', SRC.si, 'Sentience Institute, 2019', 'Sentience Institute, 2019',
        'El Sentience Institute considera que prácticamente todos los peces de piscifactoría viven en condiciones de granja industrial: tanques o jaulas en el mar con muchísimos peces. No hay un censo por país del tipo de granja, así que es la misma cifra en todas partes.',
        'Sentience Institute considers practically all farmed fish to live in factory-farm conditions: tanks or sea cages packed with fish. There is no country census of farm types, so the figure is the same everywhere.'];
    var CONEJO_UE = 'La única cifra europea es de CIWF: el 94 % de los conejos de granja de la UE vive en jaula (' + a(SRC.ciwfJaulas, 'CIWF, 2024') + '). La EFSA dice que en jaula convencional es donde peor están y que no hay ninguna ley europea específica que los proteja (' + a(SRC.efsaC, 'EFSA, 2020') + ').';
    var CONEJO_UE_EN = 'The only European figure is from CIWF: 94% of farmed rabbits in the EU live in cages (' + a(SRC.ciwfJaulas, 'CIWF, 2024') + '). EFSA says conventional cages are where they fare worst and that no specific EU law protects them (' + a(SRC.efsaC, 'EFSA, 2020') + ').';
    var FF = {
        es: [
            ['total', 88, true, 'de los animales de granja terrestres, contándolos uno a uno. Es un cálculo mío: unos 9 de cada 10.', 'of farmed land animals, counted one by one. My own calculation: about 9 in 10.', SRC.fao, 'cálculo con FAO y MAPA, 2024', 'calculation from FAO and MAPA, 2024',
                'No hay cifra oficial, así que la saco ponderando por número de animales (los matados en 2024 según la ' + a(SRC.fao, 'FAO') + ', más las 47,9 millones de gallinas del ' + a(SRC.mapaH, 'MAPA') + '). Pollos: 772 millones (85 % del total) × 90 %. Gallinas: 48 millones (5 %) × 64 %. Cerdos: 54 millones (6 %) × 89 %. Pavos: 25 millones (3 %) × 95 %. Ovejas, cabras, vacas y patos: 13 millones (1,4 %), con un 50-90 % según la especie. Total: 88 %. Si cuento como industriales también las gallinas en suelo, sube al 90 %; con cada porcentaje 10 puntos más bajo, baja al 79 %. Rango: 79-94 %. Sin peces ni conejos, de los que no hay cuenta de animales.',
                'There is no official figure, so I weight by number of animals (those killed in 2024 according to the ' + a(SRC.fao, 'FAO') + ', plus the 47.9 million hens from ' + a(SRC.mapaH, 'MAPA') + '). Chickens: 772 million (85% of the total) × 90%. Hens: 48 million (5%) × 64%. Pigs: 54 million (6%) × 89%. Turkeys: 25 million (3%) × 95%. Sheep, goats, cattle and ducks: 13 million (1.4%), at 50-90% depending on the species. Total: 88%. Counting barn hens as industrial too, it rises to 90%; with every percentage 10 points lower, it falls to 79%. Range: 79-94%. No fish or rabbits, for which there is no animal count.'],
            ['pollo', 90, true, 'en naves intensivas.', 'in intensive indoor units.', SRC.ciwfEU, 'CIWF, UE, c. 2020', 'CIWF, EU, c. 2020',
                'No hay dato de España. En la UE, alrededor del 90 % de los pollos de carne se cría en naves intensivas, un 5 % en naves menos intensivas, un 5 % en campero y un 1 % en ecológico (' + a(SRC.ciwfEU, 'CIWF') + '). En España el pollo campero y el ecológico son poca cosa: la carne de ave ecológica fue de unas 1.500 toneladas en 2023 (' + a(SRC.mercasaEco, 'Mercasa') + '), una parte ínfima de la producción. Así que el 90 % es, si acaso, por lo bajo.',
                'There is no figure for Spain. In the EU, about 90% of broiler chickens are raised in intensive indoor units, 5% in less intensive indoor systems, 5% free-range and 1% organic (' + a(SRC.ciwfEU, 'CIWF') + '). Free-range and organic chicken is a small niche in Spain: organic poultry meat was about 1,500 tonnes in 2023 (' + a(SRC.mercasaEco, 'Mercasa') + '), a tiny fraction of production. So 90% is, if anything, on the low side.'],
            ['gallina', 64, false, 'viven en jaula.', 'live in cages.', SRC.mapaH, 'MAPA, 2024', 'MAPA, 2024',
                'Dato oficial: el 36 % de las 47,9 millones de gallinas vive en sistemas alternativos, así que el 64 % está en jaula (' + a(SRC.mapaH, 'MAPA, 2024') + '). Por sistemas: jaula 64 %, suelo 24 %, camperas 10 % y ecológicas 1,5 %. Jaula y suelo juntas son el 88 %: casi 9 de cada 10 nunca salen fuera.',
                'Official figure: 36% of the 47.9 million hens are in alternative systems, so 64% are caged (' + a(SRC.mapaH, 'MAPA, 2024') + '). By system: cages 64%, barn 24%, free-range 10% and organic 1.5%. Cages and barns together are 88%: nearly 9 in 10 never go outside.'],
            ['cerdo', 89, true, 'son cerdo blanco, criado en naves.', 'are white pigs, raised indoors.', SRC.mercasa, 'Mercasa con datos del MAPA, 2024', 'Mercasa, MAPA data, 2024',
                'En 2024 había 34,6 millones de cerdos, de los que 3,7 millones eran ibéricos (' + a(SRC.mercasa, 'Mercasa, con datos del MAPA') + '). El otro 89 % es cerdo blanco, que en España se cría en naves. Y no todo el ibérico es de campo: parte se ceba también en naves, así que el porcentaje real es algo mayor.',
                'In 2024 there were 34.6 million pigs, 3.7 million of them Iberian (' + a(SRC.mercasa, 'Mercasa, MAPA data') + '). The other 89% are white pigs, which in Spain are raised indoors. And not all Iberian pigs roam outside: some are also finished indoors, so the real share is somewhat higher.'],
            ['vacaL', 90, true, 'viven estabuladas, sin pastar.', 'are housed and never graze.', SRC.galicia, 'estimación con datos de Galicia', 'estimate from Galician data',
                'No hay censo por sistema. Galicia da el 40 % de la leche de España y allí la leche de pasto es menos del 10 % (' + a(SRC.galicia, 'Spanish Journal of Agricultural Research') + '); el resto de España es más intensivo todavía. En las granjas españolas que visitó CIWF las vacas no pastaban (' + a(SRC.ciwfLeche, 'CIWF y Eurogroup, 2015') + '). Y los expertos europeos en pastoreo calculan que en el noroeste, la zona más de pasto, pasta solo el 20-30 % de las vacas de leche (' + a(SRC.pastoreoUE, 'van den Pol-van Dasselaar y otros, 2020') + '); en el conjunto de España, menos. Rango: 80-95 %.',
                'There is no census by system. Galicia produces 40% of Spain\'s milk and pasture-based milk there is under 10% (' + a(SRC.galicia, 'Spanish Journal of Agricultural Research') + '); the rest of Spain is even more intensive. On the Spanish farms CIWF visited, cows did not graze (' + a(SRC.ciwfLeche, 'CIWF and Eurogroup, 2015') + '). And European grazing experts estimate that in the north-west, the most pasture-based area, only 20-30% of dairy cows graze (' + a(SRC.pastoreoUE, 'van den Pol-van Dasselaar et al., 2020') + '); across Spain, fewer. Range: 80-95%.'],
            ['vacaC', 80, true, 'terminan en cebaderos con pienso.', 'are finished in feedlots on compound feed.', SRC.mapaVC, 'estimación con datos del MAPA, 2023', 'estimate from MAPA data, 2023',
                'Las vacas madre suelen vivir en extensivo, en la dehesa, pero los terneros se destetan y la mayoría acaba en cebaderos intensivos con pienso (' + a(SRC.cebo, 'Mundo Ganadero, MAPA, 2012') + '). El MAPA lo confirma con datos de 2023: la mayoría de los terneros de engorde se concentra en el 15 % de las explotaciones, las de cebadero (' + a(SRC.mapaVC, 'MAPA, caracterización del vacuno de carne') + '). No da un porcentaje exacto; como los terneros son la mayoría de los animales que se matan, estimo un 80 %. Rango: 70-90 %.',
                'Mother cows usually live extensively, on the dehesa, but calves are weaned and most end up in intensive feedlots on compound feed (' + a(SRC.cebo, 'Mundo Ganadero, MAPA, 2012') + '). MAPA confirms it with 2023 data: most fattening calves are concentrated on 15% of holdings, the feedlots (' + a(SRC.mapaVC, 'MAPA, beef sector profile') + '). It gives no exact percentage; since calves are most of the animals killed, I estimate 80%. Range: 70-90%.'],
            ['pavo', 95, true, 'en naves intensivas.', 'in intensive indoor units.', SRC.ciwfEU, 'estimación, como los pollos', 'estimate, as for chickens',
                'No hay dato de pavos en España. Se crían como los pollos de carne, en naves, y el pavo campero es todavía más raro que el pollo campero. En EE. UU., donde sí se mide, es el 99,8 % (' + a(SRC.siUS, 'Sentience Institute') + '). Rango: 90-99 %.',
                'There is no figure for turkeys in Spain. They are raised like broilers, indoors, and free-range turkey is even rarer than free-range chicken. In the US, where it is measured, it is 99.8% (' + a(SRC.siUS, 'Sentience Institute') + '). Range: 90-99%.'],
            ['conejo', 94, true, 'viven en jaula.', 'live in cages.', SRC.mapaConejo, 'CIWF (UE, 2024) y MAPA (España, 2022)', 'CIWF (EU, 2024) and MAPA (Spain, 2022)',
                CONEJO_UE + ' España es uno de los cinco países donde se concentra la cría de conejos de la UE, y su encuesta oficial va en la misma línea: el sistema más usado es la jaula con suelo de plástico (53 % de las granjas) y los corrales sin jaula aparecen, como mucho, en un 8 % de las granjas (' + a(SRC.mapaConejo, 'MAPA, Encuesta de Cunicultura 2022') + '). Mide granjas, no conejos. Rango: 90-97 %.',
                CONEJO_UE_EN + ' Spain is one of the five countries where EU rabbit farming is concentrated, and its official survey points the same way: the most common system is the cage with a plastic floor (53% of farms), and cage-free pens appear on at most 8% of farms (' + a(SRC.mapaConejo, 'MAPA, 2022 Rabbit Farming Survey') + '). It counts farms, not rabbits. Range: 90-97%.'],
            PEZ
        ],
        uk: [
            ['total', 92, true, 'de los animales de granja terrestres, contándolos uno a uno.', 'of farmed land animals, counted one by one.', SRC.fao, 'cálculo con FAO y Defra, 2024', 'calculation from FAO and Defra, 2024',
                'Mismo cálculo que en España, ponderando por número de animales (' + a(SRC.fao, 'FAO, 2024') + '): pollos 1.178 millones (93 %) × 95 %; gallinas unos 38 millones (3 %) × 30 % (jaula y suelo); ovejas, cerdos, patos, pavos y vacas, el 4 % restante con su porcentaje. Sale un 92 %. Las ONG dan entre el 70 % (' + a(SRC.wapUK, 'World Animal Protection') + ') y el 85 % (' + a(SRC.ciwfUK, 'CIWF') + ') porque cuentan los animales vivos en un momento dado y pesan más las ovejas y las vacas. Rango: 70-92 %.',
                'Same calculation as for Spain, weighting by number of animals (' + a(SRC.fao, 'FAO, 2024') + '): chickens 1,178 million (93%) × 95%; hens about 38 million (3%) × 30% (cages and barns); sheep, pigs, ducks, turkeys and cattle, the other 4% at their own share. It comes out at 92%. NGOs give 70% (' + a(SRC.wapUK, 'World Animal Protection') + ') to 85% (' + a(SRC.ciwfUK, 'CIWF') + ') because they count animals alive at a given moment, which gives more weight to sheep and cattle. Range: 70-92%.'],
            ['pollo', 95, true, 'en naves intensivas.', 'in intensive indoor units.', SRC.rspca, 'RSPCA, 2022', 'RSPCA, 2022',
                'La RSPCA calcula que un 3,5 % de los pollos de carne es campero y menos de un 1 %, ecológico (' + a(SRC.rspca, 'RSPCA, 2022') + '). El resto, en torno al 95 %, se cría en naves.',
                'The RSPCA estimates that 3.5% of broiler chickens are free-range and under 1% organic (' + a(SRC.rspca, 'RSPCA, 2022') + '). The rest, around 95%, are raised indoors.'],
            ['gallina', 12, false, 'de los huevos son de gallinas en jaula.', 'of eggs come from caged hens.', SRC.defraH26, 'Defra, 3.er trimestre de 2026', 'Defra, Q3 2026',
                'Dato oficial del tercer trimestre de 2026: el 12 % de los huevos sale de jaulas, el 8 % de gallinas en suelo, el 77 % de camperas y el 4 % de ecológicas (' + a(SRC.defraH26, 'Defra') + '). A finales de 2024 las jaulas eran todavía el 20 % (' + a(SRC.defraH, 'Defra') + '). Mide huevos, no gallinas, pero es muy parecido.',
                'Official figure for Q3 2026: 12% of eggs come from cages, 8% from barn hens, 77% from free-range and 4% from organic (' + a(SRC.defraH26, 'Defra') + '). At the end of 2024 cages were still 20% (' + a(SRC.defraH, 'Defra') + '). It measures eggs, not hens, but it is very close.'],
            ['cerdo', 60, true, 'de las cerdas viven dentro.', 'of sows are kept indoors.', SRC.ukCerdas, 'Defra en el Parlamento', 'Defra in Parliament',
                'Defra no tiene dato oficial; la estimación de siempre es que el 60 % de las cerdas vive dentro y el 40 % fuera, y el sector dice que ya es la mitad (' + a(SRC.ukCerdas, 'respuesta parlamentaria') + '). Los cerdos de engorde nacidos fuera suelen acabar en naves, así que para los cerdos en general es más. Rango: 50-90 %.',
                'Defra has no official figure; the long-standing estimate is 60% of sows indoors and 40% outdoors, and the industry says it is now half (' + a(SRC.ukCerdas, 'parliamentary answer') + '). Pigs born outdoors are usually finished indoors, so for pigs overall it is higher. Range: 50-90%.'],
            ['vacaL', 25, true, 'no salen a pastar.', 'never go out to graze.', SRC.pastoreoUE, 'expertos europeos, 2019', 'European experts, 2019',
                'Los expertos europeos en pastoreo calculan que en 2019 pastaba el 70-80 % de las vacas de leche del Reino Unido (un año antes, el 80-95 %): no pastan entre el 20 y el 30 % (' + a(SRC.pastoreoUE, 'van den Pol-van Dasselaar y otros, 2020') + '). Contado por rebaños sale menos: solo el 6 % de los rebaños está siempre dentro (' + a(SRC.awc, 'AWC para Defra, con datos de AHDB 2018-19') + '), pero los que no salen son los más grandes, así que en vacas es más. El 42 % que a veces se cita (Kingshay) son ganaderos de su base de datos con sistemas «sobre todo estabulados», no vacas que nunca salen (' + a(SRC.kingshay, 'Farmers Journal') + '). Rango: 6-30 %.',
                'European grazing experts estimate that in 2019 70-80% of UK dairy cows grazed (a year earlier, 80-95%): 20 to 30% do not graze (' + a(SRC.pastoreoUE, 'van den Pol-van Dasselaar et al., 2020') + '). Counted by herds it is lower: only 6% of herds are continuously housed (' + a(SRC.awc, 'AWC for Defra, AHDB 2018-19 data') + '), but the housed ones are the biggest, so by cows it is more. The 42% sometimes quoted (Kingshay) is farmers in their database with “mainly housed” systems, not cows that never go out (' + a(SRC.kingshay, 'Farmers Journal') + '). Range: 6-30%.'],
            ['vacaC', 20, true, 'se ceban de forma intensiva.', 'are finished intensively.', SRC.awc, 'estimación gruesa', 'rough estimate',
                'No hay dato. La mayor parte del vacuno de carne británico pasa buena parte de su vida en el pasto; los cebos intensivos con cereal y los cebaderos son minoría. Pero existen: los toros de cebo con cebada pueden pasar toda la vida dentro, y los terneros machos de las granjas de leche que se crían para carne suelen estar siempre estabulados (' + a(SRC.awc, 'AWC para Defra, 2021') + '). Estimación gruesa: 20 %, con un rango de 10-30 %.',
                'There is no figure. Most British beef cattle spend much of their lives on pasture; intensive cereal finishing and feedlots are a minority. But they exist: barley-beef bulls may be housed all their lives, and dairy-bred beef calves are typically continuously housed (' + a(SRC.awc, 'AWC for Defra, 2021') + '). Rough estimate: 20%, with a range of 10-30%.'],
            ['pavo', 90, true, 'en naves intensivas.', 'in intensive indoor units.', SRC.rspcaPavo, 'estimación con RSPCA y Hansard', 'estimate from RSPCA and Hansard',
                'No hay dato oficial reciente. La RSPCA dice que la mayoría de los unos 10 millones de pavos que se matan al año se cría en naves (' + a(SRC.rspcaPavo, 'RSPCA') + '). En 2002 el Gobierno dijo en el Parlamento que solo el 1 % era campero o ecológico (' + a(SRC.hansardPavo, 'Hansard') + '); hoy los camperos de Navidad son más, pero siguen siendo una parte pequeña. Rango: 80-99 %.',
                'There is no recent official figure. The RSPCA says most of the roughly 10 million turkeys killed each year are raised indoors (' + a(SRC.rspcaPavo, 'RSPCA') + '). In 2002 the Government told Parliament that only 1% were free-range or organic (' + a(SRC.hansardPavo, 'Hansard') + '); free-range Christmas turkeys are more common today, but still a small share. Range: 80-99%.'],
            ['conejo', 94, true, 'viven en jaula (como en la UE).', 'live in cages (as in the EU).', SRC.ciwfJaulas, 'CIWF, UE, 2024', 'CIWF, EU, 2024',
                'En el Reino Unido apenas hay granjas de conejos; las que hay usan jaulas como en la UE, así que tomo el dato europeo. ' + CONEJO_UE,
                'There are hardly any rabbit farms in the UK; those that exist use cages as in the EU, so I take the European figure. ' + CONEJO_UE_EN],
            PEZ
        ],
        us: [
            ['total', 99, false, 'de los animales de granja.', 'of farmed animals.', SRC.siUS, 'Sentience Institute, censo USDA 2022', 'Sentience Institute, USDA 2022 census',
                'El Sentience Institute cuenta los animales en granjas que pasan los umbrales de tamaño con los que la EPA define las granjas industriales (CAFO), grandes y medianas, con el censo agrario del USDA (' + a(SRC.siUS, 'actualizado en 2024') + ').',
                'Sentience Institute counts animals on farms above the size thresholds the EPA uses to define industrial farms (CAFOs), large and medium, using the USDA agricultural census (' + a(SRC.siUS, 'updated 2024') + ').'],
            ['pollo', 99.9, false, 'o más.', 'or more.', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022', 'Con el censo agrario del USDA de 2022.', 'From the 2022 USDA agricultural census.'],
            ['gallina', 98.3, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022', 'Con el censo agrario del USDA de 2022.', 'From the 2022 USDA agricultural census.'],
            ['cerdo', 98.6, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022', 'Con el censo agrario del USDA de 2022.', 'From the 2022 USDA agricultural census.'],
            ['vacaL', 75, true, 'en granjas industriales.', 'on factory farms.', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022',
                'El Sentience Institute da un 74,9 % para todo el vacuno junto (leche y carne); no lo separa. Uso la misma cifra para las dos.',
                'Sentience Institute gives 74.9% for all cattle together (dairy and beef); it does not split them. I use the same figure for both.'],
            ['vacaC', 75, true, 'en granjas industriales.', 'on factory farms.', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022',
                'El Sentience Institute da un 74,9 % para todo el vacuno junto (leche y carne); no lo separa. Uso la misma cifra para las dos.',
                'Sentience Institute gives 74.9% for all cattle together (dairy and beef); it does not split them. I use the same figure for both.'],
            ['pavo', 99.8, false, '', '', SRC.siUS, 'Sentience Institute, 2022', 'Sentience Institute, 2022', 'Con el censo agrario del USDA de 2022.', 'From the 2022 USDA agricultural census.'],
            ['conejo', 90, true, 'viven en jaula.', 'live in cages.', SRC.ciwfJaulas, 'estimación, como en la UE', 'estimate, as in the EU',
                'La carne de conejo es un sector pequeño en EE. UU. y no hay dato. Las granjas comerciales usan jaulas de alambre, como en Europa, así que tomo algo por debajo del dato europeo. ' + CONEJO_UE + ' Rango: 80-95 %.',
                'Rabbit meat is a small sector in the US and there is no figure. Commercial farms use wire cages, as in Europe, so I take slightly less than the European figure. ' + CONEJO_UE_EN + ' Range: 80-95%.'],
            PEZ
        ],
        mundo: [
            ['total', 94, true, 'peces incluidos. Sin contar peces, el 74 %.', 'fish included. Without fish, 74%.', SRC.owid, 'Sentience Institute, 2019, vía OWID', 'Sentience Institute, 2019, via OWID',
                'Estimación del ' + a(SRC.si, 'Sentience Institute') + ' (2019), recogida por ' + a(SRC.owid, 'Our World in Data') + ': el 74 % de los animales de granja terrestres y casi todos los peces de piscifactoría. Como los peces son la mayoría de los animales de granja, el total sube al 94 %. Tiene mucho margen: los datos de base son antiguos.',
                'Estimate by ' + a(SRC.si, 'Sentience Institute') + ' (2019), reported by ' + a(SRC.owid, 'Our World in Data') + ': 74% of farmed land animals and nearly all farmed fish. As fish are most farmed animals, the total rises to 94%. It has a wide margin: the underlying data is old.'],
            ['pollo', 72, true, 'de la carne de pollo sale de granjas sin tierra.', 'of chicken meat comes from landless farms.', SRC.jrc, 'JRC con datos de 2001-2003', 'JRC, 2001-2003 data',
                'Según el Centro Común de Investigación de la UE, el 72 % de la carne de aves del mundo sale de sistemas «sin tierra», es decir, naves (' + a(SRC.jrc, 'JRC, a partir de Thornton 2010') + '). Los datos son de 2001-2003; casi todo el crecimiento desde entonces ha sido industrial, así que hoy es más.',
                'According to the EU Joint Research Centre, 72% of the world\'s poultry meat comes from “landless” systems, that is, indoor units (' + a(SRC.jrc, 'JRC, from Thornton 2010') + '). The data is from 2001-2003; nearly all growth since has been industrial, so today it is higher.'],
            ['gallina', 66, true, 'de los huevos salen de granjas sin tierra.', 'of eggs come from landless farms.', SRC.jrc, 'JRC con datos de 2001-2003', 'JRC, 2001-2003 data',
                'Más de dos tercios de los huevos del mundo salen de sistemas sin tierra (' + a(SRC.jrc, 'JRC, a partir de Thornton 2010') + '). Datos de 2001-2003; hoy es más.',
                'Over two thirds of the world\'s eggs come from landless systems (' + a(SRC.jrc, 'JRC, from Thornton 2010') + '). Data from 2001-2003; today it is higher.'],
            ['cerdo', 55, true, 'de la carne de cerdo sale de granjas sin tierra.', 'of pork comes from landless farms.', SRC.jrc, 'JRC con datos de 2001-2003', 'JRC, 2001-2003 data',
                'El 55 % de la carne de cerdo del mundo sale de sistemas sin tierra (' + a(SRC.jrc, 'JRC, a partir de Thornton 2010') + '). Datos de 2001-2003; desde entonces China ha industrializado mucho su porcino, así que hoy es más.',
                '55% of the world\'s pork comes from landless systems (' + a(SRC.jrc, 'JRC, from Thornton 2010') + '). Data from 2001-2003; China has industrialised its pig farming a lot since, so today it is higher.'],
            ['vacaL', 30, true, 'viven estabuladas (estimación gruesa).', 'are housed (rough estimate).', SRC.jrc2, 'estimación gruesa', 'rough estimate',
                'No hay dato mundial. India, el mayor productor de leche, la saca sobre todo de granjas pequeñas; en la UE, EE. UU. y China dominan las vacas estabuladas. Estimación gruesa: 30 %, con un rango de 15-45 %. El JRC prevé que para 2030 casi todas las regiones en desarrollo críen más de la mitad de su vacuno en establos y cebaderos (' + a(SRC.jrc2, 'JRC') + ').',
                'There is no world figure. India, the largest milk producer, gets it mostly from small farms; in the EU, the US and China housed cows dominate. Rough estimate: 30%, with a range of 15-45%. The JRC expects that by 2030 almost every developing region will raise more than half its cattle in stalls and feedlots (' + a(SRC.jrc2, 'JRC') + ').'],
            ['vacaC', 25, true, 'se ceban de forma intensiva (estimación gruesa).', 'are finished intensively (rough estimate).', SRC.jrc2, 'estimación gruesa', 'rough estimate',
                'No hay dato mundial. La mayor parte del vacuno de carne del mundo pasta o vive en sistemas mixtos; los cebaderos pesan mucho en EE. UU. (75 %) y cada vez más en China y Brasil. Estimación gruesa: 25 %, con un rango de 10-40 %.',
                'There is no world figure. Most of the world\'s beef cattle graze or live in mixed systems; feedlots weigh heavily in the US (75%) and increasingly in China and Brazil. Rough estimate: 25%, with a range of 10-40%.'],
            ['pavo', 90, true, 'en naves intensivas.', 'in intensive indoor units.', SRC.fao, 'cálculo con FAO y Sentience Institute', 'calculation from FAO and Sentience Institute',
                'EE. UU. mata el 39 % de los pavos del mundo (196 de 504 millones en 2024, ' + a(SRC.fao, 'FAO') + ') y allí el 99,8 % es industrial (' + a(SRC.siUS, 'Sentience Institute') + '). Casi todo el resto viene de la UE y Brasil, también en naves. Rango: 85-95 %.',
                'The US kills 39% of the world\'s turkeys (196 of 504 million in 2024, ' + a(SRC.fao, 'FAO') + ') and 99.8% of them are industrial (' + a(SRC.siUS, 'Sentience Institute') + '). Most of the rest come from the EU and Brazil, also indoors. Range: 85-95%.'],
            ['conejo', 80, true, 'viven en jaula (estimación gruesa).', 'live in cages (rough estimate).', SRC.ciwfJaulas, 'estimación gruesa', 'rough estimate',
                'China es el mayor productor y cría sobre todo en jaulas; en la UE, el 94 % (' + a(SRC.ciwfJaulas, 'CIWF') + '). Queda la cría casera en países pobres. Estimación gruesa: 80 %, con un rango de 60-95 %.',
                'China is the largest producer and mostly uses cages; in the EU, 94% (' + a(SRC.ciwfJaulas, 'CIWF') + '). Backyard rabbits in poorer countries remain. Rough estimate: 80%, with a range of 60-95%.'],
            PEZ
        ]
    };

    // Matices visibles bajo la cifra (27-nov): la línea entre industrial y no industrial no es clara. BORRADOR pendiente del ok de Víctor.
    var MATIZ = {
        'es.gallina': ['Y si sumas las gallinas en suelo, en naves sin jaula de las que tampoco salen nunca: <b>el 88 %</b>, casi 9 de cada 10.',
            'And if you add barn hens, in cage-free sheds they never leave either: <b>88%</b>, nearly 9 in 10.'],
        'es.pollo': ['Ni el pollo «campero» vive mucho: la ley solo le pide <b>56 días</b>, frente a unos 42 el de nave (' + a(SRC.campero, 'Reglamento 2026/343') + ').',
            'Even “free-range” chicken doesn\'t live long: the law only requires <b>56 days</b>, against about 42 indoors (' + a(SRC.campero, 'Regulation 2026/343') + ').'],
        'es.cerdo': ['Y parte del ibérico también se ceba en naves, así que en realidad son <b>más</b>.',
            'And some Iberian pigs are also finished indoors, so it is really <b>more</b>.'],
        'es.vacaC': ['Las madres suelen pastar en la dehesa, pero a la mayoría de los terneros los destetan y acaban en <b>cebaderos</b>.',
            'Mother cows usually graze on the dehesa, but most calves are weaned and end up in <b>feedlots</b>.'],
        'uk.gallina': ['Sumando las de suelo, <b>1 de cada 5</b> nunca sale. Y las camperas no salen tanto: en un momento dado, a menudo solo <b>1 de cada 8</b> está fuera (' + a(SRC.rango, 'Chielo y otros, 2016') + ').',
            'Adding barn hens, <b>1 in 5</b> never go outside. And free-range hens don\'t go out that much: at any given moment, often only <b>1 in 8</b> is outside (' + a(SRC.rango, 'Chielo et al., 2016') + ').'],
        'uk.cerdo': ['4 de cada 10 cerdos nacen fuera, pero solo el <b>2 %</b> vive fuera toda su vida: el resto se engorda en naves (' + a(SRC.ukPigs, 'Defra, 2009, citado por AHDB') + ').',
            '4 in 10 pigs are born outdoors, but only <b>2%</b> live outdoors their whole lives: the rest are fattened indoors (' + a(SRC.ukPigs, 'Defra, 2009, cited by AHDB') + ').'],
        'us.total': ['Y seguramente se queda corto: solo cuenta las granjas grandes y medianas, y en las pequeñas también hay animales encerrados.',
            'And it probably falls short: it only counts large and medium farms, and animals are kept confined on small farms too.'],
        'us.gallina': ['Solo la mitad está en jaula; la otra mitad, casi toda, en naves «sin jaula» de las que no sale. Al aire libre, <b>1 de cada 10</b> (' + a(SRC.usdaH, 'USDA, abril de 2026') + ').',
            'Only half are caged; nearly all the rest are in “cage-free” sheds they never leave. Outdoors, <b>1 in 10</b> (' + a(SRC.usdaH, 'USDA, April 2026') + ').']
    };
    var ffBox = document.querySelector('[data-vg-granjas]');
    if (ffBox) {
        var pcf = function (x, lang) { return (lang === 'en' ? String(x) + '%' : String(x).replace('.', ',') + ' %'); };
        var est = { lugar: 'mundo', ani: 'total' };
        var numEl = ffBox.querySelector('.vg-gran-n'), txtEl = ffBox.querySelector('.vg-gran-t'), srcEl = ffBox.querySelector('.vg-gran-s');
        var mtEl = ffBox.querySelector('.vg-matiz');
        var ffPinta = function () {
            var r = FF[est.lugar].filter(function (x) { return x[0] === est.ani; })[0];
            numEl.innerHTML = t(pcf(r[1], 'es'), pcf(r[1], 'en'));
            txtEl.innerHTML = '<b>' + t(ANI[est.ani][0] + ' ' + LUGAR[est.lugar][0], ANI[est.ani][1] + ' ' + LUGAR[est.lugar][1]) + ':</b> ' + (r[3] ? t(r[3], r[4]) : '');
            var mz = MATIZ[est.lugar + '.' + est.ani];
            mtEl.hidden = !mz;
            mtEl.innerHTML = mz ? '<span class="vg-matiz-ic" aria-hidden="true">+</span>' + t(mz[0], mz[1]) : '';
            srcEl.innerHTML = '<details class="vg-calc"><summary>' + (r[2] ? '<span class="vg-aprox">' + t('aprox.', 'approx.') + '</span> ' + t('Cómo lo calculo', 'How I worked it out') : t('Dato oficial', 'Official figure'))
                + ' · ' + t(r[6], r[7]) + '</summary><p>' + t(r[8], r[9]) + '</p></details>';
            ffBox.querySelectorAll('[data-granja]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.granja === est.lugar)); });
            ffBox.querySelectorAll('[data-gani]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.gani === est.ani)); });
        };
        ffBox.addEventListener('click', function (e) {
            var b = e.target.closest('[data-granja],[data-gani]');
            if (!b) return;
            if (b.dataset.granja) est.lugar = b.dataset.granja;
            if (b.dataset.gani) est.ani = b.dataset.gani;
            ffPinta();
        });
        ffPinta();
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
