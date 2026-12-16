import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import useEmblaCarousel from "embla-carousel-react";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";
import { partnershipOptions, testimonials } from "@/lib/sevakund-content";
import "./voices.css";

export function Voices() {
  const [group, setGroup] = useState("Partners");
  const published = usePublishedContent("Testimonials");
  const partners = group === "Partners";
  const cards = (partners ? partnershipOptions : testimonials).map((item, i) =>
    contentFields(published, (partners ? "partner-" : "quote-") + i, item),
  );

  return (
    <section className="voices" aria-label="Voices from the field">
      <div className="voices-tabs" role="group" aria-label="Choose a group">
        {["Partners", "Community"].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === group}
            onClick={() => setGroup(label)}
          >
            {label}
          </button>
        ))}
      </div>
      <VoiceSlider key={group} partners={partners} cards={cards} />
    </section>
  );
}

function VoiceSlider({
  partners,
  cards,
}: {
  partners: boolean;
  cards: { quote: string; attribution: string; image: string }[];
}) {
  const [viewport, api] = useEmblaCarousel({
    loop: true,
    align: "center",
    breakpoints: { "(prefers-reduced-motion: reduce)": { duration: 0 } },
  });
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    sync();
    api.on("select", sync);
    return () => {
      api.off("select", sync);
    };
  }, [api]);

  return (
    <div
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") api?.scrollPrev();
        if (event.key === "ArrowRight") api?.scrollNext();
      }}
    >
      <div ref={viewport} className="voices-window">
        <div className="voices-track">
          {cards.map(({ quote, attribution, image }, i) => (
            <div
              className="voices-slide"
              key={i}
              aria-hidden={active !== i}
              onClick={() => {
                if (active !== i) api?.scrollTo(i);
              }}
            >
              <figure className="voices-card">
                <img src={image} alt="" loading="lazy" draggable={false} />
                <div>
                  {partners ? <p>{quote}</p> : <blockquote>“{quote}”</blockquote>}
                  <p className="voices-credit">— {attribution}</p>
                  {partners && <em>Partner with Sevakund</em>}
                </div>
                <Link
                  to={partners ? "/contact" : "/activities"}
                  tabIndex={active === i ? 0 : -1}
                  aria-label={
                    partners ? "Contact Sevakund about partnerships" : "Explore our activities"
                  }
                >
                  <ArrowUpRight size={32} strokeWidth={1.5} />
                </Link>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="voices-dots">
        {cards.map(({ attribution }, i) => (
          <button
            key={i}
            type="button"
            aria-label={attribution}
            aria-current={active === i}
            onClick={() => api?.scrollTo(i)}
          />
        ))}
      </div>
    </div>
  );
}
