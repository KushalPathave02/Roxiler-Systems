import { passwordPattern, validateName } from './constants'

export const validationMessages = {
  name: 'Name must be 20–60 characters.',
  email: 'Enter a valid email address.',
  address: 'Address must be 400 characters or fewer.',
  password: 'Password must be 8–16 characters with an uppercase letter and a symbol.',
  rating: 'Choose a rating from 1 to 5.',
}

export function validateRegistration(values: { name: string; email: string; address: string; password: string }) {
  if (!validateName(values.name)) return validationMessages.name
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) return validationMessages.email
  if (values.address.length > 400) return validationMessages.address
  if (!passwordPattern.test(values.password)) return validationMessages.password
  return null
}
