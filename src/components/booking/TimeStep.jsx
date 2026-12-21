import { useBookings } from '../../context/BookingsContext.js'
import { formatDate, formatTime } from '../../utils/dates.js'
import { getBarber, getFreeSlots } from '../../utils/slots.js'

function TimeStep({ choices, slotTaken, onSelect, onChangeDay }) {
  const { bookings } = useBookings()
  const slots = getFreeSlots(choices, bookings)
  const barber = getBarber(choices.barberId)

  return (
    <>
      <h1>Pick a time</h1>
      <p className="muted">
        {formatDate(choices.date)}, {barber ? `with ${barber.name}` : 'any barber'}
      </p>
      {slotTaken && (
        <p className="notice" role="alert">
          Sorry, that time is no longer available. Please pick another.
        </p>
      )}
      {slots.length > 0 ? (
        <div className="time-grid">
          {slots.map((start) => (
            <button
              key={start}
              type="button"
              className="option option-center"
              aria-pressed={choices.start === start}
              onClick={() => onSelect(start)}
            >
              <strong>{formatTime(start)}</strong>
            </button>
          ))}
        </div>
      ) : (
        <div className="empty">
          <p>
            No times left on this day. Try another day{barber && ', or go back and pick another barber'}.
          </p>
          <button type="button" className="btn" onClick={onChangeDay}>Pick another day</button>
        </div>
      )}
    </>
  )
}

export default TimeStep
