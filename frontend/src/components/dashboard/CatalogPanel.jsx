import Button from "../ui/Button";
import { resolveProductImage } from "../../utils/urls";

const CATEGORIES = [
  "All",
  "Laptops",
  "Smartphones",
  "Headphones",
  "Accessories",
  "Smart Devices",
];

export default function CatalogPanel({
  products,
  loading,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  recentlyAddedId,
  wishlistIds,
  compareIds,
  onAddToCart,
  onToggleWishlist,
  onToggleCompare,
}) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesQuery =
      !normalizedQuery ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      (product.brand && product.brand.toLowerCase().includes(normalizedQuery)) ||
      product.specs.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesQuery;
  });

  return (
    <div>
      <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
        <div className="relative flex-1">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search electronics, brands, or specs..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => onCategoryChange(category)}
              className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                selectedCategory === category
                  ? "bg-brand-600 text-white"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p className="mt-6 text-sm text-slate-600">
          Loading featured electronics...
        </p>
      ) : filteredProducts.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
          <p className="text-sm font-medium text-slate-600">
            No electronics match your search or selected category.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const isWishlisted = wishlistIds.includes(product.id);
            const isCompared = compareIds.includes(product.id);

            return (
              <article
                key={product.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="relative bg-brand-50 p-4">
                  {product.badge && (
                    <span className="absolute top-3 left-3 rounded-full bg-brand-900 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      {product.badge}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label={
                      isWishlisted ? "Remove from wishlist" : "Save to wishlist"
                    }
                    className={`absolute top-3 right-3 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                      isWishlisted
                        ? "bg-rose-600 text-white"
                        : "bg-white/90 text-slate-700 hover:bg-white"
                    }`}
                  >
                    {isWishlisted ? "Saved" : "Save"}
                  </button>
                  <img
                    src={resolveProductImage(product.image)}
                    alt={product.name}
                    className="mx-auto h-40 w-full object-contain"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-semibold text-brand-700 uppercase">
                        {product.category}
                        {product.brand ? ` • ${product.brand}` : ""}
                      </span>
                      <span className="font-semibold text-navy-900">
                        {product.rating} &#9733;{" "}
                        <span className="font-normal text-slate-500">
                          ({product.reviewsCount})
                        </span>
                      </span>
                    </div>

                    <h3 className="mt-2 text-base font-bold text-navy-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      {product.specs}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
                    <span className="text-lg font-extrabold text-navy-900">
                      ${product.price.toLocaleString()}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onToggleCompare(product.id)}
                        className={`cursor-pointer rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors ${
                          isCompared
                            ? "border-brand-600 bg-brand-50 text-brand-700"
                            : "border-slate-200 text-slate-700 hover:border-brand-300"
                        }`}
                      >
                        {isCompared ? "Comparing" : "Compare"}
                      </button>

                      <Button
                        type="button"
                        onClick={() => onAddToCart(product)}
                        className="min-h-9 rounded-lg px-3.5 text-xs"
                      >
                        {recentlyAddedId === product.id
                          ? "Added"
                          : "Add to Cart"}
                      </Button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
