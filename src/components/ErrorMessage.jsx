function ErrorMessage({ children, onRetry }) {
  return (
    <div className="notice" role="alert">
      <p>{children}</p>
      {onRetry && <button type="button" className="btn" onClick={onRetry}>Try again</button>}
    </div>
  )
}

export default ErrorMessage
