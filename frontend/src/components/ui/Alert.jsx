const styles = {
  error: "border-red-900 bg-red-950 text-red-200",
  success: "border-emerald-900 bg-emerald-950 text-emerald-200",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;
  return (
    <div
      role="alert"
      aria-live="polite"
      className={`rounded-lg border px-4 py-3 text-sm font-medium ${styles[type]}`}
    >
      {children}
    </div>
  );
}
