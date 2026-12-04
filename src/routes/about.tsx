import { useCopy } from "@/lib/copy";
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
import { Link } from "@/components/AppLink";
import { SectionHeader } from "@/components/SectionHeader";
import { originalImages } from "@/lib/original-images";
import { siteProfile, trustFactCards } from "@/lib/site-profile";

export default function AboutPage() {
  const { copy } = useCopy();
  const pillarIcons = [Stethoscope, GraduationCap, Users, Leaf];

  return (
    <>
      <PageHero
        title={copy("About the Trust")}
        subtitle={copy(siteProfile.summary)}
        breadcrumb={copy("About")}
        image={originalImages.about}
      />

      <section className="py-20 md:py-28">
        <div className="container-x mx-auto grid max-w-7xl gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            { t: "Vision", d: siteProfile.vision, Icon: Target },
            {
              t: "Mission",
              d: siteProfile.missions.map((message) => copy(message)).join(" "),
              Icon: HandHeart,
            },
            {
              t: "Values",
              d: siteProfile.values.map((value) => copy(value)).join(" / "),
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
              <h3 className="mt-5 font-display text-2xl font-bold">{copy(v.t)}</h3>
              <p className="mt-3 text-muted-foreground leading-relaxed">{copy(v.d)}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-secondary py-20 md:py-28">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader
            eyebrow={copy("Focus Areas")}
            title={copy("What Sevakund works on")}
            subtitle={copy("These six focus areas are listed in the trust profile.")}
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
                  <h4 className="mt-4 font-display text-lg font-bold">{copy(p.title)}</h4>
                  <p className="mt-2 text-sm text-muted-foreground">{copy(p.description)}</p>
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
            alt={copy("Trust field work")}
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
              {copy("Trust Fact Sheet")}
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
              {siteProfile.name}
            </h2>
            <p lang="mr" className="mt-2 text-lg text-muted-foreground">
              {siteProfile.marathiName}
            </p>
            <p className="mt-5 text-muted-foreground leading-relaxed text-base md:text-lg">
              {copy("{{name}} was established in {{year}} and formally registered on {{date}}. The profile lists {{count}} board members and outlines a service model rooted in dignity, social justice, and environmental care.", { name: siteProfile.name, year: siteProfile.yearEstablished, date: copy(siteProfile.registrationDate), count: siteProfile.boardMembers })}
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {trustFactCards.map((s) => (
                <div key={s.label} className="p-4 rounded-2xl bg-secondary border border-border">
                  <div className="text-xs text-muted-foreground uppercase tracking-wide">
                    {copy(s.label)}
                  </div>
                  <div className="mt-2 font-display text-xl font-bold text-gradient-primary">
                    {copy(s.value)}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-secondary py-16 md:py-24">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader title={copy("Our objectives")} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteProfile.aims.map(([title, description]) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-display text-xl font-bold">{copy(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy(description)}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              { title: "Core competencies", items: siteProfile.coreCompetencies },
              { title: "Our pillars", items: siteProfile.pillars },
            ].map(({ title, items }) => (
              <div key={title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-2xl font-bold">{copy(title)}</h3>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-muted-foreground">
                  {items.map((item) => <li key={item}>{copy(item)}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-x mx-auto max-w-7xl">
          <SectionHeader
            title={copy("Trust registration and tax records")}
            subtitle={copy("The 2024 profile lists these registration and tax records. The trust was registered in Thane under the Mumbai Public Trusts Act, 1950.")}
          />
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {siteProfile.registrations.map(({ label, value, date }) => (
              <div key={label} className="rounded-2xl border border-border bg-card p-5">
                <dt className="font-semibold">{copy(label)}</dt>
                <dd className="mt-2 break-words text-muted-foreground">{value}</dd>
                <dd className="mt-1 text-sm text-muted-foreground">{copy(date)}</dd>
              </div>
            ))}
          </dl>
          <Link to="/donate" className="mt-6 inline-block font-semibold text-primary underline">
            {copy("View tax approval and donation receipt details")}
          </Link>
        </div>
      </section>
    </>
  );
}
