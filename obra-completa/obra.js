const Obra = (() => {
  const el = (tag, attrs = {}, ...hijos) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v; else n.setAttribute(k, v);
    }
    for (const h of hijos) n.append(h);
    return n;
  };
  const cargar = () => fetch("datos/obra.json", { cache: "no-cache" }).then(r => r.json());
  const fecha = p => p.fecha_escritura || p.fecha_publicacion;
  const guardado = (k, v) => {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; }
  };

  // Idioma de la interfaz (en inglés, los poemas añaden su traducción bajo cada verso). Misma clave 'lang' y atributo
  // html[data-lang] que el resto de la web, para que la elección se comparta.
  const TEXTOS = {
    es: {
      titulo: "Obra completa", volver: "← Obra completa",
      entradilla: "Poemas desde 2016, ordenados por fecha.",  leyCs: "del blog", leyMb: "del blog", leyIg: "cancioncillas que vienen de Instagram; las subidas como reel, en el filtro Reels", leyBor: "borradores que guardé en los blogs y nunca publiqué", leyLib: "mis libretas de papel, con la foto de la página (si aún falta, lo pone)", leyYs: "«Yo Solita», mi chat de WhatsApp conmigo misma", leyRev: "revisado por mí; el círculo vacío, todavía sin revisar", leyDed: "código de dedicatoria: una pista de a quién va, no necesariamente un nombre",
      buscar: "Buscar un título o un verso…", todo: "Todo", poemas: "Ciencias sociales", banales: "Mentiras banales",
      cualquier: "Cualquier tema", chips: { poema: "Poemas", cancioncilla: "Cancioncillas", tema: "Temas", cs: "Ciencias sociales", banales: "Mentiras banales", instagram: "Instagram", reel: "Reels", single: "Singles", inedito: "Inéditos", borradores: "Borradores", libreta: "Libreta", yosolita: "Yo Solita", recuerdo: "Recuerdos", si: "♥ Tus me gusta", temas: "Temas", limpiar: "Quitar filtros", es: "En español", en: "En inglés" }, vacio: "Nada por aquí.", cuenta: n => n === 1 ? "1 pieza" : `${n} piezas`, dedicada: "Dedicada a…", banalesMeta: "mentiras banales · ", comentado: " · comentado", revisado: "Revisado por mí", sinRevisar: "Sin revisar",
      noEncuentro: "No encuentro esa pieza.", publicado: f => ` · publicado el ${f}`, escrito: f => `Escrito hacia el ${f}`, escritoAprox: (parte, m, a) => `Escrito hacia ${["principios", "mediados", "finales"][parte]} de ${m} de ${a}`, primero: "Mi primer poema publicado", escritoAntes: f => `Escrito antes de ${f}`, escritoHacia: f => `Escrito hacia ${f}`, escuchar: "▶ Escucharla", tema: "Temas", reel: "▶ Verla en Instagram", cancioncilla: "Cancioncilla",
      leyRec: "historias de Instagram que no subí como reel", verReels: "▶ Ver los reels", verConLetra: "▶ Verla con la letra", verReel: "Ver el reel", soloReels: "Solo reels", conLetra: "Con letra", cerrar: "Cerrar", megusta: "Me gusta", abrirPieza: "Abrir la pieza", sonido: "Activar el sonido", anterior: "Anterior", siguiente: "Siguiente",
      historia: "Historia", elOriginal: "El original", fotoOriginal: "Foto del original", comentarioForma: "Comentario de la forma", quitarColores: "Quitar colores", ponerColores: "Poner colores", imagen: "Imagen del poema", explicacion: "Explicación", temas: "Temas", figuras: "Figuras", personas: "Personas verbales", valoracion: "Mi valoración", anteriores: n => `Valoraciones anteriores (${n})`,
      analisis: "Análisis", capas: { forma: "Forma", sentido: "Sentido", referencia: "Referencias" }, provisional: "provisional",
      forma: "Forma", estrofa: "Estrofa", medida: "Medida", esquema: "Esquema",
      lectura: "Mi análisis", notaGeneral: "Nota general", videoclipPendiente: "👷 Videoclip en construcción", videoclip: "Videoclip", portada: "Portada",
      rasgos: { profundidad: "Profundidad", dureza: "Dureza", "pintar conceptos": "Pintar conceptos", sonoridad: "Sonoridad" },
      meses: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
      fechaLarga: (d, m, a) => d ? `${d} de ${m} de ${a}` : m ? `${m} de ${a}` : a,
    },
    en: {
      titulo: "Complete works", volver: "← Complete works",
      entradilla: "Poems since 2016, in date order, mostly in Spanish.",  leyCs: "from the blog", leyMb: "from the blog", leyIg: "little songs from Instagram; those posted as reels, under the Reels filter", leyBor: "drafts I saved on the blogs and never published", leyLib: "my paper notebooks, with a photo of the page (it says so if still missing)", leyYs: "«Yo Solita», my WhatsApp chat with myself", leyRev: "reviewed by me; the empty circle, not reviewed yet", leyDed: "dedication code: a clue to who it is for, not necessarily a name",
      buscar: "Search a title or a line…", todo: "All", poemas: "Ciencias sociales", banales: "Mentiras banales",
      cualquier: "Any theme", chips: { poema: "Poems", cancioncilla: "Little songs", tema: "Raps and songs", cs: "Ciencias sociales", banales: "Mentiras banales", instagram: "Instagram", reel: "Reels", single: "Singles", inedito: "Unpublished", borradores: "Drafts", libreta: "Notebook", yosolita: "Yo Solita", recuerdo: "Memories", si: "♥ Your likes", temas: "Themes", limpiar: "Clear filters", es: "In Spanish", en: "In English" }, vacio: "Nothing here.", cuenta: n => n === 1 ? "1 piece" : `${n} pieces`, dedicada: "Dedicated to…", banalesMeta: "mentiras banales · ", comentado: " · annotated", revisado: "Reviewed by me", sinRevisar: "Not reviewed yet",
      noEncuentro: "I can't find that piece.", publicado: f => ` · published ${f}`, escrito: f => `Written around ${f}`, escritoAprox: (parte, m, a) => `Written around ${["early", "mid", "late"][parte]} ${m} ${a}`, primero: "My first published poem", escritoAntes: f => `Written before ${f}`, escritoHacia: f => `Written around ${f}`, escuchar: "▶ Listen", tema: "Raps and songs", reel: "▶ Watch it on Instagram", cancioncilla: "Little song",
      leyRec: "Instagram stories I never posted as reels", verReels: "▶ Watch the reels", verConLetra: "▶ Watch it with the lyrics", verReel: "Watch the reel", soloReels: "Reels only", conLetra: "With lyrics", cerrar: "Close", megusta: "Like", abrirPieza: "Open the piece", sonido: "Turn sound on", anterior: "Previous", siguiente: "Next",
      historia: "Story", elOriginal: "The original", fotoOriginal: "Photo of the original", comentarioForma: "Commentary on the form", quitarColores: "Remove colours", ponerColores: "Show colours", imagen: "Image of the poem", explicacion: "Explanation", temas: "Themes", figuras: "Figures", personas: "Verb persons", valoracion: "My rating", anteriores: n => `Earlier ratings (${n})`,
      analisis: "Analysis", capas: { forma: "Form", sentido: "Meaning", referencia: "References" }, provisional: "placeholder",
      forma: "Form", estrofa: "Stanza", medida: "Metre", esquema: "Rhyme scheme",
      lectura: "My analysis", notaGeneral: "Overall score", videoclipPendiente: "👷 Music video under construction", videoclip: "Music video", portada: "Cover",
      rasgos: { profundidad: "Depth", dureza: "Harshness", "pintar conceptos": "Painting concepts", sonoridad: "Sound" },
      meses: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
      fechaLarga: (d, m, a) => d ? `${d} ${m} ${a}` : m ? `${m} ${a}` : a,
    },
  };
  const idiomaInicial = () => {
    const q = new URLSearchParams(location.search).get("lang");
    const l = q || guardado("lang");
    return l === "en" ? "en" : "es";
  };
  let lang = idiomaInicial();
  const T = k => TEXTOS[lang][k];
  const fechaLarga = f => {
    const [a, m, d] = f.split("-");
    return T("fechaLarga")(d ? +d : "", m ? T("meses")[+m - 1] : "", a);
  };
  const escritoAprox = (f, antes) => {
    const [a, m, d] = f.split("-");
    if (antes) return T("escritoAntes")(fechaLarga(f));
    if (!d) return T("escritoHacia")(fechaLarga(f));
    return T("escritoAprox")(+d <= 10 ? 0 : +d <= 20 ? 1 : 2, T("meses")[+m - 1], a);
  };
  const traducirEstaticos = () => {
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    document.querySelectorAll("[data-t]").forEach(n => { n.textContent = T(n.dataset.t); });
    document.querySelectorAll("[data-t-placeholder]").forEach(n => { n.placeholder = T(n.dataset.tPlaceholder); });
  };
  const selectorIdioma = alCambiar => {
    const caja = document.getElementById("idioma");
    if (!caja) return;
    caja.className = "idioma";
    const pintar = () => caja.replaceChildren(...["es", "en"].map(l => {
      const b = el("button", { type: "button", "aria-pressed": String(l === lang) }, l.toUpperCase());
      b.addEventListener("click", () => {
        if (l === lang) return;
        lang = l; guardado("lang", l); traducirEstaticos(); pintar(); alCambiar();
      });
      return b;
    }));
    pintar();
  };

  // Pluma de los poemas: un tono de azul por blog (las cancioncillas llevan su nota en morado)
  const PLUMA = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.2 3.8c-5.5-.6-11 3.4-12.6 9.6L6 20"/><path d="M20.2 3.8c.5 6-4.3 11.2-10.6 10.8"/><path d="M9 11.5l5-1.5M10.5 8l4.5-1"/></svg>';
  function pluma(o) {
    const s = el("span", { class: "nota-musica pluma" + (o === "banales" ? " mb" : ""), "aria-label": T("chips").poema });
    s.innerHTML = PLUMA;
    return s;
  }

  // Me gusta: se guardan solo en este navegador (localStorage); no se mandan a ningún sitio
  const MG = "obra-megusta";
  const megusta = {
    lista: () => { try { return JSON.parse(guardado(MG) || "[]"); } catch (e) { return []; } },
    tiene: c => megusta.lista().includes(c),
    alternar: c => {
      const l = megusta.lista(), i = l.indexOf(c);
      if (i < 0) l.push(c); else l.splice(i, 1);
      guardado(MG, JSON.stringify(l));
      return i < 0;
    },
  };
  const CORAZON = '<svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
  const ALTAVOZ = '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H2v6h4l5 4z" fill="currentColor"/><path d="m22 9-6 6M16 9l6 6"/></svg>';
  function botonMegusta(c, clase = "") {
    const b = el("button", { type: "button", class: "megusta " + clase, "aria-label": T("megusta"), title: T("megusta") });
    b.innerHTML = CORAZON;
    const pintar = () => b.setAttribute("aria-pressed", String(megusta.tiene(c)));
    b.addEventListener("click", e => {
      e.preventDefault(); e.stopPropagation();
      const ahora = megusta.alternar(c);
      pintar();
      b.classList.remove("late"); void b.offsetWidth; if (ahora) b.classList.add("late");
    });
    pintar();
    b._pintar = pintar;
    return b;
  }

  // Visor de reels: un feed vertical (scroll-snap) en orden cronológico. Con letra, el verso que suena se
  // ilumina; «Solo reels» lo deja a pantalla grande, con el título y la fecha encima.
  function visor(lista, inicio, { empujar = true, alCerrar } = {}) {
    let solo = guardado("obra-solo-reels") === "1";
    let sonido = true, actual = -1, cerrado = false;
    const caja = el("div", { class: "visor", role: "dialog", "aria-modal": "true", "aria-label": "Reels" });
    const bCerrar = el("button", { type: "button", class: "visor-cerrar", "aria-label": T("cerrar"), title: T("cerrar") }, "✕");
    const bModo = el("button", { type: "button", class: "visor-modo" });
    const pintarModo = () => {
      bModo.textContent = solo ? T("conLetra") : T("soloReels");
      bModo.setAttribute("aria-pressed", String(solo));
      caja.classList.toggle("solo", solo);
    };
    const bArriba = el("button", { type: "button", class: "visor-flecha", "aria-label": T("anterior") }, "↑");
    const bAbajo = el("button", { type: "button", class: "visor-flecha", "aria-label": T("siguiente") }, "↓");
    const feed = el("div", { class: "visor-feed" });
    caja.append(el("div", { class: "visor-barra" }, bCerrar, bModo), feed, el("div", { class: "visor-flechas" }, bArriba, bAbajo));

    const slides = lista.map(p => {
      const r = p.reel;
      const v = el("video", { playsinline: "", "webkit-playsinline": "", preload: "none", poster: r.poster, loop: "" });
      v.dataset.src = r.video;
      const prog = el("span", { class: "reel-progreso" });
      const info = el("div", { class: "reel-info" },
        el("p", { class: "reel-titulo" }, el("span", { class: "simbolo" }, p.simbolo || "♪"), p.titulo),
        el("p", { class: "reel-fecha" }, fechaLarga(fecha(p)), " · ", el("a", { href: `poema.html?c=${p.codigo}` }, T("abrirPieza"))));
      const marco = el("div", { class: "reel-video" }, v, el("span", { class: "reel-pausa", "aria-hidden": "true" }, "▶"), prog, info);
      const mg = botonMegusta(p.codigo);
      const son = el("button", { type: "button", class: "reel-sonido", "aria-label": T("sonido"), title: T("sonido"), hidden: "" });
      son.innerHTML = ALTAVOZ;
      const col = el("div", { class: "reel-col" }, marco, el("div", { class: "reel-acciones" }, mg, son));
      // La letra oficial, verso a verso (los mismos versos que en la pieza)
      const versos = el("div", { class: "reel-versos" });
      const vs = [];
      p.texto.split("\n").forEach(l => {
        const t = l.trim();
        if (!t) { versos.append(el("span", { class: "estrofa" })); return; }
        if (l.startsWith("## ")) return;
        if (/^\*\*.+\*\*$/.test(t)) { versos.append(el("span", { class: "parte" }, t.slice(2, -2))); return; }
        const hablado = /^\*[^*].*\*$/.test(t);
        const n = el("span", { class: "v" + (hablado ? " hablado" : "") }, hablado ? t.slice(1, -1) : l.replace(/\*([^*]+)\*/g, "$1"));
        const k = vs.length;
        n.addEventListener("click", () => { if (r.versos[k] != null) { v.currentTime = r.versos[k]; if (v.paused) reproducir(s); } });
        vs.push(n);
        versos.append(n);
      });
      const letra = el("div", { class: "reel-letra" },
        el("h2", {}, el("span", { class: "simbolo" }, p.simbolo || "♪"), p.titulo),
        el("p", { class: "reel-fecha" }, fechaLarga(fecha(p)), " · ", el("a", { href: `poema.html?c=${p.codigo}` }, T("abrirPieza"))),
        versos);
      const nodo = el("section", { class: "reel-slide", "data-c": p.codigo }, col, letra);
      const s = { p, r, v, nodo, marco, vs, letra, prog, son, mg, idx: -2, tocado: 0 };
      ["wheel", "touchstart", "pointerdown"].forEach(ev => letra.addEventListener(ev, () => { s.tocado = Date.now(); }, { passive: true }));
      // Un toque pausa o sigue; dos toques seguidos, me gusta (como en los reels)
      let ultimoToque = 0, temporizador = null;
      marco.addEventListener("click", e => {
        if (e.target.closest("a, button")) return;
        const ahora = Date.now();
        if (ahora - ultimoToque < 300) {
          clearTimeout(temporizador); ultimoToque = 0;
          if (!megusta.tiene(p.codigo)) mg.click();
          const c = el("span", { class: "reel-corazon", "aria-hidden": "true" }); c.innerHTML = CORAZON;
          marco.append(c); setTimeout(() => c.remove(), 900);
          return;
        }
        ultimoToque = ahora;
        temporizador = setTimeout(() => { v.paused ? reproducir(s) : v.pause(); }, 260);
      });
      v.addEventListener("play", () => marco.classList.remove("pausado"));
      v.addEventListener("pause", () => marco.classList.add("pausado"));
      son.addEventListener("click", e => { e.stopPropagation(); sonido = true; v.muted = false; son.hidden = true; });
      feed.append(nodo);
      return s;
    });

    const reproducir = s => {
      s.v.muted = !sonido;
      const pr = s.v.play();
      if (pr) pr.then(() => { s.son.hidden = !s.v.muted; }).catch(() => {
        // Sin un toque antes, el navegador no deja sonar: arranca en silencio y sale el botón del sonido
        s.v.muted = true; s.son.hidden = false;
        s.v.play().catch(() => s.marco.classList.add("pausado"));
      });
    };
    // El verso que suena se ilumina; los ya dichos quedan en tinta y los que faltan, suaves
    const seguir = () => {
      if (cerrado) return;
      const s = slides[actual];
      if (s && s.r.versos.length) {
        const t = s.v.currentTime;
        let i = -1;
        s.r.versos.forEach((x, k) => { if (x != null && x <= t) i = k; });
        if (i !== s.idx) {
          s.idx = i;
          s.vs.forEach((n, k) => { n.classList.toggle("ahora", k === i); n.classList.toggle("dicho", k < i); });
          const n = s.vs[i];
          if (n && Date.now() - s.tocado > 4000 && s.letra.scrollHeight > s.letra.clientHeight + 4)
            s.letra.scrollTo({ top: n.offsetTop - s.letra.clientHeight / 2 + n.offsetHeight / 2, behavior: "smooth" });
        }
        if (s.v.duration) s.prog.style.transform = `scaleX(${t / s.v.duration})`;
      }
      requestAnimationFrame(seguir);
    };
    const activar = k => {
      if (k < 0 || k === actual) return;
      actual = k;
      slides.forEach((s, j) => {
        if (Math.abs(j - k) <= 1 && !s.v.getAttribute("src")) { s.v.preload = j === k ? "auto" : "metadata"; s.v.src = s.v.dataset.src; }
        if (j !== k) s.v.pause();
      });
      const s = slides[k];
      s.mg._pintar();
      reproducir(s);
      history.replaceState(history.state, "", `#reel=${s.p.codigo}`);
    };
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting && e.intersectionRatio >= 0.6) activar(slides.findIndex(s => s.nodo === e.target));
    }), { root: feed, threshold: [0.6] });
    slides.forEach(s => io.observe(s.nodo));

    const ir = d => {
      const k = Math.max(0, Math.min(slides.length - 1, actual + d));
      feed.scrollTo({ top: slides[k].nodo.offsetTop, behavior: "smooth" });
    };
    const teclas = e => {
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); ir(1); }
      else if (e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); ir(-1); }
      else if (e.key === " " && slides[actual]) { e.preventDefault(); const v = slides[actual].v; v.paused ? reproducir(slides[actual]) : v.pause(); }
    };
    const alVolver = () => cerrar(true);
    function cerrar(desdeHistoria) {
      if (cerrado) return;
      cerrado = true;
      slides.forEach(s => { s.v.pause(); s.v.removeAttribute("src"); s.v.load(); });
      io.disconnect();
      caja.remove();
      document.body.classList.remove("con-visor");
      document.removeEventListener("keydown", teclas);
      window.removeEventListener("popstate", alVolver);
      if (desdeHistoria !== true) {
        if (empujar) history.back();
        else history.replaceState(null, "", location.pathname + location.search);
      }
      if (alCerrar) alCerrar();
    }
    bCerrar.addEventListener("click", () => cerrar());
    bModo.addEventListener("click", () => { solo = !solo; guardado("obra-solo-reels", solo ? "1" : "0"); pintarModo(); slides[actual] && slides[actual].nodo.scrollIntoView(); });
    bArriba.addEventListener("click", () => ir(-1));
    bAbajo.addEventListener("click", () => ir(1));
    document.addEventListener("keydown", teclas);
    pintarModo();
    if (empujar) history.pushState({ visor: 1 }, "", `#reel=${lista[inicio].codigo}`);
    window.addEventListener("popstate", alVolver);
    document.body.classList.add("con-visor");
    document.body.append(caja);
    feed.scrollTop = slides[inicio].nodo.offsetTop;
    activar(inicio);
    requestAnimationFrame(seguir);
    bCerrar.focus({ preventScroll: true });
  }

  function indice() {
    const caja = document.getElementById("indice");
    const buscar = document.getElementById("buscar");
    const chips = document.getElementById("chips");
    traducirEstaticos();
    // Mismos colores que el resto de la web; dentro de un año se van alternando
    const COLORES = ["#e5d8f7", "#fcd8d8", "#c4e6cc", "#fde7b0", "#d6e6f7"];
    const cuenta = el("p", { class: "cuenta" });
    caja.before(cuenta);
    cargar().then(piezas => {
      // Filtros de pulsar: dentro de una fila se suman (o), entre filas se cruzan (y); sin nada marcado, todo
      const origen = p => p.recuerdo ? "recuerdo" : p.reel && p.reel.estado === "subida" ? "reel" : p.fuente === "Instagram" ? "instagram" : /mentiras banales/i.test(p.fuente) ? "banales" : /borrador/i.test(p.fuente) ? "borradores" : /libreta/i.test(p.fuente) ? "libreta" : /yo solita/i.test(p.fuente) ? "yosolita" : /in[eé]dito/i.test(p.fuente) ? "inedito" : /^single/i.test(p.fuente) ? "single" : "cs";
      const tipo = p => p.formato === "cancioncilla" || p.formato === "tema" ? p.formato : "poema";
      const anioDe = p => fecha(p).slice(0, 4);
      const FILAS = [
        { k: "anio", f: anioDe, vals: () => [...new Set(piezas.map(anioDe))].sort(), nombre: v => v },
        { k: "tipo", f: tipo, vals: () => ["poema", "cancioncilla", "tema"], nombre: v => T("chips")[v] },
        { k: "idioma", f: p => (p.idioma || "es").split("+"), vals: () => ["es", "en"].filter(v => piezas.some(p => (p.idioma || "es").split("+").includes(v))), nombre: v => T("chips")[v] },
        { k: "origen", f: origen, vals: () => ["cs", "banales", "reel", "single", "borradores", "libreta", "yosolita", "recuerdo"].filter(v => piezas.some(p => origen(p) === v)), nombre: v => T("chips")[v] },
        // «Tus me gusta»: solo sale si este navegador ha marcado alguno
        { k: "gusta", f: p => megusta.tiene(p.codigo) ? "si" : "no", vals: () => megusta.lista().length ? ["si"] : [], nombre: v => T("chips")[v] },
      ];
      const sel = Object.fromEntries(FILAS.map(r => [r.k, new Set()]));
      let temasAbiertos = false;
      const pasa = (p, r) => { const v = r.f(p); return !sel[r.k].size || (Array.isArray(v) ? v.some(x => sel[r.k].has(x)) : sel[r.k].has(v)); };
      const encaja = (p, q, salvo) => FILAS.every(r => r.k === salvo || pasa(p, r)) && (!q || (p.titulo + "\n" + p.texto).toLowerCase().includes(q));
      const pintar = () => {
        const q = buscar.value.trim().toLowerCase();
        chips.replaceChildren();
        for (const r of FILAS) {
          // El número de cada chip cuenta lo que saldría al marcarlo, con el resto de filtros puestos
          const base = piezas.filter(p => encaja(p, q, r.k));
          const fila = el("div", { class: "fila-chips" });
          if (r.plegable) {
            const n = sel[r.k].size;
            const bt = el("button", { type: "button", class: "chip plegar" + (n ? " on" : "") }, (temasAbiertos ? "▾ " : "▸ ") + T("chips").temas + (n ? ` (${n})` : ""));
            bt.addEventListener("click", () => { temasAbiertos = !temasAbiertos; pintar(); });
            fila.append(bt);
            if (!temasAbiertos) { chips.append(fila); continue; }
          }
          for (const v of r.vals()) {
            const n = base.filter(p => { const x = r.f(p); return Array.isArray(x) ? x.includes(v) : x === v; }).length;
            const on = sel[r.k].has(v);
            if (!n && !on && r.plegable) continue;
            const c = el("button", { type: "button", class: `chip c-${v}` + (on ? " on" : "") + (n ? "" : " cero"), "aria-pressed": on ? "true" : "false" }, r.nombre(v), el("span", { class: "n" }, String(n)));
            c.addEventListener("click", () => { on ? sel[r.k].delete(v) : sel[r.k].add(v); pintar(); });
            fila.append(c);
          }
          chips.append(fila);
        }
        if (FILAS.some(r => sel[r.k].size)) {
          const x = el("button", { type: "button", class: "chip limpiar" }, "✕ " + T("chips").limpiar);
          x.addEventListener("click", () => { FILAS.forEach(r => sel[r.k].clear()); pintar(); });
          chips.lastChild.append(x);
        }
        const lista = piezas.filter(p => encaja(p, q, null));
        cuenta.textContent = T("cuenta")(lista.length);
        // Con el filtro Reels o Recuerdos, las piezas con reel enseñan su vídeo y se abren en el visor
        const conVideo = sel.origen.has("reel") || sel.origen.has("recuerdo");
        const feed = lista.filter(p => p.reel);
        if (conVideo && feed.length) {
          const bt = el("button", { type: "button", class: "chip ver-reels" }, T("verReels"), el("span", { class: "n" }, String(feed.length)));
          bt.addEventListener("click", () => visor(feed, 0, { alCerrar: pintar }));
          cuenta.append(" · ", bt);
        }
        caja.replaceChildren();
        if (!lista.length) { caja.append(el("p", { class: "vacio" }, T("vacio"))); return; }
        let anio = null, ul = null, k = 0;
        for (const p of lista) {
          const a = fecha(p).slice(0, 4);
          if (a !== anio) {
            anio = a; k = 0;
            const n = lista.filter(x => fecha(x).startsWith(a)).length;
            caja.append(el("h2", { class: "anio" }, a, el("span", { class: "n" }, String(n))));
            ul = caja.appendChild(el("ul", { class: "burbujas" }));
          }
          const marca = "";
          const b = el("a", { class: "burbuja" + (p.revisado ? " revisada" : "") + (p.formato === "cancioncilla" || p.formato === "tema" ? " cancioncilla" : ""), href: `poema.html?c=${p.codigo}` },
            el("span", { class: "check", title: p.revisado ? T("revisado") : T("sinRevisar"), "aria-label": p.revisado ? T("revisado") : T("sinRevisar") }, p.revisado ? "✓" : ""),
            p.formato === "cancioncilla" || p.formato === "tema" ? el("span", { class: "nota-musica", "aria-label": T("cancioncilla") }, p.simbolo || "♪") : pluma(origen(p)),
            el("span", { class: "t" }, p.titulo),
            el("span", { class: "f" }, fechaLarga(fecha(p)) + marca));
          if (conVideo && p.reel) {
            const mini = el("span", { class: "miniatura", role: "button", tabindex: "0", "aria-label": T("verReel") + ": " + p.titulo },
              el("img", { src: p.reel.poster, alt: "", loading: "lazy" }), el("span", { class: "play", "aria-hidden": "true" }, "▶"));
            const abrir = e => { e.preventDefault(); e.stopPropagation(); visor(feed, feed.indexOf(p), { alCerrar: pintar }); };
            mini.addEventListener("click", abrir);
            mini.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") abrir(e); });
            // En el ordenador, al pasar el ratón el reel se mueve en silencio
            mini.addEventListener("mouseenter", () => {
              if (!matchMedia("(hover: hover)").matches || mini.querySelector("video")) return;
              const v = el("video", { src: p.reel.video, muted: "", loop: "", playsinline: "", preload: "auto" });
              v.muted = true; mini.prepend(v); v.play().catch(() => {});
            });
            mini.addEventListener("mouseleave", () => { const v = mini.querySelector("video"); if (v) { v.pause(); v.remove(); } });
            b.append(mini);
          }
          if (megusta.tiene(p.codigo)) b.append(el("span", { class: "gustada", "aria-label": T("megusta") }, "♥"));
          // Etiquetas: el blog de donde viene y, si la tiene, la dedicatoria con su código
          const etiquetas = el("span", { class: "etiquetas" },
            el("span", { class: "tipo t-" + (origen(p) === "reel" ? "instagram" : origen(p)) }, { banales: "mentiras banales", inedito: "inédito", cs: "ciencias sociales", instagram: "instagram", borradores: "borradores", libreta: /^«Libreta»/.test(p.fuente) ? "«libreta»" : "libreta", yosolita: "yo solita", recuerdo: "recuerdo", reel: "instagram", single: "single" }[origen(p)]));
          if (p.dedicatoria_pista) etiquetas.append(el("span", { class: "dedica", title: T("dedicada") }, "✉ " + p.dedicatoria_pista));
          b.append(etiquetas);
          b.style.setProperty("--color", COLORES[k++ % COLORES.length]);
          ul.append(el("li", {}, b));
        }
      };
      buscar.addEventListener("input", pintar);
      selectorIdioma(pintar);
      pintar();
      // Enlace directo: #reel=CAN-002 abre el visor en ese reel; #reels y #recuerdos, en el primero
      const h = decodeURIComponent(location.hash.slice(1));
      const m = h.match(/^reel=(.+)$/);
      const pieza = m && piezas.find(p => p.codigo === m[1] && p.reel);
      const grupo = pieza ? !!pieza.recuerdo : h === "recuerdos" ? true : h === "reels" ? false : null;
      if (grupo !== null) {
        const feed = piezas.filter(p => p.reel && !!p.recuerdo === grupo);
        if (feed.length) {
          sel.origen.add(grupo ? "recuerdo" : "reel");
          pintar();
          visor(feed, pieza ? feed.indexOf(pieza) : 0, { empujar: false, alCerrar: pintar });
        }
      }
    });
  }

  // Capas de comentarios: cada nota pertenece a una y cada botón enciende la suya
  const CAPAS = ["forma", "sentido"];
  const COLORES_RIMA = ["#f7c6c6", "#c9e4f7", "#fbe3a6", "#d4c9f2", "#bfe5c8", "#f8d2e8",
    "#d9ecb0", "#f9d7b5", "#c4dede", "#e8d4c0", "#dcd6f7", "#f2e2a0", "#ead0e6", "#cfe7ef", "#e9e2c4"];
  // Mismo color para la misma rima, en el orden en que aparecen
  const ordenRimas = f => [...new Set(Object.keys(f.versos).sort((a, b) => a - b)
    .map(v => f.versos[v].rima.toLowerCase()).filter(r => r !== "-"))];
  const colorRima = (f, r) => COLORES_RIMA[Math.max(0, ordenRimas(f).indexOf(r)) % COLORES_RIMA.length];

  const lateral = window.matchMedia("(min-width: 1280px)");
  const cerrarNota = n => {
    n.classList.remove("abierta");
    (n._marcados || []).forEach(m => m.classList.remove("activo"));
  };

  // Versos partidos: empiezan donde acaba el anterior, como si siguieran en la misma línea
  const escalonar = (caja, versos) => versos.forEach(n => {
    const v = caja.querySelector(`.verso[data-v="${n}"]`), prev = caja.querySelector(`.verso[data-v="${n - 1}"]`);
    if (!v || !prev) return;
    v.style.paddingLeft = "";
    const r = document.createRange();
    r.selectNodeContents(prev.querySelector(".txt"));
    const rects = [...r.getClientRects()].filter(x => x.width);
    if (rects.length) v.style.paddingLeft = (rects[rects.length - 1].right - prev.getBoundingClientRect().left + 6) + "px";
  });

  // Envuelve en un span el primer trozo de texto que coincida, sin tocar lo ya marcado
  const envolver = (raiz, trozo, clase) => {
    const textos = [];
    const recorrer = x => x.childNodes.forEach(h => h.nodeType === 3 ? textos.push(h) : recorrer(h));
    recorrer(raiz);
    for (const t of textos) {
      const k = t.textContent.indexOf(trozo);
      if (k < 0) continue;
      const s = el("span", { class: clase }, trozo);
      t.replaceWith(t.textContent.slice(0, k), s, t.textContent.slice(k + trozo.length));
      return s;
    }
    return null;
  };

  function versos(p) {
    // Cada línea del poema; las vacías son separación de estrofa. El texto va en .txt para
    // que el subrayado de un verso siga a las letras y no a todo el ancho.
    const lineas = p.texto.split("\n");
    const en = p.texto_en ? p.texto_en.split("\n") : [];
    const caja = el("div", { class: "poema" + (p.formato === "cancioncilla" || p.formato === "tema" ? "" : " es-poema") });
    const nodos = [];
    let n = 0;
    for (const [i, l] of lineas.entries()) {
      if (!l.trim()) { caja.append(el("span", { class: "estrofa" })); continue; }
      // Partes de canción: «**I**» es el número de una parte; una línea entera en *cursiva* es hablada
      if (/^\*\*.+\*\*$/.test(l.trim())) { caja.append(el("span", { class: "parte" }, l.trim().slice(2, -2))); continue; }
      const hablado = /^\*[^*].*\*$/.test(l.trim());
      const limpio = hablado ? l.trim().slice(1, -1) : l.replace(/\*([^*]+)\*/g, "$1");
      const v = el("span", { class: "verso" + (hablado ? " hablado" : "") }, el("span", { class: "txt" }, limpio));
      // Traducción bajo el verso; solo se ve con la web en inglés
      if (en[i] && en[i] !== l) v.append(el("span", { class: "tr", lang: "en" }, en[i]));
      v.dataset.v = ++n;
      caja.append(v);
      nodos.push(v);
    }
    const txt = v => v.querySelector(".txt");
    // Forma: al margen, sílabas y letra de rima; sus observaciones se abren desde ahí
    const metros = {};
    if (p.forma) nodos.forEach(v => {
      const d = p.forma.versos[v.dataset.v];
      if (!d) return;
      const r = d.rima.toLowerCase();
      const metro = el("span", { class: "metro" }, `${d.silabas} `, el("b", {}, d.rima === "-" ? "–" : d.rima));
      if (r !== "-") metro.style.setProperty("--rima", colorRima(p.forma, r));
      v.prepend(metro);
      metros[v.dataset.v] = metro;
    });
    const notas = [...p.anotaciones, ...(p.lectura ? p.lectura.anotaciones : [])];
    notas.forEach(a => {
      const nota = el("div", { class: `nota capa-${a.capa}` });
      if (a.autor === "provisional") nota.append(el("span", { class: "autor" }, T("provisional")));
      if (a.aviso) nota.append(el("span", { class: "autor" }, a.aviso));
      nota.append(a.texto);
      // Dibujo de la nota: tramos de la letra en filas, con flechas y un color por tipo
      if (a.dibujo) {
        const tipos = [...new Set(a.dibujo.flatMap(f => (f.fila || []).map(x => x.tipo)))];
        const fig = el("div", { class: "dibujo" });
        a.dibujo.forEach(f => {
          if (f.cruce) return fig.append(el("div", { class: "cruce" }, f.cruce));
          const fila = el("div", { class: "fila" });
          f.fila.forEach((x, i) => {
            if (i) fila.append(el("span", { class: "flecha", "aria-hidden": "true" }, "→"));
            const t = el("span", { class: "tramo" }, el("small", {}, x.tipo));
            x.t.split(/\*([^*]+)\*/).forEach((s, j) => t.append(j % 2 ? el("b", {}, s) : s));
            t.style.setProperty("--tipo", ["#fbe3a6", "#c9e4f7", "#bfe5c8", "#f8d2e8"][tipos.indexOf(x.tipo) % 4]);
            fila.append(t);
          });
          fig.append(fila);
        });
        nota.append(fig);
      }
      let marcados = [], tras;
      if (a.fragmento) {
        const v = nodos.find(x => txt(x).textContent.includes(a.fragmento));
        if (!v) return;
        const m0 = envolver(txt(v), a.fragmento, "anotado");
        if (!m0) return;
        marcados = [m0];
        tras = v;
      } else {
        const vs = nodos.slice(a.desde - 1, a.hasta);
        if (!vs.length) return;
        // Una nota de la medida marca el número; una de uno o varios versos subraya los versos enteros
        marcados = a.metro && metros[a.desde] ? [metros[a.desde]] : vs.map(txt);
        tras = vs[vs.length - 1];
      }
      // Si varias notas caen en el mismo verso, van una detrás de otra
      while (tras.nextElementSibling && tras.nextElementSibling.classList.contains("nota")) tras = tras.nextElementSibling;
      tras.after(nota);
      const tramo = false;
      const tam = a.fragmento ? 0 : a.hasta - a.desde + 1;
      marcados.forEach(m => m.classList.add("anotado", `${tramo ? "r" : "c"}-${a.capa}`));
      const abrir = () => {
        const abierta = !nota.classList.contains("abierta");
        // Como en Genius: en pantalla ancha la nota sale al lado y solo hay una abierta
        if (abierta && lateral.matches) caja.querySelectorAll(".nota.abierta").forEach(cerrarNota);
        if (!abierta) { cerrarNota(nota); return; }
        nota.classList.add("abierta");
        marcados.forEach(m => m.classList.add("activo"));
        nota._marcados = marcados;
        if (lateral.matches) nota.style.top = marcados[0].offsetTop + "px";
      };
      marcados.forEach(m => (m._notas = m._notas || []).push({ capa: a.capa, tam, abrir }));
    });
    // Un clic abre la nota más concreta de las capas encendidas (trozo > verso > tramo)
    caja.querySelectorAll(".anotado").forEach(m => m.addEventListener("click", e => {
      const on = m._notas.filter(n => caja.parentNode.classList.contains(`on-${n.capa}`));
      if (!on.length) return;
      e.stopPropagation();
      on.sort((x, y) => x.tam - y.tam)[0].abrir();
    }));
    // La última palabra de cada verso, coloreada según su rima
    if (p.forma) nodos.forEach(v => {
      const d = p.forma.versos[v.dataset.v];
      if (!d || d.rima === "-") return;
      const textos = [];
      const recorrer = x => x.childNodes.forEach(h => h.nodeType === 3 ? textos.push(h) : recorrer(h));
      recorrer(txt(v));
      for (let i = textos.length - 1; i >= 0; i--) {
        const t = textos[i].textContent, m = t.match(/([\p{L}\p{N}]+)([^\p{L}\p{N}]*)$/u);
        if (!m) continue;
        const s = el("span", { class: "rima" }, m[1]);
        s.style.setProperty("--rima", colorRima(p.forma, d.rima.toLowerCase()));
        textos[i].replaceWith(t.slice(0, m.index), s, m[2]);
        break;
      }
    });
    // Rima interna: palabras de dentro del verso que suenan igual, con el color de su rima (sin nota)
    if (p.forma && p.forma.internas) {
      const orden = ordenRimas(p.forma);
      const extra = [...new Set(p.forma.internas.map(x => x.rima).filter(r => !orden.includes(r)))];
      const color = r => COLORES_RIMA[(orden.includes(r) ? orden.indexOf(r) : orden.length + extra.indexOf(r)) % COLORES_RIMA.length];
      p.forma.internas.forEach(x => {
        const v = nodos[x.v - 1];
        if (!v) return;
        x.palabras.forEach(w => {
          const re = new RegExp(`(?<![\\p{L}\\p{N}])${w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![\\p{L}\\p{N}])`, "gu");
          const textos = [];
          const recorrer = y => y.childNodes.forEach(h => h.nodeType === 3 ? (h.parentNode.classList.contains("rima") || textos.push(h)) : recorrer(h));
          recorrer(txt(v));
          textos.forEach(t => {
            const s = t.textContent, partes = [];
            let k = 0;
            for (const m of s.matchAll(re)) {
              partes.push(s.slice(k, m.index));
              const sp = el("span", { class: "rima" }, m[0]);
              sp.style.setProperty("--rima", color(x.rima));
              partes.push(sp);
              k = m.index + m[0].length;
            }
            if (k) t.replaceWith(...partes, s.slice(k));
          });
        });
      });
    }
    return caja;
  }

  function forma(f) {
    const s = el("section", { class: "forma" }, el("h2", {}, T("forma")));
    if (f.estado) s.append(el("p", { class: "aviso" }, f.estado));
    const dl = el("dl");
    [["estrofa", f.estrofa], ["medida", f.medida], ["esquema", f.esquema]].forEach(([k, v]) => {
      if (v) dl.append(el("dt", {}, T(k)), el("dd", {}, v));
    });
    s.append(dl);
    const ul = el("ul", { class: "rimas" });
    Object.entries(f.rimas).forEach(([l, texto]) => {
      const b = el("b", {}, l.toUpperCase());
      b.style.setProperty("--rima", colorRima(f, l));
      ul.append(el("li", {}, b, " ", texto));
    });
    if (ul.children.length) s.append(ul);
    // Personas verbales: quién hace cada verbo, en una tabla
    const pv = f.personas;
    if (pv) {
      s.append(el("h3", {}, T("personas")));
      if (pv.antes) pv.antes.split(/\n\n/).forEach(t => s.append(el("p", {}, t)));
      if (pv.filas.length) {
        const [cab, ...filas] = pv.filas;
        const tabla = el("table", { class: "personas" },
          el("thead", {}, el("tr", {}, ...cab.map(c => el("th", {}, c)))),
          el("tbody", {}, ...filas.map(f => el("tr", {}, ...f.map(c => el("td", {}, c))))));
        s.append(el("div", { class: "tabla-desliza" }, tabla));
      }
      if (pv.despues) pv.despues.split(/\n\n/).forEach(t => s.append(el("p", {}, t)));
    }
    return s;
  }

  function temas(t) {
    const s = el("section", { class: "temas" }, el("h2", {}, T("temas")));
    if (t.estado) s.append(el("p", { class: "aviso" }, t.estado));
    s.append(el("ul", {}, ...t.lista.map(x => el("li", {}, el("b", {}, x.tema), x.sub ? el("span", { class: "sub" }, " › " + x.sub) : ""))));
    return s;
  }

  function lectura(l) {
    const s = el("section", { class: "lectura" }, el("h2", {}, T("lectura")));
    const cab = [l.fecha ? fechaLarga(l.fecha) : "", l.estado ? T("provisional") : ""].filter(Boolean).join(" · ");
    if (cab) s.append(el("p", { class: "cab-analisis" }, cab));
    const tabla = el("dl", { class: "rasgos" });
    if (l.nota) tabla.append(el("dt", {}, T("notaGeneral")), el("dd", {}, el("span", { class: "nota-num" }, `${l.nota}/10`)));
    Object.entries(l.rasgos).forEach(([k, v]) => {
      const puntos = el("span", { class: "puntos", title: `${v}/5` });
      for (let i = 1; i <= 5; i++) puntos.append(el("i", i <= v ? { class: "lleno" } : {}));
      tabla.append(el("dt", {}, T("rasgos")[k] || k), el("dd", {}, puntos));
    });
    s.append(tabla);
    l.texto.split(/\n\n/).forEach(t => s.append(el("p", {}, t)));
    return s;
  }

  // YouTube: el id del vídeo, venga como venga el enlace
  const idYoutube = u => (u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/) || [])[1];

  function cancion(p) {
    const caja = el("div", { class: "cancion" });
    const cab = el("div", { class: "cancion-cab" });
    if (p.portada) cab.append(el("a", { href: p.portada, target: "_blank", rel: "noopener", class: "portada" },
      el("img", { src: p.portada, alt: `${T("portada")}: ${p.titulo}`, loading: "lazy" })));
    const datos = el("div", { class: "cancion-datos" });
    if (p.ficha && p.ficha.length) datos.append(el("dl", { class: "ficha" }, ...p.ficha.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)])));
    if (p.enlaces && p.enlaces.length) datos.append(el("p", { class: "enlaces" },
      ...p.enlaces.map(([k, u]) => el("a", { href: u, target: "_blank", rel: "noopener" }, k))));
    cab.append(datos);
    caja.append(cab);
    if (p.videoclip) {
      const id = /^https:\/\//.test(p.videoclip) && idYoutube(p.videoclip);
      if (id) caja.append(el("div", { class: "videoclip" }, el("iframe", {
        src: `https://www.youtube-nocookie.com/embed/${id}`, title: `${T("videoclip")}: ${p.titulo}`, loading: "lazy",
        allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share", allowfullscreen: "" })));
      else if (/^https:\/\//.test(p.videoclip)) caja.append(el("p", { class: "enlaces" }, el("a", { href: p.videoclip, target: "_blank", rel: "noopener" }, "▶ " + T("videoclip"))));
      else caja.append(el("div", { class: "videoclip pendiente" }, el("span", {}, T("videoclipPendiente"))));
    }
    return caja;
  }

  function poema() {
    const main = document.getElementById("pieza");
    const migas = main.querySelector(".migas");
    const codigo = new URLSearchParams(location.search).get("c");
    traducirEstaticos();
    cargar().then(piezas => {
      const i = piezas.findIndex(p => p.codigo === codigo);
      // El análisis empieza siempre apagado en cada poema; solo dura mientras no se cambie de página
      let analisisAbierto = false;
      const pintar = () => {
      main.replaceChildren(migas);
      if (i < 0) { main.append(el("p", { class: "vacio" }, T("noEncuentro"))); return; }
      // En inglés, el análisis traducido sustituye al español (fecha, medida, letra y rasgos salen de la ficha española)
      const p = lang === "en" && piezas[i].en ? { ...piezas[i], ...piezas[i].en } : piezas[i];
      document.title = `${p.titulo} | Obra completa`;
      main.append(el("h1", {}, p.titulo, p.titulo_en && p.titulo_en !== p.titulo ? el("span", { class: "tr", lang: "en" }, p.titulo_en) : ""));
      if (p.formato !== "cancioncilla" && p.formato !== "tema") main.querySelector("h1").prepend(pluma(/mentiras banales/i.test(p.fuente) ? "banales" : "cs"));
      const meta = el("p", { class: "meta" }, p.fecha_escritura ? (p.escritura_aprox ? escritoAprox(p.fecha_escritura, p.escritura_antes) : T("escrito")(fechaLarga(p.fecha_escritura))) : fechaLarga(fecha(p)));
      main.append(el("p", { class: "sello" + (p.revisado ? " revisada" : "") }, el("span", { class: "check" }, p.revisado ? "✓" : ""), p.revisado ? T("revisado") : T("sinRevisar")));
      if (p.fecha_escritura && p.fecha_publicacion) meta.append(T("publicado")(fechaLarga(p.fecha_publicacion)));
      meta.append(" · ", p.url ? el("a", { href: p.url, target: "_blank", rel: "noopener" }, p.fuente) : p.fuente);
      // Cancioncilla: cinta en la esquina y enlace a su reel de Instagram
      if (p.formato === "cancioncilla" || p.formato === "tema") {
        main.classList.add("es-cancioncilla");
        if (p.simbolo) main.querySelector("h1").prepend(el("span", { class: "nota-musica", "aria-label": T("cancioncilla") }, p.simbolo));
        const enlaces = el("p", { class: "reel" });
        if (p.reel) enlaces.append(el("a", { href: `index.html#reel=${p.codigo}` }, T("verConLetra")));
        if (/^https:\/\//.test(p.audio_video || ""))
          enlaces.append(el("a", { href: p.audio_video, target: "_blank", rel: "noopener" }, /instagram\.com/.test(p.audio_video) ? T("reel") : T("escuchar")));
        if (enlaces.children.length) main.append(enlaces);
      }
      main.querySelector("h1").append(botonMegusta(p.codigo, "en-titulo"));
      if (p.primero) main.append(el("p", { class: "primero" }, T("primero")));
      main.append(meta);
      if (p.aviso) main.append(el("p", { class: "aviso-texto" }, p.aviso));
      // Canción publicada: portada, ficha, enlaces y videoclip (o su hueco), siempre a la vista
      if (p.portada || p.videoclip || (p.ficha && p.ficha.length)) main.append(cancion(p));

      const cuerpo = el("div");
      // Todo el análisis cuelga de un interruptor: apagado, solo queda el poema
      const todas = [...p.anotaciones, ...(p.lectura ? p.lectura.anotaciones : [])];
      const hay = CAPAS.filter(c => (c === "forma" && p.forma) || todas.some(a => a.capa === c));
      const conAnalisis = hay.length || p.explicacion || p.historia || p.valoraciones.length || p.lectura || p.comentario_forma;
      let activas = (guardado("obra-capas") || "").split(",").filter(c => hay.includes(c));
      const sw = el("input", { type: "checkbox", role: "switch" });
      sw.checked = analisisAbierto;
      const barra = el("div", { class: "capas", role: "group" });
      const aplicar = () => {
        main.classList.toggle("analisis", sw.checked);
        CAPAS.forEach(c => cuerpo.classList.toggle(`on-${c}`, sw.checked && activas.includes(c)));
        cuerpo.querySelectorAll(".nota.abierta").forEach(n => {
          if (!CAPAS.some(c => n.classList.contains(`capa-${c}`) && cuerpo.classList.contains(`on-${c}`))) cerrarNota(n);
        });
        barra.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(activas.includes(b.dataset.capa))));
        analisisAbierto = sw.checked;
        guardado("obra-capas", activas.join(","));
      };
      hay.forEach(c => {
        const b = el("button", { type: "button", class: `capa-${c}`, "data-capa": c }, T("capas")[c]);
        b.addEventListener("click", () => {
          activas = activas.includes(c) ? activas.filter(x => x !== c) : [...activas, c];
          aplicar();
        });
        barra.append(b);
      });
      // «Quitar colores»: el poema sin rimas teñidas ni subrayados; la medida y la letra de rima se quedan
      const colores = el("button", { type: "button", class: "quitar-colores" });
      const pintarColores = () => {
        const sin = guardado("obra-sin-colores") === "1";
        cuerpo.classList.toggle("sin-colores", sin);
        colores.textContent = sin ? T("ponerColores") : T("quitarColores");
        colores.setAttribute("aria-pressed", String(sin));
      };
      colores.addEventListener("click", () => {
        guardado("obra-sin-colores", guardado("obra-sin-colores") === "1" ? "0" : "1");
        pintarColores();
      });
      pintarColores();
      sw.addEventListener("change", () => {
        if (sw.checked && !activas.length) activas = [...hay];
        aplicar();
      });
      if (conAnalisis) main.append(el("div", { class: "herramientas" },
        el("label", { class: "interruptor" }, sw, el("span", { class: "pista" }), T("analisis")), barra, colores));
      cuerpo.append(versos(p));
      main.append(cuerpo);
      aplicar();
      const partidos = p.forma ? p.forma.escalonados : [];
      if (partidos.length) {
        const caja = cuerpo.querySelector(".poema");
        const ajustar = () => escalonar(caja, partidos);
        ajustar();
        document.fonts.ready.then(ajustar);
        window.addEventListener("resize", ajustar);
      }

      if (lang === "en" && (p.historia || p.explicacion || p.lectura))
        main.append(el("p", { class: "aviso-idioma" }, piezas[i].en ? "Analysis translated from the Spanish." : "Analysis available in Spanish only."));
      if (p.lectura) main.append(lectura(p.lectura));
      // Prosa con **negritas**, *cursivas* y [enlaces](url), que se abren en otra pestaña
      const rico = t => t.split(/(\*\*.+?\*\*|\*[^*\s][^*]*?\*|\[[^\]]+\]\(https?:\/\/[^)\s]+\))/).map(x => {
        let m;
        if ((m = x.match(/^\*\*(.+)\*\*$/))) return el("b", {}, m[1]);
        if ((m = x.match(/^\[([^\]]+)\]\((.+)\)$/))) return el("a", { href: m[2], target: "_blank", rel: "noopener" }, m[1]);
        if ((m = x.match(/^\*(.+)\*$/))) return el("i", {}, m[1]);
        return x;
      });
      if (p.historia) main.append(el("section", { class: "historia" }, el("h2", {}, T("historia")), ...p.historia.split(/\n\n/).map(t => el("p", {}, ...rico(t)))));
      if (p.comentario_forma) main.append(el("section", { class: "comentario-forma" }, el("h2", {}, T("comentarioForma")), ...p.comentario_forma.split(/\n\n/).map(t => el("p", {}, ...rico(t)))));
      if (p.explicacion) {
        const s = el("section", {}, el("h2", {}, T("explicacion")));
        if (p.explicacion_estado) s.append(el("p", { class: "aviso" }, p.explicacion_estado));
        p.explicacion.split(/\n\n/).forEach(t => s.append(el("p", {}, ...rico(t))));
        main.append(s);
      }
      // Un poema revisado no repite la forma en prosa: basta con lo que se ve en el poema
      // El bloque de texto de Forma ya no se pinta: quedan el margen (sílabas y rima), los colores y las notas de verso
      if (p.temas) main.append(temas(p.temas));
      if (p.valoraciones.length) {
        const s = el("section", {}, el("h2", {}, T("valoracion")));
        const bloque = v => el("div", { class: "valoracion" },
          el("p", { class: "cab" }, fechaLarga(v.fecha), v.nota ? " · " : "", v.nota ? el("span", { class: "nota-num" }, `${v.nota}/10`) : ""),
          el("p", {}, v.texto));
        s.append(bloque(p.valoraciones[0]));
        if (p.valoraciones.length > 1) {
          const d = el("details", {}, el("summary", {}, T("anteriores")(p.valoraciones.length - 1)));
          p.valoraciones.slice(1).forEach(v => d.append(bloque(v)));
          s.append(d);
        }
        main.append(s);
      }

      // El original: fotos grandes de la libreta o de los papeles sueltos, al final de todo
      if (p.fotos && p.fotos.length) {
        const s = el("section", { class: "original" }, el("h2", {}, T("elOriginal")));
        if (p.original) s.append(el("p", {}, ...rico(p.original)));
        p.fotos.forEach((f, k) => s.append(el("a", { href: f, target: "_blank", rel: "noopener" },
          el("img", { src: f, alt: `${T("fotoOriginal")} ${k + 1}/${p.fotos.length}` }))));
        main.append(s);
      }

      const nav = el("nav", { class: "navegacion" });
      nav.append(i > 0 ? el("a", { href: `poema.html?c=${piezas[i - 1].codigo}` }, "← " + piezas[i - 1].titulo) : el("span"));
      nav.append(i < piezas.length - 1 ? el("a", { href: `poema.html?c=${piezas[i + 1].codigo}` }, piezas[i + 1].titulo + " →") : el("span"));
      main.append(nav);
      // En el móvil, deslizar el poema hacia un lado lleva al anterior o al siguiente
      let x0 = null, y0 = 0;
      main.addEventListener("touchstart", e => {
        const t = e.touches[0];
        x0 = e.touches.length === 1 && !e.target.closest("input, select, .nota") ? t.clientX : null;
        y0 = t.clientY;
      }, { passive: true });
      main.addEventListener("touchend", e => {
        if (x0 === null) return;
        const t = e.changedTouches[0], dx = t.clientX - x0, dy = t.clientY - y0;
        x0 = null;
        if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
        const destino = dx < 0 ? piezas[i + 1] : piezas[i - 1];
        if (destino) location.href = `poema.html?c=${destino.codigo}`;
      }, { passive: true });
      };
      selectorIdioma(pintar);
      pintar();
    });
  }

  return { indice, poema };
})();
