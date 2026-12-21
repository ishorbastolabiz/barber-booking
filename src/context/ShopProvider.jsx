import { useMemo } from 'react'
import ErrorMessage from '../components/ErrorMessage.jsx'
import Loading from '../components/Loading.jsx'
import { loadShop } from '../data/api.js'
import { useLoad } from '../hooks/useLoad.js'
import { ShopContext } from './ShopContext.js'

// Loads the barbers and services once and shares them with every screen.
function ShopProvider({ children }) {
  const { data, error, isLoading, reload } = useLoad(loadShop)
  const shop = useMemo(
    () =>
      data && {
        ...data,
        getBarber: (id) => data.barbers.find((barber) => barber.id === id),
        getService: (id) => data.services.find((service) => service.id === id),
      },
    [data],
  )

  if (isLoading) return <div className="page"><Loading /></div>
  if (error) {
    return (
      <div className="page">
        <ErrorMessage onRetry={reload}>
          We couldn't load this page. Check your connection and try again.
        </ErrorMessage>
      </div>
    )
  }
  return <ShopContext.Provider value={shop}>{children}</ShopContext.Provider>
}

export default ShopProvider
