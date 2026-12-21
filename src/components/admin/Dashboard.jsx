import { useCallback, useState } from 'react'
import { useShop } from '../../context/ShopContext.js'
import { cancelBooking, getBookings } from '../../data/api.js'
import { useLoad } from '../../hooks/useLoad.js'
import { formatDate, getShopNow } from '../../utils/dates.js'
import { getHours } from '../../utils/slots.js'
import ErrorMessage from '../ErrorMessage.jsx'
import Loading from '../Loading.jsx'
import BarberBookings from './BarberBookings.jsx'
import DayPicker from './DayPicker.jsx'
import LogOutButton from './LogOutButton.jsx'

function Dashboard() {
  const { barbers } = useShop()
  const [date, setDate] = useState(() => getShopNow().date)
  const loadDay = useCallback(() => getBookings(date), [date])
  const { data: bookings, error, isLoading, reload } = useLoad(loadDay)

  async function cancel(id) {
    await cancelBooking(id)
    reload()
  }

  return (
    <>
      <div className="dashboard-head">
        <h1>Bookings</h1>
        <LogOutButton />
      </div>
      <DayPicker date={date} onChange={setDate} />
      <p className="day-title" aria-live="polite">
        <strong>{formatDate(date)}</strong>
        {!getHours(date) && !bookings?.length && <span>Closed</span>}
        {getHours(date) && bookings && (
          <span>{bookings.length} {bookings.length === 1 ? 'booking' : 'bookings'}</span>
        )}
      </p>
      {isLoading && <Loading>Loading bookings...</Loading>}
      {error && (
        <ErrorMessage onRetry={reload}>We couldn't load the bookings. Please try again.</ErrorMessage>
      )}
      {bookings && (
        <div className="barber-grid">
          {barbers.map((barber) => (
            <BarberBookings
              key={barber.id}
              barber={barber}
              bookings={bookings.filter((booking) => booking.barberId === barber.id)}
              onCancel={cancel}
            />
          ))}
        </div>
      )}
    </>
  )
}

export default Dashboard
