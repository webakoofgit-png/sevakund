import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Award,
  ArrowRight,
  BadgeCheck,
  ChevronRight,
  Facebook,
  FileText,
  Globe,
  HandHeart,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Twitter,
  Users,
  Youtube,
} from "lucide-react";
import { Logo } from "./Logo";
import { Link } from "./AppLink";
import { siteProfile } from "@/lib/site-profile";

const footerLinks = [
  { to: "/", key: "home" as const },
  { to: "/about", key: "about" as const },
  { to: "/founder", key: "founder" as const },
  { to: "/activities", key: "activities" as const },
  { to: "/gallery", key: "gallery" as const },
  { to: "/donate", key: "donate" as const },
  { to: "/contact", key: "contact" as const },
] as const;

const socialItems = [
  { label: "Facebook", Icon: Facebook },
  { label: "Instagram", Icon: Instagram },
  { label: "X", Icon: Twitter },
  { label: "YouTube", Icon: Youtube },
  { label: "LinkedIn", Icon: Linkedin },
] as const;

const registrationIcons = [ShieldCheck, FileText, Users, Award, ScrollText, HandHeart] as const;

const brandPillars = ["Health", "Education", "Empowerment"] as const;
const footerMantra = ["Serve", "Support", "Transform"] as const;

export function Footer() {
  const { t } = useTranslation();
  const ctaTitle = t("cta.title");
  const highlightedPhrase = ctaTitle.endsWith("smiles today") ? "smiles today" : "";
  const leadingPhrase = highlightedPhrase
    ? ctaTitle.slice(0, -highlightedPhrase.length).trimEnd()
    : ctaTitle;

  const officialDetails = siteProfile.registrations.map((item, index) => ({
    ...item,
    Icon: registrationIcons[index] ?? BadgeCheck,
  }));

  return (
    <footer className="relative overflow-hidden bg-[radial-gradient(circle_at_top,oklch(0.22_0.08_250)_0%,oklch(0.13_0.05_250)_38%,oklch(0.1_0.04_248)_100%)] pt-20 pb-8 text-white md:pt-24">
      <div className="pointer-events-none absolute inset-0">
        <motion.div
          className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-[oklch(0.76_0.18_48/0.18)] blur-3xl"
          animate={{ x: [0, 24, 0], y: [0, -18, 0], opacity: [0.3, 0.55, 0.3] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute right-0 top-10 h-80 w-80 rounded-full bg-[oklch(0.55_0.2_245/0.18)] blur-3xl"
          animate={{ x: [0, -28, 0], y: [0, 18, 0], opacity: [0.25, 0.45, 0.25] }}
          transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,oklch(0.08_0.03_248/0.28)_100%)]" />
      </div>

      <div className="pointer-events-none absolute right-0 top-0 h-72 w-80 opacity-70">
        <svg viewBox="0 0 320 320" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="footer-top-line" x1="0%" x2="100%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,166,76,0)" />
              <stop offset="50%" stopColor="rgba(255,166,76,0.55)" />
              <stop offset="100%" stopColor="rgba(119,134,255,0.18)" />
            </linearGradient>
          </defs>
          <path
            d="M332 12 C 240 60, 228 126, 170 162 C 126 190, 66 204, 32 320"
            fill="none"
            stroke="url(#footer-top-line)"
            strokeWidth="1.2"
          />
          <path
            d="M332 62 C 254 96, 224 156, 162 190 C 106 220, 72 256, 42 320"
            fill="none"
            stroke="url(#footer-top-line)"
            strokeWidth="1.2"
            opacity="0.7"
          />
        </svg>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden">
        <motion.div
          className="absolute left-1/2 bottom-8 h-24 w-[28rem] -translate-x-1/2 rounded-full bg-[oklch(0.75_0.18_48/0.32)] blur-3xl"
          animate={{ opacity: [0.25, 0.5, 0.25], scale: [0.92, 1.08, 0.92] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <svg viewBox="0 0 1440 320" className="absolute bottom-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="footer-wave-primary" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,175,92,0.05)" />
              <stop offset="35%" stopColor="rgba(255,175,92,0.85)" />
              <stop offset="72%" stopColor="rgba(126,145,255,0.52)" />
              <stop offset="100%" stopColor="rgba(126,145,255,0.06)" />
            </linearGradient>
            <linearGradient id="footer-wave-secondary" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,175,92,0)" />
              <stop offset="42%" stopColor="rgba(255,175,92,0.45)" />
              <stop offset="100%" stopColor="rgba(255,175,92,0.08)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 252 C 150 208, 258 306, 432 270 C 590 236, 706 188, 866 214 C 1038 242, 1212 298, 1440 232"
            fill="none"
            stroke="url(#footer-wave-primary)"
            strokeWidth="2.2"
            animate={{ opacity: [0.45, 1, 0.45] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 282 C 188 234, 344 330, 520 286 C 684 246, 846 220, 1014 252 C 1164 280, 1282 300, 1440 272"
            fill="none"
            stroke="url(#footer-wave-secondary)"
            strokeWidth="1.4"
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>

      <div className="container-x relative mx-auto max-w-7xl isolate">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-[2rem] border border-white/14 bg-[linear-gradient(135deg,oklch(0.18_0.06_250/0.96),oklch(0.15_0.05_248/0.9))] px-5 py-7 shadow-[0_30px_80px_-32px_rgba(0,0,0,0.85)] sm:px-6 md:px-10 lg:px-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,oklch(0.76_0.18_48/0.18),transparent_26%),radial-gradient(circle_at_right,oklch(0.58_0.16_245/0.2),transparent_28%)]" />
          <motion.div
            className="absolute left-7 top-1/2 hidden -translate-y-1/2 lg:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative grid h-24 w-24 place-items-center rounded-full border border-[oklch(0.76_0.18_48/0.45)] bg-[radial-gradient(circle,oklch(0.76_0.18_48/0.14)_0%,transparent_70%)] shadow-[0_0_42px_rgba(255,157,63,0.28)]">
              <Heart className="h-10 w-10 fill-current text-[oklch(0.78_0.17_58)]" />
              <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-[oklch(0.82_0.16_72)]" />
            </div>
          </motion.div>
          <motion.div
            className="absolute right-10 top-1/2 hidden -translate-y-1/2 text-[oklch(0.78_0.17_58/0.95)] drop-shadow-[0_0_24px_rgba(255,157,63,0.4)] lg:block"
            animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <HandHeart className="h-28 w-28" strokeWidth={1.6} />
          </motion.div>

          <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:pl-32 lg:pr-32 xl:pl-44 xl:pr-44">
            <div>
              <h3 className="max-w-3xl font-display text-2xl font-bold leading-tight sm:text-3xl md:text-4xl xl:text-[3.3rem]">
                {highlightedPhrase ? (
                  <>
                    {leadingPhrase}{" "}
                    <span className="text-gradient-gold">{highlightedPhrase}</span>
                  </>
                ) : (
                  ctaTitle
                )}
              </h3>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-white/78 sm:text-base md:text-lg md:leading-8">
                Bank transfer details, 80G, 12A, NGO Darpan, and CSR information are available on
                the donate page.
              </p>
            </div>

            <Link
              to="/donate"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent px-7 py-4 text-base font-bold text-accent-foreground shadow-[0_18px_48px_-18px_rgba(255,157,63,0.8)] transition-transform hover:scale-[1.03] sm:w-auto"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t("nav.donateNow")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <div className="relative z-20 mt-16 grid gap-8 lg:grid-cols-[minmax(0,2.45fr)_minmax(300px,0.72fr)] xl:gap-12">
          <div>
            <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.15fr_0.78fr_1fr] xl:gap-12">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
              >
                <div className="flex items-center gap-4">
                  <Logo className="h-14 w-14" showText={false} variant="light" />
                  <div className="min-w-0">
                    <div className="font-display text-[1.55rem] font-bold leading-none sm:text-[2rem]">
                      Sevakund sanstha
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/52">
                      {brandPillars.map((pillar, index) => (
                        <span key={pillar}>{index === 0 ? pillar : `/ ${pillar}`}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-7 max-w-sm text-base leading-8 text-white/76 sm:text-lg sm:leading-10">
                  Founded in 2023, Sevakund works in health, education, women&apos;s empowerment,
                  watershed rehabilitation, sustainable agriculture, and WASH across Maharashtra.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  {socialItems.map((item, index) => (
                    <motion.button
                      key={item.label}
                      type="button"
                      whileHover={{ y: -4, scale: 1.04 }}
                      whileTap={{ scale: 0.97 }}
                      transition={{
                        type: "spring",
                        stiffness: 320,
                        damping: 18,
                        delay: index * 0.02,
                      }}
                      className="group grid h-12 w-12 place-items-center rounded-full border border-white/14 bg-white/[0.04] text-white/72 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-colors hover:border-[oklch(0.76_0.18_48/0.5)] hover:bg-[oklch(0.76_0.18_48/0.1)] hover:text-[oklch(0.78_0.17_58)]"
                      aria-label={item.label}
                    >
                      <item.Icon className="h-4 w-4" />
                    </motion.button>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.05 }}
              >
                <FooterHeading>{t("footer.quickLinks")}</FooterHeading>
                <ul className="mt-7 space-y-4">
                  {footerLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-3 text-base text-white/76 transition hover:text-white"
                      >
                        <ChevronRight className="h-4 w-4 text-[oklch(0.76_0.18_48)] transition-transform group-hover:translate-x-0.5" />
                        <span>{t(`nav.${item.key}`)}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: 0.1 }}
              >
                <FooterHeading>{t("footer.contact")}</FooterHeading>
                <div className="mt-7 space-y-5 text-base leading-8 text-white/78">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-1 h-5 w-5 shrink-0 text-[oklch(0.76_0.18_48)]" />
                    <p>{siteProfile.address}</p>
                  </div>

                  {siteProfile.phoneNumbers.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone}`}
                      className="group flex items-center gap-3 transition hover:text-white"
                    >
                      <Phone className="h-5 w-5 shrink-0 text-[oklch(0.76_0.18_48)]" />
                      <span>{phone}</span>
                    </a>
                  ))}

                  <a
                    href={`mailto:${siteProfile.email}`}
                    className="group flex items-center gap-3 transition hover:text-white"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-[oklch(0.76_0.18_48)]" />
                    <span>{siteProfile.email}</span>
                  </a>

                  <a
                    href={siteProfile.website}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-3 transition hover:text-white"
                  >
                    <Globe className="h-5 w-5 shrink-0 text-[oklch(0.76_0.18_48)]" />
                    <span>{siteProfile.website.replace(/^https?:\/\//, "")}</span>
                  </a>
                </div>
              </motion.div>
            </div>

          </div>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="flex h-full flex-col"
          >
            <FooterHeading>Official Details</FooterHeading>
            <div className="mt-7 space-y-3.5">
              {officialDetails.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="group relative overflow-hidden rounded-[1.45rem] border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] px-4 py-4 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.85)]"
                >
                  <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[oklch(0.76_0.18_48/0.72)] to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-[oklch(0.76_0.18_48/0.22)] bg-[radial-gradient(circle,oklch(0.76_0.18_48/0.14)_0%,transparent_72%)] text-[oklch(0.78_0.17_58)]">
                      <item.Icon className="h-6 w-6" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-lg font-semibold text-white">{item.label}</div>
                      <div className="mt-1 text-sm text-white/82">{item.value}</div>
                      <div className="mt-1 text-xs uppercase tracking-[0.14em] text-white/46">
                        {item.date}
                      </div>
                    </div>
                    <ChevronRight className="h-4 w-4 shrink-0 text-white/32 transition group-hover:text-white/65" />
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              {[t("certifications.eighty"), t("certifications.twelveA"), t("certifications.darpan")].map(
                (item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] text-white/88 shadow-[0_12px_30px_-22px_rgba(0,0,0,0.75)]"
                  >
                    <BadgeCheck className="h-4 w-4 text-[oklch(0.78_0.17_58)]" />
                    {item}
                  </div>
                ),
              )}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="pointer-events-none relative z-0 mt-10 lg:left-1/2 lg:-mt-[21rem] lg:w-screen lg:-translate-x-1/2 xl:-mt-[24rem]"
        >
          <FooterShowcase />
        </motion.div>

        <div className="relative z-20 mt-10 border-t border-white/10 pt-6 text-xs text-white/62">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <p>Copyright {new Date().getFullYear()} Sevakund sanstha. {t("footer.rights")}</p>

            <div className="flex flex-wrap items-center gap-3 text-white/76">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[oklch(0.76_0.18_48/0.75)]" />
              <span className="inline-flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[oklch(0.76_0.18_48/0.14)] text-[oklch(0.78_0.17_58)]">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
                <span className="text-sm">Small acts. Big change.</span>
              </span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[oklch(0.76_0.18_48/0.75)]" />
            </div>

            <p className="xl:text-right">
              {t("footer.regNo")}: {siteProfile.registrations[0].value} | {t("footer.pan")}:{" "}
              {siteProfile.registrations[1].value} | {t("footer.ngoId")}:{" "}
              {siteProfile.registrations[2].value}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterHeading({ children }: { children: string }) {
  return (
    <div>
      <h4 className="font-display text-2xl font-bold text-white sm:text-[2rem]">{children}</h4>
      <div className="mt-3 h-[3px] w-12 rounded-full gradient-accent" />
    </div>
  );
}

function FooterShowcase() {
  return (
    <div className="relative min-h-[280px] overflow-hidden px-2 py-6 sm:min-h-[320px] md:min-h-[430px] lg:min-h-[470px]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,28,0.02)_0%,rgba(7,12,28,0.08)_18%,rgba(7,12,28,0.22)_36%,rgba(7,12,28,0.62)_64%,rgba(7,12,28,0.94)_100%),radial-gradient(circle_at_16%_70%,rgba(84,106,192,0.18)_0%,rgba(84,106,192,0.11)_16%,rgba(84,106,192,0.05)_28%,rgba(84,106,192,0.015)_42%,rgba(84,106,192,0)_58%),radial-gradient(circle_at_24%_88%,rgba(255,163,76,0.12)_0%,rgba(255,163,76,0.07)_12%,rgba(255,163,76,0.025)_24%,rgba(255,163,76,0)_38%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,28,0.04)_0%,rgba(7,12,28,0.05)_34%,rgba(7,12,28,0.08)_58%,rgba(7,12,28,0.16)_74%,rgba(7,12,28,0.32)_88%,rgba(7,12,28,0.48)_100%)]" />
      </div>
      <div className="absolute inset-x-0 top-0 h-full bg-[linear-gradient(180deg,rgba(5,9,24,0.02)_0%,rgba(5,9,24,0.06)_16%,rgba(5,9,24,0.16)_34%,rgba(5,9,24,0.68)_100%)]" />
      <motion.div
        className="absolute -left-10 top-[18%] h-[23rem] w-[26rem] rounded-full bg-[oklch(0.56_0.14_262/0.14)] blur-[128px]"
        animate={{ opacity: [0.22, 0.4, 0.22], scale: [0.94, 1.06, 0.94] }}
        transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute left-[10%] top-[60%] h-36 w-56 rounded-full bg-[oklch(0.76_0.18_48/0.14)] blur-[92px]"
        animate={{ opacity: [0.24, 0.5, 0.24], scale: [0.92, 1.08, 0.92] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="absolute left-0 bottom-0 h-[88%] w-[min(34rem,74vw)] min-w-[220px] text-[rgba(198,210,255,0.14)] sm:min-w-[260px] md:w-[min(34rem,56vw)] md:min-w-[300px]"
        animate={{ y: [0, -10, 0], opacity: [0.48, 0.66, 0.48] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: "easeInOut" }}
        style={{
          WebkitMaskImage:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.32) 14%, rgba(0,0,0,0.95) 36%, rgba(0,0,0,1) 100%)",
          maskImage:
            "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.32) 14%, rgba(0,0,0,0.95) 36%, rgba(0,0,0,1) 100%)",
        }}
      >
        <svg viewBox="0 0 360 300" className="h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="footer-showcase-ambient" x1="0%" x2="58%" y1="0%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.16)" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </linearGradient>
          </defs>
          <path
            d="M8 290 C 52 236, 82 184, 96 114 C 132 164, 152 228, 152 290 Z"
            fill="url(#footer-showcase-ambient)"
            opacity="0.72"
          />
          <path
            d="M72 294 C 112 238, 146 198, 166 148 C 196 190, 216 238, 218 294 Z"
            fill="url(#footer-showcase-ambient)"
            opacity="0.52"
          />
          <path
            d="M152 292 C 180 250, 212 210, 232 170 C 258 208, 280 246, 286 292 Z"
            fill="url(#footer-showcase-ambient)"
            opacity="0.38"
          />
          <path
            d="M24 240 C 60 202, 92 154, 126 78"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.64"
          />
          <path
            d="M112 234 C 148 194, 180 154, 212 106"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.42"
          />
        </svg>
      </motion.div>

      <div className="relative z-10 flex flex-col items-center justify-start pt-8 text-center sm:pt-10 md:pt-12 lg:-translate-x-20 xl:-translate-x-28">
        <div className="font-ornate text-[2.25rem] italic leading-none text-white/92 sm:text-[3.3rem] md:text-[4.9rem]">
          Together for a
        </div>
        <div className="mt-1 bg-[linear-gradient(135deg,#ffbb67_0%,#ff933a_46%,#ff7b2e_100%)] bg-clip-text font-script text-[3.15rem] leading-none text-transparent sm:text-[4.5rem] md:text-[6.6rem]">
          Better Tomorrow
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-white/44 sm:mt-10 sm:gap-4 sm:text-[11px] sm:tracking-[0.34em] md:gap-6">
          {footerMantra.map((item, index) => (
            <span key={item} className="inline-flex items-center gap-3 sm:gap-4 md:gap-6">
              {index > 0 ? <span className="h-1 w-1 rounded-full bg-white/30" /> : null}
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 md:h-72">
        <motion.div
          className="absolute left-[14%] right-[18%] bottom-16 h-5 rounded-full bg-[oklch(0.76_0.18_48/0.24)] blur-2xl"
          animate={{ opacity: [0.2, 0.65, 0.2], scaleX: [0.92, 1.06, 0.92] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        />
        <svg viewBox="0 0 980 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <linearGradient id="footer-showcase-wave-1" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,173,88,0.05)" />
              <stop offset="18%" stopColor="rgba(255,173,88,0.9)" />
              <stop offset="58%" stopColor="rgba(255,173,88,0.24)" />
              <stop offset="100%" stopColor="rgba(121,139,255,0.06)" />
            </linearGradient>
            <linearGradient id="footer-showcase-wave-2" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(95,110,255,0.1)" />
              <stop offset="32%" stopColor="rgba(133,149,255,0.48)" />
              <stop offset="74%" stopColor="rgba(255,173,88,0.2)" />
              <stop offset="100%" stopColor="rgba(255,173,88,0.04)" />
            </linearGradient>
            <linearGradient id="footer-showcase-wave-3" x1="0%" x2="100%" y1="0%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,173,88,0.18)" />
              <stop offset="52%" stopColor="rgba(255,173,88,0.5)" />
              <stop offset="100%" stopColor="rgba(93,109,255,0.12)" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 118 C 86 92, 158 172, 262 154 C 386 132, 442 98, 560 114 C 664 128, 752 160, 980 138"
            fill="none"
            stroke="url(#footer-showcase-wave-1)"
            strokeWidth="2.2"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 152 C 126 136, 212 184, 350 170 C 468 158, 566 120, 704 134 C 812 146, 894 170, 980 160"
            fill="none"
            stroke="url(#footer-showcase-wave-2)"
            strokeWidth="1.4"
            animate={{ opacity: [0.28, 0.7, 0.28] }}
            transition={{ duration: 7.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M0 178 C 144 190, 248 126, 388 150 C 500 168, 616 186, 760 162 C 860 146, 920 132, 980 126"
            fill="none"
            stroke="url(#footer-showcase-wave-3)"
            strokeWidth="1.2"
            animate={{ opacity: [0.2, 0.52, 0.2] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </div>
    </div>
  );
}
