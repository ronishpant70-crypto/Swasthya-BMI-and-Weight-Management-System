const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  if (!password) {
    errors.password = "Password is required";
  }
  return errors;
}

export function validateRegister({
  full_name,
  email,
  password,
  confirmPassword,
  agreeTerms,
  avatar,
}) {
  const errors = {};

  if (!full_name.trim()) {
    errors.full_name = "Full name is required";
  } else if (full_name.trim().length < 2) {
    errors.full_name = "Full name must be at least 2 characters";
  } else if (full_name.trim().length > 100) {
    errors.full_name = "Full name must be at most 100 characters";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  } else if (email.trim().length > 255) {
    errors.email = "Email must be at most 255 characters";
  }

  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }

  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your password";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }

  if (!agreeTerms) {
    errors.agreeTerms =
      "You must agree to the Terms & Conditions and Privacy Policy";
  }

  if (!avatar) {
    errors.avatar = "A profile picture is required";
  } else if (!['image/jpeg', 'image/png', 'image/webp'].includes(avatar.type)) {
    errors.avatar = "Choose a JPG, PNG or WebP image";
  } else if (avatar.size > 2 * 1024 * 1024) {
    errors.avatar = "The image must be 2 MB or smaller";
  }

  return errors;
}

export function validateStudent({ name, course }) {
  const errors = {};
  const normalizedName = typeof name === "string" ? name.trim() : "";
  const normalizedCourse = typeof course === "string" ? course.trim() : "";

  if (normalizedName.length < 2) {
    errors.name = "Name must be at least 2 characters";
  } else if (normalizedName.length > 100) {
    errors.name = "Name must be at most 100 characters";
  }
  if (!normalizedCourse) {
    errors.course = "Course is required";
  } else if (normalizedCourse.length > 100) {
    errors.course = "Course must be at most 100 characters";
  }

  return errors;
}
