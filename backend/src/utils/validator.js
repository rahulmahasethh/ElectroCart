const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password, confirmPassword, acceptedTerms } = body ?? {};

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Full name, email, and password are required";
  }

  if (name.trim().length < 2) {
    return "Full name must be at least 2 characters";
  }

  if (name.trim().length > 100) {
    return "Full name must be at most 100 characters";
  }

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Please enter a valid email address";
  }

  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }

  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }

  if (confirmPassword !== undefined && confirmPassword !== password) {
    return "Passwords do not match";
  }

  if (acceptedTerms !== true) {
    return "You must agree to the Terms and Conditions to register";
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

  if (!EMAIL_REGEX.test(email.trim())) {
    return "Please enter a valid email address";
  }

  return null;
}
