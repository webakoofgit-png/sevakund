import { useEffect, useState } from "react";
import { cmsSections, type CmsSection, type ContentFields } from "@/lib/site-cms";

export function usePublishedContent(section: CmsSection) {
  const [loaded, setLoaded] = useState<{
    section: CmsSection;
    fields: Record<string, ContentFields>;
  }>();
  useEffect(() => {
    const abort = new AbortController();
    const query = new URLSearchParams({ section });
    void fetch("/sevakund-api/website-content?" + query, { signal: abort.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((rows: { key: string; fields: ContentFields }[] | null) => {
        if (!abort.signal.aborted && Array.isArray(rows)) {
          setLoaded({
            section,
            fields: Object.fromEntries(rows.map((row) => [row.key, row.fields])),
          });
        }
      })
      .catch(() => {});
    return () => abort.abort();
  }, [section]);
  return loaded?.section === section ? loaded.fields : undefined;
}

export function contentFields<T extends ContentFields>(
  published: Record<string, ContentFields> | undefined,
  key: string,
  defaults: T,
): T {
  return { ...defaults, ...published?.[key] };
}

export function useTrustContact() {
  const office = contentFields(
    usePublishedContent("Contact Information"),
    "office",
    cmsSections["Contact Information"][0].fields,
  );
  const links = contentFields(
    usePublishedContent("Social Media Links"),
    "links",
    cmsSections["Social Media Links"][0].fields,
  );
  return { ...office, ...links };
}
