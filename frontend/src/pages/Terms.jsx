import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By creating an account or using the ElectroCart E-Commerce Platform, you agree to comply with these Terms and Conditions. If you do not agree with any part of these terms, please do not register or use our services.",
  },
  {
    title: "2. User Accounts and Security",
    body: "You must provide accurate information including your full name and a valid email address during registration. You are responsible for keeping your password confidential and for all activity performed through your account.",
  },
  {
    title: "3. Product Information and Specifications",
    body: "ElectroCart strives to present accurate hardware specifications, pricing, stock counts, and customer reviews. Minor typographical errors or stock changes may occur, and product availability is confirmed at checkout.",
  },
  {
    title: "4. Orders, Payments, and Delivery",
    body: "All orders placed on ElectroCart move through Confirmed, Shipped, and Delivered tracking stages. Payments must be authorized through supported payment methods before dispatch.",
  },
  {
    title: "5. Returns and Warranty Support",
    body: "Eligible electronic products are covered by a 30-day return window and manufacturer warranty terms as stated on each product listing. Devices must be returned in original condition with accessories included.",
  },
  {
    title: "6. Acceptable and Ethical Use",
    body: "Users agree to use ElectroCart lawfully and respectfully. Posting false product reviews, attempting unauthorized access, or interfering with platform operations is strictly prohibited.",
  },
  {
    title: "7. Privacy and Data Protection",
    body: "Your password is stored securely using cryptographic hashing, and authentication sessions are managed via HTTP-only cookies. Account details are used solely to provide storefront, order tracking, and support features.",
  },
  {
    title: "8. Contact and Updates",
    body: "ElectroCart may update these Terms and Conditions as new features are introduced. For questions regarding these terms, contact our support team at support@electrocart.io.",
  },
];

export default function Terms() {
  return (
    <section className="bg-slate-50 py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
            Legal &amp; Platform Policy
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Last updated: October 2026 &bull; Applies to all ElectroCart
            customers and registered users.
          </p>
        </div>

        <Card className="space-y-6 p-6 sm:p-8">
          {sections.map((section) => (
            <article
              key={section.title}
              className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
            >
              <h2 className="text-lg font-bold text-slate-900">
                {section.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                {section.body}
              </p>
            </article>
          ))}
        </Card>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button as={Link} to="/register">
            Back to Registration
          </Button>
          <Button as={Link} to="/" variant="outline">
            Return to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
