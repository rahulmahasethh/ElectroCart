import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import AccountOverviewCard from "../components/dashboard/AccountOverviewCard";
import CatalogPanel from "../components/dashboard/CatalogPanel";
import ComparePanel from "../components/dashboard/ComparePanel";
import WishlistPanel from "../components/dashboard/WishlistPanel";
import CartPanel from "../components/dashboard/CartPanel";
import OrdersPanel from "../components/dashboard/OrdersPanel";
import SupportChatPanel from "../components/dashboard/SupportChatPanel";
import AdminUsersTable from "../components/dashboard/AdminUsersTable";
import { useAuth } from "../hooks/useAuth";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";
import { getFeaturedProducts } from "../api/products";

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
  const {
    wishlistIds,
    compareIds,
    orders,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    toggleCompare,
    clearCompare,
    placeOrder,
  } = useShop();

  const [activeTab, setActiveTab] = useState("catalog");
  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [recentlyAddedId, setRecentlyAddedId] = useState(null);
  const [notice, setNotice] = useState("");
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

  function handleToggleCompare(productId) {
    const result = toggleCompare(productId);
    setNotice(result.ok ? "" : result.message);
  }

  function handleMoveToCart(product) {
    addToCart(product);
    removeFromWishlist(product.id);
    setNotice(`${product.name} moved from wishlist to cart.`);
  }

  function handleMoveAllToCart(savedProducts) {
    savedProducts.forEach((product) => addToCart(product));
    clearWishlist();
    setNotice("All wishlist items moved to your cart.");
  }

  function handlePlaceOrder() {
    if (cartItems.length === 0) return;

    const newOrder = placeOrder(cartItems, subtotal);
    if (newOrder) {
      clearCart();
      setActiveTab("orders");
      setNotice(`Order #${newOrder.id} confirmed! Track its progress below.`);
    }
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
              onToggleWishlist={toggleWishlist}
              onToggleCompare={handleToggleCompare}
            />
          )}

          {activeTab === "compare" && (
            <ComparePanel
              products={products}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onClearCompare={clearCompare}
              onAddToCart={handleAddToCart}
            />
          )}

          {activeTab === "wishlist" && (
            <WishlistPanel
              products={products}
              wishlistIds={wishlistIds}
              onMoveToCart={handleMoveToCart}
              onMoveAllToCart={handleMoveAllToCart}
              onRemoveFromWishlist={removeFromWishlist}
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
            <div className="space-y-6">
              <Card>
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-navy-900">
                      Admin Management Panel
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      Manage products, categories, inventory, orders, and
                      registered user accounts with RBAC protection.
                    </p>
                  </div>
                  <Button as={Link} to="/admin/products">
                    Manage Products (CRUD)
                  </Button>
                </div>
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

              <AdminUsersTable />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
