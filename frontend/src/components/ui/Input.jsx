export default function Input({
  label,
  labelRight,
  id,
  error,
  className = "",
  ...props
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="text-sm font-semibold text-slate-300">
          {label}
        </label>
        {labelRight}
      </div>
      <input
        id={id}
        aria-invalid={error ? "true" : "false"}
        aria-describedby={errorId}
        className={`min-h-11 w-full rounded-lg border bg-slate-900 px-3.5 text-base text-slate-100 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-700 focus:ring-2 focus:ring-brand-100 ${
          error ? "border-red-500" : "border-slate-700"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
