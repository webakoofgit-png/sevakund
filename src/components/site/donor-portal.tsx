import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { BrandMark } from "./brand-mark";
import "./donor-dashboard.css";
import {
  X,
  LayoutDashboard,
  History,
  CalendarDays,
  UserRound,
  LogOut,
  Heart,
  ArrowUpRight,
  RefreshCw,
  IndianRupee,
  CircleCheck,
  ArrowRight,
} from "lucide-react";
import { DonationCheckout } from "./donation-checkout";

const sections = {
  Overview: LayoutDashboard,
  "Donation History": History,
  Memberships: CalendarDays,
  "My Profile": UserRound,
};
type Section = keyof typeof sections;
type Payment = {
  reference: string;
  amount: number;
  status: string;
  paidAt: string;
  monthly: number;
  receipt: string | null;
};
type Dashboard = {
  emailReady?: boolean;
  account: { name: string; email: string } | null;
  register?: boolean;
  email?: string;
  payments: Payment[];
  subscriptions: { reference: string; status: string; amount: number; nextDate: string | null }[];
};
const money = (n: number) =>
  (n / 100).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  });
const date = (value: string) =>
  new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
async function request(action: string, body?: object) {
  const r = await fetch(
    "/sevakund-api/donor/" + action,
    body
      ? {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        }
      : { cache: "no-store" },
  );
  const data = await r.json();
  if (!r.ok) throw new Error(data.error || "Please try again.");
  return data;
}

const returningKey = "sevakund-returning-donor";
function returningDonor() {
  try {
    return window.localStorage.getItem(returningKey) === "yes";
  } catch {
    return false;
  }
}

export function DonorPortal({ bankTransfer }: { bankTransfer?: ReactNode }) {
  const [data, setData] = useState<Dashboard>();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [navbarEntry, setNavbarEntry] = useState(
    () => typeof window !== "undefined" && window.history.state?.donorEntry === true,
  );
  const [login, setLogin] = useState(() => navbarEntry || returningDonor());
  const [challenge, setChallenge] = useState("");
  const [reset, setReset] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(true);
  const [section, setSection] = useState<Section>("Overview");
  const [page, setPage] = useState(0);
  const [version, setVersion] = useState(0);
  const refresh = () => setVersion((v) => v + 1);
  useEffect(() => {
    let live = true;
    const load = () =>
      request("dashboard")
        .then((next) => {
          if (!live) return;
          if (next.account?.name) {
            try {
              window.localStorage.setItem(returningKey, "yes");
            } catch {
              // Storage is optional. Never persist account details.
            }
          }
          setData(next);
        })
        .catch(() => {
          if (live) {
            setData(undefined);
            setError("Could not load your dashboard. Please retry.");
          }
        });
    void load();
    const show = () => {
      setOpen(true);
      setNavbarEntry(true);
      setLogin(true);
      setReset(false);
      setChallenge("");
      setError("");
      if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
      void load();
    };
    window.addEventListener("focus", load);
    window.addEventListener("donor-open", show);
    const timer = setInterval(load, 60000);
    return () => {
      live = false;
      window.removeEventListener("focus", load);
      window.removeEventListener("donor-open", show);
      clearInterval(timer);
    };
  }, [version, navbarEntry]);
  async function submit(action: string, body: { password?: string; [key: string]: unknown }) {
    setBusy(true);
    setError("");
    try {
      const result = await request(action, body);
      if (action === "request") setChallenge(result.challenge);
      else {
        if (action === "verify" && !login && name.trim()) {
          const verified = await request("dashboard");
          if (verified.register) {
            setChallenge("");
            setData(verified);
            await request("register", { name: name.trim(), password: body.password });
          }
        }
        setData(undefined);
        setChallenge("");
        setReset(false);
        setEmail("");
        setName("");
        setLogin(returningDonor());
        setNavbarEntry(false);
        if (window.history.state?.donorEntry) {
          window.history.replaceState({ ...window.history.state, donorEntry: false }, "");
        }
        setPage(0);
        setSection("Overview");
        setOpen(action !== "login");
        refresh();
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please try again.");
    } finally {
      setBusy(false);
    }
  }
  function auth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const password = String(fields.get("password") ?? "");
    if (fields.has("confirm") && fields.get("confirm") !== password) {
      setError("Passwords do not match.");
      return;
    }
    if (data?.register) void submit("register", { name: fields.get("name"), password });
    else if (challenge) void submit("verify", { challenge, code: fields.get("code"), password });
    else if (login && !reset) void submit("login", { email, password });
    else void submit("request", { email });
  }
  if (!data)
    return error ? (
      <p role="alert">
        {error}{" "}
        <button
          onClick={() => {
            setError("");
            refresh();
          }}
        >
          Retry
        </button>
      </p>
    ) : (
      <p role="status">Checking your account…</p>
    );
  if (!data.account || navbarEntry) {
    const firstStep = !data.register && !challenge;
    const signingIn = firstStep && login && !reset;
    const unavailable = firstStep && !signingIn && data.emailReady === false;
    return (
      <div className="donor-access donor-panel">
        <small>DONOR ACCOUNT</small>
        <h2>
          {data.register
            ? "Complete registration"
            : challenge
              ? "Create your password"
              : reset
                ? "Set or reset password"
                : login
                  ? "Donor login"
                  : "Donor registration"}
        </h2>
        {firstStep && !reset && (
          <p>
            {login ? "New donor? " : "Already registered? "}
            <button
              type="button"
              className="underline font-semibold"
              onClick={() => {
                setLogin(!login);
                setError("");
              }}
            >
              {login ? "Register" : "Log in"}
            </button>
          </p>
        )}
        {data.register && <p>Verified email: {data.email}</p>}
        {challenge && <p>Enter the six-digit code sent to {email}. It expires in 10 minutes.</p>}
        {reset && firstStep && (
          <p>Enter your registered email to receive a one-time password setup code.</p>
        )}
        <form
          onSubmit={auth}
          className="contact-form"
          key={data.register ? "new" : challenge || (signingIn ? "login" : "start")}
        >
          {(data.register || (firstStep && !login)) && (
            <label className="contact-form__field contact-form__field--full">
              Full name
              <input
                name="name"
                required
                minLength={2}
                maxLength={120}
                autoComplete="name"
                placeholder="Name for your receipts"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </label>
          )}
          {firstStep && (
            <label className="contact-form__field contact-form__field--full">
              Email address
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
          )}
          {challenge && (
            <label className="contact-form__field contact-form__field--full">
              Verification code
              <input
                name="code"
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]{6}"
                required
                maxLength={6}
              />
            </label>
          )}
          {(signingIn || !firstStep) && (
            <label className="contact-form__field contact-form__field--full">
              {signingIn ? "Password" : "New password"}
              <input
                type="password"
                name="password"
                required
                minLength={12}
                maxLength={200}
                autoComplete={signingIn ? "current-password" : "new-password"}
                placeholder={signingIn ? "Enter your password" : "At least 12 characters"}
              />
            </label>
          )}
          {!firstStep && (
            <label className="contact-form__field contact-form__field--full">
              Confirm password
              <input
                type="password"
                name="confirm"
                required
                minLength={12}
                maxLength={200}
                autoComplete="new-password"
              />
            </label>
          )}
          <div className="contact-form__field--full flex flex-wrap items-center gap-4">
            <button disabled={busy || unavailable} className="site-button button-brand">
              {busy
                ? "Please wait..."
                : data.register
                  ? "Register & sign in"
                  : challenge
                    ? "Save password & continue"
                    : reset
                      ? "Send setup code"
                      : login
                        ? "Log in"
                        : "Register"}
            </button>
            {!firstStep && (
              <button
                type="button"
                disabled={busy}
                className="underline"
                onClick={() => {
                  setError("");
                  if (data.register) void submit("logout", {});
                  else setChallenge("");
                }}
              >
                Change email
              </button>
            )}
            {challenge && (
              <button
                type="button"
                disabled={busy}
                className="underline"
                onClick={() => void submit("request", { email })}
              >
                Resend code
              </button>
            )}
          </div>
        </form>
        {signingIn && (
          <button
            className="mt-4 underline"
            disabled={busy}
            onClick={() => {
              setReset(true);
              setError("");
            }}
          >
            Set or reset password
          </button>
        )}
        {reset && (
          <button
            className="mt-4 underline"
            disabled={busy}
            onClick={() => {
              setReset(false);
              setChallenge("");
              setError("");
            }}
          >
            Back to login
          </button>
        )}
        {unavailable && (
          <p role="status">Email verification is currently unavailable. Please try again later.</p>
        )}
        {error && <p role="alert">{error}</p>}
      </div>
    );
  }
  const { account, payments, subscriptions } = data;
  const paid = payments.filter((p) => p.status === "captured");
  const total = paid.reduce((sum, p) => sum + p.amount, 0);

  const overview = section === "Overview";
  const active = subscriptions.filter((s) => s.status === "active");
  const rows = overview ? payments.slice(0, 3) : payments.slice(page * 10, page * 10 + 10);
  function select(next: Section) {
    setSection(next);
    setPage(0);
    if (window.scrollY) window.scrollTo({ top: 0, behavior: "instant" });
  }
  return (
    <section className="donor-dashboard">
      <aside className="dd-side">
        <a className="dd-brand" href="/">
          <BrandMark />
          Sevakund
        </a>
        <span className="dd-caption">Donor account</span>
        <nav aria-label="Donor dashboard">
          {(Object.keys(sections) as Section[]).map((label) => {
            const Icon = sections[label];
            return (
              <button
                key={label}
                aria-current={section === label ? "page" : undefined}
                onClick={() => select(label)}
              >
                <Icon />
                {label}
              </button>
            );
          })}
        </nav>
        <button className="dd-donate" onClick={() => setOpen(true)}>
          <Heart />
          Donate Now
        </button>
        <div className="dd-bottom">
          <a href="/">
            Visit website <ArrowUpRight />
          </a>
          <button disabled={busy} onClick={() => void submit("logout", {})}>
            <LogOut />
            Logout
          </button>
        </div>
      </aside>
      <div className="dd-main">
        <div className="dd-top">
          <strong>Donor dashboard</strong>
          <button onClick={() => select("My Profile")}>
            <span className="dd-avatar">
              {(account.name || account.email).slice(0, 1).toUpperCase()}
            </span>
            <span>{account.name || account.email}</span>
          </button>
        </div>
        <div className="dd-body">
          <div className="dd-heading">
            <h1>{section}</h1>
            <button onClick={refresh}>
              <RefreshCw />
              Refresh
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
          {overview && (
            <div className="dd-summary">
              <div>
                <IndianRupee />
                Total donated<strong>{money(total)}</strong>
              </div>
              <div>
                <CircleCheck />
                Successful payments<strong>{paid.length}</strong>
              </div>
              <div>
                <CalendarDays />
                Active memberships<strong>{active.length}</strong>
              </div>
            </div>
          )}
          {(overview || section === "Donation History") && (
            <div className="dd-card">
              <div className="dd-row">
                <h2>{overview ? "Recent donations" : "All transactions"}</h2>
                {overview ? (
                  <button onClick={() => select("Donation History")}>
                    View all <ArrowRight />
                  </button>
                ) : (
                  <span>{payments.length} records</span>
                )}
              </div>
              {!payments.length ? (
                <p className="dd-empty">Your verified donations will appear here.</p>
              ) : (
                <div className="dd-table">
                  <table>
                    <thead>
                      <tr>
                        {[
                          "Date",
                          "Transaction ID",
                          "Type",
                          "Amount",
                          "Status",
                          ...(!overview ? ["Receipt"] : []),
                        ].map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {rows.map((p) => (
                        <tr key={p.reference}>
                          <td data-label="Date">{date(p.paidAt)}</td>
                          <td data-label="Transaction ID">{p.reference}</td>
                          <td data-label="Type">{p.monthly ? "Monthly" : "One-time"}</td>
                          <td data-label="Amount">
                            <strong>{money(p.amount)}</strong>
                          </td>
                          <td data-label="Status">
                            <span className="dd-status" data-ok={p.status === "captured"}>
                              {p.status === "captured" ? "Paid" : p.status}
                            </span>
                          </td>
                          {!overview && <td data-label="Receipt">{p.receipt || "Pending"}</td>}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
              {!overview && payments.length > 10 && (
                <div className="dd-row">
                  <button disabled={!page} onClick={() => setPage(page - 1)}>
                    Previous
                  </button>
                  Page {page + 1} of {Math.ceil(payments.length / 10)}
                  <button
                    disabled={(page + 1) * 10 >= payments.length}
                    onClick={() => setPage(page + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </div>
          )}
          {section === "Memberships" && (
            <div className="dd-card">
              <div className="dd-row">
                <h2>Monthly memberships</h2>
              </div>
              {!subscriptions.length && (
                <p className="dd-empty">You have no monthly memberships yet.</p>
              )}
              {subscriptions.map((s) => (
                <div className="dd-row" key={s.reference}>
                  <div>
                    <strong>{money(s.amount)} per month</strong>
                    <p>{s.reference}</p>
                    {s.nextDate && s.status === "active" && <p>Next payment: {date(s.nextDate)}</p>}
                  </div>
                  <span className="dd-status" data-ok={s.status === "active"}>
                    {s.status}
                  </span>
                </div>
              ))}
            </div>
          )}
          {section === "My Profile" && (
            <div className="dd-card">
              <div className="dd-row">
                Full name<strong>{account.name || "Set during your first donation"}</strong>
              </div>
              <div className="dd-row">
                Email address<strong>{account.email}</strong>
              </div>
            </div>
          )}
        </div>
      </div>
      <Dialog.Root open={open} onOpenChange={setOpen} modal={false}>
        {open && (
          <Dialog.Portal>
            <div className="donor-shade" aria-hidden="true" />
            <Dialog.Content
              className="donor-window"
              aria-describedby={undefined}
              onInteractOutside={(e) => e.preventDefault()}
            >
              <Dialog.Title>Donate Now</Dialog.Title>
              <Dialog.Close
                className="absolute right-5 top-5"
                aria-label="View dashboard"
                onClick={refresh}
              >
                <X />
              </Dialog.Close>
              <DonationCheckout
                key={account.email}
                account={account}
                onPaid={refresh}
                bankTransfer={bankTransfer}
              />
              <Dialog.Close
                className="mt-5 underline"
                onClick={() => {
                  select("Donation History");
                  refresh();
                }}
              >
                View donation history
              </Dialog.Close>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
    </section>
  );
}
