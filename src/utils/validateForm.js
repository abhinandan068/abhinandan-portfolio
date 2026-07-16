export function validateContactForm({ name, email, message }) {
  const errors = {}

  if (!name || name.trim().length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!email || !emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!message || message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}
