import { useState } from 'react'
import { useBookings } from '../../context/BookingsContext.js'
import { barbers } from '../../data/fakeData.js'
import { formatDate, getShopNow } from '../../utils/dates.js'
import { getHours } from '../../utils/slots.js'
import BarberBookings from './BarberBookings.jsx'
import DayPicker from './DayPicker.jsx'

function Dashboard({ onLogout }) {
  const { bookings, cancelBooking } = useBookings()
  const [date, setDate] = useState(() => getShopNow().date)
  const dayBookings = bookings
    .filter((booking) => booking.date === date)
    .sort((a, b) => a.start - b.start)

  return (
    <>
      <div className="dashboard-head">
        <h1>Bookings</h1>
        <button type="button" className="btn-text" onClick={onLogout}>Log out</button>
      </div>
      <DayPicker date={date} onChange={setDate} />
      <p className="day-title" aria-live="polite">
        <strong>{formatDate(date)}</strong>
        <span>
          {getHours(date)
            ? `${dayBookings.length} ${dayBookings.length === 1 ? 'booking' : 'bookings'}`
            : 'Closed'}
        </span>
      </p>
      <div className="barber-grid">
        {barbers.map((barber) => (
          <BarberBookings
            key={barber.id}
            barber={barber}
            bookings={dayBookings.filter((booking) => booking.barberId === barber.id)}
            onCancel={cancelBooking}
          />
        ))}
      </div>
    </>
  )
}

export default Dashboard
