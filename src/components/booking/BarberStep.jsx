import { useShop } from '../../context/ShopContext.js'
import { ANY_BARBER } from '../../utils/slots.js'

const anyBarber = { id: ANY_BARBER, name: 'Any barber', note: 'Shows the most times' }

function BarberStep({ selected, onSelect }) {
  const { barbers } = useShop()

  return (
    <>
      <h1>Pick a barber</h1>
      <div className="options">
        {[anyBarber, ...barbers].map((barber) => (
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
