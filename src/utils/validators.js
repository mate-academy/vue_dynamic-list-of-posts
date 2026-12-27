const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const required = (label) => (value) =>
  value ? '' : `${label} is required`;

export const email = (value) => {
  if (!value) {
    return 'Email is required';
  }

  return EMAIL_PATTERN.test(value) ? '' : 'Email is not valid';
};
