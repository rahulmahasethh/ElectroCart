const variants = {
  primary: "bg-brand-600 text-white shadow-sm hover:bg-brand-700",
  outline: "border border-brand-600 text-brand-700 hover:bg-brand-50",
  ghost: "text-slate-700 hover:bg-slate-100",
  light: "bg-white text-brand-700 shadow-sm hover:bg-brand-50",
  danger: "bg-red-600 text-white shadow-sm hover:bg-red-700",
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
      className={`inline-flex min-h-11 cursor-pointer items-center justify-center rounded-xl px-5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 sm:text-base ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
