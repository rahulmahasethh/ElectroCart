import { Link } from "react-router-dom";
import Container from "./Container";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="text-lg font-extrabold text-slate-900">
            Electro<span className="text-brand-600">Cart</span>
          </Link>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Smart Tech. Better Choices. A dedicated electronics shopping platform
            for comparing specs, reading verified reviews, and tracking orders.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Platform</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <a href="/#about" className="hover:text-brand-600">
                About ElectroCart
              </a>
            </li>
            <li>
              <a href="/#features" className="hover:text-brand-600">
                Core Features
              </a>
            </li>
            <li>
              <a href="/#how-it-works" className="hover:text-brand-600">
                How It Works
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Account</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>
              <Link to="/login" className="hover:text-brand-600">
                Customer Login
              </Link>
            </li>
            <li>
              <Link to="/register" className="hover:text-brand-600">
                Create Account
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-brand-600">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-900">Support</h3>
          <ul className="mt-3 space-y-2 text-sm text-slate-600">
            <li>Email: support@electrocart.io</li>
            <li>Module: ST5007CEM Web Development</li>
            <li>Verified Electronics Retail Portal</li>
          </ul>
        </div>
      </Container>

      <Container className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row">
        <p>&copy; {year} ElectroCart E-Commerce Platform. All rights reserved.</p>
        <Link to="/terms" className="font-medium hover:text-brand-600">
          Terms &amp; Conditions
        </Link>
      </Container>
    </footer>
  );
}
