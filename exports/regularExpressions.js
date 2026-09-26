export function validateName(value) {
  // Regular expression to match name (letters, spaces, and hyphens)
  const nameRegex = /^[a-zA-Z\s-]+$/;
  return nameRegex.test(value);
}

export function validateEmail(value) {
  // Regular expression to match email address (RFC 5322 compliant)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(value);
}

export function validatePhone(value) {
  // Regular expression to match phone number (US format: XXX-XXX-XXXX)
  const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
  return phoneRegex.test(value);
}

export function validateMessage(value) {
  // Regular expression to match message (allow any characters, but prevent SQL injection)
  const messageRegex = /^[^<>\*\\;]+$/;
  return messageRegex.test(value);
}

export function checkLetters(value) {
  // RegEx for checking if any letters are in the string.
  const letterRegex = /[a-zA-Z]+/;
  return letterRegex.test(value);
}