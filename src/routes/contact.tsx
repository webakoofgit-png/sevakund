import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Mail, Phone, MapPin, Send, MessageCircle, Check, Globe } from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { originalImages } from "@/lib/original-images";
import { siteProfile } from "@/lib/site-profile";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact - Dr. A.G.S.S.T Trust" },
      {
        name: "description",
        content: "Get in touch with the Sevakund trust office in Warje, Pune.",
      },
      { property: "og:title", content: "Contact Us" },
      { property: "og:description", content: "Reach our team in Pune, Maharashtra." },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

export default function ContactPage() {
  const { t } = useTranslation();
  const [sent, setSent] = useState(false);
  const [f, setF] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const secondaryPhone = siteProfile.phoneNumbers[1];
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteProfile.mapQuery)}`;
  const websiteLabel = siteProfile.website.replace(/^https?:\/\//, "");
  const quickContactItems = [
    {
      Icon: Phone,
      title: t("contact.phone"),
      primary: siteProfile.primaryPhone,
      secondary: secondaryPhone ? `Alternate: ${secondaryPhone}` : undefined,
      href: `tel:${siteProfile.primaryPhone}`,
      cta: "Call now",
    },
    {
      Icon: Mail,
      title: t("contact.email"),
      primary: siteProfile.email,
      secondary: "We typically respond with receipt or support guidance.",
      href: `mailto:${siteProfile.email}`,
      cta: "Send email",
    },
    {
      Icon: Globe,
      title: "Website",
      primary: websiteLabel,
      secondary: "Explore our work, activities, and donation information.",
      href: siteProfile.website,
      cta: "Open website",
    },
  ] as const;
  const officeInfoCards = [
    {
      label: "Support Focus",
      title: "What we help with",
      items: [
        "Donation receipt and bank transfer support",
        "General trust enquiries and office coordination",
        "Partnership, volunteer, and visit-related discussions",
      ],
    },
    {
      label: "Visit Notes",
      title: "Before you arrive",
      items: [
        "Call ahead if you would like to meet the team in person",
        "Keep your donation reference ready for faster assistance",
        "Use the directions link for easy navigation to the Warje office",
      ],
    },
  ] as const;

  function submit(e: React.FormEvent) {
    e.preventDefault();
    console.info("[contact:mock]", f);
    setSent(true);
  }

  return (
    <>
      <PageHero
        title={t("contact.title")}
        subtitle="Visit, call, email, or message the trust team using the profile details below."
        breadcrumb={t("nav.contact")}
        image={originalImages.contact}
      />

      <section className="py-16 md:py-24">
        <div className="container-x mx-auto grid max-w-7xl items-stretch gap-6 xl:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:shadow-elevated md:p-8 xl:col-span-3"
          >
            <div className="h-12 w-12 rounded-2xl gradient-accent grid place-items-center text-accent-foreground shadow-glow-orange">
              <MapPin className="h-6 w-6" />
            </div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Registered Office
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-foreground sm:text-3xl">
              {t("contact.address")}
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Visit the trust office for official enquiries, donor support, and in-person
              coordination.
            </p>
            <div className="mt-6 rounded-2xl border border-border bg-secondary px-5 py-5">
              <p className="text-base leading-8 text-foreground">{siteProfile.address}</p>
            </div>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={mapHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded-full gradient-primary px-5 py-3 text-sm font-bold text-primary-foreground shadow-glow-blue sm:w-auto"
              >
                Get Directions
              </a>
              <a
                href={`tel:${siteProfile.primaryPhone}`}
                className="inline-flex w-full items-center justify-center rounded-full border border-border px-5 py-3 text-sm font-bold text-foreground transition hover:border-accent sm:w-auto"
              >
                Call Office
              </a>
            </div>

            <div className="mt-auto pt-8">
              <div className="grid gap-4 md:grid-cols-2">
                {officeInfoCards.map((card) => (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-border bg-secondary px-5 py-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                      {card.label}
                    </p>
                    <h4 className="mt-2 font-display text-xl font-bold text-foreground">
                      {card.title}
                    </h4>
                    <div className="mt-4 space-y-3">
                      {card.items.map((item) => (
                        <div key={item} className="flex items-start gap-3">
                          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
                          <p className="text-sm leading-relaxed text-muted-foreground">{item}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="rounded-3xl border border-border bg-card p-6 shadow-soft transition hover:shadow-elevated md:p-8 xl:col-span-2"
          >
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary">
              Quick Contact
            </p>
            <h3 className="mt-2 font-display text-3xl font-bold text-foreground">
              Reach Us Directly
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Use the fastest channel below for calls, email updates, or a quick visit to our
              official website.
            </p>

            <div className="mt-6 space-y-4">
              {quickContactItems.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-border bg-secondary px-5 py-4"
                >
                  <div className="flex items-start gap-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl gradient-accent text-accent-foreground shadow-glow-orange">
                      <item.Icon className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
                        {item.title}
                      </p>
                      <p className="mt-2 text-lg font-semibold text-foreground break-all">
                        {item.primary}
                      </p>
                      {item.secondary ? (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {item.secondary}
                        </p>
                      ) : null}
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        className="mt-3 inline-flex items-center text-sm font-bold text-primary transition hover:text-accent"
                      >
                        {item.cta}
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="pb-20 md:pb-28">
        <div className="container-x mx-auto grid max-w-7xl gap-8 xl:grid-cols-5">
          <div className="rounded-3xl border border-border bg-card p-6 shadow-soft md:p-10 xl:col-span-3">
            {sent ? (
              <div className="text-center py-10">
                <div className="h-16 w-16 mx-auto rounded-full gradient-accent grid place-items-center">
                  <Check className="h-8 w-8 text-accent-foreground" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold">Message received</h3>
                <p className="mt-2 text-muted-foreground">
                  {t("contact.sent")} You can also call {siteProfile.primaryPhone} or email{" "}
                  {siteProfile.email} for a faster response.
                </p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-4">
                <h2 className="font-display text-2xl font-bold">{t("contact.formTitle")}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  <CField
                    label={t("contact.fields.name")}
                    v={f.name}
                    on={(v) => setF({ ...f, name: v })}
                    required
                  />
                  <CField
                    label={t("contact.fields.email")}
                    v={f.email}
                    on={(v) => setF({ ...f, email: v })}
                    type="email"
                    required
                  />
                  <CField
                    label={t("contact.fields.phone")}
                    v={f.phone}
                    on={(v) => setF({ ...f, phone: v })}
                    type="tel"
                  />
                  <CField
                    label={t("contact.fields.subject")}
                    v={f.subject}
                    on={(v) => setF({ ...f, subject: v })}
                    required
                  />
                </div>
                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
                    {t("contact.fields.message")}
                  </span>
                  <textarea
                    required
                    value={f.message}
                    onChange={(e) => setF({ ...f, message: e.target.value })}
                    rows={5}
                    className="mt-1.5 w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition resize-none"
                  />
                </label>
                <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-primary px-6 py-3 font-bold text-primary-foreground shadow-glow-blue sm:w-auto"
                  >
                    <Send className="h-4 w-4" /> {t("contact.send")}
                  </button>
                  <a
                    href={`https://wa.me/${siteProfile.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-border px-6 py-3 font-bold transition hover:border-accent sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" /> {t("contact.whatsapp")}
                  </a>
                </div>
              </form>
            )}
          </div>

          <div className="min-h-[320px] overflow-hidden rounded-3xl border border-border shadow-soft sm:min-h-[400px] xl:col-span-2">
            <iframe
              title="Office Location"
              src={`https://www.google.com/maps?q=${encodeURIComponent(siteProfile.mapQuery)}&output=embed`}
              className="h-full min-h-[320px] w-full sm:min-h-[400px]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function CField({
  label,
  v,
  on,
  type = "text",
  required,
}: {
  label: string;
  v: string;
  on: (s: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={v}
        onChange={(e) => on(e.target.value)}
        required={required}
        className="mt-1.5 w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition"
      />
    </label>
  );
}
