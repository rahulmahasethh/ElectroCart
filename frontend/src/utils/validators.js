const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const PRODUCT_CATEGORIES = [
  "Laptops",
  "Smartphones",
  "Headphones",
  "Accessories",
  "Smart Devices",
];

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
  name,
  email,
  password,
  confirmPassword,
  acceptedTerms,
}) {
  const errors = {};

  if (name.trim().length < 2) {
    errors.name = "Full name must be at least 2 characters";
  } else if (name.trim().length > 100) {
    errors.name = "Full name must be at most 100 characters";
  }

  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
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

  if (!acceptedTerms) {
    errors.acceptedTerms = "You must agree to the Terms and Conditions";
  }

  return errors;
}

export function validateProduct({ name, category, brand, price, stock, specs }) {
  const errors = {};

  if (!name || name.trim().length < 2) {
    errors.name = "Product name must be at least 2 characters";
  } else if (name.trim().length > 150) {
    errors.name = "Product name must be at most 150 characters";
  }

  if (!PRODUCT_CATEGORIES.includes(category)) {
    errors.category = "Please select a valid category";
  }

  if (!brand || brand.trim().length < 2) {
    errors.brand = "Brand must be at least 2 characters";
  }

  const parsedPrice = Number(price);
  if (!Number.isInteger(parsedPrice) || parsedPrice <= 0) {
    errors.price = "Price must be a whole number greater than 0";
  }

  if (stock !== "" && stock !== undefined) {
    const parsedStock = Number(stock);
    if (!Number.isInteger(parsedStock) || parsedStock < 0) {
      errors.stock = "Stock must be 0 or greater";
    }
  }

  if (!specs || specs.trim().length < 5) {
    errors.specs = "Specifications must be at least 5 characters";
  }

  return errors;
}

export function validateForgot({ email }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = "Email is required";
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = "Enter a valid email address";
  }
  return errors;
}

export function validateReset({ password, confirmPassword }) {
  const errors = {};
  if (password.length < 8) {
    errors.password = "Password must be at least 8 characters";
  } else if (password.length > 72) {
    errors.password = "Password must be at most 72 characters";
  }
  if (!confirmPassword) {
    errors.confirmPassword = "Please confirm your new password";
  } else if (confirmPassword !== password) {
    errors.confirmPassword = "Passwords do not match";
  }
  return errors;
}
