import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { focusAreas, type FocusPath } from "@/lib/sevakund-content";
import { Reveal } from "./editorial";
import "./home-focus-areas.css";

const focusPhotos = {
  "/healthcare": {
    src: "/photos/focus/healthcare-cutout.webp",
    alt: "A child being examined at a health camp",
    source:
      "https://commons.wikimedia.org/wiki/File:A_child_being_examined_at_a_health_camp_organized_at_the_Bharat_Nirman_Public_Information_Campaign%2C_at_Khatra%2C_Bankura%2C_West_Bengal_on_November_30%2C_2012.jpg",
    author: "Ministry of Information and Broadcasting",
    license: "GODL India",
    licenseUrl: "https://data.gov.in/government-open-data-license-india",
  },
  "/education": {
    src: "/photos/focus/education-cutout.webp",
    alt: "A classroom near Bangalore",
    source: "https://commons.wikimedia.org/wiki/File:Classroom_in_India.jpg",
    author: "Ambuj.Saxena and Hidro",
    license: "Public domain",
    licenseUrl: "",
  },
  "/women-empowerment": {
    src: "/photos/focus/women-empowerment-cutout.webp",
    alt: "A women's self-help group meeting",
    source: "https://commons.wikimedia.org/wiki/File:REAL_women_self_help_group.jpg",
    author: "Pondicherry17",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
  },
  "/watershed-rehabilitation": {
    src: "/photos/focus/watershed-cutout.webp",
    alt: "Mulshi Dam catchment in Maharashtra",
    source: "https://commons.wikimedia.org/wiki/File:Catchment_area_of_mulshi_dam_1.JPG",
    author: "Mihir.rao94",
    license: "CC BY-SA 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
  },
  "/sustainable-agriculture": {
    src: "/photos/focus/sustainable-agriculture-cutout.webp",
    alt: "Rice fields and a farmhouse",
    source:
      "https://commons.wikimedia.org/wiki/File:Village_life_%2C_Farmers_on_paddy_(rice)_field_-_panoramio.jpg",
    author: "Omar AV",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
  },
  "/water-sanitation-hygiene": {
    src: "/photos/focus/water-cutout.webp",
    alt: "A villager operating water equipment",
    source: "https://commons.wikimedia.org/wiki/File:Rural_Hand_Pump.jpg",
    author: "Prasoon Panthayi",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
  },
} satisfies Record<
  FocusPath,
  {
    src: string;
    alt: string;
    source: string;
    author: string;
    license: string;
    licenseUrl: string;
  }
>;

export function HomeFocusAreas() {
  return (
    <section className="section" id="our-focus">
      <div className="section__inner">
        <Reveal className="section-heading">
          <h2>Our Focus Areas</h2>
        </Reveal>
        <div className="home-focus-grid">
          {focusAreas.map((area) => {
            const photo = focusPhotos[area.path];

            return (
              <Reveal key={area.path}>
                <Link className="home-focus-card" to={area.path}>
                  <div className="home-focus-card__copy">
                    <span className="home-focus-card__arrow" aria-hidden="true">
                      <ArrowUpRight size={19} />
                    </span>
                    <h3>{area.navLabel}</h3>
                    <p>{area.summary}</p>
                  </div>
                  <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                </Link>
              </Reveal>
            );
          })}
        </div>
        <details className="home-focus-credits">
          <summary>Illustrative photos and credits</summary>
          <ul>
            {Object.values(focusPhotos).map((photo) => (
              <li key={photo.src}>
                <a href={photo.source}>{photo.alt}</a> by {photo.author}.{" "}
                {photo.licenseUrl ? <a href={photo.licenseUrl}>{photo.license}</a> : photo.license}.
                {" Adapted as a transparent cutout."}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
