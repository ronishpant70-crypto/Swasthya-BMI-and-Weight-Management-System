import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateUserRecord } from "../../utils/validators";
export default function UserRecordForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    name: initial?.name ?? "",
    plan: initial?.plan ?? "",
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((current) => ({ ...current, [name]: value }));
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: "" }));
    }
  }
  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateUserRecord(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await onSubmit({ name: form.name.trim(), plan: form.plan.trim() });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold text-slate-100">{title}</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert>{serverError}</Alert>
        <Input
          id="user-record-name"
          name="name"
          label="Name"
          placeholder="User name"
          minLength={2}
          maxLength={100}
          required
          value={form.name}
          onChange={handleChange}
          error={errors.name}
        />
        <Input
          id="user-record-plan"
          name="plan"
          label="Plan"
          placeholder="For example Active or Balanced"
          maxLength={100}
          required
          value={form.plan}
          onChange={handleChange}
          error={errors.plan}
        />
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}
