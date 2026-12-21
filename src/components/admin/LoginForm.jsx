import { useState } from 'react'
import FormField from '../FormField.jsx'

function LoginForm({ onLogin }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    if (password) onLogin()
    else setError('Please enter a password.')
  }

  return (
    <>
      <h1>Owner login</h1>
      <p className="muted">Demo version: any password works.</p>
      <form onSubmit={submit} noValidate>
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value)
            setError('')
          }}
          error={error}
        />
        <button type="submit" className="btn btn-full">Log in</button>
      </form>
    </>
  )
}

export default LoginForm
