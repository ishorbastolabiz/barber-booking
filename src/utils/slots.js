import { hours } from '../data/hours.js'
import { addDays, getShopNow, getWeekday } from './dates.js'

export const ANY_BARBER = 'any'
const SLOT_MINUTES = 15
const DAYS_AHEAD = 14

export const getHours = (date) => hours[getWeekday(date)]

export function getOpenDays(today = getShopNow().date) {
  return Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(today, i)).filter(getHours)
}

// Start times that are still ahead, finish by closing time and have a free barber.
// `barberIds` are the barbers who could do it. `takenTimes` is that day's { barberId, start, end }.
export function getFreeSlots({ date, minutes, barberIds, takenTimes }, now = getShopNow()) {
  const dayHours = getHours(date)
  if (!dayHours || date < now.date) return []

  const isFree = (barberId, start) =>
    !takenTimes.some(
      (taken) =>
        taken.barberId === barberId && start < taken.end && start + minutes > taken.start,
    )

  const slots = []
  for (let start = dayHours.open; start + minutes <= dayHours.close; start += SLOT_MINUTES) {
    const isPast = date === now.date && start <= now.minutes
    if (!isPast && barberIds.some((barberId) => isFree(barberId, start))) slots.push(start)
  }
  return slots
}
