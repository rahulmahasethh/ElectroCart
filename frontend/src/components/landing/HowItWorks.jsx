import Container from "../layout/Container";

const steps = [
  {
    number: "01",
    title: "Create your ElectroCart account",
    description:
      "Register with your full name and email, review our Terms and Conditions, and sign in securely.",
  },
  {
    number: "02",
    title: "Explore and compare devices",
    description:
      "Browse laptops, smartphones, headphones, and accessories with specs and ratings side by side.",
  },
  {
    number: "03",
    title: "Save, order, and track delivery",
    description:
      "Manage your wishlist and cart from your personal dashboard and follow each order status update.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-16 py-16 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            Simple Workflow
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Get started in three simple steps
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
            >
              <span className="inline-block rounded-lg bg-brand-50 px-2.5 py-1 text-sm font-bold text-brand-700">
                Step {step.number}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
