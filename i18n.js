// Sistema de idiomas propio: chrome.i18n.getMessage() siempre usa el idioma del
// navegador y no se puede forzar, así que leemos los mismos archivos _locales
// y aplicamos el idioma elegido por el usuario.
export const SUPPORTED = ["en", "de", "es"];
export const DEFAULT_LANG = "en";

// Valor guardado: "auto" | "en" | "de" | "es"
export async function getPref() {
  const { language } = await chrome.storage.sync.get("language");
  return language === "auto" || SUPPORTED.includes(language) ? language : "auto";
}

export function resolveLang(pref) {
  if (SUPPORTED.includes(pref)) return pref;
  const ui = chrome.i18n.getUILanguage().toLowerCase().split(/[-_]/)[0];
  return SUPPORTED.includes(ui) ? ui : DEFAULT_LANG; // otro idioma → inglés
}

async function loadMessages(lang) {
  const res = await fetch(chrome.runtime.getURL(`_locales/${lang}/messages.json`));
  return res.json();
}

// Devuelve { lang, msg(key) } con respaldo a inglés si falta una clave.
export async function getStrings(pref) {
  const lang = resolveLang(pref ?? (await getPref()));
  const [primary, fallback] = await Promise.all([
    loadMessages(lang),
    lang === DEFAULT_LANG ? null : loadMessages(DEFAULT_LANG)
  ]);
  const msg = (key) => primary[key]?.message ?? fallback?.[key]?.message ?? key;
  return { lang, msg };
}
