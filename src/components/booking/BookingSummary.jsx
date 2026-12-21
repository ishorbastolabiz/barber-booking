import { useShop } from '../../context/ShopContext.js'
import { formatDate, formatTime } from '../../utils/dates.js'

function BookingSummary({ booking }) {
  const { getBarber, getService } = useShop()
  const service = getService(booking.serviceId)
  const rows = [
    ['Service', `${service.name} (${service.minutes} min)`],
    ['Barber', getBarber(booking.barberId)?.name ?? 'Any barber'],
    ['Day', formatDate(booking.date)],
    ['Time', formatTime(booking.start)],
    ['Price', `$${service.price}`],
  ]
  if (booking.customerName) {
    rows.push(['Name', booking.customerName], ['Phone', booking.phone])
  }

  return (
    <dl className="summary">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

export default BookingSummary
