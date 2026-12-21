function BackButton({ onClick }) {
  return (
    <button type="button" className="btn-text" onClick={onClick}>
      <span aria-hidden="true">←</span> Back
    </button>
  )
}

export default BackButton
