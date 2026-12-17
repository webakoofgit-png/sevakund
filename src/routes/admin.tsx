import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, LayoutDashboard, Menu } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { ActivityEditor } from "@/components/site/activity-editor";
import { AdminDonationRecords, donationViews } from "@/components/site/admin-donation-records";
import { AdminInquiries } from "@/components/site/admin-inquiries";
import { WebsiteContentEditor } from "@/components/site/website-content-editor";
import { cmsSections, type CmsSection } from "@/lib/site-cms";
import { AdminOverview } from "@/components/site/admin-overview";
import { BrandMark } from "@/components/site/brand-mark";
import { adminApi, AdminApiError, type ActivityRecord } from "@/lib/admin-api";
import "./-admin.css";

const adminGroups = [
  { label: "Overview", sections: ["Dashboard"] },
  {
    label: "Donation Management",
    sections: [
      "All Donations",
      "One-Time Donations",
      "Monthly Donations",
      "Active Subscriptions",
      "Upcoming Collections",
      "Failed Payments",
      "Cancelled Subscriptions",
      "Transactions",
      "Donation Receipts",
    ],
  },
  { label: "Donor Management", sections: ["All Donors", "Monthly Donors", "Donor History"] },
  {
    label: "Communication",
    sections: ["All Inquiries", "Contact Inquiries", "Donation Inquiries"],
  },
  {
    label: "Website Management",
    sections: [
      "Homepage",
      "Hero Banners",
      "About Us",
      "Vision and Mission",
      "Founder",
      "Focus Areas",
      "Activities",
      "Impact Statistics",
      "Gallery",
      "Testimonials",
      "News & Updates",
      "Donation Information",
      "Contact Information",
      "Footer",
      "Social Media Links",
      "SEO Settings",
    ],
  },
  {
    label: "Administration",
    sections: [
      "Reports",
      "Media Library",
      "Notifications",
      "Admin Users",
      "Audit Logs",
      "Settings",
    ],
  },
];

export const Route = createFileRoute("/admin")({
  validateSearch: (search) => {
    const section = search["section"];
    return {
      section:
        typeof section === "string" &&
        adminGroups.some(({ sections }) => sections.includes(section))
          ? section
          : "Dashboard",
    };
  },
  head: () => ({
    meta: [
      { title: "Admin Panel | Sevakund Trust" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const [records, setRecords] = useState<ActivityRecord[]>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let mounted = true;
    void adminApi<ActivityRecord[]>("admin/activities")
      .then((rows) => {
        if (mounted) setRecords(rows);
      })
      .catch((error: unknown) => {
        if (mounted && (!(error instanceof AdminApiError) || error.status !== 401)) {
          setMessage("The admin service is unavailable. Try again shortly.");
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setBusy(true);
    setMessage("");
    try {
      await adminApi("login", "POST", { email: form.get("email"), password: form.get("password") });
      setRecords(await adminApi<ActivityRecord[]>("admin/activities"));
    } catch (error) {
      setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  function signedOut() {
    setRecords(undefined);
    setMessage("Sign in to continue.");
  }

  if (!records) {
    return (
      <main className="admin-sign-in">
        <section className="admin-panel admin-editor admin-sign-in-card">
          <BrandMark className="admin-mark" />
          <h1>Admin sign-in</h1>
          <p>Sevakund Trust</p>
          <form onSubmit={signIn}>
            <label>
              Owner email
              <input
                type="email"
                name="email"
                defaultValue="sevakund01@gmail.com"
                autoComplete="username"
                required
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                maxLength={200}
                required
              />
            </label>
            <button type="submit" disabled={busy}>
              {busy ? "Signing in…" : "Sign in"}
            </button>
          </form>
          <p role="status">{message}</p>
          <Link to="/">
            <ArrowLeft size={16} aria-hidden="true" /> Back to website
          </Link>
        </section>
      </main>
    );
  }

  return <AdminWorkspace records={records} onRecords={setRecords} onSignOut={signedOut} />;
}

function AdminWorkspace({
  records,
  onRecords,
  onSignOut,
}: {
  records: ActivityRecord[];
  onRecords: (rows: ActivityRecord[]) => void;
  onSignOut: () => void;
}) {
  const { section } = Route.useSearch();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [signingOut, setSigningOut] = useState(false);

  async function signOut() {
    setSigningOut(true);
    setMessage("");
    try {
      await adminApi("logout", "POST", {});
      onSignOut();
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) onSignOut();
      else setMessage("Sign-out failed. Try again.");
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="admin-page" data-collapsed={collapsed} data-navigation-open={mobileOpen}>
      <aside className="admin-sidebar" id="admin-navigation">
        <Link
          to="/admin"
          search={{ section: "Dashboard" }}
          className="admin-brand"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark className="admin-mark" /> Sevakund Trust
        </Link>
        <nav aria-label="Admin navigation">
          {adminGroups.map(({ label, sections }) => (
            <div key={label} className="admin-nav-group">
              <p>{label}</p>
              {sections.map((item) => (
                <Link
                  key={item}
                  to="/admin"
                  search={{ section: item }}
                  onClick={() => setMobileOpen(false)}
                  aria-current={section === item ? "page" : undefined}
                >
                  {item}
                </Link>
              ))}
            </div>
          ))}
        </nav>
      </aside>
      <div className="admin-workspace">
        <header className="admin-header">
          <button
            type="button"
            aria-label="Toggle sidebar"
            aria-controls="admin-navigation"
            onClick={() => {
              if (window.matchMedia("(max-width: 760px)").matches) setMobileOpen((value) => !value);
              else setCollapsed((value) => !value);
            }}
          >
            <Menu size={20} />
          </button>
          <div className="admin-header-tools">
            <Link to="/">
              View website <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button type="button" onClick={() => void signOut()} disabled={signingOut}>
              Sign out
            </button>
          </div>
        </header>
        <main className="admin-main">
          <div className="admin-breadcrumb">
            <LayoutDashboard size={16} aria-hidden="true" /> Admin / {section}
          </div>
          <h1>{section}</h1>
          {message && <p role="status">{message}</p>}
          {section === "Activities" ? (
            <ActivityEditor records={records} onRecords={onRecords} onSessionExpired={onSignOut} />
          ) : section === "Dashboard" ? (
            <>
              <AdminDonationRecords section="All Donors" recent onSessionExpired={onSignOut} />
              <AdminOverview activityCount={records.length} />
            </>
          ) : Object.hasOwn(donationViews, section) ? (
            <AdminDonationRecords
              key={section}
              section={section as keyof typeof donationViews}
              onSessionExpired={onSignOut}
            />
          ) : section === "All Inquiries" || section === "Contact Inquiries" ? (
            <AdminInquiries onSessionExpired={onSignOut} />
          ) : Object.hasOwn(cmsSections, section) ? (
            <WebsiteContentEditor
              key={section}
              section={section as CmsSection}
              onSessionExpired={onSignOut}
            />
          ) : (
            <section className="admin-panel">
              <h2>Setup pending</h2>
              <p>
                Editing and records for {section} will be available once its backend is connected.
              </p>
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
