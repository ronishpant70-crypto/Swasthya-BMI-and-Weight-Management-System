const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const VALID_GENDERS = new Set(["male", "female", "other"]);
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

export function validateRegister(body) {
  const fullName = body?.full_name ?? body?.name;
  const { email, password, gender, date_of_birth, height_cm } = body ?? {};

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
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }

  if (gender !== undefined && gender !== null && gender !== "") {
    if (
      typeof gender !== "string" ||
      !VALID_GENDERS.has(gender.trim().toLowerCase())
    ) {
      return "Gender must be male, female, or other";
    }
  }

  if (
    date_of_birth !== undefined &&
    date_of_birth !== null &&
    date_of_birth !== ""
  ) {
    if (typeof date_of_birth !== "string" || !DATE_REGEX.test(date_of_birth)) {
      return "Date of birth must be in YYYY-MM-DD format";
    }
    const parsedDate = new Date(date_of_birth);
    if (Number.isNaN(parsedDate.getTime()) || parsedDate > new Date()) {
      return "Date of birth must be a valid past date";
    }
  }

  if (height_cm !== undefined && height_cm !== null && height_cm !== "") {
    const height = Number(height_cm);
    if (!Number.isFinite(height) || height < 50 || height > 280) {
      return "Height must be between 50 and 280 cm";
    }
  }

  return null;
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
  return null;
}
