import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import { validateRegister } from "../utils/validators";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    full_name: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const nextErrors = validateRegister(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      const targetId = firstField === "agreeTerms" ? "terms" : firstField;
      document.getElementById(targetId)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          full_name: form.full_name.trim(),
          email: form.email.trim(),
          password: form.password,
        }),
      });
      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        setStatus({
          type: "error",
          message: data.message || "Registration failed",
        });
        return;
      }

      setStatus({
        type: "success",
        message: "Account created successfully! Redirecting to Sign In...",
      });
      setTimeout(() => navigate("/login"), 900);
    } catch {
      setStatus({
        type: "error",
        message:
          "Unable to reach the server. Make sure the backend server is running.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Create your Swasthya account"
      subtitle="Start tracking your BMI, calories, and weight progress"
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-brand-700 hover:underline"
          >
            Sign In
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Create account form"
        className="flex flex-col gap-4"
      >
        <Alert type={status.type || "error"}>{status.message}</Alert>

        <Input
          id="full_name"
          name="full_name"
          type="text"
          label="Full Name"
          placeholder="e.g. Aarav Sharma"
          autoComplete="name"
          enterKeyHint="next"
          required
          value={form.full_name}
          onChange={handleChange}
          error={errors.full_name}
        />

        <Input
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="username"
          spellCheck={false}
          enterKeyHint="next"
          required
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          placeholder="Create a password"
          autoComplete="new-password"
          enterKeyHint="next"
          required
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
          enterKeyHint="done"
          required
          value={form.confirmPassword}
          onChange={handleChange}
          error={errors.confirmPassword}
        />

        <div className="flex flex-col gap-1">
          <div className="flex items-start gap-2.5">
            <input
              id="terms"
              name="agreeTerms"
              type="checkbox"
              checked={form.agreeTerms}
              onChange={handleChange}
              aria-invalid={errors.agreeTerms ? "true" : "false"}
              aria-describedby={errors.agreeTerms ? "terms-error" : undefined}
              className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-brand-700"
            />
            <label htmlFor="terms" className="text-xs leading-relaxed text-slate-600">
              I agree to the{" "}
              <Link
                to="/terms"
                className="font-semibold text-brand-700 hover:underline"
              >
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link
                to="/terms#privacy"
                className="font-semibold text-brand-700 hover:underline"
              >
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.agreeTerms && (
            <p
              id="terms-error"
              role="alert"
              className="text-xs font-medium text-red-600"
            >
              {errors.agreeTerms}
            </p>
          )}
        </div>

        <Button type="submit" disabled={submitting} className="mt-1 w-full">
          {submitting ? "Creating Account..." : "Create Account"}
        </Button>
      </form>
    </AuthCard>
  );
}
