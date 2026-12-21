import BookingCard from './BookingCard.jsx'

function BarberBookings({ barber, bookings, onCancel }) {
  return (
    <section>
      <h2>{barber.name}</h2>
      {bookings.length === 0 && <p className="muted">No bookings</p>}
      {bookings.map((booking) => (
        <BookingCard key={booking.id} booking={booking} onCancel={onCancel} />
      ))}
    </section>
  )
}

export default BarberBookings
