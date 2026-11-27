import { getPref, getStrings } from "./i18n.js";

const $ = (id) => document.getElementById(id);
const select = $("language");
let timer;

async function render() {
  const pref = await getPref();
  const { lang, msg } = await getStrings(pref);

  document.documentElement.lang = lang;
  $("title").textContent = msg("popupTitle");
  $("label").textContent = msg("languageLabel");

  // Los idiomas se muestran siempre en su propio nombre
  const options = [
    ["auto", msg("langAuto")],
    ["en", "English"],
    ["de", "Deutsch"],
    ["es", "Español"]
  ];
  select.replaceChildren(
    ...options.map(([value, text]) => new Option(text, value))
  );
  select.value = pref;
  return msg;
}

select.addEventListener("change", async () => {
  await chrome.storage.sync.set({ language: select.value });
  const msg = await render();
  const status = $("status");
  status.textContent = msg("savedMsg");
  status.classList.add("show");
  clearTimeout(timer);
  timer = setTimeout(() => status.classList.remove("show"), 1500);
});

render();
