import { useCopy } from "@/lib/copy";
import { useEffect, useState } from "react";
import { Menu, X, Heart } from "lucide-react";
import { useLocation } from "@/lib/navigation";
import { Link } from "./AppLink";
import { Logo } from "./Logo";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
  { to: "/", key: "home" as const },
  { to: "/about", key: "about" as const },
  { to: "/founder", key: "founder" as const },
  { to: "/activities", key: "activities" as const },
  { to: "/gallery", key: "gallery" as const },
  { to: "/donate", key: "donate" as const },
  { to: "/contact", key: "contact" as const },
];

export function Navbar() {
  const { copy, language, t } = useCopy();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-lg border-b border-border shadow-soft transition-all duration-300">
      <div className="container-x mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 md:h-20">
        <Link to="/" className="inline-flex min-w-0 shrink items-center py-2 pe-2">
          <Logo className="h-9 w-9 sm:h-10 sm:w-10 md:h-11 md:w-11" variant="dark" />
        </Link>

        <nav className={`hidden min-w-0 items-center gap-1 ${language === "en" ? "lg:flex" : "xl:flex"}`}>
          {navItems.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="px-2 py-2 rounded-md text-center text-sm font-semibold text-foreground/80 hover:text-foreground transition relative"
              activeProps={{ className: "text-accent" }}
              activeOptions={{ exact: item.to === "/" }}
            >
              {t(`nav.${item.key}`)}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-3">
          <LanguageSwitcher variant="dark" />
          <Link
            to="/donate"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full gradient-accent px-4 py-2 text-xs font-bold text-accent-foreground shadow-glow-orange transition-transform hover:scale-105 md:text-sm"
          >
            <Heart className="h-3.5 w-3.5 fill-current" />
            {t("nav.donateNow")}
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className={`rounded-md p-2 text-foreground ${language === "en" ? "lg:hidden" : "xl:hidden"}`}
            aria-label={copy("Toggle menu")}
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className={`border-t border-border bg-background animate-fade-in ${language === "en" ? "lg:hidden" : "xl:hidden"}`}>
          <nav className="container-x mx-auto flex max-w-7xl flex-col gap-1 py-4">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-3 py-3 rounded-md text-base font-semibold text-foreground/80 hover:bg-secondary"
                activeProps={{ className: "text-accent bg-secondary" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {t(`nav.${item.key}`)}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
