const api = globalThis.browser ?? globalThis.chrome;
const $ = (id) => document.getElementById(id);
let onlyErrors = false;
let entries = [];

const langBtn = $("lang");
const updateLangBtn = (lang) => {
  langBtn.textContent = lang === "es" ? "🌐 English" : "🌐 Español";
  langBtn.title = lang === "es" ? "Switch to English" : "Cambiar a español";
};
if (WAAS.i18n) {
  langBtn.addEventListener("click", () => WAAS.i18n.toggle());
  WAAS.i18n.onChange(updateLangBtn);
  WAAS.i18n.init({
    root: document.body,
    initialLang: localStorage.getItem("waas-lang"),
    defaultLang: navigator.language.toLowerCase().startsWith("es") ? "es" : "en",
    getStored: () => api.storage.local.get({ lang: null }).then((res) => res.lang),
    setStored: (lang) => {
      try { localStorage.setItem("waas-lang", lang); } catch (e) { /* sin almacenamiento */ }
      return api.storage.local.set({ lang });
    },
    htmlLang: true
  });
  updateLangBtn(WAAS.i18n.current());
} else {
  langBtn.style.display = "none";
}

function render() {
  const box = $("log");
  box.textContent = "";
  const list = (onlyErrors ? entries.filter((e) => e.level !== "info") : entries).slice(-2000);
  for (const e of list) {
    const div = document.createElement("div");
    div.className = e.level === "error" ? "e" : e.level === "warn" ? "w" : "";
    div.textContent = `${e.ts.replace("T", " ").slice(0, 19)} [${e.level}] ${e.event}${e.data != null ? " " + JSON.stringify(e.data) : ""}`;
    box.append(div);
  }
  box.scrollTop = box.scrollHeight;
  const errs = entries.filter((e) => e.level === "error").length;
  const warns = entries.filter((e) => e.level === "warn").length;
  const sessions = new Set(entries.map((e) => e.session)).size;
  $("summary").textContent = `${entries.length} entradas · ${errs} errores · ${warns} avisos · ${sessions} sesiones`;
}

function load() {
  api.storage.local.get({ log: [] }).then((res) => { entries = res.log || []; render(); });
}

$("dl").addEventListener("click", () => {
  const content = JSON.stringify({ exportado: new Date().toISOString(), version: api.runtime.getManifest().version, ua: navigator.userAgent, entradas: entries }, null, 1);
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  a.download = "registro-stickers-con-sonido-" + new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19) + ".json";
  a.click();
});
$("copy").addEventListener("click", async () => {
  await navigator.clipboard.writeText(JSON.stringify(entries, null, 1));
  $("copy").textContent = "Copiado";
  setTimeout(() => ($("copy").textContent = "Copiar"), 1500);
});
$("errors").addEventListener("click", () => {
  onlyErrors = !onlyErrors;
  $("errors").textContent = onlyErrors ? "Ver todo" : "Solo errores";
  render();
});
$("clear").addEventListener("click", () => {
  const msg = WAAS.i18n ? WAAS.i18n.t("¿Borrar todo el registro?") : "¿Borrar todo el registro?";
  if (!confirm(msg)) return;
  api.storage.local.set({ log: [] }).then(load);
});
api.storage.onChanged.addListener((changes) => {
  if (changes.log) { entries = changes.log.newValue || []; render(); }
  if (changes.lang && changes.lang.newValue && WAAS.i18n && changes.lang.newValue !== WAAS.i18n.current()) {
    try { localStorage.setItem("waas-lang", changes.lang.newValue); } catch (e) { /* sin almacenamiento */ }
    WAAS.i18n.setLang(changes.lang.newValue, false);
  }
});
load();
