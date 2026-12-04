import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { I18nextProvider } from "react-i18next";
import "./styles.css";
import { createI18n } from "./lib/i18n";
import { applyLanguage, initialLanguage, synchronizeLanguageHistory } from "./lib/browser-locale";
import { defaultLanguage } from "./lib/locales";
import { ServerPath } from "./lib/navigation";
import App from "./App";

async function start() {
  const requested = await initialLanguage();
  const i18n = await createI18n(requested).catch(() => createI18n(defaultLanguage));
  const language = i18n.resolvedLanguage ?? defaultLanguage;
  const root = document.getElementById("root")!;
  const app = (
    <StrictMode>
      <I18nextProvider i18n={i18n}>
        <ServerPath.Provider value={location.pathname}>
          <App />
        </ServerPath.Provider>
      </I18nextProvider>
    </StrictMode>
  );

  applyLanguage(language);
  synchronizeLanguageHistory(i18n);
  if (root.dataset.prerendered === language) {
    hydrateRoot(root, app);
  } else {
    createRoot(root).render(app);
  }
}

void start();
