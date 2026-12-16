import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { founderAwards, founderBiography, photos } from "@/lib/sevakund-content";
import { Pager, Reveal, useSwipe } from "./editorial";
import { cmsSections } from "@/lib/site-cms";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";
import "./founder-showcase.css";

const slides = [
  {
    label: "Founder",
    title: "Dr. Anilkumar Baliram Gaikwad",
    description: founderBiography,
    image: photos.founder,
    alt: "Portrait of Dr. Anilkumar Baliram Gaikwad",
    action: "View profile",
  },
  {
    label: "Journey",
    title: "From engineering to community service",
    description:
      "Dr. Gaikwad began his career in public infrastructure and went on to lead state development projects. His commitment to community service led to the founding of Sevakund Trust.",
    image: photos.programs,
    alt: "A collection of photos from Sevakund community programmes",
    action: "Explore his journey",
    hash: "journey",
  },
  {
    label: "Awards & Honors",
    title: "Recognition for public service",
    description: `His honours include the ${founderAwards[0].title} (${founderAwards[0].year}) and the ${founderAwards[1].title} (${founderAwards[1].year}).`,
    image: photos.awards,
    alt: "Recognition ceremony for Dr. Anilkumar Baliram Gaikwad",
    action: "See awards and honors",
    hash: "awards-and-honors",
  },
] as const;

export function FounderShowcase() {
  const [index, setIndex] = useState(0);
  const founder = contentFields(
    usePublishedContent("Founder"),
    "profile",
    cmsSections.Founder[0].fields,
  );
  const slide = index === 0 ? { ...slides[0], ...founder } : (slides[index] ?? slides[0]);
  const move = (direction: number) =>
    setIndex((current) => (current + direction + slides.length) % slides.length);
  const swipe = useSwipe(move);

  return (
    <section className="section" id="founder" aria-label="Meet our founder">
      <Reveal className="section__inner">
        <div
          className="founder-showcase"
          aria-roledescription="carousel"
          aria-label="Founder highlights"
          role="group"
          {...swipe}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }}
        >
          <div className="founder-showcase__slide" aria-live="polite" aria-atomic="true">
            <div className="founder-showcase__copy">
              <p className="eyebrow">{slide.label}</p>
              <h2>{slide.title}</h2>
              <p>{slide.description}</p>
              <Link
                className="site-button founder-showcase__link"
                to="/founder"
                {...("hash" in slide ? { hash: slide.hash } : {})}
              >
                {slide.action}
              </Link>
            </div>
            <img
              className="founder-showcase__image"
              src={slide.image}
              alt={slide.alt}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="founder-showcase__arrows">
            <Pager move={move} />
          </div>
          <div className="founder-showcase__dots" aria-label="Choose a founder slide" role="group">
            {slides.map(({ label }, position) => (
              <button
                key={label}
                type="button"
                aria-label={label}
                aria-current={position === index}
                onClick={() => setIndex(position)}
              />
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
