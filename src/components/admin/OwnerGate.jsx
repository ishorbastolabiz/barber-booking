import { checkOwner } from '../../data/api.js'
import { useLoad } from '../../hooks/useLoad.js'
import ErrorMessage from '../ErrorMessage.jsx'
import Loading from '../Loading.jsx'
import Dashboard from './Dashboard.jsx'
import LogOutButton from './LogOutButton.jsx'
import NotAuthorised from './NotAuthorised.jsx'

// Being logged in isn't enough: only users in the owners table see the dashboard.
// This only picks the screen. The database itself keeps bookings private.
function OwnerGate() {
  const { data: isOwner, error, isLoading, reload } = useLoad(checkOwner)

  if (isLoading) return <Loading />
  if (error) {
    return (
      <>
        <ErrorMessage onRetry={reload}>We couldn't check your account. Please try again.</ErrorMessage>
        <LogOutButton />
      </>
    )
  }
  return isOwner ? <Dashboard /> : <NotAuthorised />
}

export default OwnerGate
