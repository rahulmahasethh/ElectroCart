import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { useAuth } from "../hooks/useAuth";
import { getFeaturedProducts } from "../api/products";

export default function Dashboard() {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getFeaturedProducts()
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoadingProducts(false));
  }, []);

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="rounded-3xl bg-linear-to-r from-brand-700 to-brand-600 p-6 text-white shadow-sm sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-100">
            Customer Dashboard
          </p>
          <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
            Welcome, {user?.name}
          </h1>
          <p className="mt-2 text-sm text-brand-100 sm:text-base">
            Signed in with {user?.email} &bull; Role:{" "}
            <span className="font-semibold capitalize">{user?.role}</span>
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <Card>
            <p className="text-sm text-slate-500">Account Status</p>
            <p className="mt-1 text-xl font-bold text-emerald-600">
              Verified &amp; Active
            </p>
          </Card>
          <Card>
            <p className="text-sm text-slate-500">Terms Accepted</p>
            <p className="mt-1 text-xl font-bold text-slate-900">
              {user?.accepted_terms ? "Yes" : "Pending"}
            </p>
          </Card>
          <Card>
            <p className="text-sm text-slate-500">Featured Devices</p>
            <p className="mt-1 text-xl font-bold text-brand-600">
              {products.length} Available
            </p>
          </Card>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold text-slate-900">
            Featured ElectroCart Hardware
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Loaded live from the ElectroCart backend API for authenticated
            sessions.
          </p>

          <div className="mt-4">
            <Alert type="error">{error}</Alert>
          </div>

          {loadingProducts ? (
            <p className="mt-6 text-sm text-slate-600">
              Loading featured electronics...
            </p>
          ) : (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <Card key={product.id} className="flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                        {product.category}
                      </span>
                      <span className="text-xs font-medium text-amber-600">
                        {product.rating} ★
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-900">
                      {product.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{product.brand}</p>
                    <p className="mt-2 text-sm text-slate-600">{product.specs}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                    <span className="text-lg font-extrabold text-slate-900">
                      ${product.price.toLocaleString()}
                    </span>
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {product.badge}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
