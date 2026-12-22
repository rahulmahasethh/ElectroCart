import { Link } from "react-router-dom";
import Container from "./Container";
import BrandLogo from "../ui/BrandLogo";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-12">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <BrandLogo />
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            ElectroCart is a dedicated electronics e-commerce platform bringing
            verified product specifications, comparisons, wishlist, order
            tracking, and customer support into one place.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-bold text-navy-900">Quick Links</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link to="/" className="hover:text-brand-600">
                Home
              </Link>
            </li>
            <li>
              <a href="/#products" className="hover:text-brand-600">
                Featured Products
              </a>
            </li>
            <li>
              <a href="/#categories" className="hover:text-brand-600">
                Categories
              </a>
            </li>
            <li>
              <a href="/#about" className="hover:text-brand-600">
                About ElectroCart
              </a>
            </li>
            <li>
              <Link to="/terms" className="hover:text-brand-600">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-navy-900">Customer Support</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <a href="/#why-electrocart" className="hover:text-brand-600">
                Order Tracking Guide
              </a>
            </li>
            <li>
              <a href="/#why-electrocart" className="hover:text-brand-600">
                Product Comparison
              </a>
            </li>
            <li>
              <a href="/#why-electrocart" className="hover:text-brand-600">
                Live Chat Support
              </a>
            </li>
            <li>
              <Link to="/register" className="hover:text-brand-600">
                Create Customer Account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-navy-900">Contact Information</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Email: support@electrocart.io</li>
            <li>Phone: +1 (800) 492-3532</li>
            <li>Hours: Mon &ndash; Sun, 24/7 Support</li>
            <li>Module: ST5007CEM Web Development</li>
          </ul>
        </div>
      </Container>

      <Container className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>&copy; {year} ElectroCart E-Commerce Platform. All rights reserved.</p>
        <div className="flex items-center gap-4">
          <Link to="/terms" className="font-medium hover:text-brand-600">
            Terms &amp; Conditions
          </Link>
          <Link to="/login" className="font-medium hover:text-brand-600">
            Customer Login
          </Link>
        </div>
      </Container>
    </footer>
  );
}
