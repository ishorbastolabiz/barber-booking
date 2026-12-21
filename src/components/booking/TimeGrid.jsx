import { formatTime } from '../../utils/dates.js'

function TimeGrid({ slots, selected, onSelect }) {
  return (
    <div className="time-grid">
      {slots.map((start) => (
        <button
          key={start}
          type="button"
          className="option option-center"
          aria-pressed={selected === start}
          onClick={() => onSelect(start)}
        >
          <strong>{formatTime(start)}</strong>
        </button>
      ))}
    </div>
  )
}

export default TimeGrid
