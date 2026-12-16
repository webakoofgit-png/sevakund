import breadcrumbBanner from "@/assets/breadcrub banner.png";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode, type TouchEvent } from "react";
import { activities, focusAreas, photos, trustFacts, type FocusArea } from "@/lib/sevakund-content";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";

type SitePath =
  | "/"
  | "/about"
  | "/vision-mission"
  | "/founder"
  | "/focus-areas"
  | "/activities"
  | "/gallery"
  | "/donate"
  | "/contact"
  | FocusArea["path"];

export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const element = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = element.current;
    if (!node || !("IntersectionObserver" in window)) return;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      node.getBoundingClientRect().top < window.innerHeight
    )
      return;
    node.dataset["reveal"] = "pending";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        node.dataset["reveal"] = "shown";
        observer.disconnect();
      },
      { threshold: 0.05 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={element} className={className}>
      {children}
    </div>
  );
}

export function useSwipe(move: (direction: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  return {
    onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      start.current =
        touch && event.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null;
    },
    onTouchEnd(event: TouchEvent) {
      const point = start.current;
      start.current = null;
      const touch = event.changedTouches[0];
      if (!point || !touch) return;
      const distance = touch.clientX - point.x;
      if (Math.abs(distance) > 55 && Math.abs(distance) > Math.abs(touch.clientY - point.y))
        move(distance < 0 ? 1 : -1);
    },
  };
}

export function Pager({ move }: { move: (direction: number) => void }) {
  return (
    <>
      <button
        className="icon-button hero__control"
        aria-label="Previous slide"
        type="button"
        onClick={() => move(-1)}
      >
        <ArrowLeft size={18} />
      </button>
      <button
        className="icon-button hero__control"
        aria-label="Next slide"
        type="button"
        onClick={() => move(1)}
      >
        <ArrowRight size={18} />
      </button>
    </>
  );
}

export function TextLink({
  to,
  children,
  hash,
}: {
  to: SitePath;
  children: ReactNode;
  hash?: string;
}) {
  return (
    <Link className="text-link" to={to} {...(hash ? { hash } : {})}>
      {children}
      <ArrowUpRight size={16} aria-hidden="true" />
    </Link>
  );
}

export function Banner({
  title,
  parent,
  description,
}: {
  title: string;
  parent?: "about" | "focus-areas";
  description?: string;
}) {
  return (
    <section className="page-banner">
      <img className="page-banner__image" src={breadcrumbBanner} alt="" fetchPriority="high" />
      <div className="page-banner__inner">
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {parent && (
            <>
              <span aria-hidden="true">/</span>
              <Link to={`/${parent}`}>{parent === "about" ? "About Us" : "Our Focus Areas"}</Link>
            </>
          )}
          <span aria-hidden="true">/</span>
          <span aria-current="page">{title}</span>
        </nav>
        <h1>{title}</h1>
        {description && <p className="page-banner__description">{description}</p>}
      </div>
    </section>
  );
}

export function Editorial({
  title,
  children,
  image,
  alt,
  reverse = false,
  label,
}: {
  title: string;
  children: ReactNode;
  image: string;
  alt: string;
  reverse?: boolean;
  label?: string;
}) {
  return (
    <section className="editorial-section">
      <div className={`section__inner editorial-grid ${reverse ? "editorial-grid--reverse" : ""}`}>
        <Reveal className="editorial-grid__media image-reveal">
          <img src={image} alt={alt} loading="lazy" decoding="async" />
        </Reveal>
        <Reveal className="editorial-grid__copy">
          {label && <p className="eyebrow">{label}</p>}
          <h2>{title}</h2>
          <div className="intro-copy__rule" />
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function FocusGrid({
  areas = focusAreas,
  related = false,
}: {
  areas?: readonly FocusArea[];
  related?: boolean;
}) {
  const published = usePublishedContent("Focus Areas");
  return (
    <section
      className={`section focus-section ${related ? "focus-section--compact" : ""}`}
      id="our-focus"
    >
      <div className="section__inner">
        <div className="section-heading-row">
          <Reveal className="section-heading">
            <h2>{related ? "Related Focus Areas" : "Our Focus Areas"}</h2>
          </Reveal>
          {related && <TextLink to="/focus-areas">All focus areas</TextLink>}
        </div>
        <div className="focus-grid">
          {areas.map((base) => {
            const area = {
              ...base,
              ...contentFields(published, base.slug, {
                title: base.title,
                navLabel: base.navLabel,
                summary: base.summary,
                image: base.image,
                alt: base.alt,
              }),
            };
            return (
              <Reveal key={area.path}>
                <Link to={area.path} className="focus-tile">
                  <img
                    className="focus-tile__image"
                    src={area.image}
                    alt={area.alt}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="focus-tile__shade" />
                  <div className="focus-tile__body">
                    <h3 className="focus-tile__title">{area.navLabel}</h3>
                    <span className="focus-tile__description">{area.summary}</span>
                  </div>
                  <span className="focus-tile__arrow" aria-hidden="true">
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function FactNumber({ value }: { value: string }) {
  const anchor = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const element = anchor.current;
    if (
      !element ||
      !/^\d+$/.test(value) ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      const start = performance.now();
      function animate(now: number) {
        const ratio = Math.min((now - start) / 950, 1);
        setDisplay(String(Math.round(Number(value) * (1 - (1 - ratio) ** 3))));
        if (ratio < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
      observer.disconnect();
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return (
    <span className="fact-item__value" ref={anchor}>
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

export function Facts() {
  const published = usePublishedContent("Impact Statistics");
  return (
    <section className="facts-strip" aria-labelledby="facts-heading">
      <h2 id="facts-heading">Sevakund at a glance</h2>
      <dl className="facts-strip__inner">
        {trustFacts.map((base, index) => {
          const { label, value } = contentFields(published, `fact-${index}`, base);
          return (
            <div className="fact-item" key={index}>
              <dt className="fact-item__label">{label}</dt>
              <dd>
                <FactNumber value={value} />
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}

export function ActivityCards({ items }: { items: readonly (typeof activities)[number][] }) {
  return (
    <div className="activity-preview__grid">
      {items.map((item) => (
        <Reveal key={item.title} className="activity-preview__item">
          <div className="activity-preview__body">
            <h3>{item.title}</h3>
            <p className="activity-description">{item.description}</p>
            <TextLink to="/activities" hash={activityId(item.title)}>
              Read more
            </TextLink>
          </div>
          <div className="activity-preview__image">
            <img src={item.image} alt={item.alt} loading="lazy" decoding="async" />
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function activityId(title: string) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export function DonateBand({ homepage = false }: { homepage?: boolean }) {
  const copy = (
    <>
      <h2>Support Our Work</h2>
      <p>Health, education, community development and relief across Maharashtra.</p>
    </>
  );
  const action = (
    <Link to="/donate" className="site-button button-brand">
      Donate Now <ArrowUpRight size={16} />
    </Link>
  );

  if (homepage) {
    return (
      <section className="donate-band home-donation">
        <svg className="home-donation__rings" viewBox="-400 -400 800 800" aria-hidden="true">
          {Array.from({ length: 15 }, (_, i) => (
            <circle key={i} r={108 + i * 14 + i * i * 0.45} />
          ))}
        </svg>
        <Reveal className="home-donation__content">
          <div className="home-donation__copy">{copy}</div>
          <div className="home-donation__action">{action}</div>
        </Reveal>
      </section>
    );
  }

  return (
    <section
      className="donate-band"
      style={{
        backgroundImage: `linear-gradient(90deg, #101f36ed, #101f3670), url("${photos.community}")`,
      }}
    >
      <Reveal>{copy}</Reveal>
      {action}
    </section>
  );
}
