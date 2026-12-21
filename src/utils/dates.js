// Dates are 'YYYY-MM-DD' strings. Times are minutes after midnight (600 = 10 am).
// "Today" and "now" always use the shop's time zone, not the customer's.
const SHOP_TIME_ZONE = 'America/Toronto'

export function getShopNow() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: SHOP_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (type) => parts.find((part) => part.type === type).value

  return {
    date: `${get('year')}-${get('month')}-${get('day')}`,
    minutes: Number(get('hour')) * 60 + Number(get('minute')),
  }
}

// Read and format date strings in UTC so they never shift by a day.
const toUtcDate = (date) => new Date(`${date}T00:00:00Z`)

export function addDays(date, count) {
  const result = toUtcDate(date)
  result.setUTCDate(result.getUTCDate() + count)
  return result.toISOString().slice(0, 10)
}

// 0 = Sunday, 6 = Saturday
export function getWeekday(date) {
  return toUtcDate(date).getUTCDay()
}

export function formatDate(date, options = { weekday: 'long', month: 'long', day: 'numeric' }) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' }).format(toUtcDate(date))
}

export function formatTime(minutes) {
  const hours = Math.floor(minutes / 60)
  const mins = String(minutes % 60).padStart(2, '0')
  return `${hours % 12 || 12}:${mins} ${hours < 12 ? 'am' : 'pm'}`
}

// The database stores times as 'HH:MM:SS'.
export function parseTime(time) {
  const [hours, minutes] = time.split(':').map(Number)
  return hours * 60 + minutes
}

export function toTimeString(minutes) {
  const pad = (number) => String(number).padStart(2, '0')
  return `${pad(Math.floor(minutes / 60))}:${pad(minutes % 60)}`
}
