import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import {
  Heart,
  Check,
  ShieldCheck,
  ReceiptText,
  Landmark,
  Mail,
  MapPin,
} from "lucide-react";
import { PageHero } from "@/components/Breadcrumb";
import { originalImages } from "@/lib/original-images";
import { complianceCards, siteProfile } from "@/lib/site-profile";

const createFileRoute = (_path: string) => (config: unknown) => config;

export const Route = createFileRoute("/donate")({
  head: () => ({
    meta: [
      { title: "Donate - Dr. A.G.S.S.T Trust" },
      {
        name: "description",
        content:
          "Support Sevakund through direct bank transfer using the official account details from the trust profile.",
      },
      { property: "og:title", content: "Donate to Dr. A.G.S.S.T Trust" },
      {
        property: "og:description",
        content: "Official bank details and 80G, 12A, NGO Darpan, and CSR information.",
      },
      { property: "og:url", content: "/donate" },
    ],
    links: [{ rel: "canonical", href: "/donate" }],
  }),
  component: DonatePage,
});

export default function DonatePage() {
  const { t } = useTranslation();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    pan: "",
    address: "",
    amount: "",
    reference: "",
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    console.info("[donation:intimation:mock]", form);
    setSubmitted(true);
    setTimeout(() => window.scrollTo({ top: 0, behavior: "smooth" }), 50);
  }

  return (
    <>
      <PageHero
        title="Make a Donation"
        subtitle="Support Sevakund through direct bank transfer and share your donor details for receipt support. The trust profile shows 80G and 12A approvals dated 24 February 2024."
        breadcrumb={t("nav.donate")}
        image={originalImages.donate}
      />

      <section className="py-16 md:py-24">
        <div className="container-x mx-auto max-w-6xl">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-3xl border border-border bg-card p-8 text-center shadow-elevated md:p-16"
            >
              <div className="h-16 w-16 mx-auto rounded-full gradient-accent grid place-items-center shadow-glow-orange">
                <Check className="h-8 w-8 text-accent-foreground" />
              </div>
              <h2 className="mt-6 font-display text-3xl md:text-4xl font-bold">Thank you</h2>
              <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
                Your donor details have been noted in this website demo. Please share your bank
                transfer reference directly with the trust team at {siteProfile.email} or{" "}
                {siteProfile.primaryPhone} to help them issue the receipt smoothly.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                80G approval: AAETD6438KF20241. 12A registration: AAETD6438KE20231.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    name: "",
                    mobile: "",
                    email: "",
                    pan: "",
                    address: "",
                    amount: "",
                    reference: "",
                  });
                }}
                className="mt-8 inline-flex rounded-full gradient-primary text-primary-foreground px-6 py-3 font-bold"
              >
                Share more details
              </button>
            </motion.div>
          ) : (
            <div className="grid gap-8 xl:grid-cols-5">
              <div className="space-y-5 xl:col-span-2">
                <div className="rounded-3xl p-6 bg-card border border-border shadow-soft">
                  <div className="flex items-center gap-2 text-accent">
                    <Landmark className="h-5 w-5" />
                    <h2 className="font-display text-2xl font-bold text-foreground">
                      Official Bank Details
                    </h2>
                  </div>
                  <div className="mt-5 space-y-4 text-sm">
                    {[
                      ["Account name", siteProfile.bankDetails.accountName],
                      ["Account number", siteProfile.bankDetails.accountNumber],
                      ["IFSC code", siteProfile.bankDetails.ifscCode],
                      ["Bank name", siteProfile.bankDetails.bankName],
                      ["Branch", siteProfile.bankDetails.branchName],
                      ["Branch address", siteProfile.bankDetails.branchAddress],
                    ].map(([label, value]) => (
                      <div
                        key={label}
                        className="rounded-2xl border border-border bg-secondary px-4 py-3"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                          {label}
                        </div>
                        <div className="mt-1 break-words font-semibold text-foreground">
                          {value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-3xl p-6 bg-card border border-border shadow-soft">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck className="h-5 w-5" />
                    <h3 className="font-display text-2xl font-bold text-foreground">
                      Registration and Tax Details
                    </h3>
                  </div>
                  <div className="mt-5 space-y-3">
                    {complianceCards.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-border bg-secondary px-4 py-3"
                      >
                        <div className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
                          {item.title}
                        </div>
                        <div className="mt-1 break-words font-semibold text-foreground">
                          {item.value}
                        </div>
                        <div className="mt-1 text-xs text-muted-foreground">{item.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-soft sm:p-6 md:p-8 xl:col-span-3 xl:p-10">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="h-5 w-5 text-accent fill-current" />
                    <h2 className="font-display text-2xl font-bold">Donor Details</h2>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Use this form after making a bank transfer so the trust team can follow up on
                    your donation and receipt support.
                  </p>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="Full name"
                      value={form.name}
                      onChange={(v) => setForm({ ...form, name: v })}
                      required
                    />
                    <Field
                      label="Mobile number"
                      value={form.mobile}
                      onChange={(v) => setForm({ ...form, mobile: v })}
                      type="tel"
                      pattern="[0-9]{10}"
                      required
                    />
                    <Field
                      label="Email"
                      value={form.email}
                      onChange={(v) => setForm({ ...form, email: v })}
                      type="email"
                      required
                    />
                    <Field
                      label="PAN for receipt"
                      value={form.pan}
                      onChange={(v) => setForm({ ...form, pan: v.toUpperCase() })}
                      pattern="[A-Z]{5}[0-9]{4}[A-Z]"
                    />
                  </div>
                  <Field
                    label="Address"
                    value={form.address}
                    onChange={(v) => setForm({ ...form, address: v })}
                    required
                  />
                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field
                      label="Donation amount"
                      type="number"
                      value={form.amount}
                      onChange={(v) => setForm({ ...form, amount: v })}
                      required
                    />
                    <Field
                      label="Bank transfer reference"
                      value={form.reference}
                      onChange={(v) => setForm({ ...form, reference: v })}
                      required
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full gradient-accent py-4 text-base font-bold text-accent-foreground shadow-glow-orange transition hover:scale-[1.01]"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                      Share Donation Details
                    </button>
                    <div className="mt-4 grid gap-3 text-xs text-muted-foreground sm:grid-cols-2">
                      <div className="rounded-2xl border border-border bg-secondary px-4 py-3 flex gap-2">
                        <ReceiptText className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        80G and 12A details are shown above for receipt and compliance support.
                      </div>
                      <div className="rounded-2xl border border-border bg-secondary px-4 py-3 flex gap-2">
                        <Mail className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                        For urgent receipt help, email {siteProfile.email} or call{" "}
                        {siteProfile.primaryPhone}.
                      </div>
                    </div>
                  </div>
                </form>

                <div className="mt-6 flex-1 rounded-3xl overflow-hidden border border-border bg-secondary/40">
                  <div className="flex items-start gap-3 border-b border-border px-5 py-4">
                    <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl gradient-primary text-primary-foreground shadow-glow-blue">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-foreground">
                        Visit the Trust Office
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {siteProfile.addressShort}
                      </p>
                    </div>
                  </div>
                  <iframe
                    title="Trust Office Location"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(siteProfile.mapQuery)}&output=embed`}
                    className="h-[280px] w-full sm:h-[320px] md:h-full md:min-h-[340px]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required,
  pattern,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  required?: boolean;
  pattern?: string;
}) {
  return (
    <label className="block">
      <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">
        {label}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        pattern={pattern}
        className="mt-1.5 w-full rounded-xl border-2 border-border bg-background px-4 py-2.5 text-sm focus:outline-none focus:border-primary transition"
      />
    </label>
  );
}
