import { useState } from "react";
import Card from "../ui/Card";
import PasswordInput from "../ui/PasswordInput";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { useToast } from "../../hooks/useToast";
import { changePassword } from "../../api/profile";

export default function ChangePasswordCard() {
  const toast = useToast();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  function handleChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.currentPassword) {
      setError("Enter your current password.");
      return;
    }
    if (form.newPassword.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (form.newPassword !== form.confirmPassword) {
      setError("New passwords do not match.");
      return;
    }

    setBusy(true);
    try {
      await changePassword(form.currentPassword, form.newPassword);
      setForm({ currentPassword: "", newPassword: "", confirmPassword: "" });
      toast("Password changed successfully.");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <h2 className="text-lg font-bold text-navy-900">Change Password</h2>
      <p className="mt-1 text-sm text-slate-600">
        Keep your account secure by updating your password periodically.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <Alert type="error">{error}</Alert>
        <PasswordInput
          id="currentPassword"
          name="currentPassword"
          label="Current Password"
          autoComplete="current-password"
          value={form.currentPassword}
          onChange={handleChange}
        />
        <PasswordInput
          id="newPassword"
          name="newPassword"
          label="New Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.newPassword}
          onChange={handleChange}
        />
        <PasswordInput
          id="confirmNewPassword"
          name="confirmPassword"
          label="Confirm New Password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
        />
        <Button type="submit" disabled={busy}>
          {busy ? "Updating..." : "Update Password"}
        </Button>
      </form>
    </Card>
  );
}
