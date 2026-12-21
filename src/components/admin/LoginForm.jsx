import { useState } from 'react'
import { supabase } from '../../lib/supabase.js'
import ErrorMessage from '../ErrorMessage.jsx'
import FormField from '../FormField.jsx'

const LOGIN_ERRORS = {
  invalid_credentials: 'Wrong email or password.',
  email_not_confirmed: "This email hasn't been confirmed yet.",
  over_request_rate_limit: 'Too many tries. Wait a few minutes and try again.',
}

function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoggingIn, setIsLoggingIn] = useState(false)

  // When this works, AdminPage notices the new session and swaps this form out.
  async function submit(event) {
    event.preventDefault()
    if (isLoggingIn) return
    if (!email.trim() || !password) {
      setError('Please enter your email and password.')
      return
    }
    setError('')
    setIsLoggingIn(true)
    const { error: loginError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    })
    if (loginError) {
      setError(LOGIN_ERRORS[loginError.code] ?? "We couldn't log you in. Please try again.")
      setIsLoggingIn(false)
    }
  }

  return (
    <>
      <h1>Owner login</h1>
      <form onSubmit={submit} noValidate>
        <FormField
          label="Email"
          name="email"
          type="email"
          autoComplete="username"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <FormField
          label="Password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        {error && <ErrorMessage>{error}</ErrorMessage>}
        <button type="submit" className="btn btn-full" disabled={isLoggingIn}>
          {isLoggingIn ? 'Logging in...' : 'Log in'}
        </button>
      </form>
    </>
  )
}

export default LoginForm
