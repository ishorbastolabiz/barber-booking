import { supabase } from '../lib/supabase.js'
import { parseTime, toTimeString } from '../utils/dates.js'
import { ANY_BARBER } from '../utils/slots.js'

// Errors from create_booking that mean "that time can't be booked, pick another".
const TIME_UNAVAILABLE = ['SLOT_TAKEN', 'PAST_TIME', 'CLOSED_DAY', 'TOO_FAR_AHEAD', 'OUTSIDE_HOURS']

// Supabase returns errors instead of throwing them. This throws, so callers can catch.
async function run(query) {
  const { data, error } = await query
  if (error) throw error
  return data
}

export async function loadShop() {
  const [barbers, services] = await Promise.all([
    run(supabase.from('barbers').select('id, name').order('sort_order')),
    run(supabase.from('services').select('id, name, price, minutes').order('sort_order')),
  ])
  return { barbers, services }
}

// Only barbers and times: customer details never reach the booking page.
export async function getTakenTimes(date) {
  const rows = await run(supabase.rpc('get_taken_times', { p_date: date }))
  return rows.map((row) => ({
    barberId: row.barber_id,
    start: parseTime(row.start_time),
    end: parseTime(row.end_time),
  }))
}

// Returns the saved booking, or null if the time is no longer available.
// Throws for anything else. error.message is the code from create_booking, such as TOO_BUSY.
export async function createBooking(request) {
  try {
    const [saved] = await run(
      supabase.rpc('create_booking', {
        p_service_id: request.serviceId,
        p_barber_id: request.barberId === ANY_BARBER ? null : request.barberId,
        p_date: request.date,
        p_start: toTimeString(request.start),
        p_customer_name: request.customerName,
        p_phone: request.phone,
      }),
    )
    return { ...request, id: saved.id, barberId: saved.barber_id }
  } catch (error) {
    if (TIME_UNAVAILABLE.includes(error.message)) return null
    throw error
  }
}

// ----- Owner only: the database refuses these for everyone else -----

export const checkOwner = () => run(supabase.rpc('is_owner'))

export async function getBookings(date) {
  const rows = await run(
    supabase
      .from('bookings')
      .select('id, service_id, barber_id, start_time, end_time, customer_name, phone')
      .eq('booking_date', date)
      .order('start_time'),
  )
  return rows.map((row) => ({
    id: row.id,
    serviceId: row.service_id,
    barberId: row.barber_id,
    start: parseTime(row.start_time),
    end: parseTime(row.end_time),
    customerName: row.customer_name,
    phone: row.phone,
  }))
}

export const cancelBooking = (id) => run(supabase.from('bookings').delete().eq('id', id))
