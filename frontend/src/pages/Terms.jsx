import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";

const sections = [
  {
    title: "1. Introduction",
    body: "Welcome to ElectroCart — E-Commerce Platform. These Terms and Conditions govern your access to and use of our electronics shopping website, account services, product comparison tools, and support features. By creating an account or browsing ElectroCart, you agree to be bound by these terms.",
  },
  {
    title: "2. User Account Terms",
    body: "Your ElectroCart account gives you access to personalized shopping features such as saved wishlists, cart management, and order tracking. You are responsible for safeguarding your login credentials and notifying support immediately if you suspect unauthorized access to your account.",
  },
  {
    title: "3. Registration Requirements",
    body: "To register on ElectroCart, you must provide your full name, a valid email address, and a password of at least 8 characters, and explicitly accept these Terms and Conditions. Each email address may be associated with only one active customer account.",
  },
  {
    title: "4. Shopping and Ordering Terms",
    body: "Placing items into your cart does not reserve stock until checkout is completed. Once an order is placed, it progresses through Confirmed, Shipped, and Delivered status milestones viewable in your customer account.",
  },
  {
    title: "5. Payments",
    body: "All orders require valid payment authorization through supported online payment methods before dispatch. Payment statuses are recorded for order verification, invoicing, and refund processing where applicable.",
  },
  {
    title: "6. Product Information",
    body: "ElectroCart aims to display accurate hardware specifications, pricing, ratings, and availability for smartphones, laptops, headphones, accessories, and smart devices. Minor specification updates or pricing adjustments may occur before an order is confirmed.",
  },
  {
    title: "7. Privacy and Data Protection",
    body: "Passwords are never stored in plain text and are protected using cryptographic hashing. Authentication tokens are transmitted via HTTP-only cookies, and personal data is used strictly to operate ElectroCart services.",
  },
  {
    title: "8. User Responsibilities",
    body: "Users must use ElectroCart ethically and lawfully. Attempting to bypass authentication controls, submitting false reviews, scraping automated data, or interfering with platform stability is strictly prohibited.",
  },
  {
    title: "9. Contact Information",
    body: "If you have questions about these Terms and Conditions or need assistance with your account, contact ElectroCart Customer Support at support@electrocart.io or call +1 (800) 492-3532.",
  },
];

export default function Terms() {
  return (
    <section className="bg-linear-to-b from-brand-50/70 via-slate-50 to-white py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="mb-8">
          <span className="inline-flex items-center rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-800 uppercase">
            ElectroCart Legal Policy
          </span>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Terms and Conditions
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            Last updated: October 2026 &bull; Please read these terms carefully
            before creating your ElectroCart account.
          </p>
        </div>

        <Card className="space-y-6 p-6 sm:p-8">
          {sections.map((section) => (
            <article
              key={section.title}
              className="border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
            >
              <h2 className="text-lg font-bold text-navy-900">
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
            Back to Register
          </Button>
          <Button as={Link} to="/" variant="outline">
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
