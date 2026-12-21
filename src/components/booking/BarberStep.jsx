import { barbers } from '../../data/fakeData.js'
import { ANY_BARBER } from '../../utils/slots.js'

const choices = [{ id: ANY_BARBER, name: 'Any barber', note: 'Shows the most times' }, ...barbers]

function BarberStep({ selected, onSelect }) {
  return (
    <>
      <h1>Pick a barber</h1>
      <div className="options">
        {choices.map((barber) => (
          <button
            key={barber.id}
            type="button"
            className="option"
            aria-pressed={selected === barber.id}
            onClick={() => onSelect(barber.id)}
          >
            <span>
              <strong>{barber.name}</strong>
              {barber.note && <small>{barber.note}</small>}
            </span>
          </button>
        ))}
      </div>
    </>
  )
}

export default BarberStep
