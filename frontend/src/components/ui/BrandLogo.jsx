export default function BrandLogo({ showSubtitle = true }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-900 text-white shadow-xs">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M4.5 6.5h2.7l2 9.4a1.3 1.3 0 0 0 1.28 1.03h8.9a1.3 1.3 0 0 0 1.26-.98l1.74-6.45H9.1"
            stroke="#FFFFFF"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.8 6.2 13.4 10.4h2.2l-1 3.6 3.2-4.6h-2.2l1.2-3.2z"
            fill="#60A5FA"
          />
          <circle cx="11.5" cy="21" r="1.6" fill="#FFFFFF" />
          <circle cx="19" cy="21" r="1.6" fill="#FFFFFF" />
        </svg>
      </span>

      <div className="leading-tight">
        <div className="text-xl font-extrabold tracking-tight">
          <span className="text-navy-900">Electro</span>
          <span className="text-brand-600">Cart</span>
        </div>
        {showSubtitle && (
          <p className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            E-Commerce Platform
          </p>
        )}
      </div>
    </div>
  );
}
