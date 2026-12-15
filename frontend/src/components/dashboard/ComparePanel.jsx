import Button from "../ui/Button";
import Card from "../ui/Card";

export default function ComparePanel({
  products,
  compareIds,
  onToggleCompare,
  onClearCompare,
  onAddToCart,
}) {
  const comparedProducts = products.filter((p) => compareIds.includes(p.id));

  return (
    <Card>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-navy-900">
            Side-by-Side Product Comparison
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Compare specifications, pricing, and verified ratings across up to 4
            devices.
          </p>
        </div>

        {comparedProducts.length > 0 && (
          <Button variant="outline" onClick={onClearCompare}>
            Clear Comparison
          </Button>
        )}
      </div>

      {comparedProducts.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm text-slate-600">
            No products selected yet. Click <strong>Compare</strong> on any
            product in the catalog to inspect specs side by side.
          </p>
        </div>
      ) : (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="py-3 pr-4 font-semibold text-slate-500">
                  Specification
                </th>
                {comparedProducts.map((product) => (
                  <th key={product.id} className="px-4 py-3 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold text-brand-700 uppercase">
                          {product.category}
                        </p>
                        <p className="mt-0.5 text-base font-bold text-navy-900">
                          {product.name}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product.id)}
                        className="cursor-pointer text-xs font-semibold text-slate-400 hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">
                  Brand
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-navy-900">
                    {p.brand || "ElectroCart Partner"}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">
                  Price
                </td>
                {comparedProducts.map((p) => (
                  <td
                    key={p.id}
                    className="px-4 py-3 text-base font-extrabold text-brand-700"
                  >
                    ${p.price.toLocaleString()}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">
                  Rating
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-navy-900">
                    {p.rating} &#9733; ({p.reviewsCount} reviews)
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">
                  Key Specs
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="px-4 py-3 text-slate-700">
                    {p.specs}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="py-3 pr-4 font-semibold text-slate-600">
                  Action
                </td>
                {comparedProducts.map((p) => (
                  <td key={p.id} className="px-4 py-3">
                    <Button
                      type="button"
                      onClick={() => onAddToCart(p)}
                      className="min-h-9 rounded-lg px-3.5 text-xs"
                    >
                      Add to Cart
                    </Button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </Card>
  );
}
