import { barbers, hours, services } from '../data/fakeData.js'
import { addDays, getShopNow, getWeekday } from './dates.js'

export const ANY_BARBER = 'any'
const SLOT_MINUTES = 15
const DAYS_AHEAD = 14

export const getService = (id) => services.find((service) => service.id === id)
export const getBarber = (id) => barbers.find((barber) => barber.id === id)
export const getHours = (date) => hours[getWeekday(date)]

export function getOpenDays(today = getShopNow().date) {
  return Array.from({ length: DAYS_AHEAD }, (_, i) => addDays(today, i)).filter(getHours)
}

function isBarberFree(barberId, date, start, end, bookings) {
  return !bookings.some((booking) => {
    if (booking.barberId !== barberId || booking.date !== date) return false
    const bookingEnd = booking.start + getService(booking.serviceId).minutes
    return start < bookingEnd && end > booking.start
  })
}

// The barber who would take this booking, or undefined if nobody is free.
export function findFreeBarber({ serviceId, barberId, date, start }, bookings) {
  const end = start + getService(serviceId).minutes
  return barbers.find(
    (barber) =>
      (barberId === ANY_BARBER || barber.id === barberId) &&
      isBarberFree(barber.id, date, start, end, bookings),
  )
}

// Start times that are still ahead, finish by closing time and have a free barber.
export function getFreeSlots({ serviceId, barberId, date }, bookings, now = getShopNow()) {
  const dayHours = getHours(date)
  if (!dayHours || date < now.date) return []

  const lastStart = dayHours.close - getService(serviceId).minutes
  const slots = []
  for (let start = dayHours.open; start <= lastStart; start += SLOT_MINUTES) {
    const isPast = date === now.date && start <= now.minutes
    if (!isPast && findFreeBarber({ serviceId, barberId, date, start }, bookings)) {
      slots.push(start)
    }
  }
  return slots
}
