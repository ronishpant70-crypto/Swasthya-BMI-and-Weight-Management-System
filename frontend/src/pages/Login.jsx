import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthCard from "../components/auth/AuthCard";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import PasswordInput from "../components/ui/PasswordInput";
import { loginUser } from "../api/auth";
import { useAuth } from "../context/useAuth";
import { validateLogin } from "../utils/validators";

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus({ type: "", message: "" });

    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const data = await loginUser({
        email: form.email.trim(),
        password: form.password,
      });

      setUser(data.user ?? null);
      setStatus({
        type: "success",
        message: `Welcome back, ${data.user?.full_name || "User"}!`,
      });
      setTimeout(() => navigate("/dashboard"), 700);
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message || "Unable to sign in. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Sign in to continue your health journey"
      footer={
        <>
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-brand-700 hover:underline"
          >
            Sign Up
          </Link>
        </>
      }
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Sign in form"
        className="flex flex-col gap-4"
      >
        <Alert type={status.type || "error"}>{status.message}</Alert>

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
          maxLength={255}
          value={form.email}
          onChange={handleChange}
          error={errors.email}
        />

        <PasswordInput
          id="password"
          name="password"
          label="Password"
          labelRight={
            <Link
              to="/terms#account-help"
              className="text-xs font-semibold text-brand-700 hover:underline"
            >
              Forgot password?
            </Link>
          }
          placeholder="Enter your password"
          autoComplete="current-password"
          enterKeyHint="done"
          required
          maxLength={72}
          value={form.password}
          onChange={handleChange}
          error={errors.password}
        />

        <Button type="submit" disabled={submitting} className="mt-1 w-full">
          {submitting ? "Signing In..." : "Sign In"}
        </Button>
      </form>
    </AuthCard>
  );
}
