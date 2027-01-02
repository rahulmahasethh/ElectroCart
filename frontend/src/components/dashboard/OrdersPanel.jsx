import Card from "../ui/Card";

const STAGES = ["Confirmed", "Shipped", "Delivered"];

export default function OrdersPanel({ orders }) {
  return (
    <Card>
      <h2 className="text-xl font-bold text-navy-900">
        Order Tracking &amp; History
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Follow every order across Confirmed, Shipped, and Delivered stages.
      </p>

      <div className="mt-6 space-y-5">
        {orders.map((order) => {
          const activeStageIndex = STAGES.indexOf(order.status);

          return (
            <div
              key={order.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
            >
              <div className="flex flex-col justify-between gap-2 border-b border-slate-200 pb-4 sm:flex-row sm:items-center">
                <div>
                  <span className="text-xs font-bold tracking-wider text-brand-700 uppercase">
                    Order #{order.id}
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-navy-900">
                    {order.summary}
                  </p>
                  <p className="text-xs text-slate-500">
                    Placed on {order.date} &bull; Payment: {order.paymentStatus}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700">
                    {order.status}
                  </span>
                  <p className="mt-1 text-lg font-extrabold text-navy-900">
                    ${order.total.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-2">
                {STAGES.map((stage, idx) => {
                  const completed = idx <= activeStageIndex;
                  return (
                    <div key={stage} className="flex flex-col gap-1.5">
                      <div
                        className={`h-2 rounded-full ${
                          completed ? "bg-brand-600" : "bg-slate-200"
                        }`}
                      />
                      <span
                        className={`text-xs font-semibold ${
                          completed ? "text-brand-700" : "text-slate-400"
                        }`}
                      >
                        {stage}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
