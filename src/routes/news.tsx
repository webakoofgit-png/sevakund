import { createFileRoute, Link } from "@tanstack/react-router";
import { Banner } from "@/components/site/editorial";
import { pageMetadata } from "@/lib/route-metadata";
import { founderAwards, photos } from "@/lib/sevakund-content";
import { cmsSections } from "@/lib/site-cms";
import { contentFields, usePublishedContent } from "@/hooks/use-published-content";

export const Route = createFileRoute("/news")({
  head: () =>
    pageMetadata(
      "/news",
      "News & Updates",
      "Read about trust recognition and explore Sevakund’s press and activity archive.",
      photos.awards,
    ),
  component: NewsPage,
});

function NewsPage() {
  const archive = contentFields(
    usePublishedContent("News & Updates"),
    "archive",
    cmsSections["News & Updates"][0].fields,
  );
  return (
    <>
      <Banner title="News & Updates" />
      <section className="section">
        <div className="section__inner grid gap-10 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-2xl font-bold">{archive.title}</h2>
            <p className="mb-4">{archive.description}</p>
            <Link to="/gallery" className="text-link">
              {archive.action}
            </Link>
          </div>
          <div>
            <h2 className="mb-4 text-2xl font-bold">Founder recognition</h2>
            <ul className="mb-4 grid gap-3">
              {founderAwards.map(({ title, year, detail }) => (
                <li key={title}>
                  <h3 className="font-bold">
                    {title} · {year}
                  </h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
            <Link to="/founder" className="text-link">
              About the founder
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
