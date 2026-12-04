import { createContext, useContext, useSyncExternalStore } from "react";
import { useTranslation } from "react-i18next";
import { defaultLanguage, localizedPath, splitLocalizedPath } from "./locales";

export const ServerPath = createContext("/");

function subscribe(update: () => void) {
  window.addEventListener("popstate", update);
  window.addEventListener("app:navigate", update);
  return () => {
    window.removeEventListener("popstate", update);
    window.removeEventListener("app:navigate", update);
  };
}

export function useLocation() {
  const path = useContext(ServerPath);
  const url = useSyncExternalStore(
    subscribe,
    () => window.location.pathname,
    () => path,
  );
  return splitLocalizedPath(url);
}

export function useLocalizedPath(to: string) {
  const { i18n } = useTranslation();
  const suffixIndex = to.search(/[?#]/);
  const pathname = suffixIndex < 0 ? to : to.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : to.slice(suffixIndex);
  return localizedPath(pathname, i18n.resolvedLanguage ?? defaultLanguage) + suffix;
}

export function navigate(to: string) {
  if (window.location.pathname + window.location.search + window.location.hash !== to) {
    window.history.pushState({}, "", to);
    window.dispatchEvent(new Event("app:navigate"));
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}
