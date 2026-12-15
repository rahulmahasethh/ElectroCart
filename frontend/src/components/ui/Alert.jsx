const styles = {
  error: "border-red-200 bg-red-50 text-red-700",
  success: "border-brand-200 bg-brand-50 text-brand-900",
  info: "border-slate-200 bg-slate-50 text-slate-700",
};

export default function Alert({ type = "error", children }) {
  if (!children) return null;

  return (
    <div
      role="alert"
      className={`rounded-xl border px-4 py-3 text-sm font-medium ${styles[type]}`}
    >
      {children}
    </div>
  );
}
