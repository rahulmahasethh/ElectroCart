import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import { getProducts } from "../api/products";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";
import { useDebounce } from "../hooks/useDebounce";
import { PRODUCT_CATEGORIES } from "../utils/validators";
import { resolveProductImage } from "../utils/urls";

const CATEGORIES = ["All", ...PRODUCT_CATEGORIES];

export default function Products() {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { wishlistIds, compareIds, toggleWishlist, toggleCompare } = useShop();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getProducts({ search: debouncedSearch, category, sort })
      .then((data) => {
        if (ignore) return;
        setProducts(data.products || []);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [debouncedSearch, category, sort]);

  function handleAddToCart(product) {
    addToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  }

  function handleToggleCompare(productId) {
    const result = toggleCompare(productId);
    if (!result.ok) {
      setNotice(result.message);
    } else {
      setNotice("");
    }
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              ElectroCart Storefront
            </p>
            <h1 className="mt-1 text-3xl font-bold text-navy-900 sm:text-4xl">
              Electronics Catalog
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {products.length} verified devices loaded live from PostgreSQL
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Button as={Link} to="/compare" variant="outline">
              Compare ({compareIds.length})
            </Button>
            {user?.role === "admin" && (
              <Button as={Link} to="/admin/products">
                Manage Products (Admin)
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by device name, brand, or specs..."
            className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-navy-900 placeholder:text-slate-400 focus:border-brand-600 focus:bg-white focus:outline-none"
          />

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-brand-600 focus:bg-white focus:outline-none"
          >
            <option value="">Sort: Default</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
            <option value="rating_desc">Top Rated</option>
            <option value="newest">Newest</option>
          </select>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setCategory(tab)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  category === tab
                    ? "bg-brand-600 text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          <Alert type="error">{error}</Alert>
          <Alert type="info">{notice}</Alert>
        </div>

        {loading ? (
          <p className="mt-6 text-sm text-slate-600">Loading catalog...</p>
        ) : products.length === 0 ? (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              No electronics matched your search or category filter.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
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
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-3 right-3 cursor-pointer rounded-full px-2.5 py-1 text-xs font-semibold transition-colors ${
                        isSaved
                          ? "bg-rose-600 text-white"
                          : "bg-white/90 text-slate-700 hover:bg-white"
                      }`}
                    >
                      {isSaved ? "Saved" : "Save"}
                    </button>
                    <Link to={`/products/${product.id}`}>
                      <img
                        src={resolveProductImage(product.image)}
                        alt={product.name}
                        className="mx-auto h-40 w-full object-contain"
                      />
                    </Link>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-brand-700 uppercase">
                          {product.category} &bull; {product.brand}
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
                          onClick={() => handleToggleCompare(product.id)}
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
                          onClick={() => handleAddToCart(product)}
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
      </Container>
    </section>
  );
}
