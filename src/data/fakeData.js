import { addDays, getShopNow, getWeekday } from '../utils/dates.js'

export const services = [
  { id: 'classic-cut', name: 'Classic Cut', price: 38, minutes: 30 },
  { id: 'skin-fade', name: 'Skin Fade', price: 45, minutes: 45 },
  { id: 'beard-trim', name: 'Beard Trim', price: 25, minutes: 30 },
  { id: 'hot-towel-shave', name: 'Hot Towel Shave', price: 42, minutes: 30 },
  { id: 'cut-and-beard', name: 'Cut & Beard', price: 60, minutes: 60 },
  { id: 'kids-cut', name: 'Kids Cut', price: 28, minutes: 30 },
]

export const barbers = [
  { id: 'marco', name: 'Marco' },
  { id: 'jay', name: 'Jay' },
  { id: 'dev', name: 'Dev' },
]

// Opening hours by weekday (0 = Sunday), in minutes after midnight. null = closed.
const WEEKDAY = { open: 10 * 60, close: 20 * 60 }
export const hours = {
  0: { open: 11 * 60, close: 17 * 60 },
  1: null,
  2: WEEKDAY,
  3: WEEKDAY,
  4: WEEKDAY,
  5: WEEKDAY,
  6: { open: 9 * 60, close: 18 * 60 },
}

// The next open days, starting today, so the fake bookings never go out of date.
const today = getShopNow().date
const openDays = Array.from({ length: 14 }, (_, i) => addDays(today, i)).filter(
  (date) => hours[getWeekday(date)],
)

const customers = [
  ['Sam Taylor', '(416) 555-0101'],
  ['Alex Morgan', '(416) 555-0102'],
  ['Chris Lee', '(416) 555-0103'],
  ['Jordan Smith', '(416) 555-0104'],
  ['Pat Singh', '(416) 555-0105'],
  ['Robin Garcia', '(416) 555-0106'],
]

// [service, barber, start time]. All of these fit inside every day's hours.
const busyDay = [
  ['skin-fade', 'marco', 11 * 60],
  ['classic-cut', 'marco', 13 * 60],
  ['cut-and-beard', 'marco', 15 * 60 + 30],
  ['beard-trim', 'jay', 11 * 60 + 30],
  ['cut-and-beard', 'jay', 14 * 60],
  ['kids-cut', 'dev', 12 * 60],
  ['hot-towel-shave', 'dev', 12 * 60 + 30],
  ['skin-fade', 'dev', 16 * 60],
]
const quietDay = [
  ['classic-cut', 'marco', 12 * 60],
  ['skin-fade', 'jay', 13 * 60 + 15],
  ['cut-and-beard', 'dev', 15 * 60],
]

// Jay is booked solid on the third open day, to show the "no times left" screen.
const FULL_DAY = 2
const fullDayHours = hours[getWeekday(openDays[FULL_DAY])]
const jaysFullDay = []
for (let start = fullDayHours.open; start < fullDayHours.close; start += 30) {
  jaysFullDay.push(['classic-cut', 'jay', start])
}

const bookingsByDay = [busyDay, quietDay, jaysFullDay, busyDay, quietDay, busyDay]

export const booked = bookingsByDay
  .flatMap((day, dayIndex) => day.map((details) => ({ details, date: openDays[dayIndex] })))
  .map(({ details: [serviceId, barberId, start], date }, i) => {
    const [customerName, phone] = customers[i % customers.length]
    return {
      id: `fake-${i + 1}`,
      serviceId,
      barberId,
      date,
      start,
      customerName,
      phone,
      createdAt: new Date().toISOString(),
    }
  })
