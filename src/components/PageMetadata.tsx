import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { pageSeo } from "@/lib/seo";
import { useLocation } from "@/lib/navigation";

export function PageMetadata() {
  const { i18n } = useTranslation();
  const { pathname } = useLocation();
  const language = i18n.resolvedLanguage;

  useEffect(() => {
    const seo = pageSeo(i18n, pathname);
    if (
      seo.indexable &&
      document.title === seo.title &&
      document.head.querySelector<HTMLLinkElement>("link[rel=canonical]")?.href === seo.canonical
    ) {
      return;
    }
    document.title = seo.title;
    for (const [attribute, content] of Object.entries({
      'name="description"': seo.description,
      'property="og:title"': seo.socialTitle,
      'property="og:description"': seo.socialDescription,
      'property="og:url"': seo.indexable ? seo.canonical : "",
      'name="robots"': seo.indexable ? "" : "noindex",
    })) {
      const existing = document.head.querySelector(`meta[${attribute}]`);
      if (!content) {
        existing?.remove();
      } else if (existing) {
        existing.setAttribute("content", content);
      } else {
        const meta = document.createElement("meta");
        const [name, value] = attribute.split("=");
        meta.setAttribute(name, value.slice(1, -1));
        meta.content = content;
        document.head.append(meta);
      }
    }

    for (const node of document.head.querySelectorAll("link[rel=canonical], link[hreflang]")) {
      node.remove();
    }
    if (seo.indexable) {
      const canonical = document.createElement("link");
      canonical.rel = "canonical";
      canonical.href = seo.canonical;
      document.head.append(canonical);
    }
    for (const { code, url } of seo.alternates) {
      const alternate = document.createElement("link");
      alternate.rel = "alternate";
      alternate.hreflang = code;
      alternate.href = url;
      document.head.append(alternate);
    }
  }, [i18n, language, pathname]);

  return null;
}
