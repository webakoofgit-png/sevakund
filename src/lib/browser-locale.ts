import type { i18n } from "i18next";
import { loadCatalog } from "./i18n";
import {
  defaultLanguage,
  languageDirection,
  languageForCountry,
  localizedPath,
  matchLanguage,
  splitLocalizedPath,
} from "./locales";

const preferenceKey = "sevakund.language";
let requestId = 0;

function storedLanguage() {
  try {
    return matchLanguage([
      localStorage.getItem(preferenceKey) ?? localStorage.getItem("i18nextLng") ?? "",
    ]);
  } catch {
    return undefined;
  }
}

async function countryLanguage() {
  try {
    const response = await fetch("/__locale", { signal: AbortSignal.timeout(1200) });
    if (response.ok && response.headers.get("content-type")?.includes("application/json")) {
      const { country } = (await response.json()) as { country?: string };
      return languageForCountry(country);
    }
  } catch {
    // Geolocation is optional on static hosts and when the visitor is offline.
  }
}

export async function initialLanguage() {
  return (
    splitLocalizedPath(location.pathname).language ??
    storedLanguage() ??
    matchLanguage(navigator.languages?.length ? navigator.languages : [navigator.language || ""]) ??
    (await countryLanguage()) ??
    defaultLanguage
  );
}

export function applyLanguage(language: string) {
  document.documentElement.lang = language;
  document.documentElement.dir = languageDirection(language);
}

async function activate(i18n: i18n, language: string) {
  const version = ++requestId;
  if (!i18n.hasResourceBundle(language, "translation")) {
    const catalog = await loadCatalog(language);
    i18n.addResourceBundle(language, "translation", catalog);
  }
  if (version !== requestId) return false;
  applyLanguage(language);
  await i18n.changeLanguage(language);
  return version === requestId;
}

export async function chooseLanguage(i18n: i18n, language: string) {
  if (!(await activate(i18n, language))) return;
  try {
    localStorage.setItem(preferenceKey, language);
  } catch {
    // Browsing can continue with the selected language in the URL.
  }
  const { pathname } = splitLocalizedPath(location.pathname);
  history.replaceState(
    history.state,
    "",
    localizedPath(pathname, language) + location.search + location.hash,
  );
  window.dispatchEvent(new Event("app:navigate"));
}

export function synchronizeLanguageHistory(i18n: i18n) {
  window.addEventListener("popstate", () => {
    const language =
      splitLocalizedPath(location.pathname).language ?? storedLanguage() ?? defaultLanguage;
    if (language === i18n.resolvedLanguage) {
      requestId++;
      return;
    }
    void activate(i18n, language).catch(() => location.reload());
  });
}
