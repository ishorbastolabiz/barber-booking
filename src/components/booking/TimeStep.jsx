import { useCallback } from 'react'
import { useShop } from '../../context/ShopContext.js'
import { getTakenTimes } from '../../data/api.js'
import { useLoad } from '../../hooks/useLoad.js'
import { formatDate } from '../../utils/dates.js'
import { ANY_BARBER, getFreeSlots } from '../../utils/slots.js'
import ErrorMessage from '../ErrorMessage.jsx'
import Loading from '../Loading.jsx'
import TimeGrid from './TimeGrid.jsx'

function TimeStep({ choices, slotTaken, onSelect, onChangeDay }) {
  const { barberId, date, serviceId, start } = choices
  const { barbers, getBarber, getService } = useShop()
  const loadTaken = useCallback(() => getTakenTimes(date), [date])
  const { data: takenTimes, error, isLoading, reload } = useLoad(loadTaken)

  const barber = getBarber(barberId)
  const slots =
    takenTimes &&
    getFreeSlots({
      date,
      minutes: getService(serviceId).minutes,
      barberIds: barberId === ANY_BARBER ? barbers.map(({ id }) => id) : [barberId],
      takenTimes,
    })

  return (
    <>
      <h1>Pick a time</h1>
      <p className="muted">
        {formatDate(date)}, {barber ? `with ${barber.name}` : 'any barber'}
      </p>
      {slotTaken && (
        <p className="notice" role="alert">
          Sorry, that time is no longer available. Please pick another.
        </p>
      )}
      {isLoading && <Loading>Loading times...</Loading>}
      {error && (
        <ErrorMessage onRetry={reload}>
          We couldn't load the times. Check your connection and try again.
        </ErrorMessage>
      )}
      {slots?.length > 0 && <TimeGrid slots={slots} selected={start} onSelect={onSelect} />}
      {slots?.length === 0 && (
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
