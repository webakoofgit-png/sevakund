import { Link } from "@tanstack/react-router";
import { ArrowUpRight, BarChart3, CalendarDays, CreditCard, Users, Wallet } from "lucide-react";

const metrics = [
  { label: "Total collected", icon: Wallet },
  { label: "People who paid", icon: Users },
  { label: "Successful payments", icon: CreditCard },
  { label: "Failed payments", icon: CreditCard },
  { label: "Collected today", icon: CalendarDays },
  { label: "Collected this month", icon: CalendarDays },
  { label: "Collected this year", icon: CalendarDays },
  { label: "One-time donations collected", icon: Wallet },
  { label: "Recurring donations collected", icon: Wallet },
  { label: "Expected monthly collections", icon: CalendarDays },
  { label: "Active monthly subscriptions", icon: Users },
  { label: "Cancelled subscriptions", icon: Users },
];

const charts = [
  "Monthly donation collections",
  "Payment success and failure",
  "One-time vs. recurring donations",
  "Donation growth",
  "Monthly donor growth",
  "Active vs. cancelled subscriptions",
];

export function AdminOverview({ activityCount }: { activityCount: number }) {
  return (
    <>
      <section className="admin-overview" aria-labelledby="payment-overview">
        <div className="admin-overview-heading">
          <div>
            <h2 id="payment-overview">Donations overview</h2>
            <p id="payment-data-status">
              Connect a payment provider and sync verified transactions to see payment statistics.
            </p>
          </div>
          <span className="admin-badge">Payment data unavailable</span>
        </div>
        <dl className="admin-stats" aria-describedby="payment-data-status">
          {metrics.map(({ label, icon: Icon }) => (
            <div key={label}>
              <dt>
                <Icon size={17} aria-hidden="true" /> {label}
              </dt>
              <dd aria-label="Unavailable">—</dd>
            </div>
          ))}
        </dl>
        <div className="admin-chart-grid">
          {charts.map((title) => (
            <section className="admin-panel admin-chart" key={title}>
              <h3>{title}</h3>
              <div className="admin-chart-empty">
                <BarChart3 size={24} aria-hidden="true" />
                <p>Chart data will appear after payment sync.</p>
              </div>
            </section>
          ))}
        </div>
      </section>
      <section className="admin-panel admin-overview-activities">
        <h2>Website content</h2>
        <p>
          <strong>{activityCount}</strong> activities in MySQL
        </p>
        <Link to="/admin" search={{ section: "Activities" }}>
          Manage activities <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
