import { useState } from 'react'
import { useShop } from '../../context/ShopContext.js'
import { formatTime } from '../../utils/dates.js'
import ErrorMessage from '../ErrorMessage.jsx'

function BookingCard({ booking, onCancel }) {
  const { getService } = useShop()
  const [isAsking, setIsAsking] = useState(false)
  const [isCancelling, setIsCancelling] = useState(false)
  const [hasFailed, setHasFailed] = useState(false)

  // When this works, the list reloads and this card disappears.
  async function cancel() {
    setHasFailed(false)
    setIsCancelling(true)
    try {
      await onCancel(booking.id)
    } catch {
      setHasFailed(true)
      setIsCancelling(false)
    }
  }

  return (
    <article className="booking-card">
      <h3>{formatTime(booking.start)} – {formatTime(booking.end)}</h3>
      <p>{getService(booking.serviceId)?.name}</p>
      <p>
        {booking.customerName}, <a href={`tel:${booking.phone.replace(/\D/g, '')}`}>{booking.phone}</a>
      </p>
      {isAsking ? (
        <div className="cancel-check" role="group" aria-label="Cancel this booking?">
          <p>Cancel this booking?</p>
          <button type="button" className="btn" disabled={isCancelling} onClick={cancel}>
            {isCancelling ? 'Cancelling...' : 'Yes, cancel'}
          </button>
          <button
            type="button"
            className="btn-outline"
            disabled={isCancelling}
            onClick={() => {
              setIsAsking(false)
              setHasFailed(false)
            }}
          >
            Keep it
          </button>
          {hasFailed && <ErrorMessage>We couldn't cancel this booking. Please try again.</ErrorMessage>}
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
