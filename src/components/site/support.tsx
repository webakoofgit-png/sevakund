import { Copy, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useState, type FormEvent, type HTMLInputTypeAttribute } from "react";
import { bankDetails, registrationDetails, trustOffice } from "@/lib/sevakund-content";
import { Banner, Reveal } from "./editorial";
import { cmsSections } from "@/lib/site-cms";
import { contentFields, usePublishedContent, useTrustContact } from "@/hooks/use-published-content";

const mapSource =
  "https://www.google.com/maps?q=Office%20No.%20301%2C%20Swami%20Kripa%20Building%2C%20NDA%20Road%2C%20Warje%2C%20Pune%2C%20Maharashtra%20411058&output=embed";
const contactEmail = `mailto:${trustOffice.email}`;

export function DonatePage({
  membershipCheckoutUrl,
}: {
  membershipCheckoutUrl: string | undefined;
}) {
  const [copyStatus, setCopyStatus] = useState("");
  const intro = contentFields(
    usePublishedContent("Donation Information"),
    "intro",
    cmsSections["Donation Information"][0].fields,
  );
  async function copy(label: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopyStatus(`${label} copied.`);
    } catch {
      setCopyStatus("Select the value to copy it manually.");
    }
  }
  return (
    <>
      <Banner title={intro.title} description={intro.description} />
      <section className="donation-section">
        <div className="section__inner membership-checkout">
          <Reveal>
            <h2>₹99 Monthly Membership</h2>
            <p className="donation-section__intro">
              Support Sevakund with a recurring donation of ₹99 per month.
            </p>
            {membershipCheckoutUrl ? (
              <a className="site-button button-brand" href={membershipCheckoutUrl}>
                Continue to monthly checkout
              </a>
            ) : (
              <p>Online membership checkout is currently unavailable.</p>
            )}
          </Reveal>
        </div>
        <div className="donation-layout">
          <Reveal>
            <h2>Official Bank Details</h2>
            <dl className="bank-list">
              {bankDetails.map(({ label, value }) => (
                <div className="bank-list__row" key={label}>
                  <dt className="bank-list__label">{label}</dt>
                  <dd className="bank-list__value">{value}</dd>
                  <dd>
                    <button
                      type="button"
                      className="site-button bank-list__copy"
                      aria-label={`Copy ${label.toLowerCase()}`}
                      onClick={() => void copy(label, value)}
                    >
                      <Copy size={14} />
                      Copy
                    </button>
                  </dd>
                </div>
              ))}
            </dl>
            <p role="status" className="copy-status">
              {copyStatus}
            </p>
          </Reveal>
          <Reveal>
            <h2>Registration and Tax Details</h2>
            <dl className="registration-list">
              {registrationDetails.map(({ label, value, note }) => (
                <div className="registration-list__item" key={label}>
                  <dt>
                    <strong>{label}</strong>
                  </dt>
                  <dd>
                    <span>{value}</span>
                    <p>{note}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <div className="section__inner donor-form-wrap">
          <Reveal>
            <h2>Donor Details</h2>
            <p className="donation-section__intro">
              For a donation receipt, email your bank transfer reference to{" "}
              <a href={contactEmail}>{trustOffice.email}</a> and ask the trust team which donor
              details they need.
            </p>
            <SupportForm donor />
          </Reveal>
        </div>
      </section>
      <OfficeMap />
    </>
  );
}

export function ContactPage() {
  const office = useTrustContact();
  return (
    <>
      <Banner title="Contact Us" />
      <section className="section">
        <div className="contact-layout">
          <Reveal className="contact-panel">
            <div className="contact-panel__item">
              <MapPin className="contact-panel__icon" />
              <div>
                <h2>Registered Office</h2>
                <p>{office.address}</p>
                <a href={office.directions}>Open directions</a>
              </div>
            </div>
            <div className="contact-panel__item">
              <Phone className="contact-panel__icon" />
              <div>
                <h2>Phone</h2>
                <p>
                  <a href={`tel:+91${office.phone}`}>{office.phone}</a>
                </p>
                <p>
                  Alternate <a href={`tel:+91${office.alternatePhone}`}>{office.alternatePhone}</a>
                </p>
              </div>
            </div>
            <div className="contact-panel__item">
              <Mail className="contact-panel__icon" />
              <div>
                <h2>Email</h2>
                <a href={`mailto:${office.email}`}>{office.email}</a>
              </div>
            </div>
            <div className="contact-panel__item">
              <MessageCircle className="contact-panel__icon" />
              <div>
                <h2>WhatsApp</h2>
                <a href={office.whatsapp}>Chat on WhatsApp</a>
              </div>
            </div>
            <div className="contact-panel__item">
              <div />
              <div>
                <h2>Before you arrive</h2>
                <p>
                  Call ahead if you would like to meet the team in person. Keep your donation
                  reference ready for faster assistance.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal className="contact-form-panel">
            <h2>Send us a message</h2>
            <SupportForm office={office} />
          </Reveal>
        </div>
      </section>
      <OfficeMap />
    </>
  );
}

function OfficeMap() {
  const office = useTrustContact();
  return (
    <section className="section office-map">
      <div className="section__inner">
        <div className="section-heading-row">
          <div className="section-heading">
            <h2>Visit the Trust Office</h2>
          </div>
          <a className="text-link" href={office.directions}>
            Open in Google Maps
          </a>
        </div>
        <iframe
          title="Sevakund Trust office on Google Maps"
          src={
            office.address === trustOffice.address
              ? mapSource
              : `https://www.google.com/maps?q=${encodeURIComponent(office.address)}&output=embed`
          }
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </section>
  );
}

function SupportForm({
  donor = false,
  office = trustOffice,
}: {
  donor?: boolean;
  office?: Pick<typeof trustOffice, "email" | "whatsapp">;
}) {
  const emailLink = `mailto:${office.email}`;
  const [submitted, setSubmitted] = useState(false);
  const [emailDraft, setEmailDraft] = useState(contactEmail);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!donor) {
      const fields = new FormData(event.currentTarget);
      const subject = encodeURIComponent(String(fields.get("Subject") ?? ""));
      const body = encodeURIComponent(
        [
          String(fields.get("message") ?? ""),
          `Name: ${fields.get("Your Name")}`,
          `Email: ${fields.get("Email Address")}`,
          fields.get("Phone") ? `Phone: ${fields.get("Phone")}` : "",
        ]
          .filter(Boolean)
          .join("\n"),
      );
      setEmailDraft(`${emailLink}?subject=${subject}&body=${body}`);
      setBusy(true);
      setError("");
      try {
        const response = await fetch("/sevakund-api/contact-inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: fields.get("Your Name"),
            email: fields.get("Email Address"),
            phone: fields.get("Phone"),
            subject: fields.get("Subject"),
            message: fields.get("message"),
          }),
        });
        if (!response.ok) throw new Error();
      } catch {
        setError("Your inquiry could not be saved. You can retry or send it by email.");
        return;
      } finally {
        setBusy(false);
      }
    }
    setSubmitted(true);
  }
  if (submitted && !donor)
    return (
      <div className="receipt-note" role="status">
        <p>Your inquiry was received by Sevakund Trust.</p>
        <button className="text-link" type="button" onClick={() => setSubmitted(false)}>
          Back to form
        </button>
      </div>
    );
  if (submitted)
    return (
      <div className="receipt-note" role="status">
        <p>
          To send {donor ? "your donation reference" : "your message"} to the trust, email{" "}
          <a href={donor ? contactEmail : emailDraft}>
            {donor ? trustOffice.email : "Open your email draft"}
          </a>
          {!donor && (
            <>
              {" "}
              or <a href={trustOffice.whatsapp}>chat on WhatsApp</a>
            </>
          )}
          .
        </p>
        <button className="text-link" type="button" onClick={() => setSubmitted(false)}>
          Back to form
        </button>
      </div>
    );
  return (
    <form className="contact-form" onSubmit={submit}>
      <Field label={donor ? "Full name" : "Your Name"} autoComplete="name" />
      <Field
        label={donor ? "Mobile number" : "Phone"}
        type="tel"
        autoComplete="tel"
        pattern={donor ? "[0-9]{10}" : undefined}
        required={donor}
      />
      <Field label={donor ? "Email" : "Email Address"} type="email" autoComplete="email" />
      {donor ? (
        <>
          <Field label="PAN for receipt" pattern="[A-Z]{5}[0-9]{4}[A-Z]" required={false} />
          <Field label="Address" full autoComplete="street-address" />
          <Field label="Donation amount" type="number" min={1} />
          <Field label="Bank transfer reference" />
        </>
      ) : (
        <>
          <Field label="Subject" />
          <label className="contact-form__field contact-form__field--full">
            <textarea name="message" placeholder=" " required rows={5} maxLength={5000} />
            <span>Your Message</span>
          </label>
        </>
      )}
      <div className="contact-form__foot">
        <button type="submit" disabled={busy} className="site-button button-brand">
          {donor ? "Share Donation Details" : busy ? "Sending…" : "Send inquiry"}
        </button>
        <a className="text-link" href={donor ? emailLink : office.whatsapp}>
          {donor ? "Email the trust" : "Chat on WhatsApp"}
        </a>
      </div>
      {error && (
        <p role="alert">
          {error}{" "}
          <a className="text-link" href={emailDraft}>
            Open email draft
          </a>
        </p>
      )}
    </form>
  );
}

function Field({
  label,
  type = "text",
  pattern,
  required = true,
  full = false,
  autoComplete,
  min,
}: {
  label: string;
  type?: HTMLInputTypeAttribute;
  pattern?: string | undefined;
  required?: boolean;
  full?: boolean;
  autoComplete?: string;
  min?: number;
}) {
  return (
    <label className={`contact-form__field ${full ? "contact-form__field--full" : ""}`}>
      <input
        type={type}
        name={label}
        pattern={pattern}
        required={required}
        autoComplete={autoComplete}
        min={min}
        placeholder=" "
      />
      <span>{label}</span>
    </label>
  );
}
