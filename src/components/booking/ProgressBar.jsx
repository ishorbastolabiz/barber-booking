function ProgressBar({ step, total }) {
  return (
    <div className="progress">
      <p>Step {step} of {total}</p>
      <div className="progress-track" aria-hidden="true">
        {Array.from({ length: total }, (_, i) => (
          <span key={i} className={i < step ? 'done' : ''} />
        ))}
      </div>
    </div>
  )
}

export default ProgressBar
