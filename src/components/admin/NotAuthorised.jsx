import LogOutButton from './LogOutButton.jsx'

function NotAuthorised() {
  return (
    <>
      <h1>Not authorised</h1>
      <p className="muted">This account can't see the shop's bookings.</p>
      <LogOutButton />
    </>
  )
}

export default NotAuthorised
