const styles = {
  success: "border-emerald-300 bg-emerald-50 text-emerald-900",
  error: "border-red-300 bg-red-50 text-red-900",
  info: "border-brand-200 bg-brand-50 text-navy-900",
};

export default function ToastContainer({ toasts, onDismiss }) {
  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col gap-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:inset-x-auto sm:top-4 sm:right-4 sm:bottom-auto sm:w-96 sm:p-0"
    >
      {toasts.map((toast) => (
        <div
          key={toast.id}
          role={toast.type === "error" ? "alert" : "status"}
          className={`pointer-events-auto flex animate-toast-in items-center justify-between gap-3 rounded-xl border p-4 text-sm font-medium shadow-lg motion-reduce:animate-none ${styles[toast.type] || styles.info}`}
        >
          <p>{toast.message}</p>
          <button
            type="button"
            onClick={() => onDismiss(toast.id)}
            className="min-h-9 shrink-0 cursor-pointer rounded-lg px-2.5 text-xs font-semibold underline hover:bg-black/5"
          >
            Close
          </button>
        </div>
      ))}
    </div>
  );
}
