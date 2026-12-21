function FormField({ label, name, error, ...inputProps }) {
  const errorId = `${name}-error`

  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        name={name}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && <p id={errorId} className="field-error">{error}</p>}
    </div>
  )
}

export default FormField
