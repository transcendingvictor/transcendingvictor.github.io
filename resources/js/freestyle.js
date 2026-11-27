// Generador de palabras para entrenar freestyle (Recursos → Musicales → Entrenar freestyle).
// Easy: cosas concretas; hard: conceptos. Cambia cada N segundos (2-40, 10 por defecto; también se escribe el número).
(function () {
    var W = {
        easy: ['agua', 'fuego', 'luna', 'calle', 'metro', 'perro', 'gato', 'pizza', 'guitarra', 'espejo', 'reloj', 'ventana', 'playa', 'montaña',
            'tren', 'bicicleta', 'zapato', 'sombrero', 'móvil', 'cámara', 'libro', 'lápiz', 'mochila', 'nevera', 'sofá', 'almohada', 'paraguas',
            'semáforo', 'abuela', 'vecino', 'profesor', 'médico', 'payaso', 'pirata', 'robot', 'dinosaurio', 'cohete', 'estrella', 'nube', 'tormenta',
            'árbol', 'flor', 'río', 'puente', 'castillo', 'dragón', 'tortilla', 'café', 'chocolate', 'helado', 'cerveza', 'balón', 'portería',
            'gimnasio', 'discoteca', 'fiesta', 'cumpleaños', 'regalo', 'dinero', 'cartera', 'llave', 'puerta', 'coche', 'avión', 'barco', 'isla',
            'desierto', 'nieve', 'verano', 'invierno'],
        hard: ['nostalgia', 'algoritmo', 'paradoja', 'democracia', 'inflación', 'entropía', 'melancolía', 'burocracia', 'utopía', 'hipoteca', 'ego',
            'karma', 'vértigo', 'insomnio', 'efímero', 'metamorfosis', 'catarsis', 'ironía', 'privacidad', 'censura', 'monopolio', 'frontera',
            'herencia', 'rutina', 'ansiedad', 'libertad', 'conciencia', 'fotosíntesis', 'gravedad', 'átomo', 'galaxia', 'agujero negro',
            'inteligencia artificial', 'criptomoneda', 'influencer', 'algarabía', 'laberinto', 'epifanía', 'hipocresía', 'silencio', 'eco', 'sombra',
            'espejismo', 'cicatriz', 'destino', 'azar', 'deuda', 'soberbia', 'envidia', 'perdón', 'gentrificación', 'alquiler', 'precariedad', 'meme',
            'filtro', 'holograma', 'satélite', 'volcán', 'tsunami', 'vacuna', 'placebo', 'sinestesia', 'déjà vu', 'procrastinar', 'resaca',
            'madrugada', 'jet lag', 'tiempo', 'infinito', 'vacío']
    };
    var box = document.getElementById('fx-gen');
    if (!box) return;
    var word = document.getElementById('fx-word'), prog = document.getElementById('fx-prog'), play = document.getElementById('fx-play'),
        range = document.getElementById('fx-range'), sOut = document.getElementById('fx-s');
    var mode = 'easy', bag = [], t0 = 0, raf = 0, last = '', secs = 10;
    // Escala del deslizador: 10 s en el centro, logarítmica a cada lado (2 s a la izquierda, 40 s a la derecha)
    function toSecs(v) { v = +v; return v <= 50 ? 2 * Math.pow(5, v / 50) : 10 * Math.pow(4, (v - 50) / 50); }
    function toPos(x) { return x <= 10 ? 50 * Math.log(x / 2) / Math.log(5) : 50 + 50 * Math.log(x / 10) / Math.log(4); }
    function next() {
        if (!bag.length) {
            bag = W[mode].slice();
            for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), x = bag[i]; bag[i] = bag[j]; bag[j] = x; }
            if (bag[bag.length - 1] === last) bag.reverse();
        }
        last = bag.pop(); word.textContent = last; t0 = performance.now();
    }
    function tick() {
        var p = Math.min(1, (performance.now() - t0) / (secs * 1000));
        prog.style.width = (p * 100) + '%';
        if (p >= 1) next();
        raf = requestAnimationFrame(tick);
    }
    function setPlay(on) {
        cancelAnimationFrame(raf); raf = 0;
        box.classList.toggle('is-on', on);
        play.querySelector('[data-l="es"]').textContent = on ? 'Parar' : 'Empezar';
        play.querySelector('[data-l="en"]').textContent = on ? 'Stop' : 'Start';
        if (on) { next(); tick(); } else prog.style.width = '0';
    }
    play.addEventListener('click', function () { setPlay(!box.classList.contains('is-on')); });
    range.addEventListener('input', function () { secs = Math.round(toSecs(range.value)); sOut.value = secs; });
    sOut.addEventListener('change', function () {
        var x = Math.round(+sOut.value); if (!(x >= 2)) x = 2; if (x > 40) x = 40;
        secs = x; sOut.value = x; range.value = Math.round(toPos(x));
    });
    box.querySelectorAll('.fx-mode').forEach(function (b) {
        b.addEventListener('click', function () {
            mode = b.dataset.mode; bag = [];
            box.querySelectorAll('.fx-mode').forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
            if (box.classList.contains('is-on')) next();
        });
    });
})();
