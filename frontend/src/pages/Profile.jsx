import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import AvatarUploader from "../components/profile/AvatarUploader";
import Alert from "../components/ui/Alert";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { updateProfile } from "../api/auth";
import { useAuth } from "../context/useAuth";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [height, setHeight] = useState(user?.height_cm || "");
  const [gender, setGender] = useState(user?.gender || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  async function saveDetails(event) {
    event.preventDefault();
    setBusy(true); setError(""); setNotice("");
    try {
      const data = await updateProfile({ height_cm: height || null, gender: gender || null });
      setUser(data.user);
      setNotice("Profile details saved.");
    } catch (saveError) { setError(saveError.message); }
    finally { setBusy(false); }
  }

  return (
    <Container className="py-8 sm:py-12">
      <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-500">
        Your account
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100">
        Profile
      </h1>
      <p className="mt-2 max-w-2xl text-slate-300">
        Keep your account details up to date and choose the picture shown with your health progress.
      </p>

      {!user?.avatar_path && user?.role === "user" && (
        <div className="mt-6">
          <Alert>Please add a profile picture to complete your account.</Alert>
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <h2 className="text-lg font-semibold text-slate-100">Profile picture</h2>
          <p className="mt-1 text-sm text-slate-300">
            Upload a clear image that helps you recognize your account.
          </p>
          <div className="mt-5">
            <AvatarUploader />
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-semibold text-slate-100">Account details</h2>
          <div className="mt-4 flex flex-col gap-3"><Alert type="success">{notice}</Alert><Alert>{error}</Alert></div>
          <form className="mt-4 grid gap-4" onSubmit={saveDetails}>
            <Input id="profile-height" label="Height (cm)" type="number" min="50" max="280" step="0.1" value={height} onChange={(event) => setHeight(event.target.value)} />
            <label className="flex flex-col gap-1.5 text-sm font-semibold text-slate-300">
              Gender (optional)
              <select value={gender} onChange={(event) => setGender(event.target.value)} className="min-h-11 rounded-lg border border-slate-700 bg-slate-950 px-3.5 text-base font-normal text-slate-100 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100">
                <option value="">Prefer not to say</option>
                <option value="female">Female</option>
                <option value="male">Male</option>
                <option value="other">Other</option>
              </select>
            </label>
            <Button type="submit" disabled={busy}>{busy ? "Saving..." : "Save account details"}</Button>
          </form>
          <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 text-sm">
            <dt className="text-slate-400">Name</dt>
            <dd className="text-right font-medium text-slate-100">{user?.full_name}</dd>
            <dt className="text-slate-400">Email</dt>
            <dd className="break-all text-right font-medium text-slate-100">{user?.email}</dd>
            <dt className="text-slate-400">Account type</dt>
            <dd className="text-right font-medium capitalize text-slate-100">{user?.role}</dd>
            <dt className="text-slate-400">Member since</dt>
            <dd className="text-right font-medium text-slate-100">
              {user?.created_at ? new Date(user.created_at).toLocaleDateString() : "—"}
            </dd>
          </dl>
        </Card>
      </div>
    </Container>
  );
}
