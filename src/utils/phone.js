// Returns '(416) 555-0123', or null if it isn't a 10-digit number (a leading 1 is fine).
export function formatPhone(input) {
  const digits = input.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '')
  if (digits.length !== 10) return null
  return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
}
