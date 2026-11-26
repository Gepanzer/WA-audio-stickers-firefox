// Puente (mundo aislado de la extensión):
// - guarda el registro en storage.local (sobrevive a recargas, se ve en la página de registro);
// - pasa a la página la orden de abrir el panel (botón de la extensión) y avisa al fondo.
(() => {
  const api = globalThis.browser ?? globalThis.chrome;
  const MAX_ENTRIES = 5000;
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
    } else if (d.__waas === "getLang") {
      api.storage.local.get({ lang: null }).then((res) => {
        window.postMessage({ __waas: "langResponse", reqId: d.reqId, lang: res.lang || null }, location.origin);
      }).catch(() => {
        window.postMessage({ __waas: "langResponse", reqId: d.reqId, lang: null }, location.origin);
      });
    } else if (d.__waas === "setLang") {
      if (d.lang === "es" || d.lang === "en") {
        api.storage.local.set({ lang: d.lang }).catch(() => {});
      }
    } else if (d.__waas === "clearLog") {
      queue = [];
      writing = writing.catch(() => {}).then(() => api.storage.local.set({ log: [] }));
    } else if (d.__waas === "openLog") {
      api.runtime.sendMessage({ waas: "openLog" }).catch(() => {});
    } else if (d.__waas === "uiReady") {
      api.runtime.sendMessage({ waas: "pageReady" }).catch(() => {});
    }
  });

  api.runtime.onMessage.addListener((msg) => {
    if (msg && msg.waas === "togglePanel") window.postMessage({ __waas: "togglePanel" }, location.origin);
  });

  api.storage.onChanged.addListener((changes) => {
    if (changes.lang && changes.lang.newValue) {
      window.postMessage({ __waas: "langChanged", lang: changes.lang.newValue }, location.origin);
    }
  });

  window.addEventListener("pagehide", () => { flush(); });
})();
