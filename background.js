import { getStrings } from "./i18n.js";

const MENU_ID = "saucenao-search";

// Serializa las recreaciones del menú para evitar IDs duplicados
let queue = Promise.resolve();
function createMenu() {
  queue = queue.then(async () => {
    const { msg } = await getStrings();
    await chrome.contextMenus.removeAll();
    chrome.contextMenus.create({
      id: MENU_ID,
      title: msg("menuTitle"),
      contexts: ["image"]
    });
  });
  return queue;
}

chrome.runtime.onInstalled.addListener(createMenu);
chrome.runtime.onStartup.addListener(createMenu);

// Al cambiar el idioma en el popup, el menú se actualiza al instante
chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "sync" && changes.language) createMenu();
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId !== MENU_ID || !info.srcUrl) return;

  // SauceNAO solo puede leer URLs públicas http(s); data: y blob: no funcionan
  if (!/^https?:\/\//i.test(info.srcUrl)) return;

  const searchUrl =
    "https://saucenao.com/search.php?url=" + encodeURIComponent(info.srcUrl);

  chrome.tabs.create({
    url: searchUrl,
    index: tab ? tab.index + 1 : undefined,
    openerTabId: tab ? tab.id : undefined
  });
});
