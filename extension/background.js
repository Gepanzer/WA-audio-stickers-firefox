// Botón de la extensión: abre/cierra el panel dentro de WhatsApp Web.
// Además descarga medios por enlace (X/Twitter o URL directa) para el panel.
const WA_URL = "https://web.whatsapp.com/";
// Firefox expone browser.* con promesas; Chrome expone chrome.* con promesas desde MV3.
const api = globalThis.browser ?? globalThis.chrome;
const MAX_MEDIA_BYTES = 100 * 1024 * 1024; // tope para archivos traídos por enlace
const MEDIA_MIME = /^(video|audio|image)\//i;
const X_HOSTS = ["x.com", "twitter.com", "fxtwitter.com", "vxtwitter.com"];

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

// ------------------------------------------------------------ descarga de medios por enlace
function xStatusId(raw) {
  try {
    const u = new URL(raw);
    const host = u.hostname.toLowerCase().replace(/^(www|mobile)\./, "");
    if (!X_HOSTS.includes(host)) return null;
    const m = u.pathname.match(/\/status(?:es)?\/(\d+)/i);
    return m ? m[1] : null;
  } catch (e) { return null; }
}

function fetchTimeout(url, opts = {}, timeoutMs = 60000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  return fetch(url, { credentials: "omit", redirect: "follow", ...opts, signal: ctrl.signal })
    .finally(() => clearTimeout(timer));
}

function baseNameFromUrl(raw, fallback = "") {
  try {
    const u = new URL(raw);
    const last = decodeURIComponent((u.pathname.split("/").filter(Boolean).pop()) || "").replace(/[\\/:*?"<>|]+/g, "_");
    if (last) return last.slice(0, 120);
  } catch (e) { /* ignorar */ }
  return fallback;
}

function sniffMime(b) {
  if (b.length >= 6 && b[0] === 0x47 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x38) return "image/gif";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50) return "image/webp";
  if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
  if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.length >= 8 && b[4] === 0x66 && b[5] === 0x74 && b[6] === 0x79 && b[7] === 0x70) return "video/mp4";
  if (b.length >= 4 && b[0] === 0x1a && b[1] === 0x45 && b[2] === 0xdf && b[3] === 0xa3) return "video/webm";
  if (b.length >= 4 && b[0] === 0x4f && b[1] === 0x67 && b[2] === 0x67 && b[3] === 0x53) return "audio/ogg";
  if (b.length >= 12 && b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x41 && b[10] === 0x56 && b[11] === 0x45) return "audio/wav";
  if (b.length >= 3 && ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0))) return "audio/mpeg";
  return null;
}

const EXT_BY_MIME = {
  "image/gif": "gif", "image/webp": "webp", "image/apng": "apng", "image/png": "png", "image/jpeg": "jpg",
  "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov", "video/x-matroska": "mkv",
  "audio/mpeg": "mp3", "audio/mp4": "m4a", "audio/ogg": "ogg", "audio/wav": "wav", "audio/webm": "weba",
};
const EXT_BY_NAME = {
  gif: "image/gif", webp: "image/webp", apng: "image/apng", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg",
  mp4: "video/mp4", m4v: "video/mp4", mov: "video/quicktime", webm: "video/webm", mkv: "video/x-matroska",
  mp3: "audio/mpeg", m4a: "audio/mp4", ogg: "audio/ogg", opus: "audio/ogg", wav: "audio/wav",
};

function mimeFromName(name) {
  const ext = (String(name || "").split(".").pop() || "").toLowerCase();
  return EXT_BY_NAME[ext] || "";
}

async function downloadMedia(url, nameHint = "") {
  let res;
  try { res = await fetchTimeout(url, {}, 120000); }
  catch (e) { return { ok: false, code: e && e.name === "AbortError" ? "pick.linkErrTimeout" : "pick.linkErrNetwork", detail: String(e && e.message || e) }; }
  if (!res.ok) return { ok: false, code: "pick.linkErrNetwork", detail: "HTTP " + res.status };
  const mb = Math.round(MAX_MEDIA_BYTES / 1048576);
  const len = Number(res.headers.get("content-length") || 0);
  if (len > MAX_MEDIA_BYTES) return { ok: false, code: "pick.linkErrTooBig", mb };
  let buf;
  try { buf = await res.arrayBuffer(); }
  catch (e) { return { ok: false, code: "pick.linkErrNetwork", detail: String(e && e.message || e) }; }
  if (buf.byteLength > MAX_MEDIA_BYTES) return { ok: false, code: "pick.linkErrTooBig", mb };
  if (!buf.byteLength) return { ok: false, code: "pick.linkErrNotMedia" };
  const pathName = baseNameFromUrl(url, "");
  const hintName = nameHint || pathName;
  let mime = String(res.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  if (mime === "application/octet-stream" || mime === "binary/octet-stream" || mime === "text/plain") mime = "";
  if (!mime) mime = mimeFromName(hintName);
  const sniffed = sniffMime(new Uint8Array(buf, 0, Math.min(buf.byteLength, 16)));
  if ((!mime || !MEDIA_MIME.test(mime)) && sniffed) mime = sniffed;
  if (!mime || !MEDIA_MIME.test(mime)) return { ok: false, code: "pick.linkErrNotMedia" };
  let name = pathName || nameHint || "";
  if (!name || !/\.[a-z0-9]{2,5}$/i.test(name)) {
    const base = (name.replace(/[^\w.-]+/g, "_").replace(/^_+|_+$/g, "") || "media").slice(0, 80);
    name = base + "." + (EXT_BY_MIME[mime] || (mime.split("/")[1] || "bin").replace(/[^a-z0-9]/gi, "").slice(0, 6));
  }
  return { ok: true, buffer: buf, mime, name };
}

async function resolveX(id) {
  let res;
  try { res = await fetchTimeout("https://api.fxtwitter.com/status/" + id, { headers: { Accept: "application/json" } }, 30000); }
  catch (e) { return { ok: false, code: e && e.name === "AbortError" ? "pick.linkErrTimeout" : "pick.linkErrNetwork", detail: String(e && e.message || e) }; }
  if (!res.ok) return { ok: false, code: res.status === 404 ? "pick.linkErrXNotFound" : "pick.linkErrNetwork", detail: "fxtwitter HTTP " + res.status };
  let data;
  try { data = await res.json(); } catch (e) { return { ok: false, code: "pick.linkErrXNotFound" }; }
  const tweet = data && data.tweet;
  const media = (tweet && tweet.media) || {};
  const all = media.videos || media.all || [];
  const vids = all.filter((m) => m && m.url && (m.type === "video" || m.type === "gif" || /^video\//.test(m.format || "")));
  if (!vids.length) return { ok: false, code: "pick.linkErrXNoMedia" };
  const rank = (m) => (m.width || 0) * (m.height || 0) * 1000 + (m.bitrate || 0) + ((m.formats || []).reduce((a, f) => Math.max(a, f.bitrate || 0), 0));
  const best = vids.slice().sort((a, b) => rank(b) - rank(a))[0];
  const dl = await downloadMedia(best.url, "x-" + id + ".mp4");
  if (!dl.ok) return dl;
  const ext = EXT_BY_MIME[dl.mime] || "mp4";
  dl.name = "x-" + id + "." + ext;
  return dl;
}

async function fetchMedia(raw) {
  let u;
  try { u = new URL(String(raw || "").trim()); } catch (e) { return { ok: false, code: "pick.linkErrInvalid" }; }
  if (!/^https?:$/.test(u.protocol)) return { ok: false, code: "pick.linkErrInvalid" };
  const xid = xStatusId(u.href);
  return xid ? resolveX(xid) : downloadMedia(u.href);
}

api.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (!msg || typeof msg !== "object") return;
  if (msg.waas === "openLog") api.runtime.openOptionsPage();
  if (msg.waas === "pageReady" && sender.tab && pendingOpen.has(sender.tab.id)) {
    pendingOpen.delete(sender.tab.id);
    api.tabs.sendMessage(sender.tab.id, { waas: "togglePanel" }).catch(() => {});
  }
  if (msg.waas === "fetchMedia") {
    fetchMedia(msg.url)
      .then((r) => sendResponse(r))
      .catch((e) => sendResponse({ ok: false, code: "pick.linkErrNetwork", detail: String(e && e.message || e) }));
    return true;
  }
});
