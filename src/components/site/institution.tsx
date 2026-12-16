import { useEffect, useState } from "react";
import {
  activities,
  focusAreas,
  founderAwards,
  founderMilestones,
  photos,
  trustMission,
  trustValues,
  trustVision,
  type FocusArea,
} from "@/lib/sevakund-content";
import {
  activityId,
  Banner,
  DonateBand,
  Editorial,
  Facts,
  FocusGrid,
  Reveal,
  TextLink,
} from "./editorial";
import { FounderFeature } from "./home";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";
import { cmsSections } from "@/lib/site-cms";

const objectives = [
  [
    "Poverty alleviation",
    "Improve access to basic necessities, vocational training, economic opportunities, and sustainable livelihoods.",
  ],
  [
    "Healthcare",
    "Improve access to medical services, health education, disease prevention, and essential medicines.",
  ],
  ["Education", "Support schools, scholarships, teacher training, and educational resources."],
  [
    "Human rights",
    "Promote fair treatment, support marginalized communities, and raise awareness of human rights abuses.",
  ],
  [
    "Environmental conservation",
    "Promote conservation, sustainable practices, and environmental education.",
  ],
  [
    "Gender equality",
    "Empower women and girls and address gender-based violence and discrimination.",
  ],
  [
    "Disaster relief",
    "Support communities affected by natural disasters, conflict, and other crises.",
  ],
  [
    "Community development",
    "Support local infrastructure and economic development so communities can address their needs.",
  ],
  [
    "Advocacy and policy change",
    "Advocate for policies, laws, and practices that support positive social change.",
  ],
  [
    "Cultural preservation",
    "Support cultural heritage, traditions, languages, and cultural exchange.",
  ],
];

export function AboutPage() {
  const about = contentFields(
    usePublishedContent("About Us"),
    "intro",
    cmsSections["About Us"][0].fields,
  );
  return (
    <>
      <Banner title="About Us" />
      <Editorial title={about.title} image={about.image} alt={about.alt}>
        <p lang="mr">डॉ. अनिलकुमार गायकवाड सामाजिक सेवाकुंड ट्रस्ट</p>
        <p>{about.description}</p>
        <p>{about.registration}</p>
      </Editorial>
      <Facts />
      <VisionPanels />
      <FounderProfile />
      <section className="section objectives section__inner">
        <Reveal className="section-heading">
          <h2>Our objectives</h2>
        </Reveal>
        <div className="objectives-list">
          {objectives.map(([title, description]) => (
            <details key={title}>
              <summary>{title}</summary>
              <p>{description}</p>
            </details>
          ))}
        </div>
      </section>
      <div className="vision-mission-band">
        <Editorial
          title="Core competencies"
          image={photos.watershed}
          alt="Sevakund activity and media coverage"
          reverse
        >
          <ul className="institution-list">
            <li>Monitoring and evaluation</li>
            <li>Capacity building of institutions through training</li>
            <li>Livelihood security through watershed development</li>
            <li>Skill development</li>
          </ul>
        </Editorial>
      </div>
      <Editorial title="Our pillars" image={photos.women} alt="Sevakund community participation">
        <ul className="institution-list">
          <li>The communities we work with</li>
          <li>Stakeholders</li>
          <li>Staff</li>
          <li>Volunteers</li>
          <li>Donor partners</li>
        </ul>
        <TextLink to="/donate">View tax approval and donation receipt details</TextLink>
      </Editorial>
      <FocusGrid />
      <DonateBand />
    </>
  );
}

export function VisionPanels() {
  const published = usePublishedContent("Vision and Mission");
  return (
    <>
      <Editorial title="Vision" image={photos.education} alt="Sevakund education outreach">
        <p>{contentFields(published, "vision", { description: trustVision }).description}</p>
      </Editorial>
      <div className="vision-mission-band">
        <Editorial
          title="Mission"
          image={photos.agriculture}
          alt="Rural and plantation activity"
          reverse
        >
          {trustMission.map((defaultMission, index) => {
            const mission = contentFields(published, `mission-${index}`, {
              description: defaultMission,
            }).description;
            const separator = mission.indexOf(":");
            if (separator === -1) return <p key={index}>{mission}</p>;
            return (
              <p key={index}>
                <strong>{mission.slice(0, separator)}</strong>
                {mission.slice(separator + 1)}
              </p>
            );
          })}
        </Editorial>
      </div>
      <section className="values-band">
        <Reveal className="values-band__inner">
          <h2>Our Values</h2>
          <ul className="values-list">
            {trustValues.map((value, index) => (
              <li key={index}>
                <span>{contentFields(published, `value-${index}`, { value }).value}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}

export function VisionPage() {
  return (
    <>
      <Banner title="Vision & Mission" parent="about" />
      <VisionPanels />
      <DonateBand />
    </>
  );
}

export function FounderPage() {
  const founder = contentFields(
    usePublishedContent("Founder"),
    "profile",
    cmsSections.Founder[0].fields,
  );
  return (
    <>
      <Banner title={founder.title} description={founder.designation} parent="about" />
      <FounderProfile />
    </>
  );
}

function FounderProfile() {
  return (
    <>
      <FounderFeature profile />
      <section className="section" id="journey">
        <div className="section__inner section-heading">
          <h2>Journey</h2>
        </div>
        <ol className="timeline timeline--vertical">
          {founderMilestones.map((event) => (
            <li className="timeline__item" key={event.title}>
              <Reveal>
                <span className="timeline__year">{event.year}</span>
                <h3>{event.title}</h3>
                <p>{event.detail}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </section>
      <section className="section award-section" id="awards-and-honors">
        <div className="section__inner section-heading">
          <h2>Awards &amp; Honors</h2>
        </div>
        <div className="award-section__grid">
          {founderAwards.map((award) => (
            <Reveal className="award-section__item" key={award.title}>
              <span className="award-section__year">{award.year}</span>
              <div>
                <h3>{award.title}</h3>
                <p>{award.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}

export function FocusIndexPage() {
  return (
    <>
      <Banner title="Our Focus Areas" />
      <FocusGrid />
      <DonateBand />
    </>
  );
}

const activityByFocus: Record<FocusArea["path"], 0 | 1 | 2 | 6 | 7 | 8> = {
  "/healthcare": 1,
  "/education": 0,
  "/women-empowerment": 2,
  "/watershed-rehabilitation": 6,
  "/sustainable-agriculture": 7,
  "/water-sanitation-hygiene": 8,
};

export function FocusDetailPage({ area }: { area: FocusArea }) {
  const focus = contentFields(usePublishedContent("Focus Areas"), area.slug, {
    image: area.image,
    alt: area.alt,
    navLabel: area.navLabel,
    summary: area.summary,
  });
  const related = activities[activityByFocus[area.path]];
  return (
    <div className={`focus-detail--${area.slug}`}>
      <Banner title={focus.navLabel} parent="focus-areas" />
      <Editorial
        title={related.title}
        label="Activities"
        alt={related.alt}
        image={related.image}
        reverse={activityByFocus[area.path] % 2 === 1}
      >
        <p>{focus.summary}</p>
        <p>{related.description}</p>
        <TextLink to="/activities" hash={activityId(related.title)}>
          Explore activities
        </TextLink>
      </Editorial>
      <FocusGrid areas={focusAreas.filter((entry) => entry !== area).slice(0, 3)} related />
      <DonateBand />
    </div>
  );
}

export function ActivitiesPage() {
  const [published, setPublished] = useState(() =>
    activities.map((content) => ({ slug: activityId(content.title), content })),
  );
  useEffect(() => {
    const controller = new AbortController();
    void fetch("/sevakund-api/activities", { signal: controller.signal })
      .then((response) => (response.ok ? response.json() : null))
      .then((rows) => {
        if (Array.isArray(rows) && rows.length) setPublished(rows);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  const [first, ...otherActivities] = published;
  const featured = first?.content ?? activities[0];
  return (
    <>
      <Banner title="Activities" />
      <div id={first?.slug ?? activityId(featured.title)} className="anchor-section">
        <Editorial
          label="Featured activity"
          title={featured.title}
          image={featured.image}
          alt={featured.alt}
        >
          <p>{featured.description}</p>
        </Editorial>
      </div>
      <section className="section activity-archive">
        <div className="section__inner">
          <div className="section-heading-row">
            <Reveal className="section-heading">
              <h2>Community outreach</h2>
            </Reveal>
          </div>
          <div className="activity-preview__grid">
            {otherActivities.map(({ slug, content: activity }) => (
              <article key={slug} className="anchor-section" id={slug}>
                <Reveal className="activity-preview__item">
                  <div className="activity-preview__image image-reveal">
                    <img src={activity.image} alt={activity.alt} loading="lazy" />
                  </div>
                  <div className="activity-preview__body">
                    <h3>{activity.title}</h3>
                    <p className="activity-description">{activity.description}</p>
                  </div>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>
      <DonateBand />
    </>
  );
}
