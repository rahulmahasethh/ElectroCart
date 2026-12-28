import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ReviewsSection from "../components/products/ReviewsSection";
import {
  getProductById,
  manualUrl,
  removeProductWishlist,
  saveProductWishlist,
} from "../api/products";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";
import { useToast } from "../hooks/useToast";
import { resolveProductImage } from "../utils/urls";

export default function ProductDetails() {
  const { id } = useParams();
  const toast = useToast();
  const { addToCart } = useCart();
  const { wishlistIds, compareIds, toggleWishlist, toggleCompare } = useShop();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    getProductById(id)
      .then((data) => {
        if (ignore) return;
        setProduct(data.product);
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
  }, [id]);

  function handleAddToCart() {
    if (!product) return;
    addToCart(product);
    setAdded(true);
    toast(`Added "${product.name}" to cart`);
    setTimeout(() => setAdded(false), 1200);
  }

  function handleToggleCompare() {
    if (!product) return;
    const result = toggleCompare(product.id);
    if (result.ok) {
      toast(
        isCompared
          ? `Removed "${product.name}" from compare`
          : `Added "${product.name}" to compare`,
        "info"
      );
      setNotice("");
    } else {
      setNotice(result.message);
      toast(result.message, "error");
    }
  }

  if (loading) {
    return (
      <section className="bg-slate-50 py-14">
        <Container>
          <p className="text-sm text-slate-600">Loading product details...</p>
        </Container>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="bg-slate-50 py-14">
        <Container className="max-w-xl">
          <Alert type="error">{error || "Product not found"}</Alert>
          <div className="mt-4">
            <Button as={Link} to="/products">
              Back to Products
            </Button>
          </div>
        </Container>
      </section>
    );
  }

  const isSaved = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-slate-500">
          <Link to="/" className="hover:text-brand-700">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-brand-700">
            Products
          </Link>
          <span>/</span>
          <span className="font-semibold text-navy-900">{product.name}</span>
        </div>

        <Alert type="info">{notice}</Alert>

        <div className="mt-4 grid gap-6 lg:grid-cols-2">
          <Card className="flex items-center justify-center bg-brand-50 p-8">
            <img
              src={resolveProductImage(product.image)}
              alt={product.name}
              className="h-72 w-full object-contain"
            />
          </Card>

          <Card className="flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-700 uppercase">
                  {product.category} &bull; {product.brand}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                )}
              </div>

              <h1 className="mt-4 text-2xl font-bold text-navy-900 sm:text-3xl">
                {product.name}
              </h1>

              <div className="mt-2 flex items-center gap-3 text-sm">
                <span className="font-bold text-navy-900">
                  {product.rating} &#9733;
                </span>
                <span className="text-slate-500">
                  ({product.reviewsCount} verified reviews)
                </span>
                <span className="font-semibold text-emerald-600">
                  {product.stock > 0
                    ? `${product.stock} in stock`
                    : "Out of stock"}
                </span>
              </div>

              <p className="mt-5 text-3xl font-extrabold text-brand-700">
                ${product.price.toLocaleString()}
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                  Technical Specifications
                </p>
                <p className="mt-1.5 text-sm font-medium text-navy-900">
                  {product.specs}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button type="button" onClick={handleAddToCart}>
                {added ? "Added to Cart" : "Add to Cart"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={async () => {
                  toggleWishlist(product.id);
                  try {
                    if (isSaved) {
                      await removeProductWishlist(product.id);
                    } else {
                      await saveProductWishlist(product.id);
                    }
                  } catch {
                    // Guest users or offline state still keep local wishlist
                  }
                }}
              >
                {isSaved ? "Saved in Wishlist" : "Save to Wishlist"}
              </Button>
              {product.has_manual && (
                <Button
                  as="a"
                  href={manualUrl(product.id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                >
                  Open Spec PDF
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                onClick={handleToggleCompare}
              >
                {isCompared ? "Remove from Compare" : "Add to Compare"}
              </Button>
            </div>
          </Card>
        </div>

        <ReviewsSection productId={product.id} />
      </Container>
    </section>
  );
}
