import { useState, type FormEvent } from "react";
import { adminApi, AdminApiError, type Activity, type ActivityRecord } from "@/lib/admin-api";
import { ImageUploadField } from "./image-upload-field";

export function ActivityEditor({
  records,
  onRecords,
  onSessionExpired,
}: {
  records: ActivityRecord[];
  onRecords: (rows: ActivityRecord[]) => void;
  onSessionExpired: () => void;
}) {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [selected, setSelected] = useState<number>();
  const [draft, setDraft] = useState<Activity>();

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selected || !draft) return;
    const action =
      ((event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value ===
      "publish"
        ? "publish"
        : "draft";
    setBusy(true);
    setMessage("");
    try {
      await adminApi("admin/activities/" + selected, "PUT", { action, content: draft });
      onRecords(records.map((row) => (row.id === selected ? { ...row, content: draft } : row)));
      setMessage(action === "publish" ? "Activity published." : "Draft saved.");
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) onSessionExpired();
      else setMessage((error as Error).message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-panel admin-editor">
      <h2>Activities CMS</h2>
      <p className="my-3">
        {records.length ? "Choose an activity to edit." : "No activities are available."}
      </p>
      <div className="flex flex-wrap gap-2">
        {records.map((record) => (
          <button
            type="button"
            key={record.id}
            disabled={busy}
            aria-pressed={record.id === selected}
            onClick={() => {
              setSelected(record.id);
              setDraft(record.content);
              setMessage("");
            }}
          >
            {record.content.title}
          </button>
        ))}
      </div>
      {draft && (
        <form onSubmit={save}>
          <label>
            Title
            <input
              required
              maxLength={180}
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
            />
          </label>
          <label>
            Description
            <textarea
              required
              maxLength={5000}
              rows={5}
              value={draft.description}
              onChange={(event) => setDraft({ ...draft, description: event.target.value })}
            />
          </label>
          <ImageUploadField
            key={selected}
            label="Activity image"
            value={draft.image}
            disabled={busy}
            onChange={(image) => setDraft((current) => current && { ...current, image })}
            onBusy={setBusy}
            onSessionExpired={onSessionExpired}
          />
          <label>
            Image description
            <input
              required
              maxLength={200}
              value={draft.alt}
              onChange={(event) => setDraft({ ...draft, alt: event.target.value })}
            />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" value="draft" disabled={busy}>
              Save Draft
            </button>
            <button type="submit" value="publish" disabled={busy}>
              Publish
            </button>
          </div>
        </form>
      )}
      <p role="status" className="mt-3">
        {message}
      </p>
    </section>
  );
}
