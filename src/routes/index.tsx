import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Heart,
  HandHeart,
  Target,
  ArrowRight,
  Sparkles,
  Quote,
  Stethoscope,
  GraduationCap,
  Users,
  Leaf,
  LifeBuoy,
  Wheat,
  Award,
  ShieldCheck,
  BadgeCheck,
  FileText,
  Landmark,
  Droplets,
} from "lucide-react";
import { Link } from "@/components/AppLink";
import { Counter } from "@/components/Counter";
import { Logo } from "@/components/Logo";
import { SectionHeader } from "@/components/SectionHeader";
import { homepageGalleryImages, type GalleryImage } from "@/lib/pdf-gallery";
import { originalImages } from "@/lib/original-images";
import { siteProfile } from "@/lib/site-profile";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dr. A.G.S.S.T Trust - Sevakund" },
      {
        name: "description",
        content:
          "Explore Sevakund's official trust profile, focus areas, registrations, and donation details.",
      },
      { property: "og:title", content: "Dr. A.G.S.S.T Trust - Sevakund" },
      {
        property: "og:description",
        content: "Health, education, women's empowerment, watershed rehabilitation, and WASH.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <CausesSection />
      <FounderHighlight />
      <DonationCTA />
      <TestimonialsSection />
      <GalleryPreview />
    </>
  );
}

const heroProgramCards = [
  {
    title: "Health Care",
    image: originalImages.health,
    Icon: Stethoscope,
    accentClass: "from-sky-500 to-blue-700",
    lineClass: "bg-sky-500",
  },
  {
    title: "Education",
    image: originalImages.education,
    Icon: GraduationCap,
    accentClass: "from-orange-400 to-orange-600",
    lineClass: "bg-orange-500",
  },
  {
    title: "Women Empowerment",
    image: originalImages.women,
    Icon: Users,
    accentClass: "from-emerald-400 to-green-600",
    lineClass: "bg-emerald-500",
  },
  {
    title: "Sustainable Agriculture",
    image: originalImages.agriculture,
    Icon: Wheat,
    accentClass: "from-cyan-400 to-teal-600",
    lineClass: "bg-cyan-500",
  },
  {
    title: "WASH",
    image: originalImages.activities,
    Icon: Droplets,
    accentClass: "from-violet-400 to-purple-600",
    lineClass: "bg-violet-500",
  },
] as const;

const heroPromiseItems = [
  { label: "Empowering Communities", Icon: HandHeart },
  { label: "Sustainable Development", Icon: Leaf },
  { label: "Compassion in Action", Icon: Heart },
] as const;

const heroImpactStats = [
  { label: "Established", value: siteProfile.yearEstablished, Icon: Sparkles },
  { label: "Board Members", value: siteProfile.boardMembers, Icon: Users },
  { label: "Focus Areas", value: siteProfile.focusAreas.length, Icon: Heart },
  { label: "Core Competencies", value: siteProfile.coreCompetencies.length, Icon: Award },
] as const;

const donationVerificationCards = [
  {
    title: "80G",
    status: "Approved",
    Icon: ShieldCheck,
    accentClass: "text-emerald-300",
    iconClass:
      "border-emerald-300/25 bg-[radial-gradient(circle,rgba(94,234,212,0.24)_0%,rgba(94,234,212,0.08)_62%,transparent_100%)] text-emerald-300",
    desktopClass: "right-14 top-6",
    delay: 0.04,
  },
  {
    title: "12A",
    status: "Registered",
    Icon: FileText,
    accentClass: "text-cyan-300",
    iconClass:
      "border-cyan-300/25 bg-[radial-gradient(circle,rgba(56,189,248,0.24)_0%,rgba(56,189,248,0.08)_62%,transparent_100%)] text-cyan-300",
    desktopClass: "left-8 top-44",
    delay: 0.1,
  },
  {
    title: "NGO Darpan",
    status: "Verified",
    Icon: Users,
    accentClass: "text-amber-300",
    iconClass:
      "border-amber-300/25 bg-[radial-gradient(circle,rgba(251,191,36,0.24)_0%,rgba(251,191,36,0.08)_62%,transparent_100%)] text-amber-300",
    desktopClass: "right-0 top-1/2 -translate-y-1/2",
    delay: 0.16,
  },
  {
    title: "CSR",
    status: "Registered",
    Icon: Award,
    accentClass: "text-violet-300",
    iconClass:
      "border-violet-300/25 bg-[radial-gradient(circle,rgba(196,181,253,0.24)_0%,rgba(196,181,253,0.08)_62%,transparent_100%)] text-violet-300",
    desktopClass: "left-14 bottom-14",
    delay: 0.22,
  },
  {
    title: "Bank Details",
    status: "Verified",
    Icon: Landmark,
    accentClass: "text-green-300",
    iconClass:
      "border-green-300/25 bg-[radial-gradient(circle,rgba(74,222,128,0.24)_0%,rgba(74,222,128,0.08)_62%,transparent_100%)] text-green-300",
    desktopClass: "right-12 bottom-10",
    delay: 0.28,
  },
] as const;

const donationSparkles = [
  { top: "10%", left: "58%", size: 3, opacity: 0.9 },
  { top: "17%", left: "67%", size: 2.5, opacity: 0.75 },
  { top: "24%", left: "78%", size: 2, opacity: 0.55 },
  { top: "29%", left: "86%", size: 3.5, opacity: 0.8 },
  { top: "49%", left: "61%", size: 3, opacity: 0.95 },
  { top: "56%", left: "73%", size: 2.5, opacity: 0.7 },
  { top: "68%", left: "82%", size: 2.5, opacity: 0.75 },
  { top: "78%", left: "54%", size: 2, opacity: 0.6 },
] as const;

function HeroSection() {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden bg-[#08163a] pt-10 md:pt-12 lg:pt-16">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[73%] bg-[linear-gradient(180deg,#fffdf9_0%,#fff7ef_50%,#fff0df_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(180deg,#112e73_0%,#0b2358_38%,#071532_100%)]" />
        <div className="absolute left-[-4%] top-[14%] h-72 w-72 rounded-full bg-[rgba(255,176,92,0.18)] blur-[135px]" />
        <div className="absolute left-[34%] top-[28%] h-56 w-56 rounded-full bg-[rgba(255,214,182,0.3)] blur-[120px]" />
        <div className="absolute right-[4%] top-[10%] h-[28rem] w-[28rem] rounded-full bg-[rgba(255,140,52,0.18)] blur-[155px]" />
        <div className="absolute right-[12%] top-[16%] h-[20rem] w-[20rem] rounded-full border border-white/20 opacity-30" />
      </div>

      <div className="container-x relative mx-auto max-w-[1480px]">
        <div className="grid items-start gap-10 pb-10 lg:grid-cols-[minmax(0,0.96fr)_minmax(0,1.04fr)] lg:gap-10 lg:pb-16 xl:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 pt-3 lg:pt-1"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(255,157,63,0.2)] bg-white/88 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary shadow-[0_12px_30px_-18px_rgba(13,33,79,0.24)] sm:text-xs">
              <Sparkles className="h-3.5 w-3.5 text-accent" />
              {siteProfile.shortName}
            </div>

            <h1 className="mt-6 max-w-[22ch] font-display text-[2.35rem] font-bold leading-[0.96] tracking-tight text-[#102b62] sm:text-[3.35rem] lg:text-[4.25rem] xl:text-[4.9rem]">
              <span className="block">Service, dignity,</span>
              <span className="block">and practical support</span>
              <span className="block bg-[linear-gradient(135deg,#ffb04e_0%,#ff8f2f_46%,#ff771f_100%)] bg-clip-text text-transparent">
                for communities
              </span>
            </h1>

            <div className="mt-7 h-[3px] w-40 rounded-full bg-[linear-gradient(90deg,#ff922d_0%,rgba(255,146,45,0.16)_100%)]" />

            <p className="mt-7 max-w-[38rem] text-base leading-8 text-[#223c66]/92 md:text-[1.22rem] md:leading-9">
              {siteProfile.summary}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-4">
              {heroPromiseItems.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 rounded-[1.3rem] bg-white/78 px-4 py-3 shadow-[0_20px_36px_-30px_rgba(12,36,89,0.3)] ring-1 ring-[rgba(255,146,45,0.08)] backdrop-blur-sm"
                >
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-accent shadow-[0_16px_34px_-22px_rgba(12,36,89,0.45)] ring-1 ring-[rgba(255,146,45,0.14)]">
                    <item.Icon className="h-5 w-5" />
                  </div>
                  <span className="text-sm font-semibold leading-6 text-[#162e5d]">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/donate"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#ffb347_0%,#ff8f2f_46%,#ff771f_100%)] px-8 py-4 text-base font-bold text-accent-foreground shadow-[0_22px_52px_-20px_rgba(255,146,47,0.82)] transition duration-300 hover:scale-[1.02] sm:w-auto"
              >
                <Heart className="h-4 w-4 fill-current" />
                {t("hero.cta1")}
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#173464]/18 bg-white/72 px-8 py-4 text-base font-bold text-[#0c234f] shadow-[0_18px_42px_-26px_rgba(12,36,89,0.35)] transition hover:border-[#173464]/35 hover:bg-white sm:w-auto"
              >
                <HandHeart className="h-4 w-4" />
                {t("hero.cta2")}
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center gap-2 px-3 py-4 text-base font-bold text-[#0c234f] transition hover:text-accent sm:px-1"
              >
                {t("hero.cta3")}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 28 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="relative z-10 lg:translate-y-0 lg:pb-0"
          >
            <div className="relative mx-auto h-[360px] w-full max-w-[760px] overflow-hidden rounded-[2.5rem] border border-white/40 bg-[linear-gradient(180deg,#fff8ec_0%,#fff0dc_14%,#11306f_14%,#0a1f52_100%)] shadow-[0_38px_90px_-42px_rgba(6,18,50,0.68)] sm:h-[470px] lg:h-[590px] xl:h-[620px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_12%_14%,rgba(255,255,255,0.72)_0%,rgba(255,255,255,0.18)_24%,rgba(255,255,255,0)_52%),radial-gradient(circle_at_84%_36%,rgba(255,147,47,0.26)_0%,rgba(255,147,47,0.08)_18%,rgba(255,147,47,0)_36%)]" />
              <img
                src={originalImages.heroRelief}
                alt="Sevakund community support activity"
                width={1400}
                height={1200}
                className="absolute right-0 top-0 h-full w-full scale-[1.16] object-cover object-[86%_28%]"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(255,249,239,0.3)_0%,rgba(255,249,239,0.06)_16%,rgba(11,31,83,0.08)_44%,rgba(11,31,83,0.42)_100%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,252,246,0.74)_0%,rgba(255,252,246,0.18)_16%,rgba(11,31,83,0)_36%,rgba(11,31,83,0.18)_100%)]" />
              <div className="absolute -bottom-[21%] left-1/2 h-[42%] w-[122%] -translate-x-1/2 rounded-[50%] bg-[#112a66]" />
              <div className="absolute -bottom-[21.8%] left-1/2 h-[42%] w-[122%] -translate-x-1/2 rounded-[50%] border-t-[8px] border-[#ff922d]" />
              <div className="absolute -bottom-[11%] right-[-6%] h-48 w-48 rounded-full border border-white/20 bg-white/8 blur-[2px] backdrop-blur-sm" />
              <div className="absolute bottom-[12%] left-[8%] h-28 w-28 rounded-full border border-white/16" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.14, duration: 0.75 }}
          className="relative z-20 mt-10 grid gap-4 pb-6 sm:grid-cols-2 lg:-mt-12 lg:grid-cols-3 xl:-mt-16 xl:grid-cols-5"
        >
          {heroProgramCards.map((card) => (
            <div
              key={card.title}
              className="overflow-hidden rounded-[1.6rem] border border-white/15 bg-white shadow-[0_28px_60px_-34px_rgba(7,22,59,0.6)]"
            >
              <div className="relative h-40 overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  width={700}
                  height={460}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-black/10 to-transparent" />
                <div
                  className={`absolute left-1/2 top-4 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full bg-gradient-to-br ${card.accentClass} text-white shadow-[0_18px_38px_-18px_rgba(7,22,59,0.7)] ring-4 ring-white`}
                >
                  <card.Icon className="h-6 w-6" />
                </div>
              </div>
              <div className="px-4 pb-5 pt-4 text-center">
                <div className="text-lg font-bold text-[#0d254f]">{card.title}</div>
                <div className={`mx-auto mt-3 h-[3px] w-10 rounded-full ${card.lineClass}`} />
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.75 }}
          className="relative z-10 mt-2 rounded-t-[2.2rem] bg-[linear-gradient(180deg,#0d255f_0%,#091c49_100%)] px-5 pb-10 pt-8 text-white shadow-[0_30px_80px_-38px_rgba(4,10,28,0.85)] sm:px-6 md:px-8 lg:px-10"
        >
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {heroImpactStats.map((stat, index) => (
              <div
                key={stat.label}
                className={`flex items-center gap-4 ${index < heroImpactStats.length - 1 ? "xl:border-r xl:border-white/12 xl:pr-6" : ""}`}
              >
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-[#ff922d]/30 bg-[radial-gradient(circle,rgba(255,146,45,0.18)_0%,rgba(255,146,45,0.04)_66%,transparent_100%)] text-[#ff922d]">
                  <stat.Icon className="h-7 w-7" />
                </div>
                <div>
                  <div className="font-display text-4xl font-bold leading-none text-white">
                    <Counter end={stat.value} />
                  </div>
                  <div className="mt-2 text-sm font-medium text-white/80">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function StatsSection() {
  const stats = [
    { end: siteProfile.yearEstablished, suffix: "", label: "Established" },
    { end: siteProfile.boardMembers, suffix: "", label: "Board Members" },
    { end: siteProfile.focusAreas.length, suffix: "", label: "Focus Areas" },
    { end: siteProfile.coreCompetencies.length, suffix: "", label: "Core Competencies" },
    { end: siteProfile.registrations.length, suffix: "", label: "Official IDs" },
  ];
  return (
    <section className="py-16 md:py-24 bg-cream relative">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeader
          title="Trust profile at a glance"
          subtitle="These facts are taken from the Sevakund profile document and its registration pages."
        />
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 md:gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-2xl p-6 md:p-8 text-center shadow-soft border border-border/50 hover:shadow-elevated transition"
            >
              <div className="font-display text-3xl md:text-5xl font-bold text-gradient-primary">
                <Counter end={s.end} suffix={s.suffix} />
              </div>
              <div className="mt-2 text-xs md:text-sm font-semibold text-muted-foreground uppercase tracking-wide">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutPreview() {
  return (
    <section className="py-20 md:py-32">
      <div className="container-x mx-auto grid max-w-7xl items-center gap-10 md:gap-12 lg:grid-cols-2 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-3">
            Trust Profile
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            Built around care, social justice, and ecological balance
          </h2>
          <p className="mt-5 text-muted-foreground text-base md:text-lg leading-relaxed">
            {siteProfile.name} combines community care with practical development work. The trust
            profile highlights its vision for human dignity, its service focus across Maharashtra,
            and its formal registration details from 2024.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { t: "Vision", d: siteProfile.vision, Icon: Target },
              { t: "Mission", d: siteProfile.missions[0], Icon: HandHeart },
              { t: "Values", d: siteProfile.values.join(" / "), Icon: ShieldCheck },
            ].map(({ t: title, d, Icon }) => (
              <div key={title} className="rounded-2xl p-5 bg-secondary border border-border/50">
                <Icon className="h-5 w-5 text-accent mb-2" />
                <div className="font-bold text-sm">{title}</div>
                <div className="text-xs text-muted-foreground mt-1 leading-relaxed">{d}</div>
              </div>
            ))}
          </div>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 font-bold text-primary hover:text-accent transition"
          >
            Read the full trust profile <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <img
              src={originalImages.health}
              loading="lazy"
              width={1200}
              height={900}
              alt="Healthcare"
              className="h-48 w-full rounded-3xl object-cover shadow-elevated sm:h-56 md:h-80"
            />
            <img
              src={originalImages.women}
              loading="lazy"
              width={1200}
              height={900}
              alt="Women"
              className="mt-6 h-40 w-full rounded-3xl object-cover shadow-elevated sm:mt-12 sm:h-48 md:h-60"
            />
            <img
              src={originalImages.environment}
              loading="lazy"
              width={1200}
              height={900}
              alt="Environment"
              className="h-40 w-full rounded-3xl object-cover shadow-elevated sm:-mt-4 sm:h-48 md:h-60"
            />
            <img
              src={originalImages.relief}
              loading="lazy"
              width={1200}
              height={900}
              alt="Relief"
              className="h-48 w-full rounded-3xl object-cover shadow-elevated sm:-mt-8 sm:h-56 md:h-80"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden md:block bg-card rounded-2xl p-4 shadow-elevated border border-border">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full gradient-accent grid place-items-center">
                <BadgeCheck className="h-5 w-5 text-white" />
              </div>
              <div>
                <div className="text-xs text-muted-foreground">1 February 2024</div>
                <div className="text-sm font-bold">Trust Registration Date</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CausesSection() {
  const causes = [
    { item: siteProfile.focusAreas[0], Icon: Stethoscope, img: originalImages.health },
    { item: siteProfile.focusAreas[1], Icon: GraduationCap, img: originalImages.education },
    { item: siteProfile.focusAreas[2], Icon: Users, img: originalImages.women },
    { item: siteProfile.focusAreas[3], Icon: Leaf, img: originalImages.environment },
    { item: siteProfile.focusAreas[4], Icon: Wheat, img: originalImages.agriculture },
    { item: siteProfile.focusAreas[5], Icon: LifeBuoy, img: originalImages.relief },
  ] as const;
  return (
    <section className="py-20 md:py-32 bg-secondary">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Focus areas from the profile"
          title="What Sevakund prioritizes"
          subtitle="These are the six stated focus areas in the trust document."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {causes.map((c, i) => (
            <motion.div
              key={c.item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06 }}
              className="group relative rounded-3xl overflow-hidden bg-card shadow-soft hover:shadow-elevated transition cursor-pointer"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={c.img}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={900}
                  className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute top-4 left-4 h-11 w-11 rounded-full glass grid place-items-center">
                  <c.Icon className="h-5 w-5 text-white" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{c.item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {c.item.description}
                </p>
                <div className="mt-4 inline-flex items-center gap-1 text-sm font-bold text-accent group-hover:gap-2 transition-all">
                  Learn more <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FounderHighlight() {
  const { t } = useTranslation();
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      <div className="absolute inset-0 gradient-dark" />
      <div className="pointer-events-none absolute left-1/3 top-0 h-[22rem] w-[22rem] rounded-full bg-accent/20 blur-3xl md:h-[40rem] md:w-[40rem]" />
      <div className="container-x relative mx-auto grid max-w-7xl items-center gap-10 text-white lg:grid-cols-5 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-2"
        >
          <div className="relative">
            <div className="absolute -inset-6 gradient-gold rounded-3xl blur-2xl opacity-40" />
            <img
              src={originalImages.founder}
              alt="Dr. Anilkumar Gaikwad"
              width={1024}
              height={1280}
              className="relative rounded-3xl shadow-elevated w-full max-w-md mx-auto"
            />
            <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground rounded-2xl px-4 py-3 shadow-glow-orange">
              <Award className="h-6 w-6" />
            </div>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-3"
        >
          <div className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-3">
            {t("founder.eyebrow")}
          </div>
          <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">
            {t("founder.name")}
          </h2>
          <p className="mt-2 text-white/70 font-semibold">{t("founder.title")}</p>
          <p className="mt-6 text-white/80 leading-relaxed">{t("founder.bio")}</p>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {(
              t("founder.awards", { returnObjects: true }) as Array<{
                y: string;
                t: string;
                d: string;
              }>
            )
              .slice(0, 4)
              .map((a) => (
                <div key={a.t} className="glass rounded-xl p-4 flex gap-3">
                  <Award className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-white/60 font-mono">{a.y}</div>
                    <div className="text-sm font-bold">{a.t}</div>
                  </div>
                </div>
              ))}
          </div>

          <Link
            to="/founder"
            className="mt-8 inline-flex items-center gap-2 gradient-accent text-accent-foreground rounded-full px-6 py-3 font-bold shadow-glow-orange"
          >
            View Founder's Journey <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function DonationCTA() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(135deg,#061332_0%,#0b2d76_42%,#0b255f_66%,#1a1d4d_82%,#24183d_100%)] py-16 text-white md:py-24 lg:py-28">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_36%,rgba(45,113,255,0.26)_0%,rgba(45,113,255,0.12)_20%,rgba(45,113,255,0.03)_38%,transparent_58%),radial-gradient(circle_at_84%_56%,rgba(255,120,62,0.42)_0%,rgba(255,120,62,0.18)_18%,rgba(255,120,62,0.06)_32%,transparent_52%),radial-gradient(circle_at_64%_78%,rgba(121,98,255,0.22)_0%,rgba(121,98,255,0.1)_18%,transparent_38%)]" />
        <motion.div
          className="absolute -left-8 bottom-12 h-72 w-72 rounded-full bg-[oklch(0.58_0.16_245/0.22)] blur-[110px]"
          animate={{ opacity: [0.22, 0.42, 0.22], scale: [0.96, 1.05, 0.96] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-20 h-[24rem] w-[24rem] rounded-full bg-[oklch(0.78_0.17_50/0.18)] blur-[120px]"
          animate={{ opacity: [0.18, 0.34, 0.18], scale: [0.95, 1.06, 0.95] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        {donationSparkles.map((sparkle, index) => (
          <motion.span
            key={`${sparkle.left}-${sparkle.top}`}
            className="absolute rounded-full bg-white"
            style={{
              top: sparkle.top,
              left: sparkle.left,
              width: sparkle.size,
              height: sparkle.size,
              opacity: sparkle.opacity,
            }}
            animate={{ opacity: [sparkle.opacity * 0.35, sparkle.opacity, sparkle.opacity * 0.35] }}
            transition={{ duration: 2.8 + index * 0.45, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
        <svg viewBox="0 0 1400 220" className="absolute inset-x-0 bottom-0 h-36 w-full md:h-44" aria-hidden="true">
          <defs>
            <linearGradient id="donation-cta-wave" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(47,124,255,0.4)" />
              <stop offset="38%" stopColor="rgba(47,124,255,0.14)" />
              <stop offset="72%" stopColor="rgba(255,147,58,0.22)" />
              <stop offset="100%" stopColor="rgba(255,147,58,0.02)" />
            </linearGradient>
            <pattern id="donation-dots" width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="2" cy="2" r="1.6" fill="rgba(59,130,246,0.38)" />
            </pattern>
          </defs>
          <path
            d="M0 166 C 118 144, 238 198, 366 180 C 516 158, 676 136, 832 158 C 1002 184, 1178 214, 1400 172"
            fill="none"
            stroke="url(#donation-cta-wave)"
            strokeWidth="2"
          />
          <path
            d="M0 188 C 144 176, 254 220, 392 204 C 536 188, 666 152, 812 170 C 992 192, 1166 218, 1400 198"
            fill="none"
            stroke="rgba(255,147,58,0.16)"
            strokeWidth="1.2"
          />
          <path d="M0 220 L0 162 C120 146,260 188,406 220 Z" fill="url(#donation-dots)" opacity="0.9" />
        </svg>
      </div>

      <div className="container-x relative mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1fr)] lg:items-center xl:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 max-w-2xl"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/16 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white/92 shadow-[0_18px_42px_-20px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:justify-start sm:px-5 sm:py-3 sm:text-sm">
              <ShieldCheck className="h-4 w-4 text-white/90" />
              Trusted • Transparent • Verified
            </div>

            <h2 className="mt-7 font-display text-[2.65rem] font-bold leading-[0.95] tracking-tight sm:text-[3.5rem] lg:mt-8 lg:text-[5.1rem] xl:text-[5.4rem]">
              <span className="block">Support the trust</span>
              <span className="block">with verified</span>
              <span className="block">
                <span className="bg-[linear-gradient(135deg,#ffbf69_0%,#ff972f_42%,#ff7b26_100%)] bg-clip-text text-transparent">
                  giving
                </span>{" "}
                details
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/82 sm:text-lg md:text-[1.3rem] md:leading-9">
              The Sevakund profile includes its bank account, 80G approval, 12A registration,
              NGO Darpan ID, and CSR registration for donor confidence.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                to="/donate"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[linear-gradient(135deg,#ffb347_0%,#ff8f2f_46%,#ff771f_100%)] px-7 py-4 text-base font-bold text-accent-foreground shadow-[0_20px_50px_-18px_rgba(255,146,47,0.85)] transition duration-300 hover:scale-[1.02] sm:w-auto sm:px-9"
              >
                <Heart className="h-4 w-4 fill-current" /> View Donation Details
              </Link>
              <Link
                to="/contact"
                className="inline-flex w-full items-center justify-center gap-3 rounded-full border border-white/18 bg-white/[0.06] px-7 py-4 text-base font-bold text-white shadow-[0_20px_48px_-26px_rgba(0,0,0,0.7)] backdrop-blur-xl transition duration-300 hover:bg-white/[0.1] sm:w-auto sm:px-9"
              >
                Contact the Trust <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.08 }}
            className="relative z-10 mx-auto w-full max-w-[760px]"
          >
            <div className="hidden min-h-[640px] lg:block">
              <motion.div
                className="absolute left-1/2 top-1/2 h-[25rem] w-[25rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(82,146,255,0.34)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[18.5rem] w-[18.5rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(255,174,82,0.36)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
              />
              <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8" />
              <div className="absolute left-1/2 top-1/2 h-[11rem] w-[11rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-[radial-gradient(circle,rgba(255,145,64,0.22)_0%,rgba(255,145,64,0.08)_32%,rgba(13,31,79,0.6)_74%,rgba(13,31,79,0.18)_100%)] shadow-[0_0_90px_rgba(255,145,64,0.18)]" />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[13rem] w-[13rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,149,77,0.16)_0%,rgba(255,149,77,0)_72%)] blur-2xl"
                animate={{ opacity: [0.3, 0.65, 0.3], scale: [0.96, 1.08, 0.96] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.div
                className="absolute left-1/2 top-1/2 h-[14rem] w-[14rem] -translate-x-1/2 -translate-y-1/2"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Logo className="h-full w-full" showText={false} />
              </motion.div>

              <motion.div
                className="absolute left-[23%] top-[18%] text-[oklch(0.78_0.17_58)]"
                animate={{ y: [0, -10, 0], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="h-10 w-10 fill-current" />
              </motion.div>
              <motion.div
                className="absolute right-[10%] bottom-[15%] text-[oklch(0.78_0.17_58)]"
                animate={{ y: [0, -8, 0], opacity: [0.55, 0.9, 0.55] }}
                transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart className="h-8 w-8 fill-current" />
              </motion.div>

              {donationVerificationCards.map((card) => (
                <DonationVerificationCard key={card.title} {...card} />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
              {donationVerificationCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-[1.6rem] border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-4 shadow-[0_20px_48px_-26px_rgba(0,0,0,0.72)] backdrop-blur-xl"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border ${card.iconClass}`}
                    >
                      <card.Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="text-xl font-semibold text-white">{card.title}</div>
                      <div className={`mt-1 text-base font-medium ${card.accentClass}`}>
                        {card.status}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function DonationVerificationCard({
  title,
  status,
  Icon,
  accentClass,
  iconClass,
  desktopClass,
  delay,
}: {
  title: string;
  status: string;
  Icon: typeof ShieldCheck;
  accentClass: string;
  iconClass: string;
  desktopClass: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay }}
      whileHover={{ y: -6, scale: 1.01 }}
      className={`absolute ${desktopClass} w-[12.2rem] rounded-[1.7rem] border border-white/12 bg-[linear-gradient(135deg,rgba(20,29,57,0.88),rgba(36,27,43,0.72))] p-4 shadow-[0_26px_70px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl`}
    >
      <div className="flex items-center gap-4">
        <div className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl border ${iconClass}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <div className="text-[1.05rem] font-semibold text-white">{title}</div>
          <div className={`mt-1 text-lg font-medium ${accentClass}`}>{status}</div>
        </div>
      </div>
    </motion.div>
  );
}

function TestimonialsSection() {
  const { t } = useTranslation();
  const items = t("testimonials.items", { returnObjects: true }) as Array<{ q: string; a: string }>;
  return (
    <section className="py-20 md:py-32 bg-cream">
      <div className="container-x mx-auto max-w-7xl">
        <SectionHeader title={t("testimonials.title")} />
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="bg-card rounded-3xl p-8 shadow-soft border border-border/50 relative"
            >
              <Quote className="absolute -top-3 -left-3 h-10 w-10 text-accent fill-accent/20" />
              <p className="text-base md:text-lg leading-relaxed text-foreground/90 italic">
                "{it.q}"
              </p>
              <footer className="mt-5 text-sm font-bold text-primary">- {it.a}</footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  return (
      <section className="py-20 md:py-32">
        <div className="container-x mx-auto max-w-7xl">
        <SectionHeader
          eyebrow="Moments from the field"
          title="Gallery"
          subtitle="A curated set of Sevakund photos arranged for a cleaner, more balanced preview."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          <HomepageGalleryCard
            image={homepageGalleryImages[0]}
            className="h-[260px] sm:h-[320px] md:col-span-5 md:h-[500px]"
          />
          <div className="grid gap-4 sm:grid-cols-2 md:col-span-7 md:gap-5">
            {homepageGalleryImages.slice(1, 4).map((image, index) => (
              <HomepageGalleryCard
                key={image.fileName}
                image={image}
                className={`h-[210px] sm:h-[220px] md:h-[237px] ${index === 2 ? "sm:col-span-2" : ""}`}
              />
            ))}
          </div>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2 md:gap-5">
          {homepageGalleryImages.slice(4).map((image) => (
            <HomepageGalleryCard
              key={image.fileName}
              image={image}
              className="h-[210px] sm:h-[220px] md:h-[237px]"
            />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 font-bold text-primary hover:text-accent transition"
          >
            View full gallery <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function HomepageGalleryCard({ image, className }: { image: GalleryImage; className?: string }) {
  return (
    <motion.figure
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className={`group overflow-hidden rounded-3xl shadow-soft border border-border bg-card ${className ?? ""}`}
    >
      <div className="relative h-full overflow-hidden">
        <img
          src={image.src}
          alt={image.alt}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
        <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-foreground">
          {image.tag}
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 p-4 text-white">
          <div className="font-display text-lg md:text-xl font-bold">{image.title}</div>
        </figcaption>
      </div>
    </motion.figure>
  );
}
