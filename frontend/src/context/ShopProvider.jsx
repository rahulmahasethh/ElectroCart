import { useRef, useState } from "react";
import { ShopContext } from "./ShopContext";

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

export default function ShopProvider({ children }) {
  const [wishlistIds, setWishlistIds] = useState([1, 3]);
  const [compareIds, setCompareIds] = useState([1, 2]);
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const orderCounterRef = useRef(98422);

  function toggleWishlist(productId) {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function removeFromWishlist(productId) {
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
  }

  function clearWishlist() {
    setWishlistIds([]);
  }

  function toggleCompare(productId) {
    if (compareIds.includes(productId)) {
      setCompareIds((prev) => prev.filter((id) => id !== productId));
      return { ok: true, added: false };
    }
    if (compareIds.length >= 4) {
      return { ok: false, message: "You can compare up to 4 products at a time." };
    }
    setCompareIds((prev) => [...prev, productId]);
    return { ok: true, added: true };
  }

  function clearCompare() {
    setCompareIds([]);
  }

  function placeOrder(cartItems, subtotal, paymentMethod = "Card (Sandbox)") {
    if (!cartItems.length) return null;

    const newOrder = {
      id: `EC-${orderCounterRef.current++}`,
      summary: cartItems
        .map((item) => `${item.name} (x${item.quantity})`)
        .join(", "),
      date: new Date().toLocaleDateString(undefined, { dateStyle: "medium" }),
      paymentStatus: `Paid (${paymentMethod})`,
      status: "Confirmed",
      total: subtotal,
    };

    setOrders((prev) => [newOrder, ...prev]);
    return newOrder;
  }

  return (
    <ShopContext.Provider
      value={{
        wishlistIds,
        compareIds,
        orders,
        toggleWishlist,
        removeFromWishlist,
        clearWishlist,
        toggleCompare,
        clearCompare,
        placeOrder,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}
