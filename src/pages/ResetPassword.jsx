import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'

// Where the "choose a new password" email link lands.
// Supabase logs the person in from the link, so here they just pick a new password.

const MIN_PASSWORD = 8

function ResetPassword() {
  const { user, ready, updatePassword } = useAuth()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!ready) return <section className="page page--centered" aria-busy="true" />

  if (!user) {
    return (
      <section className="page page--centered">
        <h1>This link has expired</h1>
        <p className="subtitle">
          Reset links only work once and for a short time. <Link to="/account">Ask for a new one</Link>
        </p>
      </section>
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (password.length < MIN_PASSWORD) {
      setError(`Choose a password with at least ${MIN_PASSWORD} characters.`)
      return
    }
    setBusy(true)
    setError('')
    try {
      await updatePassword(password)
      navigate('/account')
    } catch {
      setError('Couldn’t save the new password. Please try again.')
      setBusy(false)
    }
  }

  return (
    <section className="page page--centered">
      <h1>Choose a new password</h1>
      <p className="subtitle">For {user.email}.</p>

      <form className="card form account-form" onSubmit={handleSubmit}>
        <label htmlFor="new-password">New password</label>
        <input
          id="new-password"
          type="password"
          autoComplete="new-password"
          minLength={MIN_PASSWORD}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <p className="account-hint">At least {MIN_PASSWORD} characters.</p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="button account-submit" disabled={busy}>
          {busy ? 'Saving…' : 'Save new password'}
        </button>
      </form>
    </section>
  )
}

export default ResetPassword
