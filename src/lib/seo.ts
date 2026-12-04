import type { i18n } from "i18next";
import { translateCopy } from "./copy";
import { languages, localizedPath } from "./locales";
import metadata from "./page-metadata.json";
import { siteProfile } from "./site-profile";

export const pagePaths = Object.keys(metadata);

export function pageSeo(i18n: i18n, pathname: string) {
  const page = metadata[pathname as keyof typeof metadata];
  const language = i18n.resolvedLanguage ?? "en";
  const copy = (source: string) => translateCopy(i18n, source);
  const title = copy(page?.title ?? "Page not found");
  const description = page ? copy(page.description) : "";
  const canonical = new URL(localizedPath(pathname, language), siteProfile.website).href;
  const alternates = page
    ? [
        ...languages.map((code) => ({
          code,
          url: new URL(localizedPath(pathname, code), siteProfile.website).href,
        })),
        { code: "x-default", url: new URL(pathname, siteProfile.website).href },
      ]
    : [];

  return {
    title,
    description,
    canonical,
    alternates,
    socialTitle: page ? copy(page.socialTitle) : title,
    socialDescription: page ? copy(page.socialDescription) : description,
    indexable: Boolean(page),
  };
}
