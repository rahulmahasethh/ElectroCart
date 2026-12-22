import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function CallToAction() {
  const { user } = useAuth();

  return (
    <section className="py-14 sm:py-18">
      <Container>
        <div className="rounded-3xl bg-linear-to-r from-navy-900 via-brand-900 to-brand-600 px-6 py-12 text-center shadow-md sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to shop smarter with ElectroCart?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-brand-100 sm:text-base">
            Create your free ElectroCart account to save devices, manage your
            cart, and access your customer dashboard.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {user ? (
              <Button as={Link} to="/dashboard" variant="light">
                Open Dashboard
              </Button>
            ) : (
              <>
                <Button as={Link} to="/register" variant="light">
                  Create Account
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  className="border border-white/40 bg-transparent text-white hover:bg-white/10"
                >
                  Login to Account
                </Button>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
