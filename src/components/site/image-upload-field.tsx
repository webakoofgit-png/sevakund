import { Upload } from "lucide-react";
import { useState, type ChangeEvent } from "react";

const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
const limit = 5 * 1024 * 1024;

export function ImageUploadField({
  label,
  value,
  disabled,
  onChange,
  onBusy,
  onSessionExpired,
}: {
  label: string;
  value: string;
  disabled: boolean;
  onChange: (url: string) => void;
  onBusy: (busy: boolean) => void;
  onSessionExpired: () => void;
}) {
  const [message, setMessage] = useState("");
  const [uploading, setUploading] = useState(false);

  async function upload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    if (!allowedTypes.includes(file.type) || file.size > limit) {
      setMessage("Choose a JPEG, PNG or WebP image up to 5 MB.");
      return;
    }
    setUploading(true);
    onBusy(true);
    setMessage("");
    try {
      const response = await fetch("/sevakund-api/admin/media", {
        method: "POST",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (response.status === 401) {
        onSessionExpired();
        return;
      }
      const result = await response.json().catch(() => null);
      if (!response.ok || typeof result?.url !== "string")
        throw new Error(result?.error ?? "Upload failed. Try again.");
      onChange(result.url);
      setMessage("Image uploaded. Save Draft or Publish to keep this selection.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setUploading(false);
      onBusy(false);
    }
  }

  return (
    <div className="admin-image-upload">
      <label>
        <span>{label}</span>
        {value && <img src={value} alt={label + " preview"} />}
        <span className="admin-upload-label">
          <Upload size={16} aria-hidden="true" /> {uploading ? "Uploading…" : "Choose image"}
        </span>
        <input
          className="sr-only"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          disabled={disabled}
          onChange={(event) => void upload(event)}
        />
      </label>
      <small>JPEG, PNG or WebP · Up to 5 MB</small>
      {message && <p role="status">{message}</p>}
    </div>
  );
}
