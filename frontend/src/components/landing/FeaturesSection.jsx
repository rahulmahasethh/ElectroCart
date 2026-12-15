import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const features = [
  {
    title: "Smart Search & Filtering",
    description:
      "Search devices by keyword and filter by category, brand, price range, and rating in seconds.",
  },
  {
    title: "Side-by-Side Comparison",
    description:
      "Select multiple electronics products and compare CPU, memory, storage, and price in one table.",
  },
  {
    title: "Ratings & Verified Reviews",
    description:
      "Read structured product specifications alongside average ratings and real buyer feedback.",
  },
  {
    title: "Wishlist & Cart Management",
    description:
      "Save devices for later in your wishlist and move them directly to your shopping cart when ready.",
  },
  {
    title: "Secure Account & Checkout",
    description:
      "Protected authentication with hashed passwords, HTTP-only JWT cookies, and clear order totals.",
  },
  {
    title: "Order Tracking & Live Support",
    description:
      "Follow orders from Confirmed to Shipped and Delivered, with direct customer support access.",
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-16 bg-slate-50 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Platform Features
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Everything needed for confident electronics shopping
          </h2>
          <p className="mt-3 text-slate-600">
            Designed to keep product research, account security, and purchasing
            workflows simple on every screen size.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <FeatureCard
              key={feature.title}
              number={String(index + 1).padStart(2, "0")}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
