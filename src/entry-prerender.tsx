import { renderToString } from "react-dom/server";
import { I18nextProvider } from "react-i18next";
import App from "./App";
import { createI18n } from "./lib/i18n";
import { languageDirection, languages, localizedPath } from "./lib/locales";
import { ServerPath } from "./lib/navigation";
import { pagePaths, pageSeo } from "./lib/seo";
import { siteProfile } from "./lib/site-profile";

export { languages, localizedPath, pagePaths, siteProfile };

export async function renderLocale(language: string) {
  const i18n = await createI18n(language);

  return pagePaths.map((pathname) => {
    const url = localizedPath(pathname, language);
    const markup = renderToString(
      <I18nextProvider i18n={i18n}>
        <ServerPath.Provider value={url}>
          <App />
        </ServerPath.Provider>
      </I18nextProvider>,
    );

    return {
      pathname,
      url,
      language,
      direction: languageDirection(language),
      markup,
      seo: pageSeo(i18n, pathname),
    };
  });
}
