import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import ProductCard from "../components/ui/ProductCard";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { getFeaturedProducts } from "../api/products";

export default function Dashboard() {
  const { user } = useAuth();
  const { totalCount, addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getFeaturedProducts()
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingProducts(false));
  }, []);

  function handleAddToCart(product) {
    addToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => {
      setRecentlyAddedId((current) => (current === product.id ? null : current));
    }, 1200);
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="rounded-3xl bg-linear-to-r from-navy-900 via-brand-900 to-brand-600 p-6 text-white shadow-md sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-brand-200 uppercase">
            ElectroCart Customer Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome, {user?.name}
          </h1>
          <p className="mt-2 text-sm text-brand-100 sm:text-base">
            Signed in as {user?.email} &bull; Account Role:{" "}
            <span className="font-semibold capitalize">{user?.role}</span>
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-sm text-slate-500">Account Status</p>
            <p className="mt-1 text-xl font-bold text-brand-700">
              Verified Customer
            </p>
          </Card>
          <Card>
            <p className="text-sm text-slate-500">Terms Accepted</p>
            <p className="mt-1 text-xl font-bold text-navy-900">
              {user?.accepted_terms ? "Accepted" : "Pending"}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-slate-500">Items in Cart</p>
            <p className="mt-1 text-xl font-bold text-brand-600">
              {totalCount} {totalCount === 1 ? "Item" : "Items"}
            </p>
          </Card>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-navy-900">
            Featured ElectroCart Hardware
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Loaded live from the ElectroCart backend API for your authenticated
            session.
          </p>

          <div className="mt-4">
            <Alert type="error">{error}</Alert>
          </div>

          {loadingProducts ? (
            <p className="mt-6 text-sm text-slate-600">
              Loading featured electronics...
            </p>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  added={recentlyAddedId === product.id}
                />
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
