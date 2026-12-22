import Button from "../ui/Button";
import Card from "../ui/Card";
import { resolveProductImage } from "../../utils/urls";

export default function CartPanel({
  items,
  subtotal,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <h2 className="text-xl font-bold text-navy-900">Shopping Cart</h2>
        <p className="mt-1 text-sm text-slate-600">
          Adjust quantities or review hardware before proceeding to checkout.
        </p>

        {items.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
            <p className="text-sm text-slate-600">
              Your cart is empty. Add products from the catalog or wishlist.
            </p>
          </div>
        ) : (
          <div className="mt-5 divide-y divide-slate-200">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 py-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={resolveProductImage(item.image)}
                    alt={item.name}
                    className="h-16 w-16 rounded-xl bg-brand-50 object-contain p-2"
                  />
                  <div>
                    <p className="text-xs font-semibold text-brand-700 uppercase">
                      {item.category}
                    </p>
                    <h3 className="font-bold text-navy-900">{item.name}</h3>
                    <p className="text-xs text-slate-500">{item.specs}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                  <div className="flex items-center rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="cursor-pointer px-3 py-1 text-sm font-bold text-slate-700 hover:bg-slate-100"
                    >
                      -
                    </button>
                    <span className="px-3 text-sm font-semibold text-navy-900">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="cursor-pointer px-3 py-1 text-sm font-bold text-slate-700 hover:bg-slate-100"
                    >
                      +
                    </button>
                  </div>

                  <span className="min-w-20 text-right font-extrabold text-navy-900">
                    ${(item.price * item.quantity).toLocaleString()}
                  </span>

                  <button
                    type="button"
                    onClick={() => onRemoveItem(item.id)}
                    className="cursor-pointer text-xs font-semibold text-red-600 hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      <Card className="h-fit">
        <h3 className="text-lg font-bold text-navy-900">Order Summary</h3>
        <div className="mt-4 space-y-3 border-b border-slate-200 pb-4 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Subtotal</span>
            <span className="font-semibold text-navy-900">
              ${subtotal.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Express 2-Day Shipping</span>
            <span className="font-semibold text-emerald-600">FREE</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>2-Year ElectroCare Warranty</span>
            <span className="font-semibold text-emerald-600">Included</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-base font-bold text-navy-900">
            Estimated Total
          </span>
          <span className="text-2xl font-extrabold text-brand-700">
            ${subtotal.toLocaleString()}
          </span>
        </div>

        <Button
          type="button"
          className="mt-5 w-full"
          disabled={items.length === 0}
          onClick={onPlaceOrder}
        >
          Place Order &amp; Track
        </Button>
      </Card>
    </div>
  );
}
