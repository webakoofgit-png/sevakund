import type { ResourceLanguage } from "i18next";

export const localeFiles = import.meta.glob<{ default: ResourceLanguage }>([
  "../locales/*.json",
  "!../locales/en.json",
]);
export const languages = [
  "en",
  ...Object.keys(localeFiles)
    .map((file) => file.slice("../locales/".length, -".json".length))
    .sort(),
];

export const defaultLanguage = "en";

export function languageDirection(language: string) {
  return /^(ar|fa|he|ps|sd|ur|yi)(-|$)/i.test(language) ? "rtl" : "ltr";
}

export function nativeLanguageName(language: string) {
  return new Intl.DisplayNames([language], { type: "language" }).of(language) ?? language;
}

const countryLanguages: Record<string, string[]> = {
  AE: ["ar"],
  AO: ["pt"],
  AR: ["es"],
  AT: ["de"],
  BD: ["bn"],
  BE: ["nl", "fr", "de"],
  BR: ["pt"],
  CH: ["de", "fr", "it"],
  CN: ["zh"],
  CO: ["es"],
  CZ: ["cs"],
  DE: ["de"],
  DK: ["da"],
  DZ: ["ar", "fr"],
  EG: ["ar"],
  ES: ["es"],
  ET: ["am"],
  FI: ["fi", "sv"],
  FR: ["fr"],
  GH: ["en"],
  GR: ["el"],
  HK: ["zh-Hant", "zh"],
  ID: ["id"],
  IL: ["he"],
  IN: ["hi", "mr"],
  IQ: ["ar"],
  IR: ["fa"],
  IT: ["it"],
  JO: ["ar"],
  JP: ["ja"],
  KE: ["sw"],
  KR: ["ko"],
  KW: ["ar"],
  LK: ["si", "ta"],
  MA: ["ar", "fr"],
  MX: ["es"],
  MY: ["ms"],
  NG: ["ha", "yo", "ig"],
  NL: ["nl"],
  NO: ["no"],
  NP: ["ne"],
  OM: ["ar"],
  PE: ["es"],
  PK: ["ur", "pa"],
  PL: ["pl"],
  PT: ["pt"],
  QA: ["ar"],
  RO: ["ro"],
  RU: ["ru"],
  SA: ["ar"],
  SE: ["sv"],
  SG: ["en", "zh", "ms", "ta"],
  SN: ["fr", "wo"],
  TH: ["th"],
  TN: ["ar", "fr"],
  TR: ["tr"],
  TW: ["zh-Hant", "zh"],
  TZ: ["sw"],
  UA: ["uk"],
  UY: ["es"],
  VN: ["vi"],
  ZA: ["zu", "af", "xh"],
};

export function matchLanguage(preferences: readonly string[]) {
  for (const preference of preferences) {
    const subtags = preference.toLowerCase().split("-");
    while (subtags.length) {
      const match = languages.find((language) => language.toLowerCase() === subtags.join("-"));
      if (match) return match;
      subtags.pop();
    }
  }
}

export function languageForCountry(country?: string) {
  return matchLanguage(countryLanguages[country?.toUpperCase() ?? ""] ?? []);
}

export function splitLocalizedPath(url: string) {
  const normalized = url.replace(/\/+$/, "") || "/";
  const firstSegment = normalized.split("/")[1];
  const language = languages.find((code) => code === firstSegment);
  return {
    language,
    pathname: language ? normalized.slice(language.length + 1) || "/" : normalized,
  };
}

export function localizedPath(pathname: string, language: string) {
  return "/" + language + (pathname === "/" ? "/" : pathname + "/");
}
