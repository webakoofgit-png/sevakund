import { useEffect, useState, type FormEvent } from "react";
import { adminApi, AdminApiError } from "@/lib/admin-api";

export const donationViews = {
  "All Donations": "all",
  "One-Time Donations": "one-time",
  "Monthly Donations": "monthly",
  "Active Subscriptions": "active-subscriptions",
  "Upcoming Collections": "upcoming",
  "Failed Payments": "failed",
  "Cancelled Subscriptions": "cancelled-subscriptions",
  Transactions: "all",
  "Donation Receipts": "receipts",
  "All Donors": "donors",
  "Monthly Donors": "monthly-donors",
  "Donor History": "all",
  Reports: "all",
} as const;

type DonationView = keyof typeof donationViews;
type DonationRow = {
  reference: string;
  name: string;
  type: string;
  status: string | null;
  amountPaise: number | null;
  recordDate: string | null;
};
type Results = { records: DonationRow[]; hasMore: boolean };

const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" });
const amount = (value: number | null) => (value === null ? "—" : money.format(value / 100));

function exportRows(rows: DonationRow[], headings: string[]) {
  const cells = [
    headings,
    ...rows.map(({ reference, name, type, status, amountPaise, recordDate }) => [
      reference,
      name,
      type,
      status ?? "",
      amountPaise === null ? "" : (amountPaise / 100).toFixed(2),
      recordDate ?? "",
    ]),
  ];
  const csv = cells
    .map((row) =>
      row
        .map((cell) => {
          const safe = /^[\s]*[=+@-]|^\t|^\r/.test(cell) ? "'" + cell : cell;
          return '"' + safe.replace(/"/g, '""') + '"';
        })
        .join(","),
    )
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "sevakund-donation-records.csv";
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function AdminDonationRecords({
  section,
  onSessionExpired,
}: {
  section: DonationView;
  onSessionExpired: () => void;
}) {
  const [filters, setFilters] = useState({ q: "", from: "", to: "", page: 1 });
  const [result, setResult] = useState<Results>();
  const [error, setError] = useState("");
  const donorView = section === "All Donors" || section === "Monthly Donors";
  const headings = [
    "Reference",
    donorView ? "Donor name" : "Name",
    donorView ? "Email" : "Type",
    "Status",
    "Amount (INR)",
    section === "Upcoming Collections" ? "Scheduled date" : "Date",
  ];

  useEffect(() => {
    let mounted = true;
    setResult(undefined);
    setError("");
    const query = new URLSearchParams({ ...filters, page: String(filters.page) });
    void adminApi<Results>("admin/donations/" + donationViews[section] + "?" + query)
      .then((data) => {
        if (mounted) setResult(data);
      })
      .catch((failure: unknown) => {
        if (!mounted) return;
        if (failure instanceof AdminApiError && failure.status === 401) onSessionExpired();
        else setError(failure instanceof Error ? failure.message : "Records are unavailable.");
      });
    return () => {
      mounted = false;
    };
  }, [filters, section, onSessionExpired]);

  function apply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    setFilters({
      q: String(data.get("q")),
      from: String(data.get("from")),
      to: String(data.get("to")),
      page: 1,
    });
  }
  return (
    <section className="admin-panel" aria-labelledby="donation-records-title">
      <h2 id="donation-records-title">MySQL records</h2>
      <p>Online payment records appear here after verified gateway transactions are imported.</p>
      <form className="admin-filters" onSubmit={apply}>
        <label>
          Search <input name="q" type="search" placeholder="Name or reference" maxLength={100} />
        </label>
        <label>
          From <input name="from" type="date" />
        </label>
        <label>
          To <input name="to" type="date" />
        </label>
        <button type="submit">Apply filters</button>
      </form>
      {error ? (
        <p role="alert">{error}</p>
      ) : !result ? (
        <p role="status">Loading records…</p>
      ) : (
        <>
          {result.records.length ? (
            <div className="admin-table-scroll">
              <table>
                <thead>
                  <tr>
                    {headings.map((heading) => (
                      <th key={heading} scope="col">
                        {heading}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {result.records.map((row) => (
                    <tr key={row.reference}>
                      <td>{row.reference}</td>
                      <td>{row.name}</td>
                      <td>{row.type}</td>
                      <td>{row.status ?? "—"}</td>
                      <td>{amount(row.amountPaise)}</td>
                      <td>{row.recordDate ?? "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="admin-empty">No records match this view.</p>
          )}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={filters.page === 1}
              onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
            >
              Previous
            </button>
            <span>Page {filters.page}</span>
            <button
              type="button"
              disabled={!result.hasMore}
              onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
            >
              Next
            </button>
            <button
              type="button"
              disabled={!result.records.length}
              onClick={() => exportRows(result.records, headings)}
            >
              Export this page
            </button>
          </div>
        </>
      )}
    </section>
  );
}
