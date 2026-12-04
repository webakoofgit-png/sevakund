import type { i18n } from "i18next";
import { useTranslation } from "react-i18next";

export function translateCopy(
  i18n: i18n,
  source: string,
  values?: Record<string, string | number>,
): string;
export function translateCopy(
  i18n: i18n,
  source: string | undefined,
  values?: Record<string, string | number>,
): string | undefined;
export function translateCopy(
  i18n: i18n,
  source: string | undefined,
  values?: Record<string, string | number>,
) {
  if (source === undefined) return source;
  const entries = i18n.getResource(i18n.resolvedLanguage ?? "en", "translation", "copy") as
    | Record<string, string>
    | undefined;
  const message = entries && Object.hasOwn(entries, source) ? entries[source] : source;
  return values
    ? message.replace(/\{\{(\w+)\}\}/g, (match, key: string) => String(values[key] ?? match))
    : message;
}

export function useCopy() {
  const { i18n, t } = useTranslation();
  const language = i18n.resolvedLanguage ?? "en";

  function copy(source: string, values?: Record<string, string | number>): string;
  function copy(
    source: string | undefined,
    values?: Record<string, string | number>,
  ): string | undefined;
  function copy(source: string | undefined, values?: Record<string, string | number>) {
    return translateCopy(i18n, source, values);
  }

  return { copy, language, t, i18n };
}
