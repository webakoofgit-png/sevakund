import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigationLabels, type NavigationLanguage } from "@/lib/navigation-language";
import { focusAreas } from "@/lib/sevakund-content";
import { BrandMark } from "./brand-mark";
import { Analytics } from "./analytics";
import { LanguageSwitcher } from "./language-switcher";
import { cmsSections } from "@/lib/site-cms";
import { contentFields, usePublishedContent, useTrustContact } from "@/hooks/use-published-content";

const about = ["/about", "About Us"] as const;
const main = [
  ["/activities", "Activities"],
  ["/gallery", "Gallery"],
  ["/news", "News"],
  ["/contact", "Contact Us"],
] as const;
const focusLinks = focusAreas.map((area) => [area.path, area.navLabel] as const);
const focusMenuLinks = [["/focus-areas", "All Focus Areas"], ...focusLinks] as const;

function Logo() {
  return (
    <Link className="brand-lockup" to="/" aria-label="Sevakund home">
      <BrandMark className="brand-lockup__mark" />
      <span className="brand-lockup__name">Sevakund Trust</span>
    </Link>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  const office = useTrustContact();
  const footer = contentFields(usePublishedContent("Footer"), "copy", cmsSections.Footer[0].fields);
  const path = useRouterState({ select: (state) => state.location.pathname });
  const [language, setLanguage] = useState<NavigationLanguage>("en");
  const labels: Record<string, string> = navigationLabels[language];
  const translate = (label: string) => labels[label] ?? label;
  const [scrolled, setScrolled] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [focusOpen, setFocusOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const stored = localStorage.getItem("sevakund-navigation-language");
    if (stored === "mr" || stored === "hi") setLanguage(stored);
  }, []);

  function changeLanguage(next: NavigationLanguage) {
    setLanguage(next);
    localStorage.setItem("sevakund-navigation-language", next);
  }

  useEffect(() => {
    setMobile(false);
    setFocusOpen(false);
  }, [path]);

  useEffect(() => {
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight;
      setScrolled(window.scrollY > 34);
      if (progress.current)
        progress.current.style.transform = `scaleX(${range > 0 ? window.scrollY / range : 0})`;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [path]);

  useEffect(() => {
    if (mobile) menu.current?.querySelector("a")?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        if (mobile) toggle.current?.focus();
        if (focusOpen)
          header.current?.querySelector<HTMLButtonElement>('[aria-expanded="true"]')?.focus();
        setMobile(false);
        setFocusOpen(false);
      }
      if (event.key === "Tab" && mobile) {
        const links = menu.current?.querySelectorAll<HTMLElement>("a, select");
        if (!links?.length) return;
        const first = links[0];
        const last = links[links.length - 1];
        if (
          (event.shiftKey && document.activeElement === toggle.current) ||
          (!event.shiftKey && document.activeElement === last)
        ) {
          event.preventDefault();
          (event.shiftKey ? last : toggle.current)?.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          toggle.current?.focus();
        }
      }
    }
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setFocusOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", outside);
    if (mobile) document.body.classList.add("site-menu-open");
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", outside);
      document.body.classList.remove("site-menu-open");
    };
  }, [mobile, focusOpen]);

  return (
    <div className="site-frame" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header
        ref={header}
        lang={language}
        className={`site-header site-header--over-hero ${scrolled ? "site-header--scrolled" : ""} ${mobile ? "site-header--menu-open" : ""}`}
      >
        <div className="site-header__inner">
          <Logo />
          <nav className="site-header__nav" aria-label="Primary navigation">
            <Link to="/" className="site-nav-link">
              {translate("Home")}
            </Link>
            <Link to={about[0]} className="site-nav-link" onClick={() => setFocusOpen(false)}>
              {translate(about[1])}
            </Link>
            <div className="site-nav-group">
              <button
                className="site-nav-link"
                type="button"
                aria-expanded={focusOpen}
                aria-controls="focus-navigation"
                onClick={() => setFocusOpen(!focusOpen)}
              >
                {translate("Our Focus Areas")}
                <ChevronDown size={14} />
              </button>
              <div className="mega-menu" id="focus-navigation" hidden={!focusOpen}>
                <div className="mega-menu__links">
                  {focusMenuLinks.map(([href, name]) => (
                    <Link
                      key={href}
                      className="mega-menu__link"
                      to={href}
                      onClick={() => setFocusOpen(false)}
                    >
                      {translate(name)}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
            {main.map(([href, name]) => (
              <Link key={href} className="site-nav-link" to={href}>
                {translate(name)}
              </Link>
            ))}
          </nav>
          <div className="site-header__actions">
            <LanguageSwitcher language={language} onChange={changeLanguage} />
            <Link
              className="site-button button-brand header-donate"
              to="/donate"
              state={(prev) => ({ ...prev, donorEntry: true })}
              onClick={() => window.dispatchEvent(new Event("donor-open"))}
            >
              {translate("Donate Now")}
            </Link>
            <button
              ref={toggle}
              className="site-header__menu-button icon-button"
              type="button"
              aria-expanded={mobile}
              aria-label={mobile ? "Close navigation" : "Open navigation"}
              aria-controls="mobile-navigation"
              onClick={() => setMobile(!mobile)}
            >
              {mobile ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <div className="reading-progress" ref={progress} aria-hidden="true" />
      </header>
      {mobile && (
        <nav
          ref={menu}
          lang={language}
          className="mobile-menu"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          <div className="mobile-menu__nav">
            {([["/", "Home"], about, ["/focus-areas", "Our Focus Areas"], ...main] as const).map(
              ([href, name], index) => (
                <Link
                  style={{ animationDelay: `${index * 35}ms` }}
                  key={href}
                  className="mobile-menu__link"
                  to={href}
                  onClick={() => setMobile(false)}
                >
                  {translate(name)}
                </Link>
              ),
            )}
          </div>
          <div className="mobile-menu__focus mobile-menu__focus-list">
            {focusLinks.map(([href, name]) => (
              <Link to={href} key={href} onClick={() => setMobile(false)}>
                {translate(name)}
              </Link>
            ))}
          </div>
          <LanguageSwitcher language={language} onChange={changeLanguage} />
          <Link to="/admin" search={{ section: "Dashboard" }} className="mobile-menu__link">
            {translate("Admin Panel")}
          </Link>
          <Link
            to="/donate"
            className="site-button button-brand mobile-menu__donate"
            state={(prev) => ({ ...prev, donorEntry: true })}
            onClick={() => {
              setMobile(false);
              window.dispatchEvent(new Event("donor-open"));
            }}
          >
            {translate("Donate Now")}
          </Link>
        </nav>
      )}
      <main id="main-content" tabIndex={-1} inert={mobile} key={path}>
        {children}
      </main>
      <footer className="site-footer" inert={mobile}>
        <div className="site-footer__main">
          <div className="site-footer__identity">
            <Logo />
            <p>{footer.description}</p>
            <a href="#top">
              Back to top <ArrowUp size={14} />
            </a>
          </div>
          <div className="site-footer__column">
            <h2>Explore</h2>
            {[about, ...main, ["/donate", "Donate"] as const].map(([href, name]) => (
              <Link to={href} key={href}>
                {name}
              </Link>
            ))}
          </div>
          <div className="site-footer__column">
            <h2>
              <Link to="/focus-areas">Our Focus Areas</Link>
            </h2>
            {focusLinks.map(([href, name]) => (
              <Link to={href} key={href}>
                {name}
              </Link>
            ))}
          </div>
          <div className="site-footer__contact">
            <h2>Contact Us</h2>
            <a href={office.directions}>{office.address}</a>
            <a href={`tel:+91${office.phone}`}>+91 {office.phone}</a>
            <a href={`tel:+91${office.alternatePhone}`}>+91 {office.alternatePhone}</a>
            <a href={`mailto:${office.email}`}>{office.email}</a>
            <a href={office.whatsapp}>WhatsApp</a>
            <a href={office.website}>{new URL(office.website).hostname}</a>
          </div>
        </div>
        <Analytics />
        <p className="site-footer__credit">
          ©copyrights 2026 . All Rights Reserved By Sevakund and Designed By{" "}
          <a href="https://webakoof.com/">Webakoof</a>
        </p>
      </footer>
    </div>
  );
}
