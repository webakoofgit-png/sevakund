import { motion } from "framer-motion";
import {
  Droplet,
  Eye,
  BookOpen,
  LifeBuoy,
  Home,
  Heart,
  Utensils,
  TreePine,
  Building2,
} from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { originalImages } from "@/lib/original-images";
import { siteProfile } from "@/lib/site-profile";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/activities")({
  head: () => ({
    meta: [
      { title: "Our Activities - Dr. A.G.S.S.T Trust" },
      {
        name: "description",
        content:
          "Education support, healthcare, relief work, and community development activities undertaken by Sevakund.",
      },
      { property: "og:title", content: "Our Activities" },
      { property: "og:description", content: "Programs across districts in Maharashtra." },
      { property: "og:url", content: "/activities" },
    ],
    links: [{ rel: "canonical", href: "/activities" }],
  }),
  component: ActivitiesPage,
});

const ICONS = [Droplet, Eye, BookOpen, LifeBuoy, Home, Heart, Utensils, TreePine, Building2];
const IMAGES = [
  originalImages.heroBlood,
  originalImages.health,
  originalImages.education,
  originalImages.relief,
  originalImages.activities,
  originalImages.founderHero,
  originalImages.agriculture,
  originalImages.environment,
  originalImages.women,
];

export default function ActivitiesPage() {
  const items = siteProfile.activityHighlights;

  return (
    <>
      <PageHero
        title="Activities"
        subtitle="Recent work highlighted in the trust profile includes education support, relief distribution, healthcare help, and community outreach."
        breadcrumb="Activities"
        image={originalImages.activities}
      />

      <section className="py-20 md:py-28">
        <div className="container-x mx-auto max-w-7xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((it, i) => {
              const Icon = ICONS[i];
              return (
                <motion.article
                  key={it.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="group rounded-3xl overflow-hidden bg-card border border-border shadow-soft hover:shadow-elevated transition"
                >
                  <div className="relative h-52 overflow-hidden sm:h-56">
                    <img
                      src={IMAGES[i]}
                      alt=""
                      loading="lazy"
                      width={1200}
                      height={900}
                      className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-4 left-4 h-11 w-11 rounded-full gradient-accent grid place-items-center shadow-glow-orange">
                      <Icon className="h-5 w-5 text-accent-foreground" />
                    </div>
                    <h3 className="absolute bottom-4 left-4 right-4 font-display text-xl font-bold text-white">
                      {it.title}
                    </h3>
                  </div>
                  <div className="p-6">
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {it.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
