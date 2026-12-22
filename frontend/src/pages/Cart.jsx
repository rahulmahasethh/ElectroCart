import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import CartPanel from "../components/dashboard/CartPanel";
import { useCart } from "../hooks/useCart";
import { useShop } from "../hooks/useShop";

const PAYMENT_METHODS = ["Card (Visa / Mastercard)", "Apple Pay / GPay", "PayPal"];

export default function Cart() {
  const navigate = useNavigate();
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } =
    useCart();
  const { placeOrder } = useShop();

  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_METHODS[0]);
  const [shippingAddress, setShippingAddress] = useState(
    "Softwarica Campus Road, Dillibazar, Kathmandu"
  );
  const [notice, setNotice] = useState("");

  function handlePlaceOrder() {
    if (!items.length) return;
    const order = placeOrder(items, subtotal, paymentMethod);
    if (order) {
      clearCart();
      setNotice(`Order #${order.id} placed! Redirecting to order tracking...`);
      setTimeout(() => navigate("/orders"), 700);
    }
  }

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="mb-4">
          <Alert type="success">{notice}</Alert>
        </div>

        <CartPanel
          items={items}
          subtotal={subtotal}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onPlaceOrder={handlePlaceOrder}
        />

        <Card className="mt-6">
          <h2 className="text-lg font-bold text-navy-900">
            Delivery &amp; Sandbox Payment Details
          </h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <div>
              <label
                htmlFor="shipping-address"
                className="block text-sm font-semibold text-navy-900"
              >
                Delivery Address
              </label>
              <input
                id="shipping-address"
                type="text"
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="payment-method"
                className="block text-sm font-semibold text-navy-900"
              >
                Payment Method (Sandbox)
              </label>
              <select
                id="payment-method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                className="mt-1.5 min-h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-navy-900 focus:border-brand-600 focus:outline-none"
              >
                {PAYMENT_METHODS.map((method) => (
                  <option key={method} value={method}>
                    {method}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>
      </Container>
    </section>
  );
}
