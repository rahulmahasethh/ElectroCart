import Container from "../layout/Container";
import Card from "../ui/Card";

const highlights = [
  {
    label: "Problem Solved",
    title: "No more scattered tabs",
    description:
      "Shoppers normally jump across multiple sites to check specs, reviews, and prices. ElectroCart puts every technical detail in one structured place.",
  },
  {
    label: "Informed Buying",
    title: "Built for electronics",
    description:
      "Focused exclusively on smartphones, laptops, headphones, and accessories so filters and comparisons match real hardware attributes.",
  },
  {
    label: "Full Transparency",
    title: "Clear order & support flow",
    description:
      "From saving items to a wishlist to tracking Confirmed, Shipped, and Delivered milestones, customers always know what happens next.",
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-slate-100 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            About ElectroCart
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            One unified storefront for smarter tech purchases
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
            ElectroCart is a full-stack electronics e-commerce platform built
            with React, Express, and PostgreSQL. It helps customers research
            devices confidently, manage accounts securely, and complete purchases
            without confusion.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {highlights.map((item) => (
            <Card key={item.title} className="bg-slate-50/70">
              <p className="text-xs font-semibold uppercase tracking-wide text-brand-600">
                {item.label}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
}
