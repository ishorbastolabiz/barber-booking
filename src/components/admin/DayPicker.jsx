import { addDays } from '../../utils/dates.js'

// Date boxes allow 5 and 6 digit years, which the rest of the app can't show.
const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value)

function DayPicker({ date, onChange }) {
  return (
    <div className="day-picker">
      <button type="button" className="btn-outline" aria-label="Previous day" onClick={() => onChange(addDays(date, -1))}>
        ←
      </button>
      <input
        type="date"
        aria-label="Day to show"
        value={date}
        onChange={(event) => isDate(event.target.value) && onChange(event.target.value)}
      />
      <button type="button" className="btn-outline" aria-label="Next day" onClick={() => onChange(addDays(date, 1))}>
        →
      </button>
    </div>
  )
}

export default DayPicker
