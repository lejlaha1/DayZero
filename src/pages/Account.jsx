import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'

// Account: log in, create an account, or reset a forgotten password.
// When logged in, it shows the account and a way to log out.

const MIN_PASSWORD = 8

// Supabase's messages are written for developers; these are for people.
function friendly(error) {
  const message = error?.message ?? ''
  if (/invalid login credentials/i.test(message)) return 'That email and password don’t match. Check them and try again.'
  if (/email not confirmed/i.test(message)) return 'Please confirm your email first. Look for a message from DayZero in your inbox.'
  if (/already registered|already been registered/i.test(message)) return 'There’s already an account with this email. Try logging in instead.'
  if (/rate limit|too many/i.test(message)) return 'Too many tries in a short time. Wait a few minutes and try again.'
  if (/fetch|network/i.test(message)) return 'Couldn’t reach DayZero. Check your internet connection.'
  return 'Something went wrong. Please try again.'
}

function LoggedIn() {
  const { user, signOut, syncFailed } = useAuth()
  const navigate = useNavigate()
  const [busy, setBusy] = useState(false)

  async function handleSignOut() {
    setBusy(true)
    await signOut()
    navigate('/')
  }

  return (
    <>
      <h1>Your account</h1>
      <p className="subtitle">
        Your progress, check-ins and saved lists are kept in your account, so you can pick up on any device.
      </p>

      <div className="card account-card">
        <p className="account-email">
          Logged in as <strong>{user.email}</strong>
        </p>
        <p className={syncFailed ? 'account-sync error' : 'account-sync'}>
          {syncFailed
            ? 'Couldn’t save to your account just now. Your data is safe in this browser, and DayZero will try again on your next change.'
            : 'Everything is saved to your account.'}
        </p>
        <div className="actions account-actions">
          <button type="button" className="button secondary" onClick={handleSignOut} disabled={busy}>
            {busy ? 'Logging out…' : 'Log out'}
          </button>
        </div>
        <p className="account-note">
          Logging out also clears DayZero from this browser, so no one else using it can see your data.
        </p>
      </div>
    </>
  )
}

function Account() {
  const { accountsEnabled, user, ready, signIn, signUp, sendPasswordReset } = useAuth()
  const navigate = useNavigate()
  const [mode, setMode] = useState('in') // 'in' | 'up' | 'forgot'
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [busy, setBusy] = useState(false)

  if (!ready) return <section className="page" aria-busy="true" />

  if (user) {
    return (
      <section className="page">
        <LoggedIn />
      </section>
    )
  }

  function switchTo(next) {
    setMode(next)
    setError('')
    setNotice('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setNotice('')

    // No Supabase keys in .env yet: the form is visible, but there's nowhere to send it.
    if (!accountsEnabled) {
      setError('Accounts aren’t connected yet, so you can’t log in for now. DayZero works fully without an account.')
      return
    }

    if (mode === 'up' && password.length < MIN_PASSWORD) {
      setError(`Choose a password with at least ${MIN_PASSWORD} characters.`)
      return
    }

    setBusy(true)
    try {
      if (mode === 'in') {
        await signIn(email.trim(), password)
        navigate('/progress')
      } else if (mode === 'up') {
        const { needsConfirmation } = await signUp(email.trim(), password)
        if (needsConfirmation) {
          setNotice(`We sent a link to ${email.trim()}. Open it to confirm your account, then log in.`)
          setMode('in')
          setPassword('')
        } else {
          navigate('/progress')
        }
      } else {
        await sendPasswordReset(email.trim())
        setNotice(`If there’s an account for ${email.trim()}, a link to choose a new password is on its way.`)
      }
    } catch (err) {
      setError(friendly(err))
    } finally {
      setBusy(false)
    }
  }

  const heading = { in: 'Welcome back', up: 'Create an account', forgot: 'Forgot your password?' }[mode]
  const intro = {
    in: 'Log in to pick up where you left off, on any device.',
    up: 'Keep your progress safe and use DayZero on your phone and computer. Anything you’ve already saved here comes with you.',
    forgot: 'Enter your email and we’ll send you a link to choose a new one.',
  }[mode]
  const submitLabel = { in: 'Log in', up: 'Create account', forgot: 'Send link' }[mode]

  return (
    <section className="page">
      <h1>{heading}</h1>
      <p className="subtitle">{intro}</p>

      <form className="card form account-form" onSubmit={handleSubmit}>
        {notice && <p className="account-notice" role="status">{notice}</p>}

        <label htmlFor="account-email">Email</label>
        <input
          id="account-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        {mode !== 'forgot' && (
          <>
            <label htmlFor="account-password">Password</label>
            <input
              id="account-password"
              type="password"
              autoComplete={mode === 'up' ? 'new-password' : 'current-password'}
              minLength={mode === 'up' ? MIN_PASSWORD : undefined}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
            {mode === 'up' && <p className="account-hint">At least {MIN_PASSWORD} characters.</p>}
          </>
        )}

        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className="button account-submit" disabled={busy}>
          {busy ? 'One moment…' : submitLabel}
        </button>

        <div className="account-switch">
          {mode === 'in' && (
            <>
              <button type="button" className="link-button" onClick={() => switchTo('forgot')}>
                Forgot password?
              </button>
              <span>
                New here?{' '}
                <button type="button" className="link-button" onClick={() => switchTo('up')}>
                  Create an account
                </button>
              </span>
            </>
          )}
          {mode !== 'in' && (
            <button type="button" className="link-button" onClick={() => switchTo('in')}>
              Back to log in
            </button>
          )}
        </div>
      </form>

      {mode === 'up' && (
        <p className="checked-note account-privacy">
          Your email is only used to log you in and to reset your password. It’s never shown to anyone or used for
          newsletters.
        </p>
      )}
      <p className="not-ready">
        You don’t need an account to use DayZero. <Link to="/">Continue without one</Link>
      </p>
    </section>
  )
}

export default Account
