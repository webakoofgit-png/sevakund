import { Link } from "@tanstack/react-router";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { cmsLinks, cmsSections, newHeroBanner } from "@/lib/site-cms";
import { usePublishedContent } from "@/hooks/use-published-content";
import { useSwipe } from "./editorial";
import "./hero.css";

export function Hero() {
  const published = usePublishedContent("Hero Banners");
  const rows =
    published === undefined
      ? cmsSections["Hero Banners"].map(({ key, fields }) => [key, fields] as const)
      : Object.entries(published);
  // Older CMS installations still publish the original three stock banners.
  const slides = rows.flatMap(([id, fields]) => {
    if (fields.desktopImage === `/photos/hero/${id}-1920x875.webp`) {
      if (id === "community") return [];
      const replacement = cmsSections["Hero Banners"].find((entry) => entry.key === id);
      if (replacement) {
        const { image, desktopImage, alt } = replacement.fields;
        return [{ ...newHeroBanner, ...fields, image, desktopImage, alt, id }];
      }
    }
    return [{ ...newHeroBanner, ...fields, id }];
  });
  return slides.length ? <HeroCarousel slides={slides} /> : null;
}

function HeroCarousel({ slides }: { slides: (typeof newHeroBanner & { id: string })[] }) {
  const hero = useRef<HTMLElement>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const { scrollYProgress } = useScroll({ target: hero, offset: ["start start", "end start"] });
  const imageOffset = useTransform(scrollYProgress, [0, 1], ["0%", "3%"]);
  const [{ index, previous }, setSlide] = useState({ index: 0, previous: -1 });
  const slide = slides[index] ?? slides[0]!;
  const activeIndex = index < slides.length ? index : 0;

  function move(direction: number) {
    if (slides.length < 2) return;
    setSlide(({ index }) => ({
      index: ((index < slides.length ? index : 0) + direction + slides.length) % slides.length,
      previous: activeIndex,
    }));
  }

  const swipe = useSwipe(move);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPreference = () => setReducedMotion(preference.matches);
    syncPreference();
    preference.addEventListener("change", syncPreference);
    return () => preference.removeEventListener("change", syncPreference);
  }, []);

  return (
    <section
      ref={hero}
      className="sevakund-hero"
      aria-label="Sevakund highlights"
      aria-roledescription="carousel"
      {...swipe}
      onKeyDown={(event) => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        move(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <div className="sevakund-hero__banner">
        <div className="sevakund-hero__panel" aria-live="polite">
          <div className="sevakund-hero__copy" key={slide.id}>
            <p className="sevakund-hero__label">
              {activeIndex === 0
                ? "Dr. Anilkumar Gaikwad Samajik Sevakund Trust"
                : "Our Focus Areas"}
            </p>
            <h1 className="sevakund-hero__heading">{slide.title}</h1>
            <p className="sevakund-hero__description">{slide.description}</p>
            <div className="sevakund-hero__actions">
              <Link
                to={cmsLinks.find((link) => link === slide.link) ?? "/donate"}
                className="sevakund-hero__cta"
              >
                {slide.action} <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link to="/vision-mission" className="sevakund-hero__mission">
                Our Mission
              </Link>
            </div>
          </div>
        </div>

        <div className="sevakund-hero__photos">
          {slides.map((photo, layer) =>
            layer === activeIndex || layer === previous ? (
              <motion.div
                key={photo.id}
                className="sevakund-hero__photo"
                data-active={layer === activeIndex}
                data-first={previous === -1}
                aria-hidden={layer !== activeIndex}
                style={{ y: reducedMotion ? 0 : imageOffset }}
              >
                <picture>
                  <source media="(min-width: 981px)" srcSet={photo.desktopImage} />
                  <img
                    src={photo.image}
                    alt={photo.alt}
                    decoding="async"
                    fetchPriority={layer === activeIndex ? "high" : "auto"}
                  />
                </picture>
              </motion.div>
            ) : null,
          )}
        </div>

        <div className="sevakund-hero__outline" aria-hidden="true" />
        {slides.length > 1 && (
          <>
            <button
              className="sevakund-hero__arrow sevakund-hero__arrow--previous"
              type="button"
              aria-label="Previous slide"
              onClick={() => move(-1)}
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              className="sevakund-hero__arrow sevakund-hero__arrow--next"
              type="button"
              aria-label="Next slide"
              onClick={() => move(1)}
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </section>
  );
}
