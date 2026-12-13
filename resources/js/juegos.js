// Juegos de «Ven a jugar conmigo»: el metro de Madrid y la parábola.
(function () {
    var NS = 'http://www.w3.org/2000/svg';
    function es() { return document.documentElement.dataset.lang !== 'en'; }
    function mk(svg, tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; svg.appendChild(e); return e; }
    function norm(s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }

    /* ---------- Metro de Madrid ---------- */
    var LINEAS = {
        '1': ['#2DBEF0', 'Pinar de Chamartín|Bambú|Chamartín|Plaza de Castilla|Valdeacederas|Tetuán|Estrecho|Alvarado|Cuatro Caminos|Ríos Rosas|Iglesia|Bilbao|Tribunal|Gran Vía|Sol|Tirso de Molina|Antón Martín|Estación del Arte|Atocha|Menéndez Pelayo|Pacífico|Puente de Vallecas|Nueva Numancia|Portazgo|Buenos Aires|Alto del Arenal|Miguel Hernández|Sierra de Guadalupe|Villa de Vallecas|Congosto|La Gavia|Las Suertes|Valdecarros'],
        '2': ['#ED1C24', 'Las Rosas|Avenida de Guadalajara|Alsacia|La Almudena|La Elipa|Ventas|Manuel Becerra|Goya|Príncipe de Vergara|Retiro|Banco de España|Sevilla|Sol|Ópera|Santo Domingo|Noviciado|San Bernardo|Quevedo|Canal|Cuatro Caminos'],
        '3': ['#FFD000', 'Moncloa|Argüelles|Ventura Rodríguez|Plaza de España|Callao|Sol|Lavapiés|Embajadores|Palos de la Frontera|Delicias|Legazpi|Almendrales|Hospital 12 de Octubre|San Fermín-Orcasur|Ciudad de los Ángeles|Villaverde Bajo-Cruce|San Cristóbal|Villaverde Alto|El Casar'],
        '4': ['#B65518', 'Argüelles|San Bernardo|Bilbao|Alonso Martínez|Colón|Serrano|Velázquez|Goya|Lista|Diego de León|Avenida de América|Prosperidad|Alfonso XIII|Avenida de la Paz|Arturo Soria|Esperanza|Canillas|Mar de Cristal|San Lorenzo|Parque de Santa María|Hortaleza|Manoteras|Pinar de Chamartín'],
        '5': ['#8FD400', 'Alameda de Osuna|El Capricho|Canillejas|Torre Arias|Suanzes|Ciudad Lineal|Pueblo Nuevo|Quintana|El Carmen|Ventas|Diego de León|Núñez de Balboa|Rubén Darío|Alonso Martínez|Chueca|Gran Vía|Callao|Ópera|La Latina|Puerta de Toledo|Acacias|Pirámides|Marqués de Vadillo|Urgel|Oporto|Vista Alegre|Carabanchel|Eugenia de Montijo|Aluche|Empalme|Campamento|Casa de Campo'],
        '6': ['#98989B', 'Laguna|Carpetana|Oporto|Opañel|Plaza Elíptica|Usera|Legazpi|Arganzuela-Planetario|Méndez Álvaro|Pacífico|Conde de Casal|Sainz de Baranda|O\'Donnell|Manuel Becerra|Diego de León|Avenida de América|República Argentina|Nuevos Ministerios|Cuatro Caminos|Guzmán el Bueno|Vicente Aleixandre|Ciudad Universitaria|Moncloa|Argüelles|Príncipe Pío|Puerta del Ángel|Alto de Extremadura|Lucero|Laguna'],
        '7': ['#EE7518', 'Hospital del Henares|Henares|Jarama|San Fernando|La Rambla|Coslada Central|Barrio del Puerto|Estadio Metropolitano|Las Musas|San Blas|Simancas|García Noblejas|Ascao|Pueblo Nuevo|Barrio de la Concepción|Parque de las Avenidas|Cartagena|Avenida de América|Gregorio Marañón|Alonso Cano|Canal|Islas Filipinas|Guzmán el Bueno|Francos Rodríguez|Valdezarza|Antonio Machado|Peñagrande|Avenida de la Ilustración|Lacoma|Arroyofresno|Pitis'],
        '8': ['#EC82B1', 'Nuevos Ministerios|Colombia|Pinar del Rey|Mar de Cristal|Feria de Madrid|Aeropuerto T1-T2-T3|Barajas|Aeropuerto T4'],
        '9': ['#A60084', 'Paco de Lucía|Mirasierra|Herrera Oria|Barrio del Pilar|Ventilla|Plaza de Castilla|Duque de Pastrana|Pío XII|Colombia|Concha Espina|Cruz del Rayo|Avenida de América|Núñez de Balboa|Príncipe de Vergara|Ibiza|Sainz de Baranda|Estrella|Vinateros|Artilleros|Pavones|Valdebernardo|Vicálvaro|San Cipriano|Puerta de Arganda|Rivas Urbanizaciones|Rivas Futura|Rivas Vaciamadrid|La Poveda|Arganda del Rey'],
        '10': ['#005AA9', 'Hospital Infanta Sofía|Reyes Católicos|Baunatal|Manuel de Falla|Marqués de la Valdavia|La Moraleja|La Granja|Ronda de la Comunicación|Las Tablas|Montecarmelo|Tres Olivos|Fuencarral|Begoña|Chamartín|Plaza de Castilla|Cuzco|Santiago Bernabéu|Nuevos Ministerios|Gregorio Marañón|Alonso Martínez|Tribunal|Plaza de España|Príncipe Pío|Lago|Batán|Casa de Campo|Colonia Jardín|Aviación Española|Cuatro Vientos|Joaquín Vilumbrales|Puerta del Sur'],
        '11': ['#009B3A', 'Plaza Elíptica|Abrantes|Pan Bendito|San Francisco|Carabanchel Alto|La Peseta|La Fortuna'],
        '12': ['#A49A00', 'Puerta del Sur|Parque Lisboa|Alcorcón Central|Parque Oeste|Universidad Rey Juan Carlos|Móstoles Central|Pradillo|Hospital de Móstoles|Manuela Malasaña|Loranca|Hospital de Fuenlabrada|Parque Europa|Fuenlabrada Central|Parque de los Estados|Arroyo Culebro|Conservatorio|Alonso de Mendoza|Getafe Central|Juan de la Cierva|El Casar|Los Espartales|El Bercial|El Carrascal|Julián Besteiro|Casa del Reloj|Hospital Severo Ochoa|Leganés Central|San Nicasio|Puerta del Sur'],
        'R': ['#FFFFFF', 'Ópera|Príncipe Pío']
    };
    // Posición aproximada (km desde Sol: x al este, y al norte) de cruces y cabeceras; el resto se reparte entre ellas.
    var POS = {
        'Sol': [0, 0], 'Ópera': [-0.8, 0.1], 'Callao': [-0.4, 0.5], 'Gran Vía': [0.1, 0.6], 'Tribunal': [0.2, 1.3], 'Bilbao': [0.5, 1.7], 'Alonso Martínez': [0.9, 1.3],
        'Banco de España': [1, 0.3], 'Plaza de España': [-1, 1], 'San Bernardo': [-0.1, 1.8], 'Argüelles': [-1, 1.9], 'Moncloa': [-1.3, 2.5], 'Príncipe Pío': [-1.6, 0.7],
        'Canal': [0, 2.6], 'Cuatro Caminos': [0.3, 3.1], 'Guzmán el Bueno': [-0.5, 3.1], 'Nuevos Ministerios': [1.4, 3.4], 'Gregorio Marañón': [1.3, 2.4],
        'Núñez de Balboa': [2.1, 1.9], 'Diego de León': [2.4, 2.4], 'Avenida de América': [2.3, 3], 'Goya': [2.4, 1.1], 'Príncipe de Vergara': [2.2, 0.8],
        'Manuel Becerra': [3, 1.4], 'Ventas': [3.7, 1.5], 'Pueblo Nuevo': [5.6, 2.6], 'Mar de Cristal': [6, 5.8], 'Pinar de Chamartín': [3.5, 7.2], 'Colombia': [2.8, 4.6],
        'Plaza de Castilla': [1.4, 6], 'Chamartín': [2.4, 6.6], 'Tres Olivos': [1.6, 9.5], 'Paco de Lucía': [-1.8, 8.1], 'Pitis': [-3.5, 7.5],
        'Estación del Arte': [0.9, -0.9], 'Atocha': [1.3, -1.2], 'Pacífico': [2.6, -1.2], 'Valdecarros': [6.5, -6.5], 'Sainz de Baranda': [3.3, 0.2],
        'Legazpi': [0.6, -2.4], 'Plaza Elíptica': [-0.4, -3.3], 'Oporto': [-1.7, -3], 'Laguna': [-3, -2.2], 'Casa de Campo': [-5, -1.6], 'Puerta del Sur': [-6.5, -6],
        'El Casar': [0.5, -7.5], 'La Fortuna': [-5.5, -5], 'Las Rosas': [7, 0.5], 'Alameda de Osuna': [8.5, 6], 'Estadio Metropolitano': [8, 3],
        'Aeropuerto T4': [9, 9], 'Hospital del Henares': [17.5, 3.5], 'Coslada Central': [12, 1.5], 'Arganda del Rey': [20, -10], 'Rivas Vaciamadrid': [15, -7.5], 'Hospital Infanta Sofía': [2.5, 17], 'Las Tablas': [3, 11], 'Alcorcón Central': [-10.5, -6.5], 'Móstoles Central': [-15, -8], 'Hospital de Móstoles': [-14, -10.5], 'Loranca': [-12.5, -12.5], 'Fuenlabrada Central': [-10, -14], 'Conservatorio': [-6, -14], 'Getafe Central': [-1.5, -11.5], 'El Bercial': [-2.5, -9], 'Leganés Central': [-5.5, -10],  'Puerta de Arganda': [8, -1.5], 'Retiro': [1.7, 0.5], 'La Latina': [-0.5, -0.3], 'Embajadores': [0, -1]
    };
    var EST = {}, TRAZOS = {};
    Object.keys(LINEAS).forEach(function (n) {
        var st = LINEAS[n][1].split('|'), pts = [], i, j;
        var anc = []; st.forEach(function (s, k) { if (POS[s]) anc.push(k); });
        for (i = 0; i < st.length; i++) {
            if (POS[st[i]]) pts[i] = POS[st[i]];
            else { var a = anc.filter(function (k) { return k < i; }).pop(), b = anc.filter(function (k) { return k > i; })[0], t = (i - a) / (b - a);
                pts[i] = [POS[st[a]][0] + t * (POS[st[b]][0] - POS[st[a]][0]), POS[st[a]][1] + t * (POS[st[b]][1] - POS[st[a]][1])]; }
            (EST[st[i]] = EST[st[i]] || { p: pts[i], l: {} }).l[n] = true;
        }
        TRAZOS[n] = pts;
    });
    var NOMBRES = Object.keys(EST).sort(function (a, b) { return a.localeCompare(b, 'es'); });
    function cruces(a, b) { return NOMBRES.filter(function (s) { return EST[s].l[a] && EST[s].l[b]; }); }
    // Intercambiadores unidos por pasillo: cuentan como un solo cruce y vale cualquiera de sus nombres.
    var PASILLOS = [['Noviciado', 'Plaza de España'], ['Embajadores', 'Acacias']];
    function unidades(a, b) {
        var u = cruces(a, b).map(function (s) { return { n: [s], s: s, pas: false }; });
        PASILLOS.forEach(function (g) {
            var directo = u.filter(function (x) { return g.indexOf(x.s) >= 0; })[0];
            if (directo) { directo.n = g.slice(); return; }
            var ea = g.filter(function (s) { return EST[s] && EST[s].l[a]; }), eb = g.filter(function (s) { return EST[s] && EST[s].l[b]; });
            if (ea.length && eb.length) u.push({ n: g.slice(), s: g.join('–'), pas: true });
        });
        return u;
    }

    var mt = document.getElementById('mt'); if (mt) {
        var svgM = document.getElementById('mt-svg'), q = document.getElementById('mt-q'), lista = document.getElementById('mt-res'),
            elegidas = document.getElementById('mt-sel'), ok = document.getElementById('mt-ok'), sig = document.getElementById('mt-next'),
            msgM = document.getElementById('mt-msg'), pregunta = document.getElementById('mt-preg'), PREG = 5;
        var ronda = 0, aciertos = 0, par = null, sel = [], hecho = false, modo = 'cruces', fq = null;
        // Todas las parejas de líneas salen sin repetirse; el progreso se queda en este dispositivo.
        var TODAS = [], KS = Object.keys(LINEAS);
        KS.forEach(function (a, i) { KS.slice(i + 1).forEach(function (b) { TODAS.push(a + '-' + b); }); });
        function leer(k, def) { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; } }
        function guardar(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
        function marcar(k) { var v = leer('mt-vistas', []); if (v.indexOf(k) < 0) { v.push(k); guardar('mt-vistas', v); } }
        // Datos del modo friki: las 12 líneas enteras y el Ramal
        function nEst(n) { var v = {}; LINEAS[n][1].split('|').forEach(function (s) { v[s] = 1; }); return Object.keys(v).length; }
        // Correspondencias con Cercanías (fichas de línea del CRTM, leídas el 10-dic-2026; C-4 y C-8 cuentan como una línea cada una; la C-9 no toca el metro)
        var CER = {
            'Atocha': 'C-2 C-3 C-4 C-5 C-7 C-8 C-10', 'Chamartín': 'C-1 C-2 C-3 C-4 C-7 C-8 C-10', 'Nuevos Ministerios': 'C-2 C-3 C-4 C-7 C-8 C-10',
            'Colón': 'C-2 C-7 C-8 C-10', 'Sierra de Guadalupe': 'C-2 C-7 C-8', 'Puerta de Arganda': 'C-2 C-7 C-8', 'Coslada Central': 'C-2 C-7 C-8',
            'Sol': 'C-3 C-4', 'Villaverde Alto': 'C-4 C-5', 'Paco de Lucía': 'C-7 C-8', 'Pitis': 'C-7 C-8', 'Príncipe Pío': 'C-7 C-10', 'Méndez Álvaro': 'C-5 C-10',
            'Getafe Central': 'C-4', 'Aeropuerto T4': 'C-1', 'El Casar': 'C-3', 'Embajadores': 'C-5', 'Laguna': 'C-5', 'Aluche': 'C-5', 'Cuatro Vientos': 'C-5',
            'Alcorcón Central': 'C-5', 'Móstoles Central': 'C-5', 'Leganés Central': 'C-5', 'Fuenlabrada Central': 'C-5', 'Pirámides': 'C-10', 'Delicias': 'C-10'
        }, CERS = Object.keys(CER);
        // Longitud entre la primera y la última estación y tiempo de punta a punta (CRTM, capa M4_Tramos de sus datos abiertos, mayo de 2026):
        // suma de la longitud de cada tramo; el tiempo, con la velocidad comercial que da el CRTM para cada línea. Media de los dos sentidos;
        // la 6 y la 12, una vuelta entera; la 7, la 9 y la 10, sus dos tramos seguidos (sin contar el transbordo). Script: OBRA COMPLETA/informes/metro_crtm_tramos.py
        var KM = { '1': 21.7, '2': 13.3, '3': 16.6, '4': 14.2, '5': 22.5, '6': 23.5, '7': 28.0, '8': 15.8, '9': 39.4, '10': 38.2, '11': 6.8, '12': 40.6, 'R': 1.0 },
            MIN = { '1': 57, '2': 33, '3': 40, '4': 38, '5': 58, '6': 55, '7': 57, '8': 22, '9': 67, '10': 69, '11': 15, '12': 60, 'R': 3 };
        function nCer(e) { return CER[e].split(' ').length; }
        function lineasDe(e) { return KS.filter(function (l) { return LINEAS[l][1].split('|').indexOf(e) >= 0; }); }
        function opc(x) { return fq && fq.tipo === 'cer' ? '<span class="mt-chip">' + x + '</span>' : chip(x); }
        function resaltes() { if (fq.tipo !== 'cer') return par; var v = []; par.forEach(function (e) { lineasDe(e).forEach(function (l) { if (v.indexOf(l) < 0) v.push(l); }); }); return v; }
        function nCon(n) { return KS.filter(function (m) { return m !== n && unidades(n, m).length; }).length; }
        var botonFriki = document.createElement('button'); botonFriki.type = 'button'; botonFriki.className = 'jg-next mt-friki-btn'; botonFriki.hidden = !leer('mt-friki', false);
        sig.parentNode.insertBefore(botonFriki, sig.nextSibling);
        var opciones = document.createElement('div'); opciones.className = 'mt-op'; opciones.hidden = true;
        var caja = document.querySelector('#mt .mt-box'); caja.parentNode.insertBefore(opciones, caja.nextSibling);
        var extra = document.createElement('div'); extra.className = 'mt-extra'; extra.hidden = true;
        msgM.parentNode.parentNode.insertBefore(extra, msgM.parentNode.nextSibling);
        function rotuloFriki() { botonFriki.textContent = modo === 'friki' ? (es() ? '← Volver a los cruces' : '← Back to crossings') : (es() ? 'Modo friki 🤓' : 'Geek mode 🤓'); }
        botonFriki.addEventListener('click', function () { modo = modo === 'friki' ? 'cruces' : 'friki'; ronda = 0; aciertos = 0; rotuloFriki(); nueva(); });
        // x: -7..10, y: -8..10 (km) → viewBox 0..340 × 0..360
        function cmp(p) { var r = Math.hypot(p[0], p[1]); if (r <= 6) return p; var k = (6 + (r - 6) * 0.35) / r; return [p[0] * k, p[1] * k]; }
        function X(p) { return 20 + (cmp(p)[0] + 12) * 14.5; } function Y(p) { return 20 + (11 - cmp(p)[1]) * 14.5; }
        function chip(n) { return '<span class="mt-l" style="--c:' + (n === 'R' ? '#6b6b6b' : LINEAS[n][0]) + '">' + n + '</span>'; }
        function mapa(resaltar) {
            svgM.innerHTML = '';
            Object.keys(TRAZOS).forEach(function (n) {
                var on = !resaltar || resaltar.indexOf(n) >= 0;
                mk(svgM, 'polyline', { points: TRAZOS[n].map(function (p) { return X(p).toFixed(1) + ',' + Y(p).toFixed(1); }).join(' '), fill: 'none', stroke: n === 'R' ? '#6b6b6b' : LINEAS[n][0],
                    'stroke-width': on ? 5 : 3, opacity: on ? 1 : (resaltar ? 0.12 : 0.85), 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
            });
            if (resaltar) resaltar.forEach(function (n) { TRAZOS[n].forEach(function (p) { mk(svgM, 'circle', { cx: X(p), cy: Y(p), r: 2.2, fill: '#fff', stroke: LINEAS[n][0], 'stroke-width': 1.2 }); }); });
        }
        function nueva() {
            extra.hidden = true; extra.innerHTML = ''; rotuloFriki(); delete msgM.dataset.friki;
            if (modo === 'friki') return nuevaFriki();
            caja.hidden = false; opciones.hidden = true;
            var v = leer('mt-vistas', []), quedan = TODAS.filter(function (k) { return v.indexOf(k) < 0; });
            if (!quedan.length) { guardar('mt-vistas', []); quedan = TODAS.slice(); }
            par = quedan[Math.floor(Math.random() * quedan.length)].split('-'); sel = []; hecho = false; res = null; q.value = ''; q.disabled = false; lista.innerHTML = '';
            enunciado();
            msgM.textContent = es() ? 'Escribe y elige las estaciones. Si crees que no se cruzan, dale directamente a «Ya está».' : 'Type and pick the stations. If you think they never cross, just press «Done».';
            ok.hidden = false; sig.hidden = true; msgM.className = 'jg-msg'; pintarSel(); mapa(null);
        }
        function pintarSel() {
            elegidas.innerHTML = '';
            sel.forEach(function (s) { var b = document.createElement('button'); b.type = 'button'; b.className = 'mt-chip'; b.textContent = s + ' ×';
                b.onclick = function () { if (hecho) return; sel.splice(sel.indexOf(s), 1); pintarSel(); }; elegidas.appendChild(b); });
        }
        q.addEventListener('input', function () {
            lista.innerHTML = ''; var t = norm(q.value.trim()); if (t.length < 2) return;
            var m = NOMBRES.filter(function (s) { return norm(s).indexOf(t) >= 0 && sel.indexOf(s) < 0; });
            m.sort(function (a, b) { return (norm(b) === t) - (norm(a) === t) || (norm(b).indexOf(t) === 0) - (norm(a).indexOf(t) === 0); });
            m.slice(0, 6).forEach(function (s) { var li = document.createElement('li'); var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
                b.onclick = function () { sel.push(s); q.value = ''; lista.innerHTML = ''; pintarSel(); q.focus(); }; li.appendChild(b); lista.appendChild(li); });
        });
        q.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); var b = lista.querySelector('button'); if (b) b.click(); else if (!q.value.trim()) ok.click(); } });
        var res = null;
        function textoRes() {
            if (!res) return;
            var bien = res.u, mal = res.mal, txt;
            var nombres = bien.map(function (x) { return x.pas ? (es() ? 'el pasillo ' : 'the passage ') + x.s : x.s; });
            txt = bien.length === 0 ? (es() ? 'No se cruzan nunca.' : 'They never cross.') :
                (es() ? 'Se cruzan ' + (bien.length === 1 ? 'una vez: ' : bien.length + ' veces: ') : 'They cross ' + (bien.length === 1 ? 'once: ' : bien.length + ' times: ')) + nombres.join(', ') + '.';
            if (bien.some(function (x) { return x.pas; })) txt += ' ' + (es() ? '(Las estaciones unidas por pasillo cuentan como un solo cruce y vale cualquiera de los dos nombres.)' : '(Stations joined by a passage count as one crossing, and either name is fine.)');
            txt = (res.perfecto ? (es() ? '¡Perfecto! ' : 'Perfect! ') : (es() ? 'Casi. ' : 'Not quite. ')) + txt;
            if (mal.length) txt += ' ' + (es() ? 'Sobraban: ' : 'Not crossings: ') + mal.join(', ') + '.';
            txt += ' +' + res.pts + (es() ? ' puntos.' : ' points.');
            if (res.fin) txt += ' ' + (es() ? 'Partida terminada: ' + res.ac + ' de ' + PREG + ' perfectas.' : 'Game over: ' + res.ac + ' of ' + PREG + ' perfect.');
            if (msgM.dataset.friki) txt += ' ' + (es() ? '🤓 ¡Desbloqueado el modo friki!' : '🤓 Geek mode unlocked!');
            msgM.textContent = txt;
        }
        function curiosidad17() {
            extra.innerHTML = '<p><b>' + (es() ? 'Curiosidad guapa:' : 'Cool fact:') + '</b> ' + (es() ? 'la 1 y la 7 no comparten ninguna estación, pero en el plano sí se cruzan. Aquí lo explican:' : 'lines 1 and 7 share no station, yet they do cross on the map. Here is why:') + '</p>' +
                '<div class="mt-yt"><iframe src="https://www.youtube-nocookie.com/embed/dD19zJIeGvk" title="Metro de Madrid: líneas 1 y 7" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>';
            extra.hidden = false;
        }
        function nuevaFriki() {
            caja.hidden = true; ok.hidden = true; sig.hidden = true; hecho = false; msgM.className = 'jg-msg';
            var ac = leer('mt-friki-ok', 0), n = ac >= 10 ? 4 : ac >= 4 ? 3 : 2, tipo, ls, vs, mx, t = 0;
            do { var dado = Math.random(); tipo = dado < 0.2 ? 'est' : dado < 0.4 ? 'con' : dado < 0.6 ? 'cer' : dado < 0.8 ? 'min' : 'km'; ls = (tipo === 'cer' ? CERS : KS).slice().sort(function () { return Math.random() - 0.5; }).slice(0, n);
                vs = ls.map(function (l) { return tipo === 'est' ? nEst(l) : tipo === 'con' ? nCon(l) : tipo === 'min' ? MIN[l] : tipo === 'km' ? KM[l] : nCer(l); }); mx = Math.max.apply(0, vs);
            } while ((vs.filter(function (v) { return v === mx; }).length > 1 || (tipo === 'min' || tipo === 'km') && vs.some(function (v) { return v < mx && v > mx / (tipo === 'min' ? 1.1 : 1.05); })) && ++t < 200);
            par = ls; fq = { tipo: tipo, v: {}, n: n }; ls.forEach(function (l, i) { fq.v[l] = vs[i]; });
            enunciado(); mapa(null);
            msgM.textContent = es() ? 'Toca la línea que creas.' : 'Tap the line you think.';
            opciones.innerHTML = ''; opciones.hidden = false;
            par.forEach(function (n) { var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'mt-opb'; bt.innerHTML = opc(n); bt.onclick = function () { responderFriki(n); }; opciones.appendChild(bt); });
        }
        function textoFriki() {
            var u = fq.tipo === 'est' ? (es() ? ' estaciones' : ' stations') : fq.tipo === 'min' ? ' min' : fq.tipo === 'km' ? ' km' : fq.tipo === 'cer' ? (es() ? ' líneas de Cercanías' : ' Cercanías lines') : (es() ? ' líneas' : ' lines');
            msgM.textContent = (fq.bien ? (es() ? '¡Eso es! ' : 'Right! ') : (es() ? 'Nop. ' : 'Nope. ')) + par.map(function (l, i) { var v = fq.v[l];
                    if (fq.tipo === 'cer') return l + ': ' + v + (v === 1 ? (es() ? ' línea de Cercanías' : ' Cercanías line') : u) + ' (' + CER[l].split(' ').join(', ') + ')';
                    if (fq.tipo === 'min' || fq.tipo === 'km') return (es() ? (i ? 'la ' : 'La ') : (i ? 'line ' : 'Line ')) + l + ': ' + (fq.tipo === 'min' ? (es() ? 'unos ' : 'about ') : '') + (es() ? String(v).replace('.', ',') : v) + u;
                    return (es() ? (i ? 'la ' : 'La ') : (i ? 'line ' : 'Line ')) + l + ': ' + v + (v === 1 ? u.replace(/s$/, '') : u); }).join('; ') + '.' +
                (fq.tipo === 'con' ? ' ' + (es() ? '(Cuenta con cuántas otras líneas comparte estación o pasillo.)' : '(Counts how many other lines it shares a station or passage with.)') : '') +
                (fq.tipo === 'min' ? ' ' + (es() ? '(Calculado con la longitud y la velocidad comercial de cada línea del Consorcio de Transportes de Madrid, mayo de 2026; la 6 y la 12, una vuelta; sin contar transbordos.)' : '(Worked out from each line\'s length and commercial speed, Madrid Transport Consortium, May 2026; lines 6 and 12, one full loop; transfers not counted.)') : '') +
                (fq.tipo === 'km' ? ' ' + (es() ? '(De la primera a la última estación, según el Consorcio de Transportes de Madrid, mayo de 2026; la 6 y la 12, una vuelta.)' : '(First to last station, according to the Madrid Transport Consortium, May 2026; lines 6 and 12, one full loop.)') : '') +
                (fq.tipo === 'cer' ? ' ' + (es() ? '(Según el Consorcio de Transportes de Madrid, diciembre de 2026; la C-4 y la C-8 cuentan como una línea cada una.)' : '(According to the Madrid Transport Consortium, December 2026; C-4 and C-8 count as one line each.)') : '') + ' +' + fq.pts + (es() ? ' puntos.' : ' points.') +
                (fq.sube ? ' ' + (es() ? '🤓 Subes de nivel friki: ahora salen ' + (fq.n + 1) + ' líneas.' : '🤓 Geek level up: now ' + (fq.n + 1) + ' lines.') : '');
        }
        function responderFriki(n) {
            if (hecho) return; hecho = true;
            var mx = Math.max.apply(0, par.map(function (l) { return fq.v[l]; }));
            fq.bien = fq.v[n] === mx; fq.pts = fq.bien ? 40 + 20 * fq.n : 0;
            if (fq.bien) { var ac = leer('mt-friki-ok', 0) + 1; guardar('mt-friki-ok', ac); if (ac === 4 || ac === 10) fq.sube = true; }
            if (window.JGP) JGP.add('metro', fq.pts);
            opciones.querySelectorAll('button').forEach(function (bt, i) { bt.disabled = true; bt.classList.add(fq.v[par[i]] === mx ? 'mt-opb-ok' : 'mt-opb-ko'); });
            mapa(resaltes()); ronda++; textoFriki();
            msgM.className = 'jg-msg ' + (fq.bien ? 'jg-ok' : 'jg-ko');
            mt.classList.remove('jg-flash-ok', 'jg-flash-ko'); void mt.offsetWidth; mt.classList.add(fq.bien ? 'jg-flash-ok' : 'jg-flash-ko');
            sig.hidden = false; sig.disabled = false;
        }
        ok.addEventListener('click', function () {
            if (hecho) return; hecho = true; q.disabled = true; lista.innerHTML = '';
            var u = unidades(par[0], par[1]), usadas = [], mal = [];
            sel.forEach(function (s) { var k = u.filter(function (x) { return x.n.indexOf(s) >= 0 && usadas.indexOf(x) < 0; })[0]; if (k) usadas.push(k); else if (!u.some(function (x) { return x.n.indexOf(s) >= 0; })) mal.push(s); });
            var perfecto = usadas.length === u.length && !mal.length; if (perfecto) aciertos++;
            var ptsM = Math.max(0, usadas.length * 40 - mal.length * 20 - (u.length - usadas.length) * 10 + (perfecto ? (u.length ? 50 : 80) : 0)); if (window.JGP) JGP.add('metro', ptsM);
            mapa(par);
            var cajas = [];
            u.forEach(function (x) { x.n.forEach(function (s) { var p = EST[s].p, ok = usadas.indexOf(x) >= 0; mk(svgM, 'circle', { cx: X(p), cy: Y(p), r: 6, fill: ok ? '#7fd38a' : '#fff', stroke: '#1c1c1c', 'stroke-width': 2.5 });
                var w = s.length * 6.2 + 4, lx = X(p) + 9, ly = Y(p) + 4;
                if (lx + w > 395) lx = X(p) - 9 - w;
                for (var t = 0; t < 12 && cajas.some(function (c) { return lx < c[0] + c[2] && lx + w > c[0] && ly - 10 < c[1] && ly > c[1] - 10; }); t++) ly += (t % 2 ? -1 : 1) * 13 * (t + 1);
                cajas.push([lx, ly, w]);
                if (Math.abs(ly - Y(p) - 4) > 2) mk(svgM, 'line', { x1: X(p), y1: Y(p), x2: lx + (lx < X(p) ? w : 0), y2: ly - 4, stroke: '#1c1c1c', 'stroke-width': 0.8 });
                mk(svgM, 'text', { x: lx, y: ly, 'font-size': 11, 'font-weight': 700, fill: '#1c1c1c', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' }, (ok ? '✓ ' : '') + s); }); });
            ronda++;
            res = { u: u, mal: mal, perfecto: perfecto, pts: ptsM, fin: ronda >= PREG, ac: aciertos };
            if (ronda >= PREG) { ronda = 0; aciertos = 0; }
            marcar(par.join('-'));
            if (res.fin && !leer('mt-friki', false)) { guardar('mt-friki', true); botonFriki.hidden = false; rotuloFriki(); msgM.dataset.friki = '1'; }
            textoRes(); ok.hidden = true; sig.hidden = false; sig.disabled = true;
            if (par.join('-') === '1-7') curiosidad17();
            msgM.className = 'jg-msg ' + (perfecto ? 'jg-ok' : usadas.length ? 'jg-meh' : 'jg-ko');
            mt.classList.remove('jg-flash-ok', 'jg-flash-ko'); void mt.offsetWidth; mt.classList.add(perfecto ? 'jg-flash-ok' : 'jg-flash-ko');
            setTimeout(function () { sig.disabled = false; }, 2500);
        });
        function enunciado() {
            if (modo === 'friki') { var ch = par.map(opc), lista = ch.slice(0, -1).join(', ') + (es() ? ' o ' : ' or ') + ch[ch.length - 1];
                if (fq.tipo === 'cer') { pregunta.innerHTML = '🤓 ' + (es() ? 'Modo friki · ' + fq.n + ' estaciones: ¿cuál conecta con <b>más líneas de Cercanías</b>: ' : 'Geek mode · ' + fq.n + ' stations: which connects with <b>the most Cercanías lines</b>: ') + lista + '?'; return; }
                pregunta.innerHTML = '🤓 ' + (es() ? 'Modo friki · ' + fq.n + ' líneas: ' : 'Geek mode · ' + fq.n + ' lines: ') + (fq.tipo === 'est' ? (es() ? '¿cuál tiene <b>más estaciones</b>: ' : 'which has <b>the most stations</b>: ') : fq.tipo === 'min' ? (es() ? '¿en cuál se tarda <b>más de punta a punta</b>: ' : 'which takes <b>longest end to end</b>: ') : fq.tipo === 'km' ? (es() ? '¿cuál es <b>más larga en kilómetros</b>: ' : 'which is <b>longest in kilometres</b>: ') : (es() ? '¿cuál conecta con <b>más líneas de metro</b>: ' : 'which connects with <b>the most metro lines</b>: ')) + lista + '?'; return; }
            var vis = leer('mt-vistas', []).length;
            pregunta.innerHTML = '<small class="mt-prog">' + (es() ? 'Parejas descubiertas: ' : 'Pairs discovered: ') + vis + '/' + TODAS.length + '</small><br>' + (es() ? 'Pregunta ' : 'Question ') + (ronda + (hecho ? 0 : 1) || PREG) + '/' + PREG + ': ' + (es() ? '¿en qué estaciones se cruzan las líneas ' : 'at which stations do lines ') + chip(par[0]) + (es() ? ' y ' : ' and ') + chip(par[1]) + (es() ? '?' : ' cross?'); }
        document.querySelectorAll('[data-set-lang]').forEach(function (bt) { bt.addEventListener('click', function () { rotuloFriki(); enunciado(); if (modo === 'friki') { if (hecho) textoFriki(); else msgM.textContent = es() ? 'Toca la línea que creas.' : 'Tap the line you think.'; return; } if (par.join('-') === '1-7' && hecho) curiosidad17(); if (hecho) textoRes(); else msgM.textContent = es() ? 'Escribe y elige las estaciones. Si crees que no se cruzan, dale directamente a «Ya está».' : 'Type and pick the stations. If you think they never cross, just press «Done».'; }); });
        sig.addEventListener('click', nueva);
        nueva();
    }

    /* ---------- La parábola ---------- */
    var pb = document.getElementById('pb'); if (pb) {
        var svgP = document.getElementById('pb-svg'), msgP = document.getElementById('pb-msg'), sigP = document.getElementById('pb-next'), preP = document.getElementById('pb-preg');
        var X0 = -10, X1 = 10, Y0 = -3, Y1 = 15, W = 300, H = 260, P = null, listo = false;
        function sx(x) { return (x - X0) / (X1 - X0) * W; } function sy(y) { return H - (y - Y0) / (Y1 - Y0) * H; }
        function ri(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }
        function fmt(v) { return (Math.round(v * 10) / 10).toString().replace('.', es() ? ',' : '.'); }
        function rejilla() {
            for (var g = X0; g <= X1; g++) mk(svgP, 'line', { x1: sx(g), x2: sx(g), y1: 0, y2: H, stroke: g === 0 ? '#1c1c1c' : '#e4e2d8', 'stroke-width': g === 0 ? 1.2 : 0.6 });
            for (g = Y0; g <= Y1; g++) mk(svgP, 'line', { y1: sy(g), y2: sy(g), x1: 0, x2: W, stroke: g === 0 ? '#1c1c1c' : '#e4e2d8', 'stroke-width': g === 0 ? 1.2 : 0.6 });
        }
        function punto(x, y, col, txt, izq) {
            mk(svgP, 'circle', { cx: sx(x), cy: sy(y), r: 4.5, fill: col });
            mk(svgP, 'text', { x: sx(x) + (izq ? -6 : 6), y: sy(y) - 6, 'font-size': 11, fill: col, 'text-anchor': izq ? 'end' : 'start', stroke: '#fdfcf6', 'stroke-width': 3, 'paint-order': 'stroke' }, txt);
        }
        // Niveles (5-dic-2026): como «Adivina el centro», tandas de 5 tiros con una media mínima para pasar.
        var TIROS_P = 5, NIVP = [
            { t: 'par', es: 'Parábolas', en: 'Parabolas', min: 55 },
            { t: 'par', es: 'Parábolas a ojo fino', en: 'Parabolas, sharp eye', min: 70 },
            { t: 'exp', es: 'Exponenciales', en: 'Exponentials', min: 60 },
            { t: 'exp', es: 'Exponenciales a ojo fino', en: 'Exponentials, sharp eye', min: 72 },
            { t: 'eli', es: 'Elipses', en: 'Ellipses', min: 65 },
            { t: 'eli', es: 'Elipses · nivel final', en: 'Ellipses · final level', min: 78 }
        ];
        var nivP = 0, notas = [], finP = false, enun = '';
        try { nivP = Math.min(+localStorage.getItem('pb-nivel') || 0, NIVP.length - 1); } catch (e) {}
        function famaP() { var g = null; try { g = localStorage.getItem('pb-ganador'); } catch (e) {} var t = document.querySelector('.pb-fama-tu'); if (t) t.hidden = !g; }
        famaP();
        function cabeceraP() {
            var L = NIVP[nivP], n = notas.length, suma = notas.reduce(function (x, y) { return x + y; }, 0), quedan = TIROS_P - n;
            var bolas = ''; for (var i = 0; i < TIROS_P; i++) { var v = notas[i]; bolas += v == null ? '<i' + (i === n ? ' class="ya"' : '') + '></i>' : '<i class="' + (v >= 80 ? 'ok' : v >= 40 ? 'meh' : 'ko') + '">' + v + '</i>'; }
            var falta = '';
            if (n && quedan) { var nec = L.min * TIROS_P - suma;
                falta = nec <= 0 ? (es() ? '¡Ya tienes el nivel asegurado!' : 'Level already in the bag!')
                    : nec > 100 * quedan ? (es() ? 'Ya no llegas a la media: acaba la tanda y repite.' : 'You can no longer reach the average: finish and retry.')
                    : (es() ? 'Para pasar te faltan <b>' + nec + '</b> puntos en ' + quedan + (quedan === 1 ? ' tiro' : ' tiros') + ' (media de ' + Math.ceil(nec / quedan) + ').' : 'To pass you need <b>' + nec + '</b> more in ' + quedan + (quedan === 1 ? ' throw' : ' throws') + ' (average ' + Math.ceil(nec / quedan) + ').'); }
            preP.innerHTML = '<b>' + (es() ? 'Nivel ' : 'Level ') + (nivP + 1) + '/' + NIVP.length + ' · ' + (es() ? L.es : L.en) + '</b><br>' +
                (es() ? 'Tiro ' : 'Throw ') + Math.min(n + (listo ? 0 : 1), TIROS_P) + '/' + TIROS_P + ' · ' + (es() ? 'Media para pasar: ' : 'Average to pass: ') + L.min +
                (n ? ' · ' + (es() ? 'Tu media: ' : 'Your average: ') + Math.round(suma / n) : '') +
                '<span class="jg-tiros">' + bolas + '</span>' + (falta ? '<span class="jg-falta">' + falta + '</span>' : '') + '<span class="pb-enun">' + enun + '</span>';
        }
        function nuevaP() {
            svgP.innerHTML = ''; listo = false; sigP.hidden = true; rejilla();
            var tipo = NIVP[nivP].t;
            if (tipo === 'par') {
                var h = ri(-3, 3), k = ri(-2, 3), lado = Math.random() < 0.5 ? 1 : -1, d = ri(1, 3), a = [0.5, 1, 1.5, 2][ri(0, 3)];
                while (k + a * d * d > 12) d--;
                var yObj; do { yObj = ri(k + 1, 13); } while (Math.abs(yObj - (k + a * d * d)) < 1);
                var xObj = h + lado * Math.sqrt((yObj - k) / a);
                if (Math.abs(xObj) > 9.5) { svgP.innerHTML = ''; return nuevaP(); }
                P = { tipo: 'par', h: h, k: k, a: a, y: yObj, x: xObj, ref: h, f: function (x) { return k + a * (x - h) * (x - h); } };
                mk(svgP, 'line', { x1: 0, x2: W, y1: sy(yObj), y2: sy(yObj), stroke: '#8a4fa8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' });
                punto(h, k, '#1c1c1c', 'V(' + h + ', ' + k + ')');
                punto(h + lado * d, k + a * d * d, '#2d7fb8', 'P(' + (h + lado * d) + ', ' + fmt(k + a * d * d) + ')', lado < 0);
                P.ec = 'y = ' + (a === 1 ? '' : fmt(a)) + (h === 0 ? 'x²' : '(x ' + (h < 0 ? '+ ' + (-h) : '− ' + h) + ')²') + (k === 0 ? '' : k < 0 ? ' − ' + (-k) : ' + ' + k);
                enun = (es() ? 'Una parábola que mira hacia arriba tiene el vértice en <b>V</b> y pasa por <b>P</b>. ¿Dónde corta la línea morada <b>y = ' + yObj + '</b>, ' + (lado > 0 ? 'a la derecha' : 'a la izquierda') + ' del vértice? Toca ese punto.'
                    : 'An upward parabola has its vertex at <b>V</b> and passes through <b>P</b>. Where does it meet the purple line <b>y = ' + yObj + '</b>, to the ' + (lado > 0 ? 'right' : 'left') + ' of the vertex? Tap that point.');
            } else if (tipo === 'eli') {
                // Elipse de centro C(h, k) y semiejes a (horizontal) y b (vertical): se ven C, el vértice derecho R y el de arriba T.
                var h = ri(-3, 3), k = ri(3, 7), a = ri(3, 6), b = ri(3, 6), lado = Math.random() < 0.5 ? 1 : -1, yObj;
                do { yObj = k + ri(-b + 1, b - 1); } while (yObj === k);
                var xObj = h + lado * a * Math.sqrt(1 - Math.pow((yObj - k) / b, 2));
                P = { tipo: 'eli', y: yObj, x: xObj, ref: h, dib: function () { var d = ''; for (var t = 0; t <= 6.30; t += 0.05) d += (d ? ' L' : 'M') + sx(h + a * Math.cos(t)).toFixed(1) + ' ' + sy(k + b * Math.sin(t)).toFixed(1); return d + ' Z'; } };
                mk(svgP, 'line', { x1: 0, x2: W, y1: sy(yObj), y2: sy(yObj), stroke: '#8a4fa8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' });
                punto(h, k, '#1c1c1c', 'C(' + h + ', ' + k + ')');
                punto(h + a, k, '#2d7fb8', 'R(' + (h + a) + ', ' + k + ')');
                punto(h, k + b, '#2d7fb8', 'T(' + h + ', ' + (k + b) + ')');
                P.ec = '(x ' + (h < 0 ? '+ ' + (-h) : '− ' + h) + ')²/' + a * a + ' + (y ' + (k < 0 ? '+ ' + (-k) : '− ' + k) + ')²/' + b * b + ' = 1';
                enun = es() ? 'Una elipse tiene el centro en <b>C</b>; <b>R</b> es su punto más a la derecha y <b>T</b> el más alto. ¿Dónde corta la línea morada <b>y = ' + yObj + '</b>, ' + (lado > 0 ? 'a la derecha' : 'a la izquierda') + ' del centro? Toca ese punto.'
                    : 'An ellipse is centred at <b>C</b>; <b>R</b> is its rightmost point and <b>T</b> its highest. Where does it meet the purple line <b>y = ' + yObj + '</b>, to the ' + (lado > 0 ? 'right' : 'left') + ' of the centre? Tap that point.';
            } else {
                // Exponencial y = c + 2^((x − x0)/s): la asíntota y = c, y dos puntos que muestran cuánto tarda en duplicarse.
                var c = ri(-2, 1), x0 = ri(-7, -2), s = [1, 1.5, 2, 2.5][ri(0, 3)], yE = ri(c + 5, 14), xE = x0 + s * Math.log2(yE - c);
                if (xE > 9.5 || x0 + s > 9) { svgP.innerHTML = ''; return nuevaP(); }
                P = { tipo: 'exp', y: yE, x: xE, ref: x0, f: function (x) { return c + Math.pow(2, (x - x0) / s); } };
                mk(svgP, 'line', { x1: 0, x2: W, y1: sy(c), y2: sy(c), stroke: '#999', 'stroke-width': 1.2, 'stroke-dasharray': '2 3' });
                mk(svgP, 'text', { x: 4, y: sy(c) + 12, 'font-size': 10, fill: '#777' }, (es() ? 'asíntota y = ' : 'asymptote y = ') + c);
                mk(svgP, 'line', { x1: 0, x2: W, y1: sy(yE), y2: sy(yE), stroke: '#8a4fa8', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' });
                punto(x0, c + 1, '#1c1c1c', 'A(' + x0 + ', ' + (c + 1) + ')', true);
                punto(x0 + s, c + 2, '#2d7fb8', 'B(' + fmt(x0 + s) + ', ' + (c + 2) + ')');
                P.ec = 'y = ' + c + ' + 2^((x ' + (x0 < 0 ? '+ ' + (-x0) : '− ' + x0) + ')/' + fmt(s) + ')';
                enun = es() ? 'Una exponencial que crece se acerca a la asíntota gris por la izquierda y pasa por <b>A</b> y <b>B</b>: de A a B, su distancia a la asíntota se duplica. ¿Dónde corta la línea morada <b>y = ' + yE + '</b>? Toca ese punto.'
                    : 'A growing exponential hugs the grey asymptote on the left and passes through <b>A</b> and <b>B</b>: from A to B its distance to the asymptote doubles. Where does it meet the purple line <b>y = ' + yE + '</b>? Tap that point.';
            }
            msgP.textContent = ''; msgP.className = 'jg-msg'; cabeceraP();
        }
        svgP.addEventListener('click', function (ev) {
            if (listo) return; listo = true;
            var pt = svgP.createSVGPoint(); pt.x = ev.clientX; pt.y = ev.clientY; var m = pt.matrixTransform(svgP.getScreenCTM().inverse());
            var xu = X0 + m.x / W * (X1 - X0), dx = Math.abs(xu - P.x), ancho = Math.max(1.5, Math.abs(P.x - P.ref));
            var pts = Math.max(0, Math.round(100 * (1 - dx / ancho)));
            var dd = ''; if (P.dib) dd = P.dib(); else for (var x = X0; x <= X1; x += 0.05) { var y = P.f(x); if (y <= Y1 + 1) dd += (dd ? ' L' : 'M') + sx(x).toFixed(1) + ' ' + sy(y).toFixed(1); }
            mk(svgP, 'path', { d: dd, fill: 'none', stroke: '#2d7fb8', 'stroke-width': 2 });
            mk(svgP, 'line', { x1: sx(xu), x2: sx(P.x), y1: sy(P.y), y2: sy(P.y), stroke: '#d14b4b', 'stroke-width': 3 });
            mk(svgP, 'circle', { cx: sx(P.x), cy: sy(P.y), r: 5, fill: '#1c1c1c' });
            mk(svgP, 'circle', { cx: sx(xu), cy: sy(P.y), r: 5, fill: '#d14b4b', stroke: '#fff', 'stroke-width': 1.5 });
            notas.push(pts); if (window.JGP) JGP.add('parabola', pts);
            var txt = (es() ? 'Era x = ' + fmt(P.x) + ' y has dicho ' + fmt(xu) + ': +' + pts + ' puntos. La curva: ' : 'It was x = ' + fmt(P.x) + ' and you said ' + fmt(xu) + ': +' + pts + ' points. The curve: ') + P.ec + '.';
            var L = NIVP[nivP]; finP = false;
            if (notas.length >= TIROS_P) {
                var media = Math.round(notas.reduce(function (x, y) { return x + y; }, 0) / notas.length), pasa = media >= L.min;
                txt += ' ' + (es() ? 'Media del nivel: ' + media + '. ' : 'Level average: ' + media + '. ');
                if (pasa && nivP === NIVP.length - 1) { try { localStorage.setItem('pb-ganador', new Date().toISOString().slice(0, 10)); } catch (e) {} famaP(); var win = document.getElementById('pb-win'); if (win) { win.hidden = false; win.classList.remove('on'); void win.offsetWidth; win.classList.add('on'); } txt += es() ? '¡Te has pasado La parábola entera!' : 'You beat The parabola!'; finP = 'reset'; }
                else if (pasa) { if (window.JGP) JGP.add('parabola', 100 * (nivP + 1)); txt += (es() ? '+' + 100 * (nivP + 1) + ' de bonus. ¡Nivel superado!' : '+' + 100 * (nivP + 1) + ' bonus. Level passed!') + (NIVP[nivP + 1].t !== L.t ? (es() ? (NIVP[nivP + 1].t === 'exp' ? ' Desbloqueas las exponenciales.' : ' Desbloqueas las elipses.') : (NIVP[nivP + 1].t === 'exp' ? ' Exponentials unlocked.' : ' Ellipses unlocked.')) : ''); finP = 'up'; }
                else { txt += es() ? 'Necesitabas ' + L.min + '. Inténtalo otra vez.' : 'You needed ' + L.min + '. Try again.'; finP = 'retry'; }
            }
            var et = finP === 'reset' ? ['Volver a empezar', 'Start again'] : finP === 'up' ? ['Siguiente nivel', 'Next level'] : finP === 'retry' ? ['Repetir nivel', 'Retry level'] : ['Siguiente', 'Next'];
            sigP.querySelector('[data-l="es"]').textContent = et[0]; sigP.querySelector('[data-l="en"]').textContent = et[1];
            msgP.textContent = txt;
            msgP.className = 'jg-msg ' + (pts >= 80 ? 'jg-ok' : pts >= 40 ? 'jg-meh' : 'jg-ko');
            sigP.hidden = false; cabeceraP();
        });
        sigP.addEventListener('click', function () {
            if (finP) {
                if (finP === 'up') nivP++; else if (finP === 'reset') { nivP = 0; var w = document.getElementById('pb-win'); if (w) w.hidden = true; }
                notas = []; finP = false;
                try { localStorage.setItem('pb-nivel', nivP); } catch (e) {}
            }
            nuevaP();
        });
        document.querySelectorAll('[data-set-lang]').forEach(function (bt) { bt.addEventListener('click', function () { setTimeout(cabeceraP, 0); }); });
        nuevaP();
    }
})();
