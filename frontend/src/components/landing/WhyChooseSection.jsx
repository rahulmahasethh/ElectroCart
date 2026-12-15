import Container from "../layout/Container";
import Card from "../ui/Card";

const pillars = [
  {
    tag: "Why Choose ElectroCart?",
    title: "Built for smart electronics buying",
    description:
      "Instead of checking specs on one site, reviews on another, and prices on a third, ElectroCart brings reliable electronics shopping into one clean hub.",
  },
  {
    tag: "Product Comparison",
    title: "Side-by-side device specs",
    description:
      "Compare processor, memory, storage, battery life, and price between similar laptops, phones, and headphones before you decide.",
  },
  {
    tag: "Wishlist & Shopping",
    title: "Save now, buy when ready",
    description:
      "Keep shortlisted devices in your personal wishlist and move items straight into your shopping cart with real-time price summaries.",
  },
  {
    tag: "Order Tracking",
    title: "Clear delivery milestones",
    description:
      "Track every purchase from Confirmed to Shipped and Delivered so you always know the exact status of your hardware.",
  },
  {
    tag: "Customer Support",
    title: "Live chat assistance",
    description:
      "Connect directly with support staff for pre-purchase technical questions or order assistance without waiting on long email threads.",
  },
  {
    tag: "Secure Accounts",
    title: "Protected user sessions",
    description:
      "Accounts use bcrypt password hashing, server validation, and HTTP-only JWT cookies so customer details stay safe.",
  },
];

export default function WhyChooseSection() {
  return (
    <section
      id="about"
      className="scroll-mt-16 border-t border-slate-100 py-14 sm:py-18"
    >
      <Container id="why-electrocart">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
            Why Choose ElectroCart?
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Designed around how people actually shop for tech
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            From product comparison and wishlist planning to order tracking and
            live customer support, every workflow is organized for clarity.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pillars.map((item) => (
            <Card
              key={item.title}
              className="border-slate-200 bg-white transition-shadow hover:shadow-md"
            >
              <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                {item.tag}
              </span>
              <h3 className="mt-3 text-lg font-bold text-navy-900">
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
