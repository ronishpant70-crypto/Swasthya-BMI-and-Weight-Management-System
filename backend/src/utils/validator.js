const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_GENDERS = new Set(["male", "female", "other"]);
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

function validateOptionalDate(value, label) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string" || !DATE_REGEX.test(value)) {
    return `${label} must be in YYYY-MM-DD format`;
  }
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) {
    return `${label} must be a valid date`;
  }
  return null;
}

export function validateProfileFields({ gender, date_of_birth, height_cm }) {
  if (gender !== undefined && gender !== null && gender !== "") {
    if (
      typeof gender !== "string" ||
      !VALID_GENDERS.has(gender.trim().toLowerCase())
    ) {
      return "Gender must be male, female, or other";
    }
  }

  const dobError = validateOptionalDate(date_of_birth, "Date of birth");
  if (dobError) return dobError;
  if (date_of_birth && new Date(date_of_birth) > new Date()) {
    return "Date of birth must be a valid past date";
  }

  if (height_cm !== undefined && height_cm !== null && height_cm !== "") {
    const height = Number(height_cm);
    if (!Number.isFinite(height) || height < 50 || height > 280) {
      return "Height must be between 50 and 280 cm";
    }
  }

  return null;
}

export function validateRegister(body) {
  const fullName = body?.full_name ?? body?.name;
  const { email, password } = body ?? {};

  if (
    typeof fullName !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Full name, email and password are required";
  }
  if (fullName.trim().length < 2) {
    return "Full name must be at least 2 characters";
  }
  if (fullName.trim().length > 100) {
    return "Full name must be at most 100 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (email.trim().length > 255) {
    return "Email must be at most 255 characters";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }

  return validateProfileFields(body ?? {});
}

export function validateStudent(body) {
  const { name, course } = body ?? {};
  if (typeof name !== "string" || name.trim().length < 2) {
    return "Student name must be at least 2 characters";
  }
  if (name.trim().length > 100) {
    return "Student name must be at most 100 characters";
  }
  if (typeof course !== "string" || !course.trim()) {
    return "Course is required";
  }
  if (course.trim().length > 100) {
    return "Course must be at most 100 characters";
  }
  return null;
}

export function validateProfileUpdate(body) {
  const fullName = body?.full_name ?? body?.name;
  if (
    fullName !== undefined &&
    (typeof fullName !== "string" || fullName.trim().length < 2)
  ) {
    return "Full name must be at least 2 characters";
  }
  return validateProfileFields(body ?? {});
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (email.trim().length > 255) {
    return "Email must be at most 255 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}

export function validateWeightRecord(body) {
  const { weight_kg, height_cm, record_date, note } = body ?? {};
  const weight = Number(weight_kg);
  if (!Number.isFinite(weight) || weight < 20 || weight > 400) {
    return "Weight must be between 20 and 400 kg";
  }

  if (height_cm !== undefined && height_cm !== null && height_cm !== "") {
    const height = Number(height_cm);
    if (!Number.isFinite(height) || height < 50 || height > 280) {
      return "Height must be between 50 and 280 cm";
    }
  }

  const dateError = validateOptionalDate(record_date, "Record date");
  if (dateError) return dateError;

  if (note !== undefined && note !== null && String(note).length > 255) {
    return "Note must be at most 255 characters";
  }

  return null;
}

export function validateGoal(body) {
  const { target_weight_kg, start_date, target_date } = body ?? {};
  const targetWeight = Number(target_weight_kg);
  if (!Number.isFinite(targetWeight) || targetWeight < 20 || targetWeight > 400) {
    return "Target weight must be between 20 and 400 kg";
  }

  const startError = validateOptionalDate(start_date, "Start date");
  if (startError) return startError;

  const targetError = validateOptionalDate(target_date, "Target date");
  if (targetError) return targetError;

  if (start_date && target_date && new Date(target_date) < new Date(start_date)) {
    return "Target date cannot be earlier than start date";
  }

  return null;
}
