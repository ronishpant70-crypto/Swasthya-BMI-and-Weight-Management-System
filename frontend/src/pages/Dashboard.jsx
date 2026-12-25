import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import { useAuth } from "../context/useAuth";

function formatCreatedAt(value) {
  if (!value) return "Not available";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  }).format(date);
}

export default function Dashboard() {
  const { user } = useAuth();
  const firstName = user?.full_name?.trim().split(/\s+/)[0] || "there";

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 py-10 sm:py-14">
      <Container>
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-700">
              Your space
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-100 sm:text-4xl">
              Welcome, {firstName}
            </h1>
            <p className="mt-2 text-slate-300">
              Your Swasthya account at a glance.
            </p>
          </div>
          <Link
            to="/#features"
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
          >
            Explore health tools
          </Link>
        </div>

        <section
          aria-labelledby="account-heading"
          className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-sm"
        >
          <div className="border-b border-slate-800 px-6 py-5 sm:px-8">
            <h2 id="account-heading" className="text-lg font-bold text-slate-100">
              Account overview
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Your profile details and membership information.
            </p>
          </div>

          <dl className="grid gap-px bg-slate-800 sm:grid-cols-2">
            <div className="bg-slate-900 px-6 py-6 sm:px-8">
              <dt className="text-sm font-medium text-slate-400">Full name</dt>
              <dd className="mt-2 text-lg font-semibold text-slate-100">
                {user?.full_name || "Not available"}
              </dd>
            </div>
            <div className="bg-slate-900 px-6 py-6 sm:px-8">
              <dt className="text-sm font-medium text-slate-400">Email address</dt>
              <dd className="mt-2 break-all text-lg font-semibold text-slate-100">
                {user?.email || "Not available"}
              </dd>
            </div>
            <div className="bg-slate-900 px-6 py-6 sm:px-8">
              <dt className="text-sm font-medium text-slate-400">Role</dt>
              <dd className="mt-2">
                <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold capitalize text-brand-800">
                  {user?.role || "user"}
                </span>
              </dd>
            </div>
            <div className="bg-slate-900 px-6 py-6 sm:px-8">
              <dt className="text-sm font-medium text-slate-400">Member since</dt>
              <dd className="mt-2 text-lg font-semibold text-slate-100">
                <time dateTime={user?.created_at || undefined}>
                  {formatCreatedAt(user?.created_at)}
                </time>
              </dd>
            </div>
          </dl>
        </section>
      </Container>
    </div>
  );
}
