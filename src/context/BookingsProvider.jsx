import { useState } from 'react'
import { booked } from '../data/fakeData.js'
import { findFreeBarber, getFreeSlots } from '../utils/slots.js'
import { BookingsContext } from './BookingsContext.js'

// Holds the bookings in memory for now. Supabase will replace the insides of this file.
function BookingsProvider({ children }) {
  const [bookings, setBookings] = useState(booked)

  // Returns the saved booking, or null if the time is no longer free.
  function addBooking(request) {
    if (!getFreeSlots(request, bookings).includes(request.start)) return null

    const booking = {
      ...request,
      id: String(Date.now()),
      barberId: findFreeBarber(request, bookings).id,
      createdAt: new Date().toISOString(),
    }
    setBookings([...bookings, booking])
    return booking
  }

  function cancelBooking(id) {
    setBookings((current) => current.filter((booking) => booking.id !== id))
  }

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
  )
}

export default BookingsProvider
