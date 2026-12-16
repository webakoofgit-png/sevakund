import { navigationLabels, type NavigationLanguage } from "@/lib/navigation-language";

const languages = { en: "English", mr: "मराठी", hi: "हिन्दी" } as const;

export function LanguageSwitcher({
  language,
  onChange,
}: {
  language: NavigationLanguage;
  onChange: (language: NavigationLanguage) => void;
}) {
  const labels: Record<string, string> = navigationLabels[language];

  return (
    <label className="language-switcher">
      <span className="sr-only">{labels["Change language"] ?? "Change language"}</span>
      <select
        value={language}
        onChange={({ currentTarget }) => {
          const selected = currentTarget.value;
          if (selected === "en" || selected === "mr" || selected === "hi") onChange(selected);
        }}
      >
        {Object.entries(languages).map(([code, name]) => (
          <option key={code} value={code} lang={code}>
            {name}
          </option>
        ))}
      </select>
    </label>
  );
}
