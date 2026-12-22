import Button from "../ui/Button";
import Card from "../ui/Card";
import { resolveProductImage } from "../../utils/urls";

export default function WishlistPanel({
  products,
  wishlistIds,
  onMoveToCart,
  onMoveAllToCart,
  onRemoveFromWishlist,
}) {
  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <Card>
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold text-navy-900">My Wishlist</h2>
          <p className="mt-1 text-sm text-slate-600">
            Saved electronics ready to move into your shopping cart whenever you
            are ready.
          </p>
        </div>

        {savedProducts.length > 0 && (
          <Button type="button" onClick={() => onMoveAllToCart(savedProducts)}>
            Move All to Cart ({savedProducts.length})
          </Button>
        )}
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm text-slate-600">
            Your wishlist is currently empty. Save products from the catalog to
            track them here.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-brand-700 uppercase">
                    {product.category}
                  </span>
                  <button
                    type="button"
                    onClick={() => onRemoveFromWishlist(product.id)}
                    className="cursor-pointer font-semibold text-slate-400 hover:text-red-600"
                  >
                    Remove
                  </button>
                </div>
                <img
                  src={resolveProductImage(product.image)}
                  alt={product.name}
                  className="mx-auto my-3 h-28 object-contain"
                />
                <h3 className="font-bold text-navy-900">{product.name}</h3>
                <p className="mt-1 text-xs text-slate-500">{product.specs}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
                <span className="text-base font-extrabold text-navy-900">
                  ${product.price.toLocaleString()}
                </span>
                <Button
                  type="button"
                  onClick={() => onMoveToCart(product)}
                  className="min-h-9 rounded-lg px-3.5 text-xs"
                >
                  Move to Cart
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
