const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const INDIAN_MOBILE_REGEX = /^[6-9]\d{9}$/;

/**
 * Normalizes a phone number string by stripping spaces, hyphens, and leading +91/0.
 *
 * @param {string} value - Raw phone input.
 * @returns {string} Normalized 10-digit candidate string.
 */
export function normalizeIndianPhone(value) {
  const digits = String(value || '').replace(/[\s()-]/g, '');
  if (digits.startsWith('+91')) {
    return digits.slice(3);
  }
  if (digits.startsWith('91') && digits.length === 12) {
    return digits.slice(2);
  }
  if (digits.startsWith('0') && digits.length === 11) {
    return digits.slice(1);
  }
  return digits;
}

/**
 * Validates seller login form fields.
 *
 * @param {{ email: string, password: string }} values
 * @returns {Record<string, string>} Field-level error messages.
 */
export function validateLoginForm(values) {
  const errors = {};
  const email = values.email.trim();

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Please enter your password.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  return errors;
}

/**
 * Validates seller registration form fields.
 *
 * @param {{
 *   fullName: string,
 *   businessName: string,
 *   phone: string,
 *   email: string,
 *   password: string,
 *   confirmPassword: string,
 * }} values
 * @returns {Record<string, string>} Field-level error messages.
 */
export function validateRegisterForm(values) {
  const errors = {};
  const fullName = values.fullName.trim();
  const businessName = values.businessName.trim();
  const normalizedPhone = normalizeIndianPhone(values.phone);
  const email = values.email.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!businessName) {
    errors.businessName = 'Please enter your home business or shop name.';
  } else if (businessName.length < 2) {
    errors.businessName = 'Business name must be at least 2 characters.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Please enter your WhatsApp mobile number.';
  } else if (!INDIAN_MOBILE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.password) {
    errors.password = 'Please create a password.';
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.';
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}
