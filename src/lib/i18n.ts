import { createInstance, type ResourceLanguage } from "i18next";
import english from "../locales/en.json";
import { defaultLanguage, languages, localeFiles } from "./locales";

const catalogRequests = new Map<string, Promise<ResourceLanguage>>();

export function loadCatalog(language: string) {
  if (language === defaultLanguage) return Promise.resolve(english);

  const existing = catalogRequests.get(language);
  if (existing) return existing;

  const load = localeFiles[`../locales/${language}.json`];
  if (!load) return Promise.reject(new Error(`Unsupported language: ${language}`));

  const request = load()
    .then(({ default: catalog }) => catalog)
    .catch((error) => {
      catalogRequests.delete(language);
      throw error;
    });
  catalogRequests.set(language, request);
  return request;
}

export async function createI18n(language: string) {
  const resources = { en: { translation: english } } as Record<
    string,
    { translation: ResourceLanguage }
  >;
  resources[language] = { translation: await loadCatalog(language) };
  const i18n = createInstance();
  await i18n.init({
    lng: language,
    resources,
    supportedLngs: languages,
    fallbackLng: defaultLanguage,
    interpolation: { escapeValue: false },
    returnObjects: true,
  });
  return i18n;
}
