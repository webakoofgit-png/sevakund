import { useCopy } from "@/lib/copy";
import { motion } from "framer-motion";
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

export function Footer() {
  const { copy, t } = useCopy();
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
    <footer className="relative overflow-hidden bg-[radial-gradient(circle_at_top,oklch(0.22_0.08_250)_0%,oklch(0.13_0.05_250)_38%,oklch(0.1_0.04_248)_100%)] pt-8 pb-5 text-white md:pt-10">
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
          className="relative overflow-hidden rounded-[2rem] border border-white/14 bg-[linear-gradient(135deg,oklch(0.18_0.06_250/0.96),oklch(0.15_0.05_248/0.9))] px-5 py-4 shadow-[0_30px_80px_-32px_rgba(0,0,0,0.85)] sm:px-6 md:px-10 lg:px-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,oklch(0.76_0.18_48/0.18),transparent_26%),radial-gradient(circle_at_right,oklch(0.58_0.16_245/0.2),transparent_28%)]" />
          <motion.div
            className="absolute left-7 top-1/2 hidden -translate-y-1/2 lg:block"
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="relative grid h-16 w-16 place-items-center rounded-full border border-[oklch(0.76_0.18_48/0.45)] bg-[radial-gradient(circle,oklch(0.76_0.18_48/0.14)_0%,transparent_70%)] shadow-[0_0_42px_rgba(255,157,63,0.28)]">
              <Heart className="h-10 w-10 fill-current text-[oklch(0.78_0.17_58)]" />
              <Sparkles className="absolute -right-1 -top-1 h-4 w-4 text-[oklch(0.82_0.16_72)]" />
            </div>
          </motion.div>
          <motion.div
            className="absolute right-10 top-1/2 hidden -translate-y-1/2 text-[oklch(0.78_0.17_58/0.95)] drop-shadow-[0_0_24px_rgba(255,157,63,0.4)] lg:block"
            animate={{ y: [0, -10, 0], rotate: [0, 1.5, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          >
            <HandHeart className="h-16 w-16" strokeWidth={1.6} />
          </motion.div>

          <div className="relative grid gap-3 sm:gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:pl-20 lg:pr-20">
            <div>
              <h3 className="max-w-3xl font-display text-2xl font-bold leading-tight sm:text-3xl">
                {highlightedPhrase ? (
                  <>
                    {leadingPhrase}{" "}
                    <span className="text-gradient-gold">{highlightedPhrase}</span>
                  </>
                ) : (
                  ctaTitle
                )}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-5 text-white/78">
                {copy("Bank transfer details, 80G, 12A, NGO Darpan, and CSR information are available on the donate page.")}
              </p>
            </div>

            <Link
              to="/donate"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent px-5 py-2.5 text-sm font-bold text-accent-foreground shadow-[0_18px_48px_-18px_rgba(255,157,63,0.8)] transition-transform hover:scale-[1.03] sm:w-auto"
            >
              <Heart className="h-4 w-4 fill-current" />
              {t("nav.donateNow")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>

        <div className="relative z-20 mt-7 grid gap-6 xl:grid-cols-[minmax(0,2.45fr)_minmax(250px,0.85fr)]">
          <div>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[1.15fr_0.78fr_1fr]">
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55 }}
              >
                <div className="flex items-center gap-4">
                  <Logo className="h-11 w-11" showText={false} variant="light" />
                  <div className="min-w-0">
                    <div className="font-display text-xl font-bold leading-tight">
                      {copy("Sevakund sanstha")}
                    </div>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.32em] text-white/52">
                      {brandPillars.map((pillar, index) => (
                        <span key={pillar}>{index === 0 ? copy(pillar) : `/ ${copy(pillar)}`}</span>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="mt-3 max-w-sm text-sm leading-6 text-white/76">
                  {copy("Founded in 2023, Sevakund works in health, education, women's empowerment, watershed rehabilitation, sustainable agriculture, and WASH across Maharashtra.")}
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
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
                      className="group grid h-10 w-10 place-items-center rounded-full border border-white/14 bg-white/[0.04] text-white/72 shadow-[0_12px_30px_-18px_rgba(0,0,0,0.75)] backdrop-blur-xl transition-colors hover:border-[oklch(0.76_0.18_48/0.5)] hover:bg-[oklch(0.76_0.18_48/0.1)] hover:text-[oklch(0.78_0.17_58)]"
                      aria-label={copy(item.label)}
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
                <ul className="mt-3 grid grid-cols-2 gap-x-2 gap-y-1.5 sm:grid-cols-1">
                  {footerLinks.map((item) => (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className="group inline-flex items-center gap-1.5 text-sm text-white/76 transition hover:text-white"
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
                <div className="mt-3 space-y-2 text-sm leading-5 text-white/78">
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
                    <span className="min-w-0 break-all">{siteProfile.email}</span>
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
            <FooterHeading>{copy("Official Details")}</FooterHeading>
            <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
              {officialDetails.map((item) => (
                <motion.div
                  key={item.label}
                  whileHover={{ x: 5 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="group relative overflow-hidden rounded-[1.45rem] border border-white/12 bg-[linear-gradient(135deg,rgba(255,255,255,0.055),rgba(255,255,255,0.025))] px-2.5 py-1.5 shadow-[0_20px_40px_-24px_rgba(0,0,0,0.85)]"
                >
                  <div className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-transparent via-[oklch(0.76_0.18_48/0.72)] to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex items-center gap-2">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-2xl border border-[oklch(0.76_0.18_48/0.22)] bg-[radial-gradient(circle,oklch(0.76_0.18_48/0.14)_0%,transparent_72%)] text-[oklch(0.78_0.17_58)]">
                      <item.Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-white">{copy(item.label)}</div>
                      <div className="break-words text-xs text-white/82">{item.value}</div>
                      <div className="text-xs uppercase text-white/46">
                        {copy(item.date)}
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
              className="mt-3 flex flex-wrap gap-2"
            >
              {[t("certifications.eighty"), t("certifications.twelveA"), t("certifications.darpan")].map(
                (item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/[0.05] px-2 py-1 text-xs font-bold uppercase tracking-[0.12em] text-white/88 shadow-[0_12px_30px_-22px_rgba(0,0,0,0.75)]"
                  >
                    <BadgeCheck className="h-4 w-4 text-[oklch(0.78_0.17_58)]" />
                    {item}
                  </div>
                ),
              )}
            </motion.div>
          </motion.div>
        </div>

        <div className="relative z-20 mt-5 border-t border-white/10 pt-3 text-xs text-white/62">
          <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
            <p>{copy("Copyright {{year}} Sevakund sanstha.", { year: new Date().getFullYear() })} {t("footer.rights")}</p>

            <div className="flex flex-wrap items-center gap-3 text-white/76">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[oklch(0.76_0.18_48/0.75)]" />
              <span className="inline-flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-[oklch(0.76_0.18_48/0.14)] text-[oklch(0.78_0.17_58)]">
                  <Heart className="h-4 w-4 fill-current" />
                </span>
                <span className="text-sm">{copy("Together for a Better Tomorrow")}</span>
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
      <h4 className="font-display text-xl font-bold text-white">{children}</h4>
      <div className="mt-1.5 h-[2px] w-8 rounded-full gradient-accent" />
    </div>
  );
}
