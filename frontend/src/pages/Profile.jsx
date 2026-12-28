import { Link } from "react-router-dom";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import AvatarUploader from "../components/profile/AvatarUploader";
import EditProfileCard from "../components/profile/EditProfileCard";
import ChangePasswordCard from "../components/profile/ChangePasswordCard";
import { useAuth } from "../hooks/useAuth";

export default function Profile() {
  const { user, isAdmin } = useAuth();

  return (
    <section className="bg-slate-50 py-10 sm:py-14">
      <Container>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-brand-600 uppercase">
              Account Settings
            </p>
            <h1 className="mt-1 text-2xl font-bold text-navy-900 sm:text-3xl">
              Your Profile
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Manage your ElectroCart account details and profile picture.
            </p>
          </div>
          <Button as={Link} to="/dashboard" variant="outline">
            Back to Dashboard
          </Button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card>
            <h2 className="text-lg font-bold text-navy-900">Profile Picture</h2>
            <p className="mt-1 text-sm text-slate-600">
              JPG, PNG, or WebP format, up to 2 MB.{" "}
              {isAdmin ? "(Optional for Admin)" : "(Required for Customer)"}
            </p>
            <div className="mt-5">
              <AvatarUploader />
            </div>
          </Card>

          <Card>
            <h2 className="text-lg font-bold text-navy-900">Account Details</h2>
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-sm">
              <dt className="font-medium text-slate-500">Full Name</dt>
              <dd className="font-semibold text-navy-900">{user?.name}</dd>

              <dt className="font-medium text-slate-500">Email</dt>
              <dd className="break-all text-navy-900">{user?.email}</dd>

              <dt className="font-medium text-slate-500">Role</dt>
              <dd>
                <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700 capitalize">
                  {user?.role}
                </span>
              </dd>

              <dt className="font-medium text-slate-500">Photo Status</dt>
              <dd className="text-navy-900">
                {user?.avatar_path ? "Uploaded" : "Not set (optional for admin)"}
              </dd>

              <dt className="font-medium text-slate-500">Member Since</dt>
              <dd className="text-navy-900">
                {user?.created_at
                  ? new Date(user.created_at).toLocaleDateString()
                  : "—"}
              </dd>
            </dl>
          </Card>

          <EditProfileCard />
          <ChangePasswordCard />
        </div>
      </Container>
    </section>
  );
}
