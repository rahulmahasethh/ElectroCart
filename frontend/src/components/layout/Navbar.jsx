import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import BrandLogo from "../ui/BrandLogo";
import { useAuth } from "../../hooks/useAuth";
import { useCart } from "../../hooks/useCart";

const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", href: "/#products" },
  { label: "Categories", href: "/#categories" },
  { label: "About", href: "/#about" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { totalCount } = useCart();
  const navigate = useNavigate();

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link to="/" onClick={closeMenu} aria-label="ElectroCart Home">
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) =>
            link.to ? (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600"
              >
                {link.label}
              </Link>
            ) : (
              <a
                key={link.label}
                href={link.href}
                className="text-sm font-semibold text-slate-700 transition-colors hover:text-brand-600"
              >
                {link.label}
              </a>
            )
          )}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <span className="text-sm font-medium text-slate-600">
                Hi, {user.name}
              </span>
              <Button as={Link} to="/dashboard" variant="ghost">
                Dashboard
              </Button>
              <Button variant="outline" onClick={handleLogout}>
                Log out
              </Button>
            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="ghost">
                Login
              </Button>
              <Button as={Link} to="/register">
                Register
              </Button>
            </>
          )}

          <a
            href="/#products"
            aria-label={`Shopping cart with ${totalCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900 transition-colors hover:border-brand-300 hover:bg-brand-50"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="17" cy="20" r="1.5" />
              <path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.47 1.2h8.86a1.5 1.5 0 0 0 1.45-1.12L21 8H7.2" />
            </svg>
            <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
              {totalCount}
            </span>
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <a
            href="/#products"
            aria-label={`Shopping cart with ${totalCount} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-navy-900"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
              aria-hidden="true"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="17" cy="20" r="1.5" />
              <path d="M3 4h2l2.2 10.5a1.5 1.5 0 0 0 1.47 1.2h8.86a1.5 1.5 0 0 0 1.45-1.12L21 8H7.2" />
            </svg>
            <span className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[11px] font-bold text-white">
              {totalCount}
            </span>
          </a>

          <button
            type="button"
            className="min-h-10 rounded-xl border border-slate-200 px-3 text-sm font-semibold text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Toggle navigation menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) =>
              link.to ? (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-50"
                >
                  {link.label}
                </Link>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-xl px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-brand-50"
                >
                  {link.label}
                </a>
              )
            )}

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              {user ? (
                <>
                  <p className="px-3 text-sm text-slate-600">
                    Signed in as{" "}
                    <span className="font-semibold text-navy-900">
                      {user.name}
                    </span>
                  </p>
                  <Button
                    as={Link}
                    to="/dashboard"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </Button>
                  <Button onClick={handleLogout}>Log out</Button>
                </>
              ) : (
                <>
                  <Button
                    as={Link}
                    to="/login"
                    variant="outline"
                    onClick={closeMenu}
                  >
                    Login
                  </Button>
                  <Button as={Link} to="/register" onClick={closeMenu}>
                    Register
                  </Button>
                </>
              )}
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
