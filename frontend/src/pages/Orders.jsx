import Container from "../components/layout/Container";
import OrdersPanel from "../components/dashboard/OrdersPanel";
import { useShop } from "../hooks/useShop";

export default function Orders() {
  const { orders } = useShop();

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <OrdersPanel orders={orders} />
      </Container>
    </section>
  );
}
