import { useEffect, useState } from "react";
import { adminApi, AdminApiError } from "@/lib/admin-api";

const statuses = {
  new: "New",
  in_progress: "In progress",
  follow_up: "Follow-up required",
  resolved: "Resolved",
  closed: "Closed",
  spam: "Spam",
};
type Status = keyof typeof statuses;
type Inquiry = {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: Status;
  createdAt: string;
};
type InquiryPage = { records: Inquiry[]; hasMore: boolean };

export function AdminInquiries({ onSessionExpired }: { onSessionExpired: () => void }) {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState<InquiryPage>();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState<number>();
  useEffect(() => {
    let active = true;
    setResult(undefined);
    setError("");
    void adminApi<InquiryPage>("admin/inquiries?page=" + page)
      .then((data) => {
        if (active) setResult(data);
      })
      .catch((failure: unknown) => {
        if (!active) return;
        if (failure instanceof AdminApiError && failure.status === 401) onSessionExpired();
        else setError(failure instanceof Error ? failure.message : "Inquiries are unavailable.");
      });
    return () => {
      active = false;
    };
  }, [page, onSessionExpired]);

  async function update(id: number, status: Status) {
    setSaving(id);
    setError("");
    try {
      await adminApi("admin/inquiries/" + id, "PUT", { status });
      setResult(
        (current) =>
          current && {
            ...current,
            records: current.records.map((row) => (row.id === id ? { ...row, status } : row)),
          },
      );
    } catch (failure) {
      if (failure instanceof AdminApiError && failure.status === 401) onSessionExpired();
      else setError(failure instanceof Error ? failure.message : "Status could not be saved.");
    } finally {
      setSaving(undefined);
    }
  }

  return (
    <section className="admin-panel">
      <h2>Contact form submissions</h2>
      {error && <p role="alert">{error}</p>}
      {!result ? (
        !error && <p role="status">Loading inquiries…</p>
      ) : (
        <>
          {result.records.length ? (
            result.records.map((row) => (
              <details className="admin-panel" key={row.id}>
                <summary>
                  {row.subject} · {row.name} · {statuses[row.status]}
                </summary>
                <p>
                  {row.email}
                  {row.phone ? " · " + row.phone : ""}
                </p>
                <p>
                  <time dateTime={row.createdAt}>
                    {new Date(row.createdAt).toLocaleDateString("en-IN")}
                  </time>
                </p>
                <p className="whitespace-pre-wrap break-words">{row.message}</p>
                <label>
                  Status{" "}
                  <select
                    value={row.status}
                    disabled={saving !== undefined}
                    onChange={(event) => void update(row.id, event.target.value as Status)}
                  >
                    {Object.entries(statuses).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </details>
            ))
          ) : (
            <p className="admin-empty">No contact inquiries have been received.</p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={page === 1 || saving !== undefined}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </button>
            <span>Page {page}</span>
            <button
              type="button"
              disabled={!result.hasMore || saving !== undefined}
              onClick={() => setPage(page + 1)}
            >
              Next
            </button>
          </div>
        </>
      )}
    </section>
  );
}
