import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowRight, Award, Sparkles } from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { originalImages } from "@/lib/original-images";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/founder")({
  head: () => ({
    meta: [
      { title: "Founder - Dr. Anilkumar Baliram Gaikwad" },
      {
        name: "description",
        content:
          "The journey, awards and contributions of Dr. Anilkumar Baliram Gaikwad - engineer, public servant and founder of the Trust.",
      },
      { property: "og:title", content: "Dr. Anilkumar Baliram Gaikwad - Founder" },
      { property: "og:description", content: "Engineer | Public Servant | Social Reformer" },
      { property: "og:url", content: "/founder" },
      { property: "og:type", content: "profile" },
    ],
    links: [{ rel: "canonical", href: "/founder" }],
  }),
  component: FounderPage,
});

export default function FounderPage() {
  const { t } = useTranslation();
  const awards = t("founder.awards", { returnObjects: true }) as Array<{
    y: string;
    t: string;
    d: string;
  }>;
  const timeline = t("founder.timeline", { returnObjects: true }) as Array<{
    y: string;
    t: string;
    d: string;
  }>;
  const awardsSubtitle = t("founder.awardsSubtitle", {
    defaultValue:
      "Recognizing our commitment to excellence, innovation, and positive impact in society.",
  });
  const awardsCta = t("founder.awardsCta", {
    defaultValue: "View Details",
  });

  return (
    <>
      <PageHero
        title={t("founder.name")}
        subtitle={t("founder.title")}
        breadcrumb={t("nav.founder")}
        image={originalImages.founderHero}
      />

      <section className="py-20 md:py-28">
        <div className="container-x mx-auto grid max-w-7xl items-start gap-10 md:gap-12 xl:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="xl:sticky xl:top-24 xl:col-span-2"
          >
            <div className="relative">
              <div className="absolute -inset-4 rounded-3xl gradient-gold opacity-40 blur-2xl" />
              <img
                src={originalImages.founder}
                alt="Dr. Anilkumar Gaikwad"
                width={1024}
                height={1280}
                className="relative w-full rounded-3xl shadow-elevated"
              />
            </div>
            <div className="mt-6 rounded-2xl border border-border bg-card p-5 shadow-soft">
              <div className="text-xs font-bold uppercase tracking-widest text-accent">
                Quick Facts
              </div>
              <ul className="mt-3 space-y-2 text-sm">
                <li className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                  <span className="text-muted-foreground">Role</span>
                  <span className="font-bold">Founder & Chairman</span>
                </li>
                <li className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                  <span className="text-muted-foreground">Profession</span>
                  <span className="font-bold">Engineer</span>
                </li>
                <li className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                  <span className="text-muted-foreground">Awards</span>
                  <span className="font-bold">{awards.length}+</span>
                </li>
                <li className="flex flex-col gap-0.5 sm:flex-row sm:justify-between">
                  <span className="text-muted-foreground">Years of Service</span>
                  <span className="font-bold">40+</span>
                </li>
              </ul>
            </div>
          </motion.div>

          <div className="xl:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-accent">
                {t("founder.bioTitle")}
              </div>
              <h2 className="font-display text-2xl font-bold sm:text-3xl md:text-4xl">
                {t("founder.intro")}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
                {t("founder.bio")}
              </p>
            </motion.div>

            <div className="mt-14">
              <h3 className="mb-6 flex items-center gap-2 font-display text-2xl font-bold">
                <Sparkles className="h-5 w-5 text-accent" /> {t("founder.journeyTitle")}
              </h3>
              <div className="relative space-y-6 border-l-2 border-dashed border-border pl-6 sm:pl-8">
                {timeline.map((milestone, index) => (
                  <motion.div
                    key={milestone.y + milestone.t}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className="relative"
                  >
                    <div className="absolute -left-[1.65rem] top-1 h-4 w-4 rounded-full ring-4 ring-background gradient-accent sm:-left-[2.4rem]" />
                    <div className="text-xs font-mono font-bold text-accent">{milestone.y}</div>
                    <div className="mt-0.5 font-display text-lg font-bold">{milestone.t}</div>
                    <p className="mt-1 text-sm text-muted-foreground">{milestone.d}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative overflow-hidden py-24 md:py-32"
        style={{
          background:
            "radial-gradient(circle at 50% 12%, oklch(1 0 0 / 0.96), transparent 24%), linear-gradient(180deg, oklch(0.995 0.01 85) 0%, oklch(0.978 0.024 84) 48%, oklch(0.988 0.012 80) 100%)",
        }}
      >
        <div className="pointer-events-none absolute inset-0">
          <div
            className="absolute left-1/2 top-24 h-48 w-[20rem] -translate-x-1/2 rounded-full blur-3xl md:h-56 md:w-[42rem]"
            style={{
              background:
                "radial-gradient(circle, oklch(0.84 0.12 70 / 0.28) 0%, oklch(1 0 0 / 0) 72%)",
            }}
          />
          <div
            className="absolute bottom-16 left-1/2 h-40 w-[18rem] -translate-x-1/2 rounded-full blur-3xl md:h-48 md:w-[34rem]"
            style={{
              background:
                "radial-gradient(circle, oklch(0.8 0.15 60 / 0.18) 0%, oklch(1 0 0 / 0) 72%)",
            }}
          />
          {awardConfetti.map((item, index) => (
            <span
              key={index}
              className="absolute rounded-sm bg-accent/35 shadow-glow-orange"
              style={{
                top: item.top,
                left: item.left,
                width: item.size,
                height: item.size,
                transform: `rotate(${item.rotate}deg)`,
                opacity: item.opacity,
              }}
            />
          ))}
          <LaurelDecoration className="absolute left-[7%] top-28 hidden opacity-45 xl:block" />
          <LaurelDecoration
            mirrored
            className="absolute right-[7%] top-28 hidden opacity-45 xl:block"
          />
          <div
            className="absolute bottom-16 left-1/2 h-28 w-80 -translate-x-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, oklch(0.99 0.01 85 / 0.98) 0%, oklch(0.82 0.14 68 / 0.22) 48%, oklch(1 0 0 / 0) 78%)",
            }}
          />
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
            <div className="h-4 w-24 rounded-full border border-white/80 bg-white/85 shadow-soft" />
            <div className="mx-auto mt-1 h-4 w-36 rounded-full border border-white/80 bg-white/92 shadow-soft" />
            <div className="mx-auto mt-1 h-5 w-48 rounded-full border border-white/80 bg-white shadow-soft" />
          </div>
          <div
            className="absolute -bottom-56 left-1/2 h-80 w-[140%] -translate-x-1/2 rounded-[50%] border-t-2 border-accent"
            style={{ background: "oklch(0.18 0.06 250)" }}
          />
        </div>

        <div className="relative z-10 container-x mx-auto max-w-7xl">
          <div className="mx-auto max-w-3xl text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.24em] text-accent"
            >
              <span className="h-px w-10 bg-accent/70" />
              Recognition
              <span className="h-px w-10 bg-accent/70" />
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.05 }}
              className="mt-5 font-display text-4xl font-bold tracking-tight text-foreground md:text-6xl"
            >
              {t("founder.awardsTitle")}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-xl"
            >
              {awardsSubtitle}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scaleX: 0.8 }}
              whileInView={{ opacity: 1, scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.14 }}
              className="mt-6 inline-flex items-center gap-3"
            >
              <span className="h-1.5 w-20 rounded-full bg-accent" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/90" />
            </motion.div>
          </div>

          <div className="mx-auto mt-16 grid max-w-5xl gap-5 md:grid-cols-2 md:gap-7">
            {awards.map((award, index) => (
              <motion.article
                key={award.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group relative min-h-[21rem] overflow-hidden rounded-[2rem] border border-accent/20 bg-white/95 shadow-[0_24px_60px_-26px_oklch(0.72_0.19_45/0.5)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_32px_75px_-24px_oklch(0.72_0.19_45/0.58)] md:h-[17.25rem]"
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(circle at right bottom, oklch(0.99 0.012 84 / 0.94) 0%, oklch(1 0 0 / 0) 48%)",
                  }}
                />
                <div className="absolute left-7 top-0 rounded-b-2xl px-4 py-3 text-sm font-bold text-white shadow-glow-orange gradient-accent">
                  {award.y}
                  <span
                    className="absolute left-1/2 top-full h-3 w-3 -translate-x-1/2 -translate-y-1/2 rotate-45 rounded-[2px]"
                    style={{ background: "oklch(0.73 0.18 48)" }}
                  />
                </div>
                <LaurelDecoration className="absolute -right-4 bottom-3 hidden scale-[0.7] opacity-30 md:block" />
                <div className="absolute inset-x-5 bottom-5 z-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5 md:inset-x-8 md:bottom-8 md:gap-6">
                  <div className="relative flex h-20 w-20 shrink-0 items-center justify-center md:h-24 md:w-24">
                    <div className="absolute inset-0 rounded-full bg-white shadow-[0_16px_32px_-16px_oklch(0.72_0.19_45/0.55)] ring-1 ring-accent/20" />
                    <div className="relative grid h-14 w-14 place-items-center rounded-full text-white shadow-glow-orange gradient-accent md:h-16 md:w-16">
                      <Award className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="min-w-0 max-w-[17rem] md:max-w-[18rem]">
                    <h3 className="font-display text-xl font-bold leading-[1.15] text-foreground sm:text-2xl md:text-[2rem]">
                      {award.t}
                    </h3>
                    <div className="mt-3 h-1 w-10 rounded-full bg-accent/80" />
                    <p className="mt-4 max-w-[15rem] text-sm leading-relaxed text-muted-foreground sm:text-base">
                      {award.d}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 text-base font-semibold text-accent transition group-hover:gap-3">
                      {awardsCta} <ArrowRight className="h-4 w-4" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

const awardConfetti = [
  { top: "10%", left: "18%", size: 10, rotate: -18, opacity: 0.6 },
  { top: "16%", left: "43%", size: 8, rotate: 24, opacity: 0.45 },
  { top: "11%", left: "67%", size: 9, rotate: -28, opacity: 0.55 },
  { top: "18%", left: "82%", size: 7, rotate: 18, opacity: 0.4 },
  { top: "66%", left: "13%", size: 9, rotate: 32, opacity: 0.45 },
  { top: "72%", left: "88%", size: 8, rotate: -20, opacity: 0.4 },
];

function LaurelDecoration({
  className,
  mirrored = false,
}: {
  className?: string;
  mirrored?: boolean;
}) {
  return (
    <div className={`pointer-events-none relative h-56 w-32 ${className ?? ""}`} aria-hidden="true">
      <div className="absolute left-1/2 top-3 h-48 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-accent/35 to-transparent" />
      {Array.from({ length: 6 }).map((_, index) => {
        const top = 12 + index * 22;
        const spread = index * 1.5;

        return (
          <div key={index}>
            <span
              className="absolute h-8 w-4 rounded-full bg-accent/14"
              style={{
                top,
                left: mirrored ? 56 + spread : 26 - spread,
                transform: `rotate(${mirrored ? -34 : 34}deg)`,
              }}
            />
            <span
              className="absolute h-8 w-4 rounded-full bg-accent/10"
              style={{
                top: top + 10,
                left: mirrored ? 30 - spread : 56 + spread,
                transform: `rotate(${mirrored ? 34 : -34}deg)`,
              }}
            />
          </div>
        );
      })}
    </div>
  );
}
