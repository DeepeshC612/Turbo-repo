export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

export function isValidName(name: string): boolean {
  return name.trim().length >= 2;
}

export function validateUserInput(input: { name: string; email: string }): string[] {
  const errors: string[] = [];

  if (!isValidName(input.name)) {
    errors.push('Name must be at least 2 characters long');
  }

  if (!isValidEmail(input.email)) {
    errors.push('Invalid email format');
  }

  return errors;
}
