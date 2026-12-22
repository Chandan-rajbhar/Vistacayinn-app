export function validateEmail(email) {
  if (!email || !email.trim()) return 'Email address is required.';
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!re.test(email.trim())) return 'Please enter a valid email address.';
  return '';
}

export function validatePassword(password) {
  if (!password) return 'Password is required.';
  if (password.length < 8) return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(password) || !/[0-9]/.test(password)) {
    return 'Include at least 1 uppercase letter and 1 number.';
  }
  return '';
}

export function validateRequired(value, label) {
  if (!value || !String(value).trim()) return `${label} is required.`;
  return '';
}

export function validatePhone(phone) {
  if (!phone || !phone.trim()) return 'Phone number is required.';
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10) return 'Please enter a valid 10-digit phone number.';
  return '';
}
