import { useState } from "react";
import { Check, Globe } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { chooseLanguage } from "@/lib/browser-locale";
import { useCopy } from "@/lib/copy";
import { languageDirection, languages, nativeLanguageName } from "@/lib/locales";

const englishNames = new Intl.DisplayNames(["en"], { type: "language" });
const names = languages.map((code) => ({
  code,
  name: nativeLanguageName(code),
  english: englishNames.of(code),
}));

function searchable(text: string) {
  return text
    .normalize("NFKD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();
}

export function LanguageSwitcher({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const { copy, language, i18n } = useCopy();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const filter = searchable(query.trim());
  const localNames = new Intl.DisplayNames([language], { type: "language" });
  const matches = names.filter(({ code, name, english }) =>
    [code, name, english, localNames.of(code)].some(
      (value) => value && searchable(value).includes(filter),
    ),
  );
  const base =
    variant === "light"
      ? "border-white/30 text-white hover:bg-white/15"
      : "border-border text-foreground hover:bg-secondary";

  async function select(code: string) {
    setLoading(true);
    setFailed(false);
    try {
      await chooseLanguage(i18n, code);
      setOpen(false);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setQuery("");
          setFailed(false);
        }
      }}
    >
      <PopoverTrigger asChild>
        <button
          type="button"
          className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition ${base}`}
          aria-label={copy("Change language")}
          title={copy("Change language")}
        >
          <Globe aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span className="max-w-20 truncate" lang={language} dir={languageDirection(language)}>
            {nativeLanguageName(language)}
          </span>
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" className="z-[70] w-64 max-w-[calc(100vw-1.5rem)] p-2">
        <input
          type="search"
          aria-label={copy("Search languages")}
          placeholder={copy("Search languages")}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className="w-full rounded-md border border-border px-3 py-2 text-sm"
        />
        <ul aria-busy={loading} className="mt-2 max-h-64 overflow-y-auto">
          {matches.map(({ code, name }) => (
            <li key={code}>
              <button
                type="button"
                disabled={loading}
                aria-pressed={code === language}
                onClick={() => void select(code)}
                className="flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-start text-sm hover:bg-secondary focus-visible:bg-secondary"
              >
                <span lang={code} dir={languageDirection(code)}>
                  {name}
                </span>
                {code === language && <Check aria-hidden="true" className="h-4 w-4" />}
              </button>
            </li>
          ))}
        </ul>
        {matches.length === 0 && <p className="px-3 py-2 text-sm">{copy("No languages found")}</p>}
        {failed && (
          <p role="alert" className="px-3 py-2 text-sm">
            {copy("Could not load this language. Please try again.")}
          </p>
        )}
      </PopoverContent>
    </Popover>
  );
}
