import Card from "../ui/Card";

function formatCreatedAt(createdAt) {
  if (!createdAt) return "N/A";
  const date = new Date(createdAt);
  if (Number.isNaN(date.getTime())) return "N/A";
  return date.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "medium",
  });
}

export default function AccountOverviewCard({
  user,
  totalCartCount,
  wishlistCount,
  compareCount,
  ordersCount,
}) {
  return (
    <>
      <div className="rounded-3xl bg-linear-to-r from-navy-900 via-brand-900 to-brand-600 p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand-200 uppercase">
              ElectroCart {user?.role === "admin" ? "Admin" : "Customer"}{" "}
              Dashboard
            </p>
            <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
              Welcome, {user?.name}
            </h1>
            <p className="mt-2 text-sm text-brand-100 sm:text-base">
              {user?.email} &bull; Role:{" "}
              <span className="font-semibold capitalize">{user?.role}</span>{" "}
              &bull; {user?.accepted_terms ? "Terms Accepted" : "Terms Pending"}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
              Cart: {totalCartCount}
            </span>
            <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
              Wishlist: {wishlistCount}
            </span>
            <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
              Compare: {compareCount}
            </span>
            <span className="rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur">
              Orders: {ordersCount}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            User Name
          </p>
          <p className="mt-1 text-xl font-bold text-navy-900">
            {user?.name || "N/A"}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Account Role
          </p>
          <p className="mt-1 text-xl font-bold text-brand-700 capitalize">
            {user?.role || "N/A"}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Account Created
          </p>
          <p className="mt-1 text-base font-bold text-navy-900 sm:text-lg">
            {formatCreatedAt(user?.created_at)}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
            Account Status
          </p>
          <p className="mt-1 text-xl font-bold text-emerald-600">
            Active &bull; Verified
          </p>
        </Card>
      </div>
    </>
  );
}
