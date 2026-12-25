import { useEffect, useState } from "react";
import Alert from "../ui/Alert";
import Avatar from "../ui/Avatar";
import Button from "../ui/Button";
import { removeAvatar, uploadAvatar } from "../../api/profile";
import { useAuth } from "../../context/useAuth";

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_SIZE = 2 * 1024 * 1024;

export default function AvatarUploader() {
  const { user, setUser } = useAuth();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function handleChoose(event) {
    const chosen = event.target.files?.[0];
    setError("");
    setNotice("");
    if (!chosen) {
      setFile(null);
      setPreview("");
      return;
    }
    if (!ACCEPTED_TYPES.includes(chosen.type)) {
      setFile(null);
      setPreview("");
      setError("Choose a JPG, PNG or WebP image.");
      event.target.value = "";
      return;
    }
    if (chosen.size > MAX_SIZE) {
      setFile(null);
      setPreview("");
      setError("The image must be 2 MB or smaller.");
      event.target.value = "";
      return;
    }
    setFile(chosen);
    setPreview(URL.createObjectURL(chosen));
  }

  async function handleUpload() {
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("avatar", file);
      const data = await uploadAvatar(formData);
      setUser(data.user);
      setFile(null);
      setPreview("");
      setNotice("Profile picture updated.");
    } catch (uploadError) {
      setError(uploadError.message);
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const data = await removeAvatar();
      setUser(data.user);
      setNotice("Profile picture removed.");
    } catch (removeError) {
      setError(removeError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-4">
      <Alert type="success">{notice}</Alert>
      <Alert>{error}</Alert>
      <div className="flex flex-col items-center gap-4 sm:flex-row">
        {preview ? (
          <img
            src={preview}
            alt="Preview of your selected picture"
            className="h-28 w-28 shrink-0 rounded-full border border-slate-700 object-cover"
          />
        ) : (
          <Avatar user={user} size="lg" />
        )}
        <label className="flex w-full flex-col gap-2 text-sm text-slate-300">
          <span>Choose a new picture</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleChoose}
            aria-label="Choose a profile picture"
            className="w-full rounded-lg border border-slate-700 bg-slate-950 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-brand-100 file:px-3 file:py-2 file:font-semibold file:text-slate-100"
          />
        </label>
      </div>
      <p className="text-xs text-slate-400">JPG, PNG or WebP, up to 2 MB.</p>
      <div className="flex flex-col gap-3 sm:flex-row">
        <Button onClick={handleUpload} disabled={!file || busy}>
          {busy ? "Saving..." : "Save picture"}
        </Button>
        {user?.role === "admin" && user.avatar_path && (
          <Button variant="outline" onClick={handleRemove} disabled={busy}>
            Remove picture
          </Button>
        )}
      </div>
    </div>
  );
}
