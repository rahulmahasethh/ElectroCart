import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import ComparePanel from "../components/dashboard/ComparePanel";
import { getFeaturedProducts } from "../api/products";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";

export default function Compare() {
  const { addToCart } = useCart();
  const { compareIds, toggleCompare, clearCompare } = useShop();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    getFeaturedProducts()
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message));
  }, []);

  function handleAddToCart(product) {
    addToCart(product);
    setNotice(`${product.name} added to your shopping cart.`);
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="mb-4 space-y-3">
          <Alert type="error">{error}</Alert>
          <Alert type="success">{notice}</Alert>
        </div>

        <ComparePanel
          products={products}
          compareIds={compareIds}
          onToggleCompare={toggleCompare}
          onClearCompare={clearCompare}
          onAddToCart={handleAddToCart}
        />
      </Container>
    </section>
  );
}
