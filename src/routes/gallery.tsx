import { useCopy } from "@/lib/copy";
import { motion } from "framer-motion";
import { Images } from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { SectionHeader } from "@/components/SectionHeader";
import {
  galleryFieldImages,
  galleryHeroImage,
  galleryMediaImages,
  profileGalleryPages,
  type GalleryImage,
} from "@/lib/pdf-gallery";

export default function GalleryPage() {
  const { copy } = useCopy();
  return (
    <>
      <PageHero
        title={copy("Gallery")}
        subtitle={copy("A cleaner selection of Sevakund field moments, ceremonies, education support, and outreach highlights.")}
        breadcrumb={copy("Gallery")}
        image={galleryHeroImage}
      />

      <section className="bg-background py-20 md:py-28">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={copy("Curated visual highlights")}
            title={copy("Field Gallery")}
            subtitle={copy("These images focus on real activities and moments from Sevakund's outreach and community work.")}
          />

          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-muted-foreground">
            <Images className="h-4 w-4 text-accent" />
            {copy("{{count}} curated visuals", { count: galleryFieldImages.length + galleryMediaImages.length })}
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
                    alt={copy(image.title)}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
                    {copy(image.tag)}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                    <figcaption className="font-display text-xl font-bold">
                      {copy(image.title)}
                    </figcaption>
                  </div>
                </div>
              </motion.figure>
            ))}
          </div>

          <div className="mt-16">
            <SectionHeader
              eyebrow={copy("Public presence")}
              title={copy("Media and Recognition")}
              subtitle={copy("Posters, recognition boards, and coverage that support the trust's public identity.")}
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
                      alt={copy(image.title)}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
                      {copy(image.tag)}
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <figcaption className="font-display text-xl font-bold">
                        {copy(image.title)}
                      </figcaption>
                    </div>
                  </div>
                </motion.figure>
              ))}
            </div>
          </div>
          <div className="mt-16" id="trust-profile">
            <SectionHeader
              title={copy("Activities and press in the 2024 profile")}
              subtitle={copy("Select a page to open the full-size activity photos or newspaper clippings.")}
              center={false}
            />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {profileGalleryPages.map(({ src, title }) => (
                <a
                  key={title}
                  href={src}
                  target="_blank"
                  rel="noopener"
                  aria-label={copy("{{title}} (opens in a new tab)", { title: copy(title) })}
                  className="block overflow-hidden rounded-2xl border border-border bg-card hover:shadow-soft"
                >
                  <img src={src} alt="" loading="lazy" className="aspect-[5/7] w-full object-contain" />
                  <span className="block p-4 text-sm font-semibold underline">{copy(title)}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function GalleryCard({ image, className }: { image: GalleryImage; className?: string }) {
  const { copy } = useCopy();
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
          alt={copy(image.title)}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
          {copy(image.tag)}
        </div>
        <div className="absolute inset-x-0 bottom-0 p-4 text-white">
          <figcaption className="font-display text-lg md:text-xl font-bold">
            {copy(image.title)}
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
}
