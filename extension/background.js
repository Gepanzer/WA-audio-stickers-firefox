// Botón de la extensión: abre/cierra el panel dentro de WhatsApp Web.
const WA_URL = "https://web.whatsapp.com/";
// Firefox expone browser.* con promesas; Chrome expone chrome.* con promesas desde MV3.
const api = globalThis.browser ?? globalThis.chrome;

async function logToStorage(level, event, data) {
  const entry = { ts: new Date().toISOString(), level, event, run: null, session: "fondo", data };
  const { log = [] } = await api.storage.local.get({ log: [] });
  log.push(entry);
  await api.storage.local.set({ log: log.slice(-5000) });
}

async function togglePanelIn(tabId) {
  try {
    await api.tabs.sendMessage(tabId, { waas: "togglePanel" });
  } catch (e) {
    // La pestaña se abrió antes de instalar/recargar la extensión: no tiene los scripts.
    await logToStorage("warn", "fondo:pestana-sin-scripts", { error: String(e && e.message || e) });
    await api.tabs.reload(tabId);
    pendingOpen.add(tabId);
  }
}

const pendingOpen = new Set();

api.action.onClicked.addListener(async (tab) => {
  try {
    if (tab && tab.url && tab.url.startsWith(WA_URL)) return await togglePanelIn(tab.id);
    const [waTab] = await api.tabs.query({ url: WA_URL + "*" });
    if (waTab) {
      await api.tabs.update(waTab.id, { active: true });
      await api.windows.update(waTab.windowId, { focused: true });
      return await togglePanelIn(waTab.id);
    }
    const created = await api.tabs.create({ url: WA_URL });
    pendingOpen.add(created.id);
  } catch (e) {
    await logToStorage("error", "fondo:error-boton", { error: String(e && e.stack || e) });
  }
});

api.runtime.onMessage.addListener((msg, sender) => {
  if (!msg || typeof msg !== "object") return;
  if (msg.waas === "openLog") api.runtime.openOptionsPage();
  if (msg.waas === "pageReady" && sender.tab && pendingOpen.has(sender.tab.id)) {
    pendingOpen.delete(sender.tab.id);
    api.tabs.sendMessage(sender.tab.id, { waas: "togglePanel" }).catch(() => {});
  }
});
