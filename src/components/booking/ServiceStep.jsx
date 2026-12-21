import { useShop } from '../../context/ShopContext.js'

function ServiceStep({ selected, onSelect }) {
  const { services } = useShop()

  return (
    <>
      <h1>Pick a service</h1>
      <div className="options">
        {services.map((service) => (
          <button
            key={service.id}
            type="button"
            className="option"
            aria-pressed={selected === service.id}
            onClick={() => onSelect(service.id)}
          >
            <span>
              <strong>{service.name}</strong>
              <small>{service.minutes} min</small>
            </span>
            <span className="price">${service.price}</span>
          </button>
        ))}
      </div>
    </>
  )
}

export default ServiceStep
