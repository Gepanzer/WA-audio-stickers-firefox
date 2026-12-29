// Puente (mundo aislado de la extensión):
// - guarda el registro en storage.local (sobrevive a recargas, se ve en la página de registro);
// - pasa a la página la orden de abrir el panel (botón de la extensión) y avisa al fondo.
(() => {
  // Firefox expone browser.* con promesas; Chrome expone chrome.* con promesas desde MV3.
  const api = globalThis.browser ?? globalThis.chrome;
  const MAX_ENTRIES = 5000;
  const LANGS = ["es", "en", "pt"]; // mismos idiomas que SUPPORTED en i18n.js
  let queue = [];
  let timer = null;
  let writing = Promise.resolve();

  function flush() {
    if (timer) { clearTimeout(timer); timer = null; }
    const batch = queue;
    queue = [];
    if (!batch.length) return writing;
    writing = writing.catch(() => {}).then(async () => {
      const res = await api.storage.local.get({ log: [] });
      let log = (res.log || []).concat(batch);
      if (log.length > MAX_ENTRIES) log = log.slice(log.length - MAX_ENTRIES);
      await api.storage.local.set({ log });
    });
    return writing;
  }

  window.addEventListener("message", (ev) => {
    if (ev.source !== window) return;
    const d = ev.data;
    if (!d || typeof d !== "object") return;
    if (d.__waas === "log" && d.entry) {
      queue.push(d.entry);
      if (!timer) timer = setTimeout(flush, 400);
    } else if (d.__waas === "getLog") {
      flush().then(async () => {
        const res = await api.storage.local.get({ log: [] });
        window.postMessage({ __waas: "logResponse", reqId: d.reqId, log: res.log || [] }, location.origin);
      });
    } else if (d.__waas === "clearLog") {
      queue = [];
      writing = writing.catch(() => {}).then(() => api.storage.local.set({ log: [] }));
    } else if (d.__waas === "fetchMedia" && d.reqId) {
      const reqId = d.reqId;
      api.runtime.sendMessage({ waas: "fetchMedia", url: d.url }).then((res) => {
        const out = res && typeof res === "object" ? res : { ok: false, code: "pick.linkErrNetwork", detail: "sin respuesta" };
        window.postMessage({ __waas: "mediaResponse", reqId, ...out }, location.origin);
      }).catch((e) => {
        window.postMessage({ __waas: "mediaResponse", reqId, ok: false, code: "pick.linkErrNetwork", detail: String(e && e.message || e) }, location.origin);
      });
    } else if (d.__waas === "openLog") {
      api.runtime.sendMessage({ waas: "openLog" }).catch(() => {});
    } else if (d.__waas === "uiReady") {
      api.runtime.sendMessage({ waas: "pageReady" }).catch(() => {});
    } else if (d.__waas === "setLang" && LANGS.includes(d.lang)) {
      api.storage.local.set({ lang: d.lang }).catch(() => {});
    } else if (d.__waas === "getLang") {
      // El panel pregunta al arrancar: el idioma elegido en la página de registro manda.
      api.storage.local.get({ lang: null }).then((res) => {
        if (LANGS.includes(res.lang)) window.postMessage({ __waas: "langChanged", lang: res.lang }, location.origin);
      }).catch(() => {});
    }
  });

  api.storage.onChanged.addListener((changes) => {
    if (changes.lang && LANGS.includes(changes.lang.newValue)) {
      window.postMessage({ __waas: "langChanged", lang: changes.lang.newValue }, location.origin);
    }
  });

  api.runtime.onMessage.addListener((msg) => {
    if (msg && msg.waas === "togglePanel") window.postMessage({ __waas: "togglePanel" }, location.origin);
  });

  window.addEventListener("pagehide", () => { flush(); });
})();
