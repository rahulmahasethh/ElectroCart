import { Link } from "react-router-dom";
import Container from "../layout/Container";
import Button from "../ui/Button";
import { useAuth } from "../../hooks/useAuth";

export default function CallToAction() {
  const { user } = useAuth();

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="rounded-3xl bg-linear-to-r from-brand-700 to-brand-600 px-6 py-12 text-center shadow-sm sm:px-12">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to experience ElectroCart?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-brand-100">
            Create an account to access your customer dashboard, save favorite
            devices, and explore our upcoming electronics catalog.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {user ? (
              <Button as={Link} to="/dashboard" variant="light">
                Go to Dashboard
              </Button>
            ) : (
              <>
                <Button as={Link} to="/register" variant="light">
                  Create an account
                </Button>
                <Button
                  as={Link}
                  to="/login"
                  className="border border-white/40 bg-transparent text-white hover:bg-white/10"
                >
                  Log in
                </Button>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
