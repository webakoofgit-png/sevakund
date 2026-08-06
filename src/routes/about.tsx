import { motion } from "framer-motion";
import {
  Target,
  HandHeart,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  GraduationCap,
  Users,
  Leaf,
} from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { SectionHeader } from "@/components/SectionHeader";
import { originalImages } from "@/lib/original-images";
import { siteProfile, trustFactCards } from "@/lib/site-profile";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Us - Dr. A.G.S.S.T Trust" },
      {
        name: "description",
        content:
          "Learn about Sevakund's trust profile, mission, focus areas, and official details.",
      },
      { property: "og:title", content: "About Dr. A.G.S.S.T Trust" },
      {
        property: "og:description",
        content: "Vision, mission, focus areas, and trust facts from the Sevakund profile.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

export default function AboutPage() {
  const pillarIcons = [Stethoscope, GraduationCap, Users, Leaf];

  return (
    <>
      <PageHero
        title="About the Trust"
        subtitle={siteProfile.summary}
        breadcrumb="About"
        image={originalImages.about}
      />

      <section className="py-20 md:py-28">
        <div className="container-x mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            { t: "Vision", d: siteProfile.vision, Icon: Target },
            {
              t: "Mission",
              d: siteProfile.missions.join(" "),
              Icon: HandHeart,
            },
            {
              t: "Values",
              d: siteProfile.values.join(" / "),
              Icon: ShieldCheck,
            },
          ].map((v, i) => (
            <motion.div
              key={v.t}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-3xl p-8 bg-card border border-border shadow-soft hover:shadow-elevated transition"
            >
              <div className="h-12 w-12 rounded-2xl gradient-primary grid place-items-center text-white shadow-glow-blue">
                <v.Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold">{v.t}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{v.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Focus Areas"
            title="What Sevakund works on"
            subtitle="These six focus areas are listed in the trust profile."
          />
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {siteProfile.focusAreas.map((p, i) => {
              const Icon = pillarIcons[i] ?? Sparkles;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-3xl p-6 bg-card border border-border text-center"
                >
                  <div className="h-14 w-14 mx-auto rounded-full gradient-accent grid place-items-center text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="mt-4 font-display text-lg font-bold">{p.title}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{p.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="container-x mx-auto grid max-w-7xl items-center gap-10 md:gap-12 lg:grid-cols-2">
          <motion.img
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            src={originalImages.about}
            alt="Trust field work"
            width={1200}
            height={900}
            loading="lazy"
            className="aspect-[4/3] md:aspect-[5/4] lg:aspect-[6/5] rounded-3xl shadow-elevated w-full object-cover"
          />
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-3">
              Trust Fact Sheet
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
              Profile details from the Sevakund document
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed text-base md:text-lg">
              {siteProfile.name} was established in {siteProfile.yearEstablished} and formally
              registered on {siteProfile.registrationDate}. The profile lists{" "}
              {siteProfile.boardMembers} board members and outlines a service model rooted in
              dignity, social justice, and environmental care.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {trustFactCards.map((s) => (
                <div key={s.label} className="p-4 rounded-2xl bg-secondary border border-border">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">
                    {s.label}
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-gradient-primary">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
