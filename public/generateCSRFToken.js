export function generateCSRFToken(date) {
  return `token-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
