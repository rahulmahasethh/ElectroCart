import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import Button from "../components/ui/Button";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../hooks/useToast";
import { validateRegister } from "../utils/validators";

const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_IMAGE_SIZE = 2 * 1024 * 1024;

export default function Register() {
  const { register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    acceptedTerms: false,
  });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    return () => {
      if (avatarPreview) URL.revokeObjectURL(avatarPreview);
    };
  }, [avatarPreview]);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  function handleAvatarChange(e) {
    const file = e.target.files?.[0];
    setErrors((prev) => ({ ...prev, avatar: undefined }));

    if (!file) {
      setAvatarFile(null);
      setAvatarPreview("");
      return;
    }

    if (!ALLOWED_IMAGE_TYPES.includes(file.type)) {
      setAvatarFile(null);
      setAvatarPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "Please select a JPG, PNG, or WebP image.",
      }));
      return;
    }

    if (file.size > MAX_IMAGE_SIZE) {
      setAvatarFile(null);
      setAvatarPreview("");
      setErrors((prev) => ({
        ...prev,
        avatar: "Profile picture must be smaller than 2 MB.",
      }));
      return;
    }

    setAvatarFile(file);
    setAvatarPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const nextErrors = validateRegister(form);
    if (!avatarFile) {
      nextErrors.avatar = "Profile picture is required to create an account.";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append("name", form.name.trim());
      formData.append("email", form.email.trim());
      formData.append("password", form.password);
      formData.append("confirmPassword", form.confirmPassword);
      formData.append("acceptedTerms", String(form.acceptedTerms));
      formData.append("avatar", avatarFile);

      await register(formData);
      toast("Account created successfully! Please log in.");
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join ElectroCart for smarter electronics shopping"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Login here
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
        <Alert type="error">{serverError}</Alert>

        <Input
          id="name"
          name="name"
          label="Full Name"
          placeholder="Rahul Mahaseth"
          autoComplete="name"
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="At least 8 characters"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <PasswordInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          placeholder="Re-enter your password"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="avatar"
            className="text-sm font-semibold text-navy-900"
          >
            Profile Picture <span className="text-red-600">*</span>
          </label>
          <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3">
            {avatarPreview ? (
              <img
                src={avatarPreview}
                alt="Selected profile picture preview"
                className="h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-brand-600"
              />
            ) : (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                Photo
              </div>
            )}
            <input
              id="avatar"
              name="avatar"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarChange}
              aria-label="Upload profile picture"
              className="w-full text-xs text-slate-600 file:mr-3 file:min-h-9 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-600 file:px-3 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-700"
            />
          </div>
          <p className="text-xs text-slate-500">
            Required. JPG, PNG, or WebP (max 2 MB).
          </p>
          {errors.avatar && (
            <p className="text-sm text-red-600">{errors.avatar}</p>
          )}
        </div>

        <div className="flex flex-col gap-1">
          <label className="flex cursor-pointer items-start gap-2.5 text-sm text-slate-600">
            <input
              type="checkbox"
              name="acceptedTerms"
              checked={form.acceptedTerms}
              onChange={handleChange}
              className="mt-0.5 h-4 w-4 rounded accent-brand-600"
            />
            <span>
              I agree to the{" "}
              <Link
                to="/terms"
                className="font-semibold text-brand-700 hover:underline"
              >
                Terms and Conditions
              </Link>
            </span>
          </label>
          {errors.acceptedTerms && (
            <p className="text-sm text-red-600">{errors.acceptedTerms}</p>
          )}
        </div>

        <Button type="submit" className="mt-1 w-full" disabled={submitting}>
          {submitting ? "Creating account..." : "Create Account"}
        </Button>
      </form>
    </AuthCard>
  );
}
