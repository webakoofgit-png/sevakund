import { useEffect, useState, type FormEvent } from "react";
import { adminApi, AdminApiError } from "@/lib/admin-api";
import { ImageUploadField } from "./image-upload-field";
import {
  cmsLinks,
  cmsSections,
  newHeroBanner,
  type CmsSection,
  type ContentFields,
} from "@/lib/site-cms";

type Row = { key: string; fields: ContentFields; hasDraft: number };
const labels: Record<string, string> = {
  alt: "Image description",
  desktopImage: "Desktop image",
  image: "Image",
  link: "Button destination",
  navLabel: "Page heading",
  action: "Button label",
};

export function WebsiteContentEditor({
  section,
  onSessionExpired,
}: {
  section: CmsSection;
  onSessionExpired: () => void;
}) {
  const endpoint = "admin/website-content?" + new URLSearchParams({ section });
  const isHero = section === "Hero Banners";
  const [rows, setRows] = useState<Row[]>();
  const [selected, setSelected] = useState("");
  const [fields, setFields] = useState<ContentFields>();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    let active = true;
    void adminApi<Row[]>(endpoint)
      .then((data) => {
        if (active) {
          setRows(data);
          setSelected(data[0]?.key ?? "");
          setFields(data[0]?.fields);
        }
      })
      .catch((error: unknown) => {
        if (!active) return;
        if (error instanceof AdminApiError && error.status === 401) onSessionExpired();
        else setMessage(error instanceof Error ? error.message : "Content could not be loaded.");
      });
    return () => {
      active = false;
    };
  }, [endpoint, onSessionExpired]);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!fields || busy || (!selected && !isHero)) return;
    if (isHero && !fields["image"]) {
      setMessage("Choose a banner image before saving.");
      return;
    }
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const action = submitter?.value === "publish" ? "publish" : "draft";
    const values = isHero ? { ...fields, alt: fields["alt"] || fields["title"] } : fields;
    setBusy(true);
    setMessage("");
    try {
      const saved = selected
        ? await adminApi(endpoint, "PUT", { key: selected, fields: values, action }).then(
            () => selected,
          )
        : (await adminApi<{ key: string }>(endpoint, "POST", { fields: values, action })).key;
      const data = await adminApi<Row[]>(endpoint);
      setRows(data);
      setSelected(saved);
      setFields(data.find((row) => row.key === saved)?.fields);
      setMessage(
        action === "publish"
          ? "Published. Reload the public page to see this update."
          : "Draft saved.",
      );
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) onSessionExpired();
      else setMessage(error instanceof Error ? error.message : "Content could not be saved.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteBanner(row: Row) {
    const title = row.fields["title"] || "Untitled banner";
    if (busy || !window.confirm(`Delete “${title}” from the homepage?`)) return;
    setBusy(true);
    setMessage("");
    try {
      await adminApi(endpoint, "DELETE", { key: row.key });
      const remaining = rows?.filter((item) => item.key !== row.key) ?? [];
      setRows(remaining);
      if (selected === row.key) {
        setSelected(remaining[0]?.key ?? "");
        setFields(remaining[0]?.fields);
      }
      setMessage(`“${title}” deleted from the homepage.`);
    } catch (error) {
      if (error instanceof AdminApiError && error.status === 401) onSessionExpired();
      else setMessage(error instanceof Error ? error.message : "Banner could not be deleted.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="admin-panel admin-editor">
      <h2>Website content</h2>
      {isHero && rows && (
        <button
          type="button"
          disabled={busy || (fields !== undefined && !selected)}
          onClick={() => {
            setSelected("");
            setFields({ ...newHeroBanner });
            setMessage("");
          }}
        >
          Add Banner
        </button>
      )}
      {!rows && !message && <p role="status">Loading content…</p>}
      {rows && !rows.length && <p>No content records are available.</p>}
      {rows && (rows.length > 1 || (isHero && rows.length > 0)) && (
        <div className={isHero ? "admin-banner-list my-4" : "my-4 flex flex-wrap gap-2"}>
          {rows.map((row) => (
            <div key={row.key} className={isHero ? "admin-banner-row" : undefined}>
              <button
                type="button"
                disabled={busy}
                aria-pressed={selected === row.key}
                onClick={() => {
                  setSelected(row.key);
                  setFields(row.fields);
                  setMessage("");
                }}
              >
                {isHero
                  ? row.fields["title"]
                  : (cmsSections[section].find((entry) => entry.key === row.key)?.label ?? row.key)}
                {row.hasDraft ? " (draft)" : ""}
              </button>
              {isHero && (
                <button
                  type="button"
                  className="admin-delete-banner"
                  disabled={busy}
                  aria-label={`Delete ${row.fields["title"] || "untitled banner"}`}
                  onClick={() => void deleteBanner(row)}
                >
                  Delete
                </button>
              )}
            </div>
          ))}
        </div>
      )}
      {fields && (
        <form onSubmit={save}>
          {isHero && !selected && <h3 className="font-bold">New banner</h3>}
          {Object.entries(fields).map(([key, value]) => {
            if (isHero && key === "alt") return null;
            const change = (text: string) =>
              setFields((current) => current && { ...current, [key]: text });
            if (key === "image" || key === "desktopImage")
              return (
                <ImageUploadField
                  key={selected + key}
                  label={key === "desktopImage" ? "Desktop image" : "Image"}
                  value={value}
                  disabled={busy}
                  onChange={change}
                  onBusy={setBusy}
                  onSessionExpired={onSessionExpired}
                />
              );
            return (
              <label key={key}>
                {labels[key] ?? key.charAt(0).toUpperCase() + key.slice(1)}
                {key === "link" ? (
                  <select value={value} onChange={(event) => change(event.target.value)}>
                    {cmsLinks.map((link) => (
                      <option key={link}>{link}</option>
                    ))}
                  </select>
                ) : ["description", "summary", "quote", "registration"].includes(key) ? (
                  <textarea
                    value={value}
                    required
                    maxLength={5000}
                    rows={4}
                    onChange={(event) => change(event.target.value)}
                  />
                ) : (
                  <input
                    value={value}
                    required
                    maxLength={5000}
                    onChange={(event) => change(event.target.value)}
                  />
                )}
              </label>
            );
          })}
          <div className="flex flex-wrap gap-2">
            <button type="submit" value="draft" disabled={busy}>
              Save Draft
            </button>
            <button type="submit" value="publish" disabled={busy}>
              Publish
            </button>
            {isHero && !selected && (
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  setSelected(rows?.[0]?.key ?? "");
                  setFields(rows?.[0]?.fields);
                  setMessage("");
                }}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      )}
      <p className="mt-3" role="status">
        {message}
      </p>
    </section>
  );
}
