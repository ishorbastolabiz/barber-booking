import BookingSummary from './BookingSummary.jsx'

function Confirmation({ booking, onBookAnother }) {
  return (
    <>
      <h1>You're booked</h1>
      <p className="muted">See you at 123 Queen Street West. Take a screenshot to keep these details.</p>
      <BookingSummary booking={booking} />
      <button type="button" className="btn btn-full" onClick={onBookAnother}>Book another</button>
    </>
  )
}

export default Confirmation
