import { addDays } from '../../utils/dates.js'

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
        onChange={(event) => event.target.value && onChange(event.target.value)}
      />
      <button type="button" className="btn-outline" aria-label="Next day" onClick={() => onChange(addDays(date, 1))}>
        →
      </button>
    </div>
  )
}

export default DayPicker
