const variants = {
  primary: "bg-brand-700 text-white hover:bg-brand-800 shadow-xs",
  mint: "bg-brand-100 text-brand-800 hover:bg-brand-200",
  outline: "border border-brand-700 text-brand-700 hover:bg-brand-50",
  ghost: "text-slate-300 hover:bg-slate-800",
  light: "bg-slate-900 text-brand-700 hover:bg-brand-50 shadow-xs",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  return (
    <Component
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700 disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
