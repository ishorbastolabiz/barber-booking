import { formatDate, getShopNow } from '../../utils/dates.js'
import { getOpenDays } from '../../utils/slots.js'

function DayStep({ selected, onSelect }) {
  const today = getShopNow().date

  return (
    <>
      <h1>Pick a day</h1>
      <p className="muted">We're closed on Mondays.</p>
      <div className="day-grid">
        {getOpenDays(today).map((date) => (
          <button
            key={date}
            type="button"
            className="option option-center"
            aria-pressed={selected === date}
            onClick={() => onSelect(date)}
          >
            <span>
              <small>{date === today ? 'Today' : formatDate(date, { weekday: 'short' })}</small>
              <strong>{formatDate(date, { month: 'short', day: 'numeric' })}</strong>
            </span>
          </button>
        ))}
      </div>
    </>
  )
}

export default DayStep
