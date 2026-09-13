export function validatePhoneNumber(value) {
  return /^\d{3}-\d{3}-\d{4}$/.test(value.trim());
}

export function validateEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function validateName(value) {
  return value.trim().length >= 2;
}
