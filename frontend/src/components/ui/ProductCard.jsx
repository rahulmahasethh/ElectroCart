import { Link } from "react-router-dom";
import Button from "./Button";
import { resolveProductImage } from "../../utils/urls";

export default function ProductCard({ product, onAddToCart, added }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link to={`/products/${product.id}`} className="relative block bg-brand-50 p-4">
        {product.badge && (
          <span className="absolute top-3 left-3 rounded-full bg-brand-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
            {product.badge}
          </span>
        )}
        <img
          src={resolveProductImage(product.image)}
          alt={product.name}
          className="mx-auto h-40 w-full object-contain"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="font-semibold text-brand-700 uppercase">
              {product.category}
            </span>
            <span className="font-semibold text-navy-900">
              {product.rating} &#9733;{" "}
              <span className="font-normal text-slate-500">
                ({product.reviewsCount})
              </span>
            </span>
          </div>

          <Link
            to={`/products/${product.id}`}
            className="mt-2 block text-base font-bold text-navy-900 hover:text-brand-700"
          >
            {product.name}
          </Link>
          <p className="mt-1 text-xs text-slate-500">{product.specs}</p>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-lg font-extrabold text-navy-900">
            ${product.price.toLocaleString()}
          </span>

          {onAddToCart && (
            <Button
              type="button"
              onClick={() => onAddToCart(product)}
              className="min-h-9 rounded-lg px-3.5 text-xs sm:text-sm"
            >
              {added ? "Added" : "Add to Cart"}
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
