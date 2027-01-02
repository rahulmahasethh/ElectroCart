import { Link, Navigate, Outlet, useLocation } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";

export default function RoleRoute({ allowedRoles = [] }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm font-medium text-slate-600">
          Checking your permissions...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (!allowedRoles.includes(user.role)) {
    return (
      <section className="bg-slate-50 py-14">
        <Container className="max-w-xl">
          <Card className="text-center">
            <p className="text-xs font-bold tracking-wider text-red-600 uppercase">
              403 &bull; Access Denied (RBAC)
            </p>
            <h1 className="mt-2 text-2xl font-bold text-navy-900">
              Admin permission required
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Your account role is{" "}
              <span className="font-semibold capitalize">{user.role}</span>.
              Only users with an{" "}
              <span className="font-semibold">Admin</span> role can manage
              products.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button as={Link} to="/products">
                Browse Products
              </Button>
              <Button as={Link} to="/dashboard" variant="outline">
                Back to Dashboard
              </Button>
            </div>
          </Card>
        </Container>
      </section>
    );
  }

  return <Outlet />;
}
