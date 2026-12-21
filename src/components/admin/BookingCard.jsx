import { useState } from 'react'
import { formatTime } from '../../utils/dates.js'
import { getService } from '../../utils/slots.js'

function BookingCard({ booking, onCancel }) {
  const [isAsking, setIsAsking] = useState(false)
  const service = getService(booking.serviceId)

  return (
    <article className="booking-card">
      <h3>{formatTime(booking.start)} – {formatTime(booking.start + service.minutes)}</h3>
      <p>{service.name}</p>
      <p>
        {booking.customerName}, <a href={`tel:${booking.phone.replace(/\D/g, '')}`}>{booking.phone}</a>
      </p>
      {isAsking ? (
        <div className="cancel-check" role="group" aria-label="Cancel this booking?">
          <p>Cancel this booking?</p>
          <button type="button" className="btn" onClick={() => onCancel(booking.id)}>Yes, cancel</button>
          <button type="button" className="btn-outline" onClick={() => setIsAsking(false)}>Keep it</button>
        </div>
      ) : (
        <button
          type="button"
          className="btn-outline"
          aria-label={`Cancel ${booking.customerName} at ${formatTime(booking.start)}`}
          onClick={() => setIsAsking(true)}
        >
          Cancel
        </button>
      )}
    </article>
  )
}

export default BookingCard
