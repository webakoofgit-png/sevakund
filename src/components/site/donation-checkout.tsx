import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

const endpoint = "/sevakund-api/payments/";
type Config = { ready: boolean; cycles: number; test: boolean };
type Result = { razorpay_payment_id: string; razorpay_signature: string };
type Checkout = new (options: Record<string, unknown>) => { open(): void };
type Confirmation = { payment: string; id: string; proof: string; signature: string };

async function loadCheckout() {
  const browser = window as Window & { Razorpay?: Checkout };
  if (!browser.Razorpay)
    await new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve();
      script.onerror = () =>
        reject(new Error("Could not load secure checkout. Check your connection."));
      document.head.appendChild(script);
    });
  if (!browser.Razorpay) throw new Error("Checkout is unavailable.");
  return browser.Razorpay;
}
async function post(action: string, data: unknown) {
  const response = await fetch(endpoint + action, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error((await response.json()).error);
  return response;
}

export function DonationCheckout({
  account,
  onPaid,
  bankTransfer,
}: {
  account?: { name: string; email: string };
  onPaid?: () => void;
  bankTransfer?: ReactNode;
}) {
  const { data, isPending } = useQuery<Config>({
    queryKey: ["donation-config"],
    queryFn: async () => {
      const r = await fetch(endpoint + "config");
      if (!r.ok) throw new Error("Unavailable");
      return r.json();
    },
    retry: false,
    refetchOnWindowFocus: false,
  });
  const [once, setOnce] = useState(false);
  const monthly = Boolean(data?.cycles) && !once;
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [pending, setPending] = useState<Confirmation>();
  const [receipt, setReceipt] = useState("");
  useEffect(
    () => () => {
      if (receipt) URL.revokeObjectURL(receipt);
    },
    [receipt],
  );
  async function confirm(details: Confirmation) {
    setPending(details);
    setBusy(true);
    setNotice("Verifying payment…");
    try {
      const response = await post("verify", details);
      if (!response.headers.get("content-type")?.includes("application/pdf")) throw new Error();
      setReceipt(URL.createObjectURL(await response.blob()));
      onPaid?.();
      setNotice("Thank you. Payment confirmed. A copy of your receipt will also be sent by email.");
    } catch {
      setNotice(
        "Confirmation pending. Check your email or retry verification. Please do not pay again.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function start(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name")).trim(),
      email = String(form.get("email")).trim();
    setBusy(true);
    setNotice("Opening secure checkout…");
    try {
      const Razorpay = await loadCheckout();
      const { key, id, amount, proof } = await (
        await post("checkout", {
          name,
          email,
          mode: monthly ? "monthly" : "once",
          rupees: Number(form.get("rupees")),
          consent: form.has("consent"),
        })
      ).json();
      new Razorpay({
        key,
        name: "Sevakund Trust",
        prefill: { name, email },
        currency: "INR",
        description: monthly ? "₹99 monthly membership" : "One-time donation",
        ...(monthly ? { subscription_id: id } : { order_id: id, amount }),
        handler: (r: Result) =>
          void confirm({
            payment: r.razorpay_payment_id,
            signature: r.razorpay_signature,
            id,
            proof,
          }),
        modal: {
          ondismiss: () => {
            setBusy(false);
            setNotice("Checkout closed. If debited, check your email before trying again.");
          },
        },
      }).open();
    } catch (error) {
      setBusy(false);
      setNotice(error instanceof Error ? error.message : "Checkout unavailable.");
    }
  }
  return (
    <>
      {!account && <h2>Donate online</h2>}
      <p className="donation-section__intro">
        Join our ₹99 monthly membership or make a one-time donation.
      </p>
      {isPending ? (
        <p>Checking payment options…</p>
      ) : !data?.ready ? (
        <p>Online payments are unavailable.</p>
      ) : (
        <div className="donor-panel">
          {data.test && <strong>Test checkout · No real donations</strong>}
          {!pending && (
            <form onSubmit={start}>
              <fieldset disabled={busy} className="contact-form">
                <legend className="sr-only">Donor registration</legend>
                <div className="contact-form__field--full flex flex-wrap gap-3">
                  {data.cycles > 0 && (
                    <button type="button" aria-pressed={monthly} onClick={() => setOnce(false)}>
                      ₹99 monthly
                    </button>
                  )}
                  <button type="button" aria-pressed={!monthly} onClick={() => setOnce(true)}>
                    One-time donation
                  </button>
                </div>
                <label className="contact-form__field">
                  Full name for receipt
                  <input
                    name="name"
                    defaultValue={account?.name}
                    readOnly={Boolean(account?.name)}
                    required
                    autoComplete="name"
                    minLength={2}
                    maxLength={120}
                    placeholder="Name in English or Marathi"
                  />
                </label>
                <label className="contact-form__field">
                  Email for receipt
                  <input
                    name="email"
                    type="email"
                    defaultValue={account?.email}
                    readOnly={Boolean(account)}
                    autoComplete="email"
                    required
                    maxLength={254}
                  />
                </label>
                {!monthly && (
                  <label className="contact-form__field">
                    Donation amount (₹)
                    <input
                      type="number"
                      name="rupees"
                      required
                      min={1}
                      max={100000}
                      step={1}
                      defaultValue={500}
                    />
                  </label>
                )}
                <div className="contact-form__field--full">
                  <p>
                    {monthly
                      ? "UPI AutoPay, supported cards or bank mandates, subject to availability."
                      : "Pay via UPI, QR code, debit or credit card, or net banking where available."}
                  </p>
                  <label className="donor-consent">
                    <input key={String(monthly)} name="consent" type="checkbox" required />
                    {monthly
                      ? "I authorise ₹99 per month for up to " +
                        data.cycles +
                        " payments unless cancelled earlier. Contact the trust to cancel."
                      : "I confirm this one-time donation."}{" "}
                    I agree to email delivery of receipts.
                  </label>
                  <button className="site-button button-brand" type="submit">
                    {monthly ? "Continue with ₹99 monthly" : "Continue to payment"}
                  </button>
                </div>
              </fieldset>
            </form>
          )}
          <p role="status">{notice}</p>
          {pending && <p>Transaction ID: {pending.payment}</p>}
          {pending && !busy && !receipt && (
            <button
              type="button"
              className="site-button button-brand"
              onClick={() => void confirm(pending)}
            >
              Retry verification
            </button>
          )}
          {receipt && (
            <a
              className="site-button button-brand"
              href={receipt}
              download={"SK-" + pending?.payment + ".pdf"}
            >
              Download PDF receipt
            </a>
          )}
        </div>
      )}
      {!busy && !pending && bankTransfer}
    </>
  );
}
