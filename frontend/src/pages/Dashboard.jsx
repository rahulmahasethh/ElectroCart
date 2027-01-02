import { useEffect, useRef, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Card from "../components/ui/Card";
import AccountOverviewCard from "../components/dashboard/AccountOverviewCard";
import CatalogPanel from "../components/dashboard/CatalogPanel";
import ComparePanel from "../components/dashboard/ComparePanel";
import WishlistPanel from "../components/dashboard/WishlistPanel";
import CartPanel from "../components/dashboard/CartPanel";
import OrdersPanel from "../components/dashboard/OrdersPanel";
import SupportChatPanel from "../components/dashboard/SupportChatPanel";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { getFeaturedProducts } from "../api/products";

const INITIAL_ORDERS = [
  {
    id: "EC-98421",
    summary: "Apex UltraBook Pro 16 + Quantum Thunderbolt 4 Dock",
    date: "Oct 24, 2026",
    paymentStatus: "Paid",
    status: "Shipped",
    total: 2278,
  },
  {
    id: "EC-87319",
    summary: "Studio ANC Wireless Headphones",
    date: "Oct 12, 2026",
    paymentStatus: "Paid",
    status: "Delivered",
    total: 349,
  },
];

export default function Dashboard() {
  const { user } = useAuth();
  const {
    items: cartItems,
    totalCount,
    subtotal,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const [activeTab, setActiveTab] = useState("catalog");
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [wishlistIds, setWishlistIds] = useState([1, 3]);
  const [compareIds, setCompareIds] = useState([1, 2]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const orderCounterRef = useRef(98422);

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

  function handleToggleWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function handleToggleCompare(productId) {
    setNotice("");
    setCompareIds((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 4) {
        setNotice("You can compare up to 4 products at a time.");
        return prev;
      }
      return [...prev, productId];
    });
  }

  function handleMoveToCart(product) {
    addToCart(product);
    setWishlistIds((prev) => prev.filter((id) => id !== product.id));
    setNotice(`${product.name} moved from wishlist to cart.`);
  }

  function handleMoveAllToCart(savedProducts) {
    savedProducts.forEach((product) => addToCart(product));
    setWishlistIds([]);
    setNotice("All wishlist items moved to your cart.");
  }

  function handlePlaceOrder() {
    if (cartItems.length === 0) return;

    const newOrder = {
      id: `EC-${orderCounterRef.current++}`,
      summary: cartItems
        .map((item) => `${item.name} (x${item.quantity})`)
        .join(", "),
      date: new Date().toLocaleDateString(undefined, { dateStyle: "medium" }),
      paymentStatus: "Paid (Sandbox)",
      status: "Confirmed",
      total: subtotal,
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setActiveTab("orders");
    setNotice(`Order #${newOrder.id} confirmed! Track its progress below.`);
  }

  const tabs = [
    { id: "catalog", label: "Browse & Search" },
    { id: "compare", label: `Compare (${compareIds.length})` },
    { id: "wishlist", label: `Wishlist (${wishlistIds.length})` },
    { id: "cart", label: `Cart (${totalCount})` },
    { id: "orders", label: `Orders (${orders.length})` },
    { id: "support", label: "Live Chat" },
    ...(user?.role === "admin"
      ? [{ id: "admin", label: "Admin Panel" }]
      : []),
  ];

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <AccountOverviewCard
          user={user}
          totalCartCount={totalCount}
          wishlistCount={wishlistIds.length}
          compareCount={compareIds.length}
          ordersCount={orders.length}
        />

        <div className="mt-8 flex flex-wrap gap-2 border-b border-slate-200 pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setNotice("");
              }}
              className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? "bg-brand-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:border-brand-300 hover:text-brand-700"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          <Alert type="error">{error}</Alert>
          <Alert type="info">{notice}</Alert>
        </div>

        <div className="mt-6">
          {activeTab === "catalog" && (
            <CatalogPanel
              products={products}
              loading={loadingProducts}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              recentlyAddedId={recentlyAddedId}
              wishlistIds={wishlistIds}
              compareIds={compareIds}
              onAddToCart={handleAddToCart}
              onToggleWishlist={handleToggleWishlist}
              onToggleCompare={handleToggleCompare}
            />
          )}

          {activeTab === "compare" && (
            <ComparePanel
              products={products}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onClearCompare={() => setCompareIds([])}
              onAddToCart={handleAddToCart}
            />
          )}

          {activeTab === "wishlist" && (
            <WishlistPanel
              products={products}
              wishlistIds={wishlistIds}
              onMoveToCart={handleMoveToCart}
              onMoveAllToCart={handleMoveAllToCart}
              onRemoveFromWishlist={handleToggleWishlist}
            />
          )}

          {activeTab === "cart" && (
            <CartPanel
              items={cartItems}
              subtotal={subtotal}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeFromCart}
              onPlaceOrder={handlePlaceOrder}
            />
          )}

          {activeTab === "orders" && <OrdersPanel orders={orders} />}

          {activeTab === "support" && <SupportChatPanel userName={user?.name} />}

          {activeTab === "admin" && user?.role === "admin" && (
            <Card>
              <h2 className="text-xl font-bold text-navy-900">
                Admin Management Panel
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Manage products, categories, inventory, orders, payments,
                reviews, and customer support queries.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Catalog Products
                  </p>
                  <p className="mt-1 text-2xl font-bold text-navy-900">
                    {products.length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Active Orders
                  </p>
                  <p className="mt-1 text-2xl font-bold text-brand-700">
                    {orders.length}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="text-xs font-semibold text-slate-500 uppercase">
                    Support Queue
                  </p>
                  <p className="mt-1 text-2xl font-bold text-emerald-600">
                    Online
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </Container>
    </section>
  );
}
