const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(value) {
  if (!value.trim()) return 'Email is required.';
  if (!EMAIL_RE.test(value.trim())) return 'Enter a valid email address.';
  return '';
}

export function validateRequired(value, label = 'This field') {
  if (!value || !value.trim()) return `${label} is required.`;
  return '';
}

export function validateFullName(value) {
  if (!value || !value.trim()) return 'Full name is required.';
  if (value.trim().length < 2) return 'Name must be at least 2 characters.';
  return '';
}

// Returns a 0-4 strength score plus the checklist used to compute it.
export function getPasswordStrength(password) {
  const checks = {
    length: password.length >= 8,
    lower: /[a-z]/.test(password),
    upper: /[A-Z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[^A-Za-z0-9]/.test(password),
  };
  const score = Object.values(checks).filter(Boolean).length;
  let label = 'Very weak';
  if (score >= 5) label = 'Strong';
  else if (score === 4) label = 'Good';
  else if (score === 3) label = 'Fair';
  else if (score === 2) label = 'Weak';
  return { score, label, checks };
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  const { checks } = getPasswordStrength(password);
  if (!checks.length) return 'Password must be at least 8 characters.';
  if (!checks.upper || !checks.lower) return 'Include both upper and lower case letters.';
  if (!checks.number) return 'Include at least one number.';
  if (!checks.special) return 'Include at least one special character.';
  return '';
}

export function validateConfirmPassword(password, confirm) {
  if (!confirm) return 'Please confirm your password.';
  if (password !== confirm) return 'Passwords do not match.';
  return '';
}
