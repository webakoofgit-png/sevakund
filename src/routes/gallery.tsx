import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { SectionHeader } from "@/components/SectionHeader";
import {
  galleryFieldImages,
  galleryHeroImage,
  galleryMediaImages,
  type GalleryImage,
} from "@/lib/pdf-gallery";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery - Dr. A.G.S.S.T Trust" },
      {
        name: "description",
        content:
          "A curated photo gallery of Sevakund's field work, education support, outreach, and media moments.",
      },
      { property: "og:title", content: "Gallery - Dr. A.G.S.S.T Trust" },
      {
        property: "og:description",
        content: "Field moments, ceremonies, outreach, and media highlights.",
      },
      { property: "og:url", content: "/gallery" },
    ],
    links: [{ rel: "canonical", href: "/gallery" }],
  }),
  component: GalleryPage,
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="Gallery"
        subtitle="A cleaner selection of Sevakund field moments, ceremonies, education support, and outreach highlights."
        breadcrumb="Gallery"
        image={galleryHeroImage}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Curated visual highlights"
            title="Field Gallery"
            subtitle="These images focus on real activities and moments from Sevakund's outreach and community work."
          />

          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-muted-foreground">
            <Images className="h-4 w-4 text-accent" />
            {galleryFieldImages.length + galleryMediaImages.length} curated visuals
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
            <GalleryCard
              image={galleryFieldImages[0]}
              className="h-[260px] sm:h-[320px] md:col-span-5 md:h-[520px]"
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:col-span-7 md:gap-5">
              {galleryFieldImages.slice(1, 4).map((image, index) => (
                <GalleryCard
                  key={image.fileName}
                  image={image}
                  className={`h-[210px] sm:h-[250px] md:h-[250px] ${index === 2 ? "sm:col-span-2" : ""}`}
                />
              ))}
            </div>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {galleryFieldImages.slice(4).map((image, index) => (
              <motion.figure
                key={image.fileName}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "80px" }}
                transition={{ delay: Math.min(index * 0.05, 0.2) }}
                className="group overflow-hidden rounded-3xl bg-card shadow-soft border border-border"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
                    {image.tag}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <figcaption className="font-display text-xl font-bold">
                      {image.title}
                    </figcaption>
                  </div>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow="Public presence"
              title="Media and Recognition"
              subtitle="Posters, recognition boards, and coverage that support the trust's public identity."
              center={false}
            />
            <div className="grid gap-6 lg:grid-cols-2">
              {galleryMediaImages.map((image, index) => (
                <motion.figure
                  key={image.fileName}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "80px" }}
                  transition={{ delay: index * 0.08 }}
                  className="group overflow-hidden rounded-3xl bg-card shadow-soft border border-border"
                >
                  <div className="relative aspect-[5/4] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
                      {image.tag}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <figcaption className="font-display text-xl font-bold">
                        {image.title}
                      </figcaption>
                    </div>
                  </div>
                </motion.figure>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function GalleryCard({ image, className }: { image: GalleryImage; className?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "80px" }}
      className={`group overflow-hidden rounded-3xl bg-card shadow-soft border border-border ${className ?? ""}`}
    >
      <div className="relative h-full overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
          {image.tag}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <figcaption className="font-display text-lg md:text-xl font-bold">
            {image.title}
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
}
