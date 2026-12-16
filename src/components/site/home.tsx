import { Voices } from "./voices";
import {
  activities,
  founderAwards,
  photos,
  trustMission,
  trustVision,
} from "@/lib/sevakund-content";
import { ActivityCards, DonateBand, Editorial, Facts, Reveal, TextLink } from "./editorial";
import { Hero } from "./hero";
import { FounderShowcase } from "./founder-showcase";
import { HomeFocusAreas } from "./home-focus-areas";
import { GalleryPreview } from "./gallery";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";
import { cmsSections } from "@/lib/site-cms";

export function HomePage() {
  const intro = contentFields(
    usePublishedContent("Homepage"),
    "intro",
    cmsSections.Homepage[0].fields,
  );
  const vision = usePublishedContent("Vision and Mission");
  return (
    <>
      <Hero />
      <section className="section section--intro" id="about-sevakund">
        <div className="section__inner intro-grid">
          <Reveal className="intro-media">
            <div className="intro-media__photo image-reveal">
              <img src={intro.image} alt={intro.alt} loading="lazy" />
            </div>
            <div className="intro-media__caption">
              <strong>2023</strong>
              <span>Established in Maharashtra</span>
            </div>
          </Reveal>
          <Reveal className="intro-copy">
            <p className="eyebrow">About Sevakund</p>
            <h2>{intro.title}</h2>
            <div className="intro-copy__rule" />
            <p className="intro-copy__description">{intro.description}</p>
            <TextLink to="/about">{intro.action}</TextLink>
          </Reveal>
        </div>
      </section>
      <HomeFocusAreas />
      <Facts />
      <FounderShowcase />
      <section className="section activity-preview">
        <div className="section__inner">
          <div className="section-heading-row">
            <Reveal className="section-heading">
              <h2>Activities</h2>
            </Reveal>
            <TextLink to="/activities">View all activities</TextLink>
          </div>
          <ActivityCards items={activities.slice(0, 3)} />
        </div>
      </section>
      <div className="vision-mission-band">
        <Editorial
          title="Vision & Mission"
          image={photos.agriculture}
          alt="Sevakund rural and plantation activity"
          reverse
        >
          <p>{contentFields(vision, "vision", { description: trustVision }).description}</p>
          <p>
            {contentFields(vision, "mission-0", { description: trustMission[0] ?? "" }).description}
          </p>
          <TextLink to="/vision-mission">Read our vision and mission</TextLink>
        </Editorial>
      </div>
      <Voices />
      <GalleryPreview />
      <DonateBand homepage />
    </>
  );
}

export function FounderFeature({ profile = false }: { profile?: boolean }) {
  const founder = contentFields(
    usePublishedContent("Founder"),
    "profile",
    cmsSections.Founder[0].fields,
  );
  return (
    <section className="feature-band">
      <div className="feature-band__inner">
        <Reveal className="image-reveal">
          <figure className="feature-band__portrait">
            <img src={founder.image} alt={founder.alt} loading="lazy" />
            <figcaption>Founder, Sevakund Trust</figcaption>
          </figure>
        </Reveal>
        <Reveal className="feature-copy">
          <p className="eyebrow">Founder</p>
          <h2>
            {profile
              ? "A lifelong commitment to engineering excellence and social service"
              : founder.title}
          </h2>
          <p className="feature-copy__role">{founder.designation}</p>
          <p className="feature-copy__description">{founder.description}</p>
          {!profile && (
            <>
              <ul className="award-list">
                {founderAwards.slice(0, 2).map((award) => (
                  <li className="award-list__item" key={award.title}>
                    <span className="award-list__year">{award.year}</span>
                    <span className="award-list__title">{award.title}</span>
                  </li>
                ))}
              </ul>
              <TextLink to="/founder">View profile</TextLink>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}
