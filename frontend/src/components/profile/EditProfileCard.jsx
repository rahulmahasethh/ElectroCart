import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { updateProfileName } from "../../api/profile";

export default function EditProfileCard() {
  const { user, updateUser } = useAuth();
  const toast = useToast();
  const [name, setName] = useState(user?.name || "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const trimmed = name.trim();
    if (trimmed.length < 2 || trimmed.length > 100) {
      setError("Full name must be between 2 and 100 characters.");
      return;
    }

    setBusy(true);
    try {
      const data = await updateProfileName(trimmed);
      updateUser(data.user);
      toast("Profile name updated successfully.");
    } catch (err) {
      setError(err.message);
      toast(err.message, "error");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card>
      <h2 className="text-lg font-bold text-navy-900">Edit Name</h2>
      <p className="mt-1 text-sm text-slate-600">
        Update the display name shown across your ElectroCart account.
      </p>
      <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
        <Alert type="error">{error}</Alert>
        <Input
          id="profile-name"
          label="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
        />
        <Button type="submit" disabled={busy || name.trim() === user?.name}>
          {busy ? "Saving..." : "Save Name"}
        </Button>
      </form>
    </Card>
  );
}
