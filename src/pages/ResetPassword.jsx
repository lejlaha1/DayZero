import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/useAuth.js'
import { useLanguage } from '../i18n/useLanguage.js'

// Where the "choose a new password" email link lands.
// Supabase logs the person in from the link, so here they just pick a new password.

const MIN_PASSWORD = 8

function ResetPassword() {
  const { user, ready, updatePassword } = useAuth()
  const { t } = useLanguage()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  if (!ready) return <section className="page page--centered" aria-busy="true" />

  if (!user) {
    return (
      <section className="page page--centered">
        <h1>{t('This link has expired', 'Ovaj link je istekao')}</h1>
        <p className="subtitle">
          {t(
            'Reset links only work once and for a short time.',
            'Linkovi za novu lozinku rade samo jednom i kratko vrijeme.',
          )}{' '}
          <Link to="/account">{t('Ask for a new one', 'Zatraži novi')}</Link>
        </p>
      </section>
    )
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (password.length < MIN_PASSWORD) {
      setError(t(`Choose a password with at least ${MIN_PASSWORD} characters.`, `Lozinka treba imati najmanje ${MIN_PASSWORD} znakova.`))
      return
    }
    setBusy(true)
    setError('')
    try {
      await updatePassword(password)
      navigate('/account')
    } catch {
      setError(t('Couldn’t save the new password. Please try again.', 'Nova lozinka nije sačuvana. Pokušaj ponovo.'))
      setBusy(false)
    }
  }

  return (
    <section className="page page--centered">
      <h1>{t('Choose a new password', 'Odaberi novu lozinku')}</h1>
      <p className="subtitle">
        {t('For', 'Za')} {user.email}.
      </p>

      <form className="card form account-form" onSubmit={handleSubmit}>
        <label htmlFor="new-password">{t('New password', 'Nova lozinka')}</label>
        <input
          id="new-password"
          type="password"
          autoComplete="new-password"
          minLength={MIN_PASSWORD}
          required
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <p className="account-hint">
          {t(`At least ${MIN_PASSWORD} characters.`, `Najmanje ${MIN_PASSWORD} znakova.`)}
        </p>
        {error && (
          <p className="error" role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="button account-submit" disabled={busy}>
          {busy ? t('Saving…', 'Spremam…') : t('Save new password', 'Sačuvaj novu lozinku')}
        </button>
      </form>
    </section>
  )
}

export default ResetPassword
