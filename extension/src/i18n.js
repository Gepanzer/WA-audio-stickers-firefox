// Traducción español/inglés del panel y de la página de registro.
// El panel vive en el mundo de la página (MAIN), así que no usa browser.i18n:
// traduce los textos del DOM y observa los cambios para cubrir el texto dinámico.
(() => {
  const WAAS = (window.WAAS = window.WAAS || {});
  if (WAAS.i18n) return;

  const EN = {
    // Panel: cabecera y herramientas
    "Stickers con sonido": "Stickers with sound",
    "☕ Apoyar": "☕ Support",
    "La extensión es gratis. Si te sirve, puedes apoyar el proyecto en Ko-fi.": "The extension is free. If it helps you, you can support the project on Ko-fi.",
    "Cerrar": "Close",
    "Herramientas de prueba (registro, diagnóstico)": "Test tools (log, diagnostics)",
    "Diagnóstico": "Diagnostics",
    "Guardar registro…": "Save log…",
    "Ver registro completo": "View full log",

    // Pestañas y formularios
    "Video": "Video",
    "Imagen + audio": "Image + audio",
    "Video o GIF + audio": "Video or GIF + audio",
    "Un video con su propio sonido: se recorta el tramo y la imagen y el audio van juntos.": "A video with its own sound: trim the segment and the image and audio stay together.",
    "Una imagen fija con el sonido que elijas. El sticker dura lo que dure el tramo de audio.": "A still image with the audio you choose. The sticker lasts as long as the audio segment.",
    "Una animación (video sin su sonido, o un GIF) con el audio que elijas.": "An animation (video without its sound, or a GIF) with the audio you choose.",
    "Tramo": "Segment",
    "Imagen": "Image",
    "Audio": "Audio",
    "Animación": "Animation",
    "Formato": "Format",
    "Crear y enviar": "Create and send",

    // Selector de archivos y recortador
    "Elegir video…": "Choose video…",
    "Elegir imagen…": "Choose image…",
    "Elegir audio…": "Choose audio…",
    "Elegir video o GIF…": "Choose video or GIF…",
    "Cualquier video con sonido.": "Any video with sound.",
    "JPG, PNG, WebP… (una foto, un dibujo, un meme).": "JPG, PNG, WebP… (a photo, a drawing, a meme).",
    "MP3, M4A, OGG, WAV… o un video del que tomar el sonido.": "MP3, M4A, OGG, WAV… or a video to take the sound from.",
    "Un video (su sonido se ignora) o un GIF animado.": "A video (its sound is ignored) or an animated GIF.",
    "Elige de dónde a dónde suena. Arrastra las asas o escribe los segundos.": "Choose where it sounds from and to. Drag the handles or type the seconds.",
    "Elige el tramo de la animación. El sonido de este video no se usa.": "Choose the animation segment. This video's sound is not used.",
    "Arrastra las asas verdes: el video muestra el cuadro donde quedan. Haz clic o arrastra en la barra para mover el cursor.": "Drag the green handles: the video shows the frame where they land. Click or drag on the bar to move the cursor.",
    "Inicio del tramo (arrastra)": "Segment start (drag)",
    "Fin del tramo (arrastra)": "Segment end (drag)",
    "Haz clic o arrastra para moverte": "Click or drag to move",
    "▶ Tramo": "▶ Segment",
    "▶ Desde el cursor": "▶ From cursor",
    "▶ Final del tramo": "▶ End of segment",
    "⤓ cursor": "⤓ cursor",
    "Usar la posición del cursor como inicio": "Use cursor position as start",
    "Usar la posición del cursor como fin": "Use cursor position as end",
    "Inicio": "Start",
    "Fin": "End",
    "Un cuadro antes": "One frame earlier",
    "Un cuadro después": "One frame later",
    "imagen elegida": "selected image",
    "GIF elegido": "selected GIF",
    "vista previa del sticker": "sticker preview",

    // Formato
    "Encuadre": "Frame",
    "Ajustar (bordes transparentes)": "Fit (transparent borders)",
    "Recortar (llenar el cuadro)": "Crop (fill frame)",
    "Calcular opciones": "Calculate options",
    "Algo cambió: vuelve a calcular las opciones.": "Something changed: recalculate the options.",
    "cabe": "fits",
    "cabe bajando la calidad": "fits with lower quality",
    "✕ supera 1 MB (WhatsApp lo rechaza)": "✕ exceeds 1 MB (WhatsApp rejects it)",
    "★ recomendada · valores en KB": "★ recommended · values in KB",
    "Compensar desfase (ms)": "Compensate offset (ms)",
    "Normalmente 0. Si en algún celular el audio va atrasado, la imagen esperará este tiempo.": "Normally 0. If audio is delayed on some phones, the image will wait this long.",
    "Enviar como imagen fija (experimental)": "Send as still image (experimental)",
    "Por defecto la imagen se envía como un sticker animado de un solo cuadro que dura lo que el audio, igual que los stickers con sonido conocidos. Marca esto para probar si WhatsApp también acepta el sonido en un sticker fijo.": "By default the image is sent as a one-frame animated sticker that lasts as long as the audio, like known sound stickers. Check this to test if WhatsApp also accepts sound on a still sticker.",
    "Avanzado": "Advanced",
    "Lee el tramo una vez y estima el peso de cada combinación.": "Reads the segment once and estimates the size of each combination.",
    "No disponible para este tramo": "Not available for this segment",
    "Ninguna combinación cabe en 1 MB: acorta el tramo.": "No combination fits in 1 MB: shorten the segment.",

    // Crear y enviar
    "Datos del sticker (opcional): WhatsApp los muestra debajo del sticker. Se recuerdan.": "Sticker details (optional): WhatsApp shows them below the sticker. They are remembered.",
    "Paquete": "Pack",
    "Autor": "Author",
    "Ej.: Mis memes": "E.g.: My memes",
    "Ej.: tu nombre o apodo": "E.g.: your name or nickname",
    "Crear sticker": "Create sticker",
    "Crear sticker con los cambios": "Create sticker with changes",
    "✓ Sticker creado": "✓ Sticker created",
    "Cancelar": "Cancel",
    "Cancelado": "Cancelled",
    "▶ Ver y oír juntos": "▶ Watch and listen together",
    "Enviar al chat abierto": "Send to open chat",
    "Enviar al chat abierto y abrir Reenviar": "Send to open chat and open Forward",
    "Guardar en mi chat (Tú) y abrir Reenviar": "Save to my chat (You) and open Forward",
    "Enviar": "Send",
    "Descargar .webp y .ogg": "Download .webp and .ogg",
    "Cambiaste algo después de crear este sticker. Pulsa «Crear sticker con los cambios»; si lo envías ahora, se envía la versión anterior.": "You changed something after creating this sticker. Click “Create sticker with changes”; if you send it now, the previous version is sent.",
    "Sticker listo. Revisa la vista previa y envíalo.": "Sticker ready. Check the preview and send it.",
    "Enviado.": "Sent.",
    "Enviado. Elige en el diálogo los chats a los que reenviarlo.": "Sent. Choose the chats to forward it to in the dialog.",

    // Ajuste de duración (pestaña 3)
    "Que cada uno dure lo suyo": "Each lasts its own length",
    "Repetir la animación hasta que termine el audio": "Repeat the animation until the audio ends",
    "Dejar quieto el último cuadro hasta que termine el audio": "Hold the last frame until the audio ends",
    "Si duran distinto": "If they have different lengths",
    "▶ Probar juntos": "▶ Test together",
    "Elige la animación y el audio para ver cuánto durará el sticker.": "Choose the animation and audio to see how long the sticker will last.",
    "Cada uno conserva su duración: al tocar el sticker, la animación y el audio empiezan juntos y terminan por separado. Cambiar el audio no obliga a recalcular las opciones.": "Each keeps its own length: when the sticker is tapped, animation and audio start together and end separately. Changing the audio does not require recalculating options.",
    "Vista previa: la animación se reproduce una vez, como en WhatsApp.": "Preview: the animation plays once, as in WhatsApp.",
    "Es una imagen animada: aquí solo se usa su primer cuadro. Para que se mueva, usa la pestaña «Video o GIF + audio».": "This is an animated image: only its first frame is used here. To make it move, use the “Video or GIF + audio” tab.",
    "es una imagen fija. Usa la pestaña «Imagen + audio».": "it is a still image. Use the “Image + audio” tab.",

    // Textos de progreso y estado
    "Leyendo la imagen…": "Reading the image…",
    "Imagen lista": "Image ready",
    "Calculando opciones…": "Calculating options…",
    "Opciones listas": "Options ready",
    "Extrayendo audio…": "Extracting audio…",
    "Codificando audio…": "Encoding audio…",
    "Listo": "Ready",
    "Buscando chat…": "Finding chat…",
    "Subiendo audio…": "Uploading audio…",
    "Enviando sticker…": "Sending sticker…",
    "Esperando confirmación del servidor…": "Waiting for server confirmation…",
    "Abriendo Reenviar…": "Opening Forward…",

    // Página de registro
    "Stickers con sonido: registro": "Stickers with sound: log",
    "Si algo falla, descarga el registro y compártelo con quien te pasó la extensión. Los números de teléfono aparecen ocultos.": "If something fails, download the log and share it with whoever gave you the extension. Phone numbers are hidden.",
    "Cargando…": "Loading…",
    "Descargar registro (.json)": "Download log (.json)",
    "Copiar": "Copy",
    "Copiado": "Copied",
    "Solo errores": "Errors only",
    "Ver todo": "View all",
    "Borrar registro": "Clear log",
    "¿Borrar todo el registro?": "Clear the entire log?",

    // Errores conocidos (los que no llevan datos variables)
    "Tiempo agotado cargando el video": "Timed out loading the video",
    "El navegador no pudo leer el video": "The browser could not read the video",
    "formato no soportado": "unsupported format",
    "El video no tiene imagen (¿es solo audio?)": "The video has no image (is it audio only?)",
    "La reproducción no entregó cuadros": "Playback did not deliver frames",
    "La reproducción se detuvo": "Playback stopped",
    "sin requestVideoFrameCallback": "without requestVideoFrameCallback",
    "Este navegador no puede leer GIF animados (falta ImageDecoder). Actualiza Firefox a 133+, Chrome o Edge.": "This browser cannot read animated GIFs (missing ImageDecoder). Update Firefox to 140+.",
    "WebP sin datos de imagen": "WebP has no image data",
    "Este navegador no tiene WebCodecs (AudioEncoder). Actualiza Firefox a 130+, Chrome o Edge.": "This browser does not have WebCodecs (AudioEncoder). Update Firefox to 140+.",
    "El navegador no puede codificar Opus con WebCodecs": "The browser cannot encode Opus with WebCodecs",
    "La duración del audio cambió: vuelve a calcular las opciones": "The audio duration changed: recalculate the options",
    "Ninguna combinación cabe en 1 MB para este tramo": "No combination fits in 1 MB for this segment",
    "Primero calcula las opciones del tramo": "First calculate the options for the segment",
    "El tramo elegido parece no tener sonido": "The selected segment seems to have no sound",
    "El audio no tiene sonido": "The audio has no sound",
    "WhatsApp Web no terminó de cargar en 3 minutos (¿sesión cerrada o código cambió?)": "WhatsApp Web did not finish loading in 3 minutes (session closed or code changed?)",
    "No se pudo obtener tu propio número": "Could not get your own number",
    "Abre primero un chat": "Open a chat first",
    "No se encontró tu chat propio": "Your own chat was not found"
  };

  const PATTERNS = [
    [/^Versión (.+) · todo se procesa en tu navegador · máximo 1 MB por sticker$/, "Version $1 · everything is processed in your browser · max 1 MB per sticker"],
    [/^duración (.+)$/, "duration $1"],
    [/^Leyendo cuadros del GIF (\d+)\/(\d+)$/, "Reading GIF frames $1/$2"],
    [/^Leyendo cuadros (\d+)\/(\d+)$/, "Reading frames $1/$2"],
    [/^Codificando \((.*)\) (\d+)\/(\d+)$/, "Encoding ($1) $2/$3"],
    [/^Leyendo (.+)…$/, "Reading $1…"],
    [/^(.+) · parece no tener sonido$/, "$1 · seems to have no sound"],
    [/^(.+) · (\d+) cuadros · (.+) · se usa completo$/, "$1 · $2 frames · $3 · used in full"],
    [/^≈ (.*) aun con la calidad mínima: supera 1 MB$/, "≈ $1 even at minimum quality: exceeds 1 MB"],
    [/^≈ (.*) con la calidad normal: se bajará la calidad para que quepa$/, "≈ $1 at normal quality: quality will be lowered to fit"],
    [/^Elegido: (\d+) px · (\d+) fps · ≈ (.+?)( \(con menos calidad\))?$/, (m, px, fps, est, low) => `Selected: ${px} px · ${fps} fps · ≈ ${est}${low ? " (lower quality)" : ""}`],
    [/^Listo en ([\d.]+) s\. Elige una casilla \(★ = recomendada\)\.$/, "Ready in $1 s. Choose a cell (★ = recommended)."],
    [/^imagen ([^·]+) · audio ([^·]+)$/, "image $1 · audio $2"],
    [/^(.+) · (\d+) px(?: · (\d+) fps)?( · fijo)? · calidad (\d+) · sticker (.+?)( \(estimado (.+?)\))? · audio (.+?) a (\d+) kbps$/, (m, dur, px, fps, fixed, q, sticker, estPart, est, audio, kbps) => {
      return translateCore(dur) + ` · ${px} px` + (fps ? ` · ${fps} fps` : "") + (fixed ? " · still" : "") + ` · quality ${q} · sticker ${sticker}` + (est ? ` (estimated ${est})` : "") + ` · audio ${audio} at ${kbps} kbps`;
    }],
    [/^Animación y audio duran lo mismo: (.*)\.$/, "Animation and audio have the same length: $1."],
    [/^Animación ([\d:.]+(?: s)?) · audio ([\d:.]+(?: s)?)\. (.+)$/, (m, v, a, rest) => `Animation ${v} · audio ${a}. ${translateCore(rest)}`],
    [/^La animación es más larga: se corta a (.*)\.$/, "The animation is longer: it is cut to $1."],
    [/^El sticker dura (.*): la animación se repite (.*) veces\.$/, "The sticker lasts $1: the animation repeats $2 times."],
    [/^El sticker dura (.*): la animación se detiene en su último cuadro a los (.*)\.$/, "The sticker lasts $1: the animation stops on its last frame at $2."],
    [/^(\d+) entradas · (\d+) errores · (\d+) avisos · (\d+) sesiones$/, (m, e, err, warn, sess) => `${e} ${e === "1" ? "entry" : "entries"} · ${err} ${err === "1" ? "error" : "errors"} · ${warn} ${warn === "1" ? "warning" : "warnings"} · ${sess} ${sess === "1" ? "session" : "sessions"}`],

    // Prefijos de errores compuestos
    [/^No se pudo leer: (.*)$/, (m, rest) => "Could not read: " + translateCore(rest)],
    [/^No se pudo usar: (.*)$/, (m, rest) => "Could not use: " + translateCore(rest)],
    [/^Error al enviar: (.*)$/, (m, rest) => "Error sending: " + translateCore(rest)],
    [/^Error: (.*)$/, (m, rest) => "Error: " + translateCore(rest)],

    // Errores con datos variables
    [/^Tiempo agotado buscando el segundo ([\d.]+)$/, "Timed out seeking to second $1"],
    [/^El navegador no pudo leer el video \(código (\d+): (.*)\)$/, (m, code, msg) => `The browser could not read the video (code ${code}: ${translateCore(msg)})`],
    [/^El audio dura ([\d.]+) s y el tramo empieza en ([\d.]+) s$/, "The audio lasts $1 s and the segment starts at $2 s"],
    [/^Con ([\d.]+) s el audio no cabe en 1 MB \(límite de WhatsApp\)\. Máximo unos ([\d.]+) minutos\.$/, "With $1 s the audio does not fit in 1 MB (WhatsApp limit). Maximum about $2 minutes."],
    [/^El audio pesa (\d+) KB \(máximo 1000 KB\)$/, "The audio weighs $1 KB (maximum 1000 KB)"],
    [/^No cabe en 1 MB ni con la calidad mínima \((\d+) KB\)\. Elige menos fps o menos resolución\.$/, "It does not fit in 1 MB even at minimum quality ($1 KB). Choose fewer fps or lower resolution."],
    [/^Este navegador no puede generar WebP \(devolvió (.*)\)\. Actualiza Firefox 140\+, Chrome o Edge\.$/, "This browser cannot generate WebP (returned $1). Update Firefox 140+."],
    [/^El navegador no pudo leer la imagen \((.*)\)$/, "The browser could not read the image ($1)"],
    [/^No se pudo leer el audio\. ¿El archivo tiene sonido\? \((.*)\)$/, "Could not read the audio. Does the file have sound? ($1)"],
    [/^El navegador no puede leer imágenes (.*)$/, "The browser cannot read $1 images"],
    [/^Módulo (.*) no disponible y no hay requireLazy$/, "Module $1 not available and no requireLazy"],
    [/^Tiempo agotado cargando el módulo (.*)$/, "Timed out loading module $1"],
    [/^WhatsApp no pudo enviar el sticker \((.*)\)$/, "WhatsApp could not send the sticker ($1)"],
    [/^El mensaje quedó en estado de error \(ack (.*)\)$/, "The message ended in an error state (ack $1)"],
    [/^WhatsApp no considera válido el audio subido \(isCompleteStickerAudio=(.*)\)$/, "WhatsApp does not consider the uploaded audio valid (isCompleteStickerAudio=$1)"],
    [/^El audio generado no se puede reproducir: (.*)$/, "The generated audio cannot be played: $1"]
  ];

  const ATTRS = ["title", "placeholder", "aria-label", "alt"];
  const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE"]);
  const valid = (lang) => lang === "es" || lang === "en";
  const browserLang = () => (String(navigator.language || "").toLowerCase().startsWith("es") ? "es" : "en");

  const state = {
    lang: browserLang(),
    root: null,
    observer: null,
    originals: new WeakMap(),
    attrOriginals: new WeakMap(),
    listeners: new Set(),
    setStored: null,
    htmlLang: false,
    titleOriginal: null
  };

  function translateCore(text) {
    if (state.lang !== "en" || !text) return text;
    if (Object.prototype.hasOwnProperty.call(EN, text)) return EN[text];
    for (const [re, rep] of PATTERNS) {
      if (re.test(text)) {
        re.lastIndex = 0;
        return typeof rep === "function" ? text.replace(re, rep) : text.replace(re, rep);
      }
    }
    return text;
  }

  function translateText(text) {
    if (state.lang !== "en") return text;
    const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(String(text));
    if (!m) return text;
    return m[1] + translateCore(m[2]) + m[3];
  }

  function skip(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.hasAttribute("data-i18n-skip")) return true;
    if (SKIP_TAGS.has(el.tagName)) return true;
    if (el.closest(".logbox") || el.closest("#log")) return true;
    return false;
  }

  function skipNode(node) {
    const el = node.nodeType === 1 ? node : node.parentElement;
    return skip(el);
  }

  function translateAttr(el, name) {
    if (!el.hasAttribute(name)) return;
    let map = state.attrOriginals.get(el);
    if (!map) { map = Object.create(null); state.attrOriginals.set(el, map); }
    if (!(name in map)) map[name] = el.getAttribute(name);
    const original = map[name];
    const target = state.lang === "en" ? translateText(original) : original;
    if (el.getAttribute(name) !== target) el.setAttribute(name, target);
  }

  function translateTextNode(node) {
    if (!node || node.nodeType !== 3 || skipNode(node)) return;
    if (!state.originals.has(node)) state.originals.set(node, node.nodeValue);
    const original = state.originals.get(node);
    const target = state.lang === "en" ? translateText(original) : original;
    if (node.nodeValue !== target) node.nodeValue = target;
  }

  function translateTree(node) {
    if (!node) return;
    if (node.nodeType === 3) { translateTextNode(node); return; }
    if (node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11) return;
    if (node.nodeType === 1) {
      if (skip(node)) return;
      for (const name of ATTRS) translateAttr(node, name);
    }
    for (const child of node.childNodes) translateTree(child);
  }

  function disconnect() {
    if (state.observer) state.observer.disconnect();
  }

  function observe() {
    if (state.observer && state.root) {
      state.observer.observe(state.root, {
        subtree: true,
        childList: true,
        characterData: true,
        attributes: true,
        attributeFilter: ATTRS
      });
    }
  }

  function onMutations(mutations) {
    disconnect();
    for (const m of mutations) {
      if (m.type === "characterData") {
        state.originals.set(m.target, m.target.nodeValue);
        translateTextNode(m.target);
      } else if (m.type === "attributes") {
        if (skip(m.target)) continue;
        const el = m.target, name = m.attributeName;
        let map = state.attrOriginals.get(el);
        if (!map) { map = Object.create(null); state.attrOriginals.set(el, map); }
        map[name] = el.getAttribute(name);
        translateAttr(el, name);
      } else {
        for (const node of m.addedNodes) translateTree(node);
      }
    }
    observe();
  }

  function translateAll() {
    disconnect();
    if (state.root) translateTree(state.root);
    if (state.titleOriginal != null) {
      document.title = state.lang === "en" ? translateText(state.titleOriginal) : state.titleOriginal;
    }
    if (state.htmlLang) document.documentElement.lang = state.lang;
    observe();
  }

  function notify() {
    for (const fn of state.listeners) {
      try { fn(state.lang); } catch (e) { /* ignorar */ }
    }
  }

  function setLang(lang, persist = true) {
    if (!valid(lang)) return state.lang;
    state.lang = lang;
    translateAll();
    if (persist && state.setStored) {
      try { Promise.resolve(state.setStored(lang)).catch(() => {}); } catch (e) { /* ignorar */ }
    }
    notify();
    return state.lang;
  }

  function init(opts = {}) {
    if (opts.root) state.root = opts.root;
    state.setStored = opts.setStored || null;
    state.htmlLang = !!opts.htmlLang;
    if (opts.htmlLang) state.titleOriginal = document.title;
    const initial = valid(opts.initialLang) ? opts.initialLang : (valid(opts.defaultLang) ? opts.defaultLang : browserLang());
    state.lang = initial;
    if (state.root && !state.observer) state.observer = new MutationObserver(onMutations);
    translateAll();
    notify();
    if (opts.getStored) {
      Promise.resolve(opts.getStored()).then((lang) => {
        if (valid(lang) && lang !== state.lang) setLang(lang, false);
      }).catch(() => {});
    }
    return state.lang;
  }

  WAAS.i18n = {
    init,
    setLang,
    toggle: () => setLang(state.lang === "es" ? "en" : "es"),
    onChange: (fn) => { state.listeners.add(fn); return () => state.listeners.delete(fn); },
    otherLabel: () => (state.lang === "es" ? "English" : "Español"),
    current: () => state.lang,
    t: translateText,
    translateAll
  };
})();
