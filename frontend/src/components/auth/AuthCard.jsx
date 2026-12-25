export default function AuthCard({ title, subtitle, children, footer }) {
  return (
    <div
      className="flex min-h-[calc(100vh-4rem)] items-start justify-center bg-slate-950 px-4 py-8 sm:items-center sm:py-12"
    >
      <div
        className="w-full max-w-md rounded-2xl bg-slate-900 p-6 shadow-sm ring-1 ring-slate-800 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-slate-100">{title}</h1>
        <p className="mt-1 text-slate-300">{subtitle}</p>
        <div className="mt-6">{children}</div>
        {footer && (
          <p className="mt-6 text-center text-sm text-slate-300">{footer}</p>
        )}
      </div>
    </div>
  );
}
