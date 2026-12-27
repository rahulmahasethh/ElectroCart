const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ALLOWED_CATEGORIES = [
  "Laptops",
  "Smartphones",
  "Headphones",
  "Accessories",
  "Smart Devices",
];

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

  if (acceptedTerms !== true && acceptedTerms !== "true") {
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

export function validateProduct(body) {
  const { name, category, brand, price, stock, specs } = body ?? {};

  if (
    typeof name !== "string" ||
    typeof category !== "string" ||
    typeof brand !== "string" ||
    typeof specs !== "string"
  ) {
    return "Product name, category, brand, and specs are required";
  }

  if (name.trim().length < 2 || name.trim().length > 150) {
    return "Product name must be between 2 and 150 characters";
  }

  if (!ALLOWED_CATEGORIES.includes(category.trim())) {
    return `Category must be one of: ${ALLOWED_CATEGORIES.join(", ")}`;
  }

  if (brand.trim().length < 2 || brand.trim().length > 80) {
    return "Brand must be between 2 and 80 characters";
  }

  const parsedPrice = Number(price);
  if (!Number.isInteger(parsedPrice) || parsedPrice <= 0) {
    return "Price must be a whole number greater than 0";
  }

  const parsedStock = stock === undefined || stock === "" ? 10 : Number(stock);
  if (!Number.isInteger(parsedStock) || parsedStock < 0) {
    return "Stock must be 0 or greater";
  }

  if (specs.trim().length < 5) {
    return "Specifications must be at least 5 characters";
  }

  return null;
}

export function validateForgot(body) {
  const { email } = body ?? {};
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Please enter a valid email address";
  }
  return null;
}

export function validateReset(body) {
  const { token, password } = body ?? {};
  if (typeof token !== "string" || token.trim().length < 10) {
    return "Reset link is invalid or incomplete";
  }
  if (typeof password !== "string" || password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}
