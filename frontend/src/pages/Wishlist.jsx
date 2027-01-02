import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import WishlistPanel from "../components/dashboard/WishlistPanel";
import { getFeaturedProducts } from "../api/products";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";

export default function Wishlist() {
  const { addToCart } = useCart();
  const { wishlistIds, removeFromWishlist, clearWishlist } = useShop();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    getFeaturedProducts()
      .then((data) => setProducts(data.products || []))
      .catch((err) => setError(err.message));
  }, []);

  function handleMoveToCart(product) {
    addToCart(product);
    removeFromWishlist(product.id);
    setNotice(`${product.name} moved to your cart.`);
  }

  function handleMoveAllToCart(savedProducts) {
    savedProducts.forEach((product) => addToCart(product));
    clearWishlist();
    setNotice("All wishlist items moved to your cart.");
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="mb-4 space-y-3">
          <Alert type="error">{error}</Alert>
          <Alert type="success">{notice}</Alert>
        </div>

        <WishlistPanel
          products={products}
          wishlistIds={wishlistIds}
          onMoveToCart={handleMoveToCart}
          onMoveAllToCart={handleMoveAllToCart}
          onRemoveFromWishlist={removeFromWishlist}
        />
      </Container>
    </section>
  );
}
